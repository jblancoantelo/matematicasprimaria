/*
 * Utilidades compartidas de Aventuras Matemáticas.
 *
 * Se carga antes que core.js y antes que los módulos. Expone window.Comun y,
 * cuando se ejecuta en Node, module.exports (para poder probarla con node:test).
 *
 * Incluye el generador pseudoaleatorio con semilla: si la URL lleva
 * ?semilla=algo, Math.random pasa a ser determinista y los juegos repiten
 * exactamente la misma secuencia. Sin el parámetro todo funciona como siempre.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.Comun = api;
})(typeof window !== 'undefined' ? window : null, function () {
  'use strict';

  /* ---------- Texto ---------- */

  function escaparHtml(txt) {
    return String(txt == null ? '' : txt)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // 1234567 -> "1 234 567"
  function separarMiles(n) {
    return String(n == null ? '' : n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  // "12,5" -> 12.5. Acepta espacios y coma o punto decimal. Devuelve NaN si no es número.
  function parseNum(s) {
    if (s == null) return NaN;
    var t = ('' + s).trim().replace(/\s+/g, '').replace(',', '.');
    if (t === '') return NaN;
    var n = Number(t);
    return Number.isFinite(n) ? n : NaN;
  }

  // Formato español (coma decimal y puntos de miles), con Intl si está disponible.
  var nfEs;
  function fmt(x, opciones) {
    if (opciones) {
      try { return new Intl.NumberFormat('es-ES', opciones).format(x); } catch (e) { /* sigue abajo */ }
    }
    if (nfEs === undefined) {
      try { nfEs = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 6 }); } catch (e) { nfEs = null; }
    }
    return nfEs ? nfEs.format(x) : String(x).replace('.', ',');
  }

  // Identificador único con prefijo, sin depender de crypto.
  function crearId(prefijo) {
    var p = prefijo || 'id';
    try {
      if (typeof crypto !== 'undefined' && crypto && typeof crypto.randomUUID === 'function') {
        return crypto.randomUUID();
      }
    } catch (e) { /* sin crypto seguimos con el identificador manual */ }
    return p + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }

  /* ---------- Azar ---------- */

  function randInt(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
  }

  function elegir(lista) {
    if (!lista || !lista.length) return undefined;
    return lista[Math.floor(Math.random() * lista.length)];
  }

  // Fisher-Yates: no modifica la lista original.
  function barajar(lista) {
    var copia = lista.slice();
    for (var i = copia.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copia[i];
      copia[i] = copia[j];
      copia[j] = tmp;
    }
    return copia;
  }

  /* ---------- Temporizadores ---------- */

  // Guarda el temporizador en un objeto compartido, de modo que cada módulo
  // pueda cancelar su propia cuenta atrás al cambiar de pregunta o de pestaña.
  function programarSiguiente(estado, fn, ms) {
    cancelarSiguiente(estado);
    if (!estado) return null;
    estado.timer = setTimeout(function () {
      estado.timer = null;
      fn();
    }, ms);
    return estado.timer;
  }

  function cancelarSiguiente(estado) {
    if (estado && estado.timer) {
      clearTimeout(estado.timer);
      estado.timer = null;
    }
  }

  /* ---------- Estado de la pregunta ---------- */

  // Evita puntuar dos veces la misma respuesta. `pregunta` es un objeto
  // con una propiedad booleana `bloqueada`.
  function bloquearPregunta(pregunta) {
    if (!pregunta || pregunta.bloqueada) return false;
    pregunta.bloqueada = true;
    return true;
  }

  function desbloquearPregunta(pregunta) {
    if (pregunta) pregunta.bloqueada = false;
  }

  function preguntaBloqueada(pregunta) {
    return !!(pregunta && pregunta.bloqueada);
  }

  /* ---------- Matemáticas ---------- */

  function mcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) {
      var t = a % b;
      a = b;
      b = t;
    }
    return a || 1;
  }

  function simplificar(n, d) {
    var g = mcd(n, d);
    return { n: n / g, d: d / g };
  }

  function sonEquivalentes(n1, d1, n2, d2) {
    return n1 * d2 === n2 * d1;
  }

  // Redondeo a la unidad, decena, centena... más cercana (mitad hacia arriba).
  function redondear(numero, orden) {
    if (!orden) return numero;
    return Math.round(numero / orden) * orden;
  }

  var VALORES_ROMANOS = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };

  function aRomano(n) {
    var vals = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'],
      [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
    var r = '';
    var num = n;
    vals.forEach(function (v) {
      while (num >= v[0]) { r += v[1]; num -= v[0]; }
    });
    return r;
  }

  function deRomano(rom) {
    var total = 0;
    var prev = 0;
    var texto = String(rom == null ? '' : rom).toUpperCase();
    for (var i = texto.length - 1; i >= 0; i--) {
      var v = VALORES_ROMANOS[texto[i]] || 0;
      if (v < prev) total -= v; else total += v;
      prev = v;
    }
    return total;
  }

  // División con las mismas restricciones que el juego: dividendo de `dvdCifras`
  // cifras, divisor de `dvsCifras` cifras y sin pasarse de `dvsMax`.
  function crearDivision(dvdCifras, dvsCifras, dvsMax) {
    var dvdC = dvdCifras || 3;
    var dvsC = dvsCifras || 1;
    var dvsMin = Math.max(2, Math.pow(10, dvsC - 1));
    var limite = dvsMax || Math.pow(10, dvsC) - 1;
    var dvsTope = Math.min(limite, Math.pow(10, dvsC) - 1);
    var minDividendo = Math.pow(10, dvdC - 1);
    var maxDividendo = Math.pow(10, dvdC) - 1;
    var divisor = dvsMin;
    var cociente = 1;
    var resto = 0;
    var dividendo = divisor * cociente + resto;
    var intentos = 0;

    do {
      divisor = randInt(dvsMin, dvsTope);
      var cocMin = Math.max(1, Math.ceil(minDividendo / divisor));
      var cocMax = Math.floor(maxDividendo / divisor);
      if (cocMax < cocMin) { intentos++; continue; }
      cociente = randInt(cocMin, cocMax);
      var restoMax = Math.min(divisor - 1, maxDividendo - divisor * cociente);
      resto = randInt(0, restoMax);
      dividendo = divisor * cociente + resto;
      intentos++;
    } while (String(dividendo).length !== dvdC && intentos < 200);

    return { dividendo: dividendo, divisor: divisor, cociente: cociente, resto: resto };
  }

  // Genera los operandos de una suma o resta. En la resta, el primero siempre
  // es mayor o igual que la suma del resto, así que el resultado nunca es negativo.
  // Los números van escalados a la cantidad de decimales común (`maxDec`).
  function generarOperandos(eis, eds, operacion) {
    var maxDec = Math.max.apply(null, eds);
    var M = Math.pow(10, maxDec);

    function genNumero(ei, ed, minEsc) {
      var step = Math.pow(10, maxDec - ed);
      var intMin = ei === 1 ? 1 : Math.pow(10, ei - 1);
      var intMax = Math.pow(10, ei) - 1;
      var kMax = Math.pow(10, ed) - 1;
      for (var intento = 0; intento < 300; intento++) {
        var entero = randInt(intMin, intMax);
        var k = ed > 0 ? randInt(0, kMax) : 0;
        var v = entero * M + k * step;
        if (minEsc !== undefined && v < minEsc) continue;
        return v;
      }
      var alto = intMax * M;
      if (minEsc !== undefined && alto < minEsc) {
        alto += Math.ceil((minEsc - alto) / step) * step;
      }
      return alto;
    }

    var numeros = [];
    for (var i = 1; i < eis.length; i++) numeros.push(genNumero(eis[i], eds[i]));

    if (operacion === 'suma') {
      numeros.unshift(genNumero(eis[0], eds[0]));
    } else {
      var suma = numeros.reduce(function (a, b) { return a + b; }, 0);
      var step0 = Math.pow(10, maxDec - eds[0]);
      var minEsc = Math.ceil(suma / step0) * step0;
      var ei0 = eis[0];
      var hi = function (ei) {
        return (Math.pow(10, ei) - 1) * M + (Math.pow(10, eds[0]) - 1) * step0;
      };
      while (hi(ei0) < minEsc) ei0++;
      numeros.unshift(genNumero(ei0, eds[0], minEsc));
    }

    return { numeros: numeros, maxDec: maxDec, M: M };
  }

  /* ---------- Semilla ---------- */

  // Mulberry32: generador pequeño, rápido y reproducible.
  function mulberry32(semilla) {
    var a = semilla >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Convierte un texto cualquiera en un entero de 32 bits estable.
  function hashSemilla(texto) {
    var h = 2166136261;
    var str = String(texto == null ? '' : texto);
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  var semillaActiva = null;

  function leerSemilla() {
    if (typeof location === 'undefined' || !location.search) return null;
    try {
      var params = new URLSearchParams(location.search);
      var valor = params.get('semilla');
      return valor == null || valor === '' ? null : valor;
    } catch (e) {
      return null;
    }
  }

  // Activa un generador determinista a partir de un texto o número.
  function activarSemilla(valor) {
    if (valor == null || valor === '') return null;
    var n = typeof valor === 'number' ? (valor >>> 0) : hashSemilla(valor);
    semillaActiva = n;
    Math.random = mulberry32(n);
    return n;
  }

  // Llamada automática al cargar: solo cambia algo si hay ?semilla=...
  function init() {
    var valor = leerSemilla();
    if (valor !== null) activarSemilla(valor);
    return semillaActiva;
  }

  function semilla() {
    return semillaActiva;
  }

  // Configuración única de los módulos: nombre, emoji y pestaña.
  var MODULOS = {
    sy: { n: 'Sumas y Restas', e: '🧮', tab: 'sumas' },
    tm: { n: 'Tablas de Multiplicar', e: '✖️', tab: 'tablas' },
    um: { n: 'Unidades Métricas', e: '📏', tab: 'unidades' },
    fr: { n: 'Fracciones', e: '🍕', tab: 'fracciones' },
    de: { n: 'Decimales y dinero', e: '💰', tab: 'decimales' },
    re: { n: 'El Reloj', e: '🕐', tab: 'reloj' },
    nr: { n: 'Números Romanos', e: '🏛️', tab: 'romanos' },
    pa: { n: 'Perímetro y Área', e: '📐', tab: 'figuras' },
    md: { n: 'Múltiplos y Divisores', e: '🔢', tab: 'multiplos' },
    dm: { n: 'Descomponer números', e: '🧩', tab: 'descomponer' },
    dv: { n: 'Divisiones', e: '➗', tab: 'divisiones' },
    mu: { n: 'Multiplicaciones', e: '✖️', tab: 'multiplicaciones' },
    ap: { n: 'Aproximaciones', e: '🎯', tab: 'aproximar' },
    pm: { n: 'Propiedades', e: '🔁', tab: 'propiedades' },
    oc: { n: 'Operaciones combinadas', e: '🧠', tab: 'combinadas' },
    pr: { n: 'Problemas', e: '🤔', tab: 'problemas' }
  };

  var TAB = {};
  Object.keys(MODULOS).forEach(function (k) { TAB[k] = MODULOS[k].tab; });

  var api = {
    escaparHtml: escaparHtml,
    separarMiles: separarMiles,
    separar: separarMiles,
    parseNum: parseNum,
    fmt: fmt,
    crearId: crearId,
    programarSiguiente: programarSiguiente,
    cancelarSiguiente: cancelarSiguiente,
    bloquearPregunta: bloquearPregunta,
    desbloquearPregunta: desbloquearPregunta,
    preguntaBloqueada: preguntaBloqueada,
    mcd: mcd,
    simplificar: simplificar,
    sonEquivalentes: sonEquivalentes,
    redondear: redondear,
    aRomano: aRomano,
    deRomano: deRomano,
    crearDivision: crearDivision,
    generarOperandos: generarOperandos,
    MODULOS: MODULOS,
    TAB: TAB,
    randInt: randInt,
    aleatorioInt: randInt,
    elegir: elegir,
    barajar: barajar,
    mulberry32: mulberry32,
    hashSemilla: hashSemilla,
    leerSemilla: leerSemilla,
    activarSemilla: activarSemilla,
    semilla: semilla,
    init: init
  };

  init();
  return api;
});
