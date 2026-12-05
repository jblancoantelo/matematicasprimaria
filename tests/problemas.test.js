'use strict';

const test = require('node:test');
const assert = require('node:assert');
const Comun = require('../js/comun.js');
const ProblemasDatos = require('../js/problemas-datos.js');

function crearDatos() {
  return ProblemasDatos.crear({
    rand: Comun.randInt,
    choice: Comun.elegir,
    pickName: () => 'Ana',
    withTheme: () => true,
    siguienteBillete: (coste) => {
      const billetes = [5, 10, 20, 50, 100, 200, 500];
      return billetes.find((b) => b >= coste + 1) || 1000;
    },
    // Versión determinista del ajuste que usa el módulo de problemas.
    ajusteDivisible: (s2, g, minK, maxK) => {
      let k = Math.max(minK, Math.ceil(s2 / g));
      if (k > maxK) k = maxK;
      const e = k * g - s2;
      return { e: e > 0 ? e : g, k: e > 0 ? k : k + 1 };
    }
  });
}

test('las plantillas de problemas generan enunciados completos', () => {
  const datos = crearDatos();
  const plantillas = datos.templates.concat(datos.templates4);
  assert.ok(plantillas.length >= 20, 'faltan plantillas');

  for (const plantilla of plantillas) {
    for (let i = 0; i < 100; i++) {
      const p = plantilla('todos');
      assert.ok(p, 'la plantilla devolvió null con el tema todos');
      assert.ok(typeof p.text === 'string' && p.text.length > 0);
      assert.ok(typeof p.answerText === 'string' && p.answerText.length > 0);
      assert.ok(Array.isArray(p.data) && p.data.length > 0);
      assert.ok(Array.isArray(p.steps) && p.steps.length > 0);
      assert.ok(p.opsCount >= 1 && p.opsCount <= 5);
      assert.ok(Number.isFinite(p.answer), 'respuesta no numérica: ' + p.answer);
      assert.ok(!/NaN|undefined/.test(p.text + p.answerText + p.steps.join(' ')));
    }
  }
});

test('las plantillas de problemas no producen respuestas negativas', () => {
  const datos = crearDatos();
  const plantillas = datos.templates.concat(datos.templates4);
  for (const plantilla of plantillas) {
    for (let i = 0; i < 200; i++) {
      const p = plantilla('todos');
      assert.ok(p.answer >= 0, 'respuesta negativa en «' + p.label + '»: ' + p.answer);
    }
  }
});
