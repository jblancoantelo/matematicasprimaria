# 🧮 Aventuras Matemáticas

## 🔗 Abrir la aplicación

👉 **[Abrir Aventuras Matemáticas en el navegador](https://jblancoantelo.github.io/matematicasprimaria/Matematicas_Primaria.html)**

Haz clic en el enlace anterior para jugar directamente, sin descargar ni instalar nada.

> Si el enlace aún no funciona, activa **GitHub Pages** siguiendo estos pasos:
> 1. Entra en el repositorio: https://github.com/jblancoantelo/matematicasprimaria
> 2. Ve a **Settings → Pages**.
> 3. En **Source**, selecciona la rama **`main`** y la carpeta **`/ (root)`**, y pulsa **Save**.
> 4. Espera 1–2 minutos y vuelve a abrir el enlace de arriba.

---

Aplicación web interactiva para practicar **matemáticas de Primaria**. Funciona directamente en el navegador (sin servidor ni instalación) y guarda el progreso del alumno en el propio dispositivo.

Está pensada para alumnado de **3º y 4º de Primaria**, con 16 juegos organizados por bloques temáticos, apoyo visual, corrección automática y un sistema de puntos, rachas y medallas para motivar la práctica diaria.

---

## ✨ Características generales

- **Panel de inicio** con resumen del progreso: puntos, racha, medallas y aciertos totales, además de la fecha y hora de la última partida de cada juego. Cada juego se puede desplegar para ver el histórico de aciertos y fallos agrupado por fechas, ir directamente al juego o borrar solo su historial. El historial completo se puede **descargar en HTML o JSON** y **volver a importar desde JSON**.
- **Sistema de puntos**: cada acierto suma `10` puntos base, con bonus creciente según la racha (hasta +10 extra) y `+5` extra cada 5 aciertos seguidos.
- **Racha**: cuenta de aciertos consecutivos. Si se falla, vuelve a cero. Se guarda la mejor racha histórica.
- **Medallas por juego**: 🥉 5 aciertos · 🥈 15 aciertos · 🥇 40 aciertos.
- **Logros por módulo**: lista con los aciertos y errores de cada juego y su medalla actual.
- **Corrección automática** de las respuestas con mensajes de éxito o error.
- **Historial de respuestas** en todos los juegos, con **fecha y hora** de cada intento, la respuesta que escribió el alumno y la respuesta correcta cuando falla. El historial está centralizado y es el mismo que alimenta el detalle por fechas del panel de inicio.
- **Confeti** al acertar y **avisos emergentes** (toast) al alcanzar hitos de racha.
- **Navegación por pestañas** (SPA) sin recargar la página, con el módulo activo guardado en la URL (`?modulo=...`) para conservarlo al refrescar.
- **Atajo de teclado**: pulsa **Enter** para verificar la respuesta en la mayoría de los juegos (sumas, tablas, fracciones, decimales, romanos, perímetro, multiplicaciones, divisiones, descomponer, aproximaciones, propiedades y operaciones combinadas).
- **Avance automático**: en algunos juegos (sumas, divisiones, aproximaciones, multiplicaciones, descomponer, propiedades y operaciones combinadas) la pregunta cambia sola después de comprobar la respuesta.
- **Reinicio de progreso**: botón **🗑️ Reiniciar puntos** en la pantalla principal para borrar puntos, racha y medallas (pide confirmación).
- **Persistencia local** con `localStorage` (puntos, medallas, historiales). Nada se envía a internet.
- **Diseño responsive**, adaptado a ordenador, tablet y móvil.

---

## 🗒️ Historial de respuestas

Cada juego guarda un historial completo de sus respuestas:

- **Fecha y hora** de cada intento (`dd/mm/aaaa · hh:mm`).
- La **respuesta del alumno** tal como la escribió.
- La **respuesta correcta** cuando falla, con la operación o solución completa.
- En algunos juegos se indica también la operación resuelta paso a paso.

El historial se guarda solo en el navegador del dispositivo, dentro del mismo almacenamiento que los puntos y medallas (`mates_v4_progreso`, con migración automática desde `mates_v3_progreso`). Cada juego conserva **hasta 1000 respuestas** (las más recientes) y cada intento guarda también datos estructurados: tipo de ejercicio, enunciado, respuesta, solución y tiempo empleado. En *Problemas* y *Unidades* se mantiene además su historial detallado propio, con botón para borrarlo. Desde el panel de inicio se puede descargar una **copia completa en HTML o JSON**, importarla para restaurar puntos, racha e historiales, y usar **Borrar todos los datos** para dejar la aplicación como nueva.

---

## 🎮 Los 16 juegos

> Todos los juegos que tienen historial muestran la **fecha y hora** de cada intento, la **respuesta del alumno** y la **respuesta correcta** cuando falla.

### 1. 🧮 Sumas y Restas
Operaciones verticales (en columna).
- Elige suma o resta.
- Tanto en sumas como en restas puedes elegir cuántos números (de 2 a 5).
- Configura las cifras enteras (de 1 a 6) y los **decimales** (de 0 a 3) de cada número.
- Contador de aciertos/errores e historial de respuestas.

### 2. ✖️ Tablas de Multiplicar
- Tablas del 0 al 10, modo **aleatorio** y **aleatorio difícil** (hasta el 12, sin 0, 1 ni 10).
- **Modo contrarreloj**: elige los segundos (5–300) y resuelve tantas como puedas antes de que acabe el tiempo.
- Contador de aciertos/errores e historial.

### 3. 📏 Unidades Métricas
Conversión de medidas con escalera visual de unidades.
- Tipos: **longitud**, **masa**, **capacidad** y **tiempo**.
- Elige cuántos ejercicios (1–50) y el **salto máximo** entre unidades.
- Opción de **incluir decimales**.
- Botón de **pista** con explicación y escalera.
- **Exportar historial a CSV** y borrar historial. Historial guardado solo en el navegador.

### 4. 🍕 Fracciones
Con apoyo visual (figuras divididas).
- Identificar la fracción coloreada.
- Suma y resta con el mismo denominador.
- Comparar fracciones (`>`, `<`, `=`) escribiendo el símbolo.

### 5. 💰 Decimales y dinero
- Leer la cuadrícula de centésimas.
- Convertir entre céntimos y euros.
- Suma de decimales.
- Cálculo de la devolución (cambio) con euros.

### 6. 🕐 El Reloj
- Reloj de agujas dibujado.
- Leer la hora que marca el reloj.
- Calcular qué hora será dentro de un rato.
- Calcular cuántos minutos faltan para una hora dada.

### 7. 🏛️ Números Romanos
- Convertir de número normal a romano.
- Convertir de romano a número normal.
- Números del 1 al 399.

### 8. 📐 Perímetro y Área
Figuras de rectángulos y cuadrados.
- Calcular el perímetro.
- Calcular el área.

### 9. 🔢 Múltiplos y Divisores
- Mínimo común múltiplo (m.c.m.).
- Máximo común divisor (m.c.d.).
- ¿Es divisor? (comprobación de divisibilidad).

### 10. 🤔 Problemas
Generador de problemas de la vida real (dinero, colegio, juguetes, comida o mezclado).
- Nivel **3º (repaso)** o **4º de Primaria**.
- De **1 a 5 operaciones** encadenadas en 4º (hasta 4 en 3º): suma, resta, multiplicación y división.
- Botones para **mostrar la solución** y **mostrar cómo se resuelve**, separando **Datos** y **Operaciones**.
- Historial desplegable con **fecha y hora**, la respuesta que escribió el alumno, la solución correcta y el aviso en rojo de los problemas fallados; incluye opciones de abrir/cerrar todo y borrar.

### 11. 🧩 Descomponer Números
- Escribe el valor de cada cifra (U, D, C, UM, DM, CM…).
- Números desde 3 hasta 12 cifras.

### 12. ➗ Divisiones
- Cuenta de dividir en columna con cajitas para cociente y resto.
- Configura las cifras del dividendo (2–6) y del divisor (1–3), con un límite máximo para el divisor (por defecto 13).
- Comprobación por pasos.

### 13. ✖️ Multiplicaciones
- Multiplicación en columna como en papel: una fila de casillas por cada producto parcial y suma final.
- Configura cifras enteras y **decimales** de ambos factores.

### 14. 🎯 Aproximaciones
Redondeo de números enteros.
- Números de 3 a 6 cifras.
- Redondear a la unidad, decena, centena, unidad de millar, decena de millar o centena de millar.

### 15. 🔁 Propiedades de las Operaciones
Practica las tres propiedades escribiendo tú mismo los números y los paréntesis.
- **Conmutativa**: el niño completa los dos números del otro lado de la igualdad.
- **Asociativa**: construye dos agrupaciones distintas con los tres números y elige dónde van los paréntesis.
- **Distributiva**: la operación inicial es siempre de la forma `a × (b + c)`; el niño escribe los cuatro números, elige la operación (`×` o `+`) de cada hueco, coloca los paréntesis de cada producto y, en un segundo paso, elige también la operación y calcula los productos y el resultado final. Por último, comprueba el resultado resolviendo primero el paréntesis: `a × (b + c) = a × s = r`.
- Se combinan **multiplicaciones y sumas**, y el modo **mezcla** alterna las tres propiedades.
- Botón **Generar otra** para cambiar de operación sin hacer la actual, botón de **pista** (sin revelar la solución, con el ejemplo `1 × (2 + 3) = (1 × 2) + (1 × 3) = 2 + 3 = 5`) y **Enter** para comprobar y pasar a la siguiente operación.
- Contador de aciertos y errores e historial con **fecha y hora**, lo que escribió el niño y la solución correcta completa cuando falla.

### 16. 🧠 Operaciones Combinadas
Aprende y practica el **orden de las operaciones** con sumas, restas, multiplicaciones, divisiones y paréntesis.

**Controles**
- **Paréntesis**: selector con dos únicas opciones, **Sin paréntesis** (por defecto) y **Con paréntesis**.
- **Operaciones**: contador de **1 a 99** operaciones por expresión, con **5** por defecto. Al escribir un valor fuera del rango se ajusta solo (vacío → 5, `123` → 99, `0` → 1). También puedes subir o bajar con las flechas del campo.

**Cómo funciona**
- El niño **toca la operación que debe resolver primero** directamente en la expresión. Si elige mal, la app le recuerda la regla sin penalizar.
- Después escribe el resultado de esa operación y la expresión se va transformando paso a paso: `3 + 4 × 2 = 3 + 8 = 11`.
- **Sin paréntesis**: las multiplicaciones y divisiones se resuelven antes que las sumas y restas.
- **Con paréntesis**: primero se resuelve lo que hay dentro del paréntesis. Si hay varios, se resuelven **todos** antes que las operaciones exteriores.
- Dentro de cada nivel, las operaciones van de **izquierda a derecha**.
- El generador crea expresiones de exactamente el número de operaciones elegido, **sin restas negativas y con divisiones exactas**.
- La etiqueta muestra el modo y el total (`🧠 Con paréntesis · 7 operaciones`) y el paso indica el progreso (`Paso 3 de 7`).

**Apoyo y progreso**
- Escalera visual del orden (**paréntesis → × ÷ → + −**) que resalta la regla que se está aplicando.
- Botón de **pista** con el orden de las operaciones y un ejemplo.
- **Enter** para comprobar el resultado y avance automático al terminar la expresión.
- Contador de aciertos y errores e historial con **fecha y hora** y la cadena completa de resolución.
- Acceso directo con `?modulo=combinadas` en la URL.

---

## 📁 Estructura del proyecto

```
mates/
├── Matematicas_Primaria.html   # Página principal (estructura y módulos)
├── tests/
│   ├── comun.test.js           # Pruebas de las utilidades compartidas y generadores
│   ├── problemas.test.js       # Plantillas de problemas (sin resultados negativos)
│   └── estructura.test.js      # Comprobaciones del HTML, módulos y núcleo
├── .github/
│   └── workflows/ci.yml        # Integración continua (Node + node --test)
├── css/
│   ├── base.css                # Estilos base
│   ├── global.css              # Estilos globales v3 (panel, cabecera, logros)
│   ├── sumas.css               # Sumas y restas
│   ├── tablas.css              # Tablas de multiplicar
│   ├── unidades.css            # Unidades métricas
│   ├── problemas.css           # Problemas
│   ├── fracciones.css          # Fracciones
│   ├── decimales.css           # Decimales y dinero
│   ├── reloj.css               # Reloj, romanos, perímetro, múltiplos
│   ├── descomponer.css         # Descomponer, divisiones, aproximaciones
│   ├── multiplicaciones.css    # Multiplicaciones
│   ├── propiedades.css         # Propiedades de las operaciones
│   └── combinadas.css          # Operaciones combinadas
└── js/
    ├── navegacion.js           # Cambio de pestañas y URL
    ├── comun.js                # Utilidades compartidas y semilla determinista
    ├── core.js                 # Puntos, racha, medallas, logros, historial, copias
    ├── sumas.js                # Módulo 1
    ├── tablas.js               # Módulo 2
    ├── unidades.js             # Módulo 3
    ├── problemas-datos.js      # Plantillas puras de problemas (probadas con Node)
    ├── problemas.js            # Módulo 4
    ├── fracciones.js           # Módulo 5
    ├── decimales.js            # Módulo 6
    ├── reloj.js                # Módulo 7
    ├── romanos.js              # Módulo 8
    ├── figuras.js              # Módulo 9
    ├── multiplos.js            # Módulo 10
    ├── descomponer.js          # Módulo 11
    ├── divisiones.js           # Módulo 12
    ├── aproximaciones.js       # Módulo 13
    ├── multiplicaciones.js     # Módulo 14
    ├── propiedades.js          # Módulo 15
    └── combinadas.js           # Módulo 16
```

---

## 🚀 Cómo usar

1. Descarga o clona el repositorio.
2. Abre el archivo `Matematicas_Primaria.html` en cualquier navegador moderno (Chrome, Edge, Firefox, Safari).
3. En la pantalla principal, elige un juego, resuelve los ejercicios y gana puntos y medallas.

> No requiere instalación, servidor ni conexión a internet. Todo el progreso se guarda localmente en el navegador del dispositivo.

> Añadiendo `?semilla=algo` a la URL (por ejemplo `?modulo=sumas&semilla=reto-1`) los generadores usan una secuencia pseudoaleatoria reproducible: el mismo enlace produce los mismos ejercicios.

---

## ✅ Comprobación

No hay build ni dependencias. Para validar los cambios:

1. Abre `Matematicas_Primaria.html` en el navegador y prueba el módulo tocado.
2. Comprueba navegación con `?modulo=...`, recarga (F5), puntos, racha, historial y exportación/importación.
3. Revisa que no aparezcan errores en la consola del navegador y que el diseño siga siendo responsive.

Opcionalmente, con Node 20 o superior:

```bash
node --check js/*.js
node --test tests/*.test.js
```

---

## 🛠️ Tecnologías

- **HTML5** (una sola página con secciones/pestañas).
- **CSS3** modular (un archivo por bloque temático).
- **JavaScript** vanilla (sin frameworks ni dependencias externas).
- **localStorage** para la persistencia del progreso.

---

## 🗺️ Roadmap

Las ideas y mejoras previstas están en **[ROADMAP.md](ROADMAP.md)**. La propuesta principal es un **chat de IA con prompts predefinidos** («explícame cómo resolverlo», «dame más detalles», «¿en qué he fallado?»…) integrado en cada juego.

---

## 📝 Changelog

Todos los cambios relevantes del proyecto están registrados en **[CHANGELOG.md](CHANGELOG.md)**, ordenados por fecha de la más reciente a la más antigua.
