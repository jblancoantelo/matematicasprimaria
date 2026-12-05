'use strict';

const test = require('node:test');
const assert = require('node:assert');
const Comun = require('../js/comun.js');

test('escaparHtml neutraliza los caracteres peligrosos', () => {
  assert.strictEqual(
    Comun.escaparHtml('<b>"Ana" & \'Luis\'</b>'),
    '&lt;b&gt;&quot;Ana&quot; &amp; &#39;Luis&#39;&lt;/b&gt;'
  );
  assert.strictEqual(Comun.escaparHtml(null), '');
  assert.strictEqual(Comun.escaparHtml(undefined), '');
  assert.strictEqual(Comun.escaparHtml(0), '0');
});

test('separarMiles agrupa de tres en tres', () => {
  assert.strictEqual(Comun.separarMiles(1234567), '1 234 567');
  assert.strictEqual(Comun.separarMiles(999), '999');
  assert.strictEqual(Comun.separarMiles(-1234), '-1 234');
  assert.strictEqual(Comun.separar(1000), '1 000');
});

test('mulberry32 devuelve siempre la misma secuencia para la misma semilla', () => {
  const a = Comun.mulberry32(12345);
  const b = Comun.mulberry32(12345);
  for (let i = 0; i < 50; i++) {
    const x = a();
    assert.strictEqual(x, b());
    assert.ok(x >= 0 && x < 1);
  }
});

test('mulberry32 cambia de secuencia con otra semilla', () => {
  const a = Comun.mulberry32(1);
  const b = Comun.mulberry32(2);
  assert.notStrictEqual(a(), b());
});

test('hashSemilla es estable y distingue textos', () => {
  assert.strictEqual(Comun.hashSemilla('mates'), Comun.hashSemilla('mates'));
  assert.notStrictEqual(Comun.hashSemilla('mates'), Comun.hashSemilla('Mates'));
  assert.ok(Number.isInteger(Comun.hashSemilla('cualquier cosa')));
});

test('randInt respeta el rango', () => {
  for (let i = 0; i < 500; i++) {
    const n = Comun.randInt(3, 9);
    assert.ok(n >= 3 && n <= 9, 'fuera de rango: ' + n);
  }
});

test('elegir devuelve un elemento de la lista', () => {
  const lista = ['a', 'b', 'c'];
  for (let i = 0; i < 50; i++) {
    assert.ok(lista.includes(Comun.elegir(lista)));
  }
  assert.strictEqual(Comun.elegir([]), undefined);
});

test('barajar conserva los elementos y no modifica la lista original', () => {
  const original = [1, 2, 3, 4, 5];
  const copia = original.slice();
  const mezcla = Comun.barajar(original);
  assert.deepStrictEqual(original, copia);
  assert.deepStrictEqual(mezcla.slice().sort(), copia.slice().sort());
});

test('activarSemilla hace determinista Math.random y se puede restaurar', () => {
  const original = Math.random;
  try {
    Comun.activarSemilla('semilla-de-prueba');
    const primera = [Math.random(), Math.random(), Math.random()];
    Comun.activarSemilla('semilla-de-prueba');
    const segunda = [Math.random(), Math.random(), Math.random()];
    assert.deepStrictEqual(primera, segunda);
  } finally {
    Math.random = original;
  }
});

test('leerSemilla no falla fuera del navegador', () => {
  assert.strictEqual(Comun.leerSemilla(), null);
});

test('parseNum acepta coma o punto decimal y rechaza lo que no es número', () => {
  assert.strictEqual(Comun.parseNum('12,5'), 12.5);
  assert.strictEqual(Comun.parseNum(' 1 234,25 '), 1234.25);
  assert.strictEqual(Comun.parseNum('7'), 7);
  assert.ok(Number.isNaN(Comun.parseNum('')));
  assert.ok(Number.isNaN(Comun.parseNum(null)));
  assert.ok(Number.isNaN(Comun.parseNum('doce')));
});

test('fmt usa la convención española', () => {
  assert.strictEqual(Comun.fmt(12.5), '12,5');
  assert.ok(Comun.fmt(1234.5).includes(','));
  assert.strictEqual(Comun.fmt(2.345, { minimumFractionDigits: 2, maximumFractionDigits: 2 }), '2,35');
});

test('crearId devuelve identificadores únicos con prefijo', () => {
  const a = Comun.crearId('um');
  const b = Comun.crearId('um');
  assert.strictEqual(typeof a, 'string');
  assert.ok(a.length > 0);
  assert.notStrictEqual(a, b);
});

test('programarSiguiente cancela la cuenta anterior', async () => {
  const estado = { timer: null };
  let llamadas = 0;
  Comun.programarSiguiente(estado, () => { llamadas += 1; }, 20);
  Comun.programarSiguiente(estado, () => { llamadas += 10; }, 20);
  await new Promise((resolve) => setTimeout(resolve, 60));
  assert.strictEqual(llamadas, 10);
  assert.strictEqual(estado.timer, null);
});

test('cancelarSiguiente impide que se ejecute la cuenta pendiente', async () => {
  const estado = { timer: null };
  let llamadas = 0;
  Comun.programarSiguiente(estado, () => { llamadas += 1; }, 20);
  Comun.cancelarSiguiente(estado);
  await new Promise((resolve) => setTimeout(resolve, 50));
  assert.strictEqual(llamadas, 0);
});

test('bloquearPregunta solo deja responder una vez', () => {
  const pregunta = { bloqueada: false };
  assert.strictEqual(Comun.preguntaBloqueada(pregunta), false);
  assert.strictEqual(Comun.bloquearPregunta(pregunta), true);
  assert.strictEqual(Comun.preguntaBloqueada(pregunta), true);
  assert.strictEqual(Comun.bloquearPregunta(pregunta), false);
  Comun.desbloquearPregunta(pregunta);
  assert.strictEqual(Comun.preguntaBloqueada(pregunta), false);
});

test('mcd, simplificar y sonEquivalentes trabajan con fracciones', () => {
  assert.strictEqual(Comun.mcd(12, 18), 6);
  assert.strictEqual(Comun.mcd(7, 13), 1);
  assert.deepStrictEqual(Comun.simplificar(8, 12), { n: 2, d: 3 });
  assert.strictEqual(Comun.sonEquivalentes(1, 2, 3, 6), true);
  assert.strictEqual(Comun.sonEquivalentes(1, 2, 2, 3), false);
});

test('redondear lleva a la unidad, decena o centena más cercana', () => {
  assert.strictEqual(Comun.redondear(47, 10), 50);
  assert.strictEqual(Comun.redondear(44, 10), 40);
  assert.strictEqual(Comun.redondear(5, 10), 10);
  assert.strictEqual(Comun.redondear(4, 10), 0);
  assert.strictEqual(Comun.redondear(1499, 100), 1500);
});

test('los números romanos van y vuelven sin perder información', () => {
  assert.strictEqual(Comun.aRomano(1), 'I');
  assert.strictEqual(Comun.aRomano(4), 'IV');
  assert.strictEqual(Comun.aRomano(9), 'IX');
  assert.strictEqual(Comun.aRomano(42), 'XLII');
  assert.strictEqual(Comun.aRomano(399), 'CCCXCIX');
  assert.strictEqual(Comun.aRomano(1000), 'M');
  for (let n = 1; n <= 399; n++) {
    assert.strictEqual(Comun.deRomano(Comun.aRomano(n)), n);
  }
});

test('crearDivision devuelve divisiones con resto válido', () => {
  const casos = [
    { dvd: 3, dvs: 1, tope: undefined },
    { dvd: 4, dvs: 2, tope: 99 },
    { dvd: 5, dvs: 2, tope: 50 }
  ];
  for (const caso of casos) {
    for (let i = 0; i < 100; i++) {
      const d = Comun.crearDivision(caso.dvd, caso.dvs, caso.tope);
      assert.strictEqual(String(d.dividendo).length, caso.dvd);
      assert.strictEqual(String(d.divisor).length, caso.dvs);
      if (caso.tope !== undefined) assert.ok(d.divisor <= caso.tope);
      assert.strictEqual(d.dividendo, d.divisor * d.cociente + d.resto);
      assert.ok(d.resto >= 0 && d.resto < d.divisor);
    }
  }
});

test('generarOperandos nunca produce restas negativas', () => {
  const configuraciones = [
    { eis: [2, 2], eds: [0, 0] },
    { eis: [3, 2, 2], eds: [1, 0, 2] },
    { eis: [4, 3], eds: [2, 1] },
    { eis: [1, 1, 1], eds: [0, 0, 0] }
  ];
  for (const cfg of configuraciones) {
    for (let i = 0; i < 100; i++) {
      const r = Comun.generarOperandos(cfg.eis, cfg.eds, 'resta');
      const resto = r.numeros.slice(1).reduce((a, b) => a + b, 0);
      assert.ok(r.numeros[0] >= resto, 'resta negativa: ' + r.numeros.join(' - '));
      assert.ok(r.numeros.every((n) => Number.isInteger(n) && n >= 0));
    }
  }
});
