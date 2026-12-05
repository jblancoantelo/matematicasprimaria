
    (function(){
      let actual = null;
      let aciertos = 0;
      let errores = 0;
      let pregunta = { bloqueada: true };
      let inicioPregunta = 0;

      const randInt = Comun.randInt;
      const aRomano = Comun.aRomano;

      function mostrarRomanos(){ return document.getElementById('tab-romanos').classList.contains('active'); }

      document.addEventListener('keydown', function(e){
        if (e.key !== 'Enter') return;
        const t = e.target;
        if (t && (t.tagName === 'BUTTON' || t.tagName === 'SELECT' || t.tagName === 'TEXTAREA' || t.tagName === 'A')) return;
        if (mostrarRomanos()) {
          e.preventDefault();
          verificar();
        }
      });

      function generar(){
        const tipo = document.getElementById('nr-tipo').value;
        document.getElementById('nr-resultado').textContent = '';
        document.getElementById('nr-resultado').className = '';
        document.getElementById('nr-respuesta').value = '';
        actual = null;

        const enunciado = document.getElementById('nr-enunciado');
        if (tipo === 'aromano') {
          const n = randInt(1, 399);
          actual = { tipo, correcta: aRomano(n), texto: n + ' = ' + aRomano(n) };
          enunciado.innerHTML = 'Escribe en números romanos el número <strong>' + n + '</strong>. Ejemplo: 42 → XLII.';
        } else {
          const n = randInt(1, 399);
          const rom = aRomano(n);
          actual = { tipo, correcta: String(n), texto: rom + ' = ' + n };
          enunciado.innerHTML = '¿Qué número normal es <strong>' + rom + '</strong>?';
        }
        if (actual) actual.enunciado = enunciado.textContent;
        Comun.desbloquearPregunta(pregunta);
        inicioPregunta = Date.now();
      }

      function verificar(){
        if (!actual || Comun.preguntaBloqueada(pregunta)) return;
        const entrada = document.getElementById('nr-respuesta').value.trim();
        if (entrada === '') return;
        Comun.bloquearPregunta(pregunta);
        let esCorrecto = false;
        if (actual.tipo === 'aromano') {
          esCorrecto = entrada.toUpperCase().replace(/\s+/g, '') === actual.correcta;
        } else {
          const n = Number(entrada);
          esCorrecto = Number.isInteger(n) && n === Number(actual.correcta);
        }
        const resultado = document.getElementById('nr-resultado');
        if (esCorrecto) {
          resultado.textContent = '✅ ¡Correcto! ' + actual.texto + '.';
          resultado.className = 'nr-correcto';
          aciertos++;
        } else {
          resultado.textContent = '❌ Incorrecto. ' + actual.texto + '.';
          resultado.className = 'nr-incorrecto';
          errores++;
        }
        document.getElementById('nr-aciertos').textContent = aciertos;
        document.getElementById('nr-errores').textContent = errores;

        const tu = actual.tipo === 'aromano'
          ? entrada.toUpperCase().replace(/\s+/g, '')
          : entrada;
        const lineas = esCorrecto
          ? ['✅ ' + actual.texto + ' · Tú: ' + tu]
          : ['❌ Tú: ' + (tu || '(vacío)'), '✔️ Correcto: ' + actual.texto];
        window.MatesCore.registrar('nr', esCorrecto, lineas, {
          tipo: actual.tipo,
          enunciado: actual.enunciado,
          respuesta: tu,
          correcta: actual.correcta,
          tiempoMs: Date.now() - inicioPregunta
        });
      }

      document.getElementById('nr-generar').addEventListener('click', function(){ generar(); });
      document.getElementById('nr-verificar').addEventListener('click', function(){ verificar(); });
      document.getElementById('nr-tipo').addEventListener('change', function(){ generar(); });
      generar();
    })();
  