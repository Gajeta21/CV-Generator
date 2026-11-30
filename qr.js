// Codificador QR local: Modelo 2, modo byte, corrección nivel L, versiones 1 a 10.
// Sin librerías ni peticiones de red. Límite: 271 bytes UTF-8 (menos caracteres si hay acentos o emojis).
(function () {
    'use strict';

    // Número de codewords de corrección por bloque y de bloques, para nivel L.
    var ECC_POR_BLOQUE = [0, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18];
    var NUM_BLOQUES = [0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4];
    var MAX_VERSION = 10;

    function modulosRaw(ver) {
        var result = (16 * ver + 128) * ver + 64;
        if (ver >= 2) {
            var numAlign = Math.floor(ver / 7) + 2;
            result -= (25 * numAlign - 10) * numAlign - 55;
            if (ver >= 7) result -= 36;
        }
        return result;
    }

    function codewordsDatos(ver) {
        return Math.floor(modulosRaw(ver) / 8) - ECC_POR_BLOQUE[ver] * NUM_BLOQUES[ver];
    }

    function utf8Bytes(texto) {
        var out = [];
        for (var i = 0; i < texto.length; i++) {
            var c = texto.charCodeAt(i);
            if (c >= 0xD800 && c <= 0xDBFF && i + 1 < texto.length) {
                var c2 = texto.charCodeAt(i + 1);
                if (c2 >= 0xDC00 && c2 <= 0xDFFF) {
                    c = 0x10000 + ((c - 0xD800) << 10) + (c2 - 0xDC00);
                    i++;
                }
            }
            if (c <= 0x7F) {
                out.push(c);
            } else if (c <= 0x7FF) {
                out.push(0xC0 | (c >> 6), 0x80 | (c & 0x3F));
            } else if (c <= 0xFFFF) {
                out.push(0xE0 | (c >> 12), 0x80 | ((c >> 6) & 0x3F), 0x80 | (c & 0x3F));
            } else {
                out.push(0xF0 | (c >> 18), 0x80 | ((c >> 12) & 0x3F),
                    0x80 | ((c >> 6) & 0x3F), 0x80 | (c & 0x3F));
            }
        }
        return out;
    }

    function elegirVersion(numBytes) {
        for (var ver = 1; ver <= MAX_VERSION; ver++) {
            var bitsContador = ver <= 9 ? 8 : 16;
            if (4 + bitsContador + numBytes * 8 <= codewordsDatos(ver) * 8) return ver;
        }
        return 0;
    }

    function construirDatos(bytes, ver) {
        var capacidad = codewordsDatos(ver) * 8;
        var bitsContador = ver <= 9 ? 8 : 16;
        var bits = [];

        function anadir(valor, longitud) {
            for (var i = longitud - 1; i >= 0; i--) bits.push((valor >>> i) & 1);
        }

        anadir(0x4, 4); // modo byte
        anadir(bytes.length, bitsContador);
        for (var i = 0; i < bytes.length; i++) anadir(bytes[i], 8);

        var terminador = Math.min(4, capacidad - bits.length);
        for (var t = 0; t < terminador; t++) bits.push(0);
        while (bits.length % 8 !== 0) bits.push(0);

        var datos = [];
        for (var b = 0; b < bits.length; b += 8) {
            var valor = 0;
            for (var j = 0; j < 8; j++) valor = (valor << 1) | bits[b + j];
            datos.push(valor);
        }
        var relleno = [0xEC, 0x11];
        var k = 0;
        while (datos.length < codewordsDatos(ver)) datos.push(relleno[k++ % 2]);
        return datos;
    }

    // Aritmética en GF(256) con polinomio primitivo 0x11D.
    function gfMul(x, y) {
        var z = 0;
        for (var i = 7; i >= 0; i--) {
            z = (z << 1) ^ ((z >>> 7) * 0x11D);
            z ^= ((y >>> i) & 1) * x;
        }
        return z & 0xFF;
    }

    function divisorRs(grado) {
        var result = [];
        for (var i = 0; i < grado - 1; i++) result.push(0);
        result.push(1);
        var raiz = 1;
        for (var j = 0; j < grado; j++) {
            for (var k = 0; k < result.length; k++) {
                result[k] = gfMul(result[k], raiz);
                if (k + 1 < result.length) result[k] ^= result[k + 1];
            }
            raiz = gfMul(raiz, 0x02);
        }
        return result;
    }

    function restoRs(datos, divisor) {
        var result = [];
        for (var i = 0; i < divisor.length; i++) result.push(0);
        for (var d = 0; d < datos.length; d++) {
            var factor = datos[d] ^ result.shift();
            result.push(0);
            for (var j = 0; j < divisor.length; j++) result[j] ^= gfMul(divisor[j], factor);
        }
        return result;
    }

    function anadirEcYEntrelazar(datos, ver) {
        var numBloques = NUM_BLOQUES[ver];
        var ecPorBloque = ECC_POR_BLOQUE[ver];
        var raw = Math.floor(modulosRaw(ver) / 8);
        var numCortos = numBloques - raw % numBloques;
        var longitudCorta = Math.floor(raw / numBloques);
        var divisor = divisorRs(ecPorBloque);
        var bloques = [];
        var k = 0;

        for (var i = 0; i < numBloques; i++) {
            var longitud = longitudCorta - ecPorBloque + (i < numCortos ? 0 : 1);
            var bloque = datos.slice(k, k + longitud);
            k += longitud;
            var ec = restoRs(bloque, divisor);
            if (i < numCortos) bloque.push(0);
            bloques.push(bloque.concat(ec));
        }

        var resultado = [];
        for (var c = 0; c < bloques[0].length; c++) {
            for (var b = 0; b < bloques.length; b++) {
                if (c !== longitudCorta - ecPorBloque || b >= numCortos) {
                    resultado.push(bloques[b][c]);
                }
            }
        }
        return resultado;
    }

    function establecerFijo(modulos, esFijo, size, x, y, oscuro) {
        if (x < 0 || x >= size || y < 0 || y >= size) return;
        modulos[y][x] = oscuro;
        esFijo[y][x] = true;
    }

    function dibujarBuscador(modulos, esFijo, size, cx, cy) {
        for (var dy = -4; dy <= 4; dy++) {
            for (var dx = -4; dx <= 4; dx++) {
                var dist = Math.max(Math.abs(dx), Math.abs(dy));
                establecerFijo(modulos, esFijo, size, cx + dx, cy + dy, dist !== 2 && dist !== 4);
            }
        }
    }

    function posicionesAlineacion(ver) {
        if (ver === 1) return [];
        var size = ver * 4 + 17;
        var num = Math.floor(ver / 7) + 2;
        var paso = ver === 32 ? 26 : 2 * Math.ceil((size - 13) / (2 * (num - 1)));
        var pos = [6];
        for (var i = size - 7; pos.length < num; i -= paso) pos.splice(1, 0, i);
        return pos;
    }

    function bitsFormato(mascara) {
        var datos = (1 << 3) | mascara; // nivel L = 01
        var resto = datos;
        for (var i = 0; i < 10; i++) resto = (resto << 1) ^ ((resto >>> 9) * 0x537);
        return ((datos << 10) | resto) ^ 0x5412;
    }

    function dibujarFormato(modulos, esFijo, size, mascara) {
        var bits = bitsFormato(mascara);
        function bit(i) { return ((bits >>> i) & 1) !== 0; }
        for (var i = 0; i <= 5; i++) establecerFijo(modulos, esFijo, size, 8, i, bit(i));
        establecerFijo(modulos, esFijo, size, 8, 7, bit(6));
        establecerFijo(modulos, esFijo, size, 8, 8, bit(7));
        establecerFijo(modulos, esFijo, size, 7, 8, bit(8));
        for (var j = 9; j < 15; j++) establecerFijo(modulos, esFijo, size, 14 - j, 8, bit(j));
        for (var a = 0; a < 8; a++) establecerFijo(modulos, esFijo, size, size - 1 - a, 8, bit(a));
        for (var b = 8; b < 15; b++) establecerFijo(modulos, esFijo, size, 8, size - 15 + b, bit(b));
        establecerFijo(modulos, esFijo, size, 8, size - 8, true);
    }

    function dibujarVersion(modulos, esFijo, size, ver) {
        if (ver < 7) return;
        var resto = ver;
        for (var i = 0; i < 12; i++) resto = (resto << 1) ^ ((resto >>> 11) * 0x1F25);
        var bits = (ver << 12) | resto;
        for (var j = 0; j < 18; j++) {
            var oscuro = ((bits >>> j) & 1) !== 0;
            var a = size - 11 + j % 3;
            var b = Math.floor(j / 3);
            establecerFijo(modulos, esFijo, size, a, b, oscuro);
            establecerFijo(modulos, esFijo, size, b, a, oscuro);
        }
    }

    function matrizBase(ver, codewords) {
        var size = ver * 4 + 17;
        var modulos = [];
        var esFijo = [];
        for (var y = 0; y < size; y++) {
            modulos.push(new Array(size).fill(false));
            esFijo.push(new Array(size).fill(false));
        }

        for (var i = 0; i < size; i++) {
            establecerFijo(modulos, esFijo, size, 6, i, i % 2 === 0);
            establecerFijo(modulos, esFijo, size, i, 6, i % 2 === 0);
        }

        dibujarBuscador(modulos, esFijo, size, 3, 3);
        dibujarBuscador(modulos, esFijo, size, size - 4, 3);
        dibujarBuscador(modulos, esFijo, size, 3, size - 4);

        var pos = posicionesAlineacion(ver);
        for (var p = 0; p < pos.length; p++) {
            for (var q = 0; q < pos.length; q++) {
                if ((p === 0 && q === 0) ||
                    (p === 0 && q === pos.length - 1) ||
                    (p === pos.length - 1 && q === 0)) continue;
                for (var dy = -2; dy <= 2; dy++) {
                    for (var dx = -2; dx <= 2; dx++) {
                        establecerFijo(modulos, esFijo, size, pos[p] + dx, pos[q] + dy,
                            Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
                    }
                }
            }
        }

        dibujarVersion(modulos, esFijo, size, ver);
        dibujarFormato(modulos, esFijo, size, 0); // reserva las celdas de formato

        var indice = 0;
        for (var right = size - 1; right >= 1; right -= 2) {
            if (right === 6) right = 5;
            for (var vert = 0; vert < size; vert++) {
                for (var j = 0; j < 2; j++) {
                    var x = right - j;
                    var ascendente = ((right + 1) & 2) === 0;
                    var my = ascendente ? size - 1 - vert : vert;
                    if (!esFijo[my][x] && indice < codewords.length * 8) {
                        modulos[my][x] = ((codewords[indice >>> 3] >>> (7 - (indice & 7))) & 1) !== 0;
                        indice++;
                    }
                }
            }
        }

        return { modulos: modulos, esFijo: esFijo, size: size };
    }

    function mascaraAplica(mascara, x, y) {
        switch (mascara) {
            case 0: return (x + y) % 2 === 0;
            case 1: return y % 2 === 0;
            case 2: return x % 3 === 0;
            case 3: return (x + y) % 3 === 0;
            case 4: return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0;
            case 5: return (x * y) % 2 + (x * y) % 3 === 0;
            case 6: return ((x * y) % 2 + (x * y) % 3) % 2 === 0;
            default: return ((x + y) % 2 + (x * y) % 3) % 2 === 0;
        }
    }

    function aplicarMascara(base, mascara) {
        var size = base.size;
        var modulos = base.modulos.map(function (fila) { return fila.slice(); });
        for (var y = 0; y < size; y++) {
            for (var x = 0; x < size; x++) {
                if (!base.esFijo[y][x] && mascaraAplica(mascara, x, y)) modulos[y][x] = !modulos[y][x];
            }
        }
        dibujarFormato(modulos, base.esFijo, size, mascara);
        return modulos;
    }

    function puntuacion(modulos, size) {
        var resultado = 0;
        var N1 = 3, N2 = 3, N3 = 40, N4 = 10;

        function contarPatrones(h) {
            var n = h[1];
            var nucleo = n > 0 && h[2] === n && h[3] === n * 3 && h[4] === n && h[5] === n;
            return (nucleo && h[0] >= n * 4 && h[6] >= n ? 1 : 0) +
                   (nucleo && h[6] >= n * 4 && h[0] >= n ? 1 : 0);
        }
        function anadirHistorial(longitud, h) {
            if (h[0] === 0) longitud += size;
            h.pop();
            h.unshift(longitud);
        }
        function terminarYContar(color, longitud, h) {
            if (color) {
                anadirHistorial(longitud, h);
                longitud = 0;
            }
            anadirHistorial(longitud + size, h);
            return contarPatrones(h);
        }

        for (var y = 0; y < size; y++) {
            var color = false, longitud = 0, h = [0, 0, 0, 0, 0, 0, 0];
            for (var x = 0; x < size; x++) {
                if (modulos[y][x] === color) {
                    longitud++;
                    if (longitud === 5) resultado += N1;
                    else if (longitud > 5) resultado++;
                } else {
                    anadirHistorial(longitud, h);
                    if (!color) resultado += contarPatrones(h) * N3;
                    color = modulos[y][x];
                    longitud = 1;
                }
            }
            resultado += terminarYContar(color, longitud, h) * N3;
        }
        for (var x2 = 0; x2 < size; x2++) {
            var color2 = false, longitud2 = 0, h2 = [0, 0, 0, 0, 0, 0, 0];
            for (var y2 = 0; y2 < size; y2++) {
                if (modulos[y2][x2] === color2) {
                    longitud2++;
                    if (longitud2 === 5) resultado += N1;
                    else if (longitud2 > 5) resultado++;
                } else {
                    anadirHistorial(longitud2, h2);
                    if (!color2) resultado += contarPatrones(h2) * N3;
                    color2 = modulos[y2][x2];
                    longitud2 = 1;
                }
            }
            resultado += terminarYContar(color2, longitud2, h2) * N3;
        }
        for (var yy = 0; yy < size - 1; yy++) {
            for (var xx = 0; xx < size - 1; xx++) {
                var c = modulos[yy][xx];
                if (modulos[yy][xx + 1] === c && modulos[yy + 1][xx] === c && modulos[yy + 1][xx + 1] === c) {
                    resultado += N2;
                }
            }
        }
        var oscuros = 0;
        for (var y3 = 0; y3 < size; y3++) {
            for (var x3 = 0; x3 < size; x3++) if (modulos[y3][x3]) oscuros++;
        }
        var total = size * size;
        resultado += (Math.ceil(Math.abs(oscuros * 20 - total * 10) / total) - 1) * N4;
        return resultado;
    }

    function generarMatriz(texto) {
        if (typeof texto !== 'string' || texto.length === 0) return null;
        var bytes = utf8Bytes(texto);
        var ver = elegirVersion(bytes.length);
        if (!ver) return null;
        var datos = construirDatos(bytes, ver);
        var todos = anadirEcYEntrelazar(datos, ver);
        var base = matrizBase(ver, todos);

        var mejor = null;
        var mejorPuntuacion = Infinity;
        for (var mascara = 0; mascara < 8; mascara++) {
            var candidata = aplicarMascara(base, mascara);
            var p = puntuacion(candidata, base.size);
            if (p < mejorPuntuacion) {
                mejorPuntuacion = p;
                mejor = candidata;
            }
        }
        return { modulos: mejor, size: base.size };
    }

    function makeQrSvg(texto, size) {
        var qr = generarMatriz(texto);
        if (!qr) return '';

        var px = typeof size === 'number' && isFinite(size) && size > 0 ? Math.floor(size) : 256;
        var zona = 4;
        var dimension = qr.size + zona * 2;
        var ruta = '';
        for (var y = 0; y < qr.size; y++) {
            for (var x = 0; x < qr.size; x++) {
                if (qr.modulos[y][x]) ruta += 'M' + (x + zona) + ',' + (y + zona) + 'h1v1h-1z';
            }
        }
        return '<svg xmlns="http://www.w3.org/2000/svg" width="' + px + '" height="' + px +
            '" viewBox="0 0 ' + dimension + ' ' + dimension + '" shape-rendering="crispEdges">' +
            '<rect width="100%" height="100%" fill="#fff"/>' +
            '<path d="' + ruta + '" fill="#000"/></svg>';
    }

    window.makeQrSvg = makeQrSvg;
    window.makeQrSvg.limiteBytes = 271;
}());
