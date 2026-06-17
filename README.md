# ADA — Campaña de Estudio · Persistència de Fitxers

Web gamificada para preparar el examen de **Accés a Dades (Java — Persistència de Fitxers)** en 3 días.

## Contenido del temario

- Clase `File` y MiniTerminal
- Streams (bytes y caracteres, UTF-8, Decorator)
- `RandomAccessFile`
- Serialización Java (`Serializable`, `transient`, `static`)
- Excepciones (`throw`/`throws`, Scanner)
- Expresiones regulares (`Pattern`/`Matcher`)
- Ficheros HTML
- Jackson (JSON/XML con `ObjectMapper`/`XmlMapper`)
- Ejercicios prácticos: `.dat`, `RandomAccessFile`, buffers, regex y anotaciones Jackson

## Archivos

```
index.html   → Estructura de la app
styles.css   → Diseño responsive
app.js       → Lógica, preguntas, progreso (localStorage)
README.md    → Este archivo
```

## Despliegue en GitHub Pages

### Opción A — Repositorio dedicado

1. Crea un repositorio en GitHub (ej: `ada-estudio`).
2. Sube estos 4 archivos a la **raíz** del repositorio.
3. Ve a **Settings → Pages**.
4. En **Source**, selecciona **Deploy from a branch**.
5. Branch: `main` / carpeta: `/ (root)`.
6. Guarda. En 1-2 minutos tendrás la URL: `https://TU_USUARIO.github.io/ada-estudio/`

### Opción B — Carpeta `docs/` en este repo

1. Copia los archivos a una carpeta `docs/` en la raíz.
2. En **Settings → Pages**, selecciona carpeta `/docs`.
3. URL: `https://TU_USUARIO.github.io/rep-ADA/`

### Probar en local

Abre `index.html` directamente en el navegador, o usa un servidor local:

```bash
npx serve .
```

## Funcionalidades

| Modo | Descripción |
|------|-------------|
| **Niveles** | 8 bloques con resumen, mini test y reto final |
| **Repaso rápido** | 10 preguntas aleatorias |
| **Repasar fallos** | Preguntas que has fallado (spaced repetition) |
| **Ejercicios prácticos** | Retos tipo examen para programar `.dat`, RAF, JSON/XML y regex |
| **Simulacro** | 20 preguntas, 30 min, nota sobre 10 |
| **Plan 3 días** | Ruta del 14 al 17 de junio |
| **Jefe final** | 15 preguntas mezcladas con temporizador |

## Progreso

- Se guarda automáticamente en `localStorage`
- XP, racha, insignias, estadísticas por tema
- Botón "Reiniciar progreso" en el dashboard

## Requisitos

- Navegador moderno (Chrome, Firefox, Edge, Safari)
- Sin backend, sin dependencias, 100% offline tras la primera carga
