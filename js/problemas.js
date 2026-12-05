
    (function(){
      const STORAGE_KEY = 'problemas_matematicas_primaria_historial_v2';
      const LEGACY_KEY = 'problemas_matematicas_3primaria_historial_v1';

      const opsCountEl = document.getElementById('pr-opsCount');
      const themeEl = document.getElementById('pr-theme');
      const nivelEl = document.getElementById('pr-nivel');
      const generateBtn = document.getElementById('pr-generateBtn');
      const showAnswerBtn = document.getElementById('pr-showAnswerBtn');
      const showMethodBtn = document.getElementById('pr-showMethodBtn');
      const problemTextEl = document.getElementById('pr-problemText');
      const problemTagEl = document.getElementById('pr-problemTag');
      const answerBox = document.getElementById('pr-answerBox');
      const methodBox = document.getElementById('pr-methodBox');
      const dataList = document.getElementById('pr-dataList');
      const stepsList = document.getElementById('pr-stepsList');
      const studentAnswerEl = document.getElementById('pr-studentAnswer');
      const checkBtn = document.getElementById('pr-checkBtn');
      const feedbackEl = document.getElementById('pr-feedback');
      const historyListEl = document.getElementById('pr-historyList');
      const historyEmptyEl = document.getElementById('pr-historyEmpty');
      const expandAllBtn = document.getElementById('pr-expandAllBtn');
      const collapseAllBtn = document.getElementById('pr-collapseAllBtn');
      const clearHistoryBtn = document.getElementById('pr-clearHistoryBtn');

      let currentProblem = null;
      let inicioProblema = 0;
      let currentHistoryId = null;
      let history = [];
      let problemCounter = 0;

      const rand = Comun.randInt;
      const choice = Comun.elegir;
      function pickName() { return choice(['Lucas', 'Sofía', 'Mateo', 'Valeria', 'Hugo', 'Daniela', 'Leo', 'Martina', 'Pablo', 'Lucía']); }
      function withTheme(problemTheme, selectedTheme) { return selectedTheme === 'todos' || selectedTheme === problemTheme; }

      // Billete real (5, 10, 20, 50, 100, 200, 500) que cubre el coste.
      function siguienteBillete(coste) {
        const billetes = [5, 10, 20, 50, 100, 200, 500];
        for (let i = 0; i < billetes.length; i++) {
          if (billetes[i] >= coste + 1) return billetes[i];
        }
        return 1000;
      }

      // Acepta coma o punto decimal y espacios: "12,5" → 12.5
      const parseValor = Comun.parseNum;

      function ajusteDivisible(s2, g, minK, maxK){
        for (let i = 0; i < 300; i++) {
          const k = rand(minK, maxK);
          const e = k * g - s2;
          if (e >= 1) return { e, k };
        }
        const e = (Math.floor(s2 / g) + 1) * g - s2;
        return { e, k: (s2 + e) / g };
      }

      function renderOpsOptions(nivel){
        const max = nivel === 'nivel4' ? 5 : 4;
        const actual = Number(opsCountEl.value) || 2;
        opsCountEl.innerHTML = '';
        for (let i = 1; i <= max; i++) {
          const o = document.createElement('option');
          o.value = i;
          o.textContent = i + (i > 1 ? ' operaciones' : ' operación');
          opsCountEl.appendChild(o);
        }
        opsCountEl.value = actual <= max ? String(actual) : '2';
      }

      function saveHistory() {
        const payload = { history, problemCounter };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      }

      function loadHistory() {
        try {
          let raw = localStorage.getItem(STORAGE_KEY);
          if (!raw) raw = localStorage.getItem(LEGACY_KEY); // migrar historial antiguo
          if (!raw) return false;
          const parsed = JSON.parse(raw);
          if (!parsed || !Array.isArray(parsed.history)) return false;
          history = parsed.history.map(item => ({
            index: Number(item.index),
            when: item.when || null,
            failed: Boolean(item.failed),
            userAnswers: Array.isArray(item.userAnswers) ? item.userAnswers : [],
            problem: item.problem
          })).filter(item => item.index && item.problem && item.problem.text && Array.isArray(item.problem.data) && Array.isArray(item.problem.steps));
          problemCounter = Number(parsed.problemCounter) || (history.length ? Math.max(...history.map(item => item.index)) : 0);
          if (!localStorage.getItem(STORAGE_KEY)) localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
          return history.length > 0;
        } catch (error) {
          console.error('No se pudo cargar el historial guardado:', error);
          return false;
        }
      }

      function clearHistory() {
        if (!confirm('¿Seguro que quieres borrar TODO el historial de problemas? Esta acción no se puede deshacer.')) return;
        history = [];
        problemCounter = 0;
        currentHistoryId = null;
        localStorage.removeItem(STORAGE_KEY);
        renderHistory();
      }

      function fechaTexto(iso) {
        if (!iso) return '';
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) return '';
        return d.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' }) +
          ' · ' + d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
      }

      function renderHistory() {
        historyListEl.innerHTML = '';
        if (history.length === 0) {
          historyEmptyEl.style.display = 'block';
          return;
        }
        historyEmptyEl.style.display = 'none';

        history.forEach((item) => {
          const details = document.createElement('details');
          details.className = 'pr-history-item';

          const summary = document.createElement('summary');
          const failedClass = item.failed ? 'pr-summary-line is-failed' : 'pr-summary-line';
          const etiqueta = item.problem.nivel === 'nivel4' ? '4º' : '3º';
          const fecha = fechaTexto(item.when);
          summary.innerHTML =
            (fecha ? `<span class="pr-history-fecha">📅 ${fecha}</span>` : '') +
            `<span class="${failedClass}">Problema ${item.index} · ${etiqueta}: ${item.problem.text}</span>`;
          details.appendChild(summary);

          const respuestas = item.userAnswers && item.userAnswers.length
            ? item.userAnswers.join(' → ')
            : '—';

          const content = document.createElement('div');
          content.className = 'pr-history-content';
          content.innerHTML = `
            <p><strong>Enunciado:</strong> ${item.problem.text}</p>
            <div class="pr-history-grid">
              <div class="pr-mini-box">
                <h4>Datos</h4>
                <ul>${item.problem.data.map(d => `<li>${d}</li>`).join('')}</ul>
              </div>
              <div class="pr-mini-box">
                <h4>Operaciones realizadas</h4>
                <ol>${item.problem.steps.map(s => `<li>${s}</li>`).join('')}</ol>
              </div>
            </div>
            <p><strong>Tu respuesta:</strong> ${respuestas}</p>
            <p><strong>Solución correcta:</strong> ${item.problem.answerText}</p>
            ${item.failed ? '<p><strong style="color:#c0392b;">Este problema tuvo al menos un fallo.</strong></p>' : ''}
            <button type="button" class="pr-btn-light" data-load="${item.index}">Cargar este problema arriba</button>
          `;
          details.appendChild(content);
          historyListEl.appendChild(details);
        });

        historyListEl.querySelectorAll('[data-load]').forEach((button) => {
          button.addEventListener('click', (event) => {
            const index = Number(event.currentTarget.getAttribute('data-load'));
            const found = history.find(item => item.index === index);
            if (found) renderProblem(found.problem, found.index);
          });
        });
      }

      function addToHistory(problem) {
        problemCounter += 1;
        const newItem = {
          index: problemCounter,
          when: new Date().toISOString(),
          failed: false,
          userAnswers: [],
          problem
        };
        history.unshift(newItem);
        if (history.length > 100) history = history.slice(0, 100);
        currentHistoryId = newItem.index;
        saveHistory();
        renderHistory();
      }

      // El problema se guarda en cuanto el alumno responde o pide ayuda,
      // no al generarlo, para no llenar el historial de problemas sin usar.
      function ensureHistory() {
        if (currentHistoryId !== null || !currentProblem) return;
        addToHistory(currentProblem);
      }

      function markCurrentAsFailed() {
        if (currentHistoryId === null) return;
        const item = history.find(entry => entry.index === currentHistoryId);
        if (!item || item.failed) return;
        item.failed = true;
        saveHistory();
        renderHistory();
      }

      function renderProblem(problem, historyId = null) {
        currentProblem = problem;
        inicioProblema = Date.now();
        currentHistoryId = historyId;
        problemTextEl.textContent = problem.text;
        problemTagEl.textContent = `${problem.label} · ${problem.opsCount} operacion${problem.opsCount > 1 ? 'es' : ''} · ${problem.nivel === 'nivel4' ? '4º' : '3º'}`;
        answerBox.classList.add('pr-hidden');
        methodBox.classList.add('pr-hidden');
        answerBox.innerHTML = '';
        dataList.innerHTML = '';
        stepsList.innerHTML = '';
        studentAnswerEl.value = '';
        feedbackEl.textContent = '';
        updateHelpButtons();
      }

      function updateHelpButtons() {
        const answerVisible = !answerBox.classList.contains('pr-hidden');
        showAnswerBtn.textContent = answerVisible ? 'Ocultar solución' : 'Mostrar solución';
        showAnswerBtn.setAttribute('aria-expanded', answerVisible ? 'true' : 'false');
        const methodVisible = !methodBox.classList.contains('pr-hidden');
        showMethodBtn.textContent = methodVisible ? 'Ocultar ayuda' : 'Mostrar cómo se resuelve';
        showMethodBtn.setAttribute('aria-expanded', methodVisible ? 'true' : 'false');
      }

      function showAnswer() {
        if (!currentProblem) return;
        ensureHistory();
        if (!answerBox.classList.contains('pr-hidden')) {
          answerBox.classList.add('pr-hidden');
          updateHelpButtons();
          return;
        }
        answerBox.innerHTML = `<strong>Solución:</strong> ${currentProblem.answerText}`;
        answerBox.classList.remove('pr-hidden');
        updateHelpButtons();
      }

      function showMethod() {
        if (!currentProblem) return;
        ensureHistory();
        if (!methodBox.classList.contains('pr-hidden')) {
          methodBox.classList.add('pr-hidden');
          updateHelpButtons();
          return;
        }
        dataList.innerHTML = '';
        stepsList.innerHTML = '';
        currentProblem.data.forEach(item => {
          const li = document.createElement('li');
          li.textContent = item;
          dataList.appendChild(li);
        });
        currentProblem.steps.forEach(item => {
          const li = document.createElement('li');
          li.textContent = item;
          stepsList.appendChild(li);
        });
        methodBox.classList.remove('pr-hidden');
        updateHelpButtons();
      }

      function registrarIntento(value) {
        const item = history.find(entry => entry.index === currentHistoryId);
        if (!item) return;
        item.userAnswers = item.userAnswers || [];
        item.userAnswers.push(value);
        saveHistory();
        renderHistory();
      }

      function checkAnswer() {
        if (!currentProblem) {
          feedbackEl.textContent = 'Primero genera un problema.';
          feedbackEl.style.color = '#b54708';
          return;
        }
        if (studentAnswerEl.value === '') {
          feedbackEl.textContent = 'Escribe una respuesta antes de comprobar.';
          feedbackEl.style.color = '#b54708';
          return;
        }
        const value = parseValor(studentAnswerEl.value);
        if (Number.isNaN(value)) {
          feedbackEl.textContent = 'Escribe un número (puedes usar coma decimal, por ejemplo 12,5).';
          feedbackEl.style.color = '#b54708';
          return;
        }
        ensureHistory();
        registrarIntento(value);
        const texto = (currentProblem.text || '').length > 140
          ? currentProblem.text.slice(0, 140) + '…'
          : currentProblem.text;
        const solucion = currentProblem.answerText || String(currentProblem.answer);
        const extra = {
          tipo: 'problema',
          enunciado: currentProblem.text,
          respuesta: studentAnswerEl.value,
          correcta: solucion,
          tiempoMs: Date.now() - inicioProblema,
          intento: (currentProblem.userAnswers || []).length
        };
        if (value === currentProblem.answer) {
          if (!currentProblem.solvedOnce) {
            currentProblem.solvedOnce = true;
            window.MatesCore.registrar('pr', true, ['✅ ' + texto, '✔️ Solución: ' + solucion], extra);
          }
          feedbackEl.textContent = '¡Muy bien! La respuesta es correcta. 🎉';
          feedbackEl.style.color = '#18884b';
        } else {
          window.MatesCore.registrar('pr', false, ['❌ ' + texto, '✔️ Solución: ' + solucion], extra);
          feedbackEl.textContent = 'Todavía no. Inténtalo otra vez o mira la solución.';
          feedbackEl.style.color = '#c0392b';
          markCurrentAsFailed();
        }
      }

      function setAllDetails(open) {
        historyListEl.querySelectorAll('details.pr-history-item').forEach(item => {
          item.open = open;
        });
      }

      expandAllBtn.addEventListener('click', () => setAllDetails(true));
      collapseAllBtn.addEventListener('click', () => setAllDetails(false));
      clearHistoryBtn.addEventListener('click', clearHistory);
      nivelEl.addEventListener('change', () => renderOpsOptions(nivelEl.value));

      const datos = window.ProblemasDatos.crear({
        rand: rand,
        choice: choice,
        pickName: pickName,
        withTheme: withTheme,
        siguienteBillete: siguienteBillete,
        ajusteDivisible: ajusteDivisible
      });
      const templates = datos.templates;
      const templates4 = datos.templates4;

      function generateProblem() {
        const nivel = nivelEl.value;
        const opsCount = Number(opsCountEl.value);
        const theme = themeEl.value;
        const fuente = nivel === 'nivel4' ? templates.concat(templates4) : templates;
        let pool = fuente.map(fn => fn(theme)).filter(p => p && p.opsCount === opsCount);
        if (pool.length === 0) pool = fuente.map(fn => fn('todos')).filter(p => p && p.opsCount === opsCount);
        if (pool.length === 0) return;
        pool.forEach(p => { if (!p.nivel) p.nivel = nivel; });
        renderProblem(choice(pool));
      }

      generateBtn.addEventListener('click', generateProblem);
      showAnswerBtn.addEventListener('click', showAnswer);
      showMethodBtn.addEventListener('click', showMethod);
      checkBtn.addEventListener('click', checkAnswer);

      renderOpsOptions(nivelEl.value);
      const hasStoredHistory = loadHistory();
      renderHistory();
      if (hasStoredHistory && history.length > 0) {
        renderProblem(history[0].problem, history[0].index);
      } else {
        generateProblem();
      }
    })();
  