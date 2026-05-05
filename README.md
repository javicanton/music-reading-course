# 🎵 MusicaLee — Curso interactivo de lectura musical

**Aprende a leer música de forma progresiva, interactiva y gratuita.**  
Diseñado para jóvenes a partir de 12 años, funciona desde cero o desde cualquier nivel previo.

🌐 **Página publicada:** [https://javicanton.github.io/music-reading-course/](https://javicanton.github.io/music-reading-course/)

---

## ✨ Características

- 🎶 **Audio en tiempo real** — generado directamente en el navegador via Web Audio API (sin archivos externos)
- 📊 **Progreso guardado** — el avance se guarda en el navegador (localStorage), sin necesidad de cuenta ni servidor
- ⭐ **Sistema de estrellas** — cada lección otorga 1, 2 o 3 estrellas según la puntuación
- 🔓 **Desbloqueo progresivo** — cada nivel se desbloquea al completar el anterior
- 📱 **Responsive** — funciona en móvil, tablet y escritorio
- 🌑 **Dark mode** — diseño oscuro moderno, cómodo para ojos jóvenes
- 🎼 **Pentagramas SVG** — notación musical renderizada en el navegador, sin imágenes externas
- 🎹 **Piano interactivo** — teclado clickable conectado al pentagrama

---

## 📚 Estructura del curso

| Nivel | Título | Lecciones | Estado |
|-------|--------|-----------|--------|
| 0 | El Mundo del Sonido | 4 | ✅ Disponible |
| 1 | El Pentagrama y las Notas | 6 | ✅ Disponible |
| 2 | El Ritmo | 6 | 🕐 Próximamente |
| 3 | Melodías Reales | 5 | 🕐 Próximamente |
| 4 | Más Allá del Do Mayor | 5 | 🕐 Próximamente |
| X | Cursos Específicos (piano, guitarra…) | — | 🕐 Próximamente |

### Nivel 0 — El Mundo del Sonido
- **0.1** ¿Qué es el sonido? — grave, agudo, fuerte, suave
- **0.2** Sonido y silencio — el pulso, el metrónomo
- **0.3** El ritmo está en todas partes — ritmos de la naturaleza
- **0.4** Test final — 5 preguntas, desbloquea el Nivel 1

### Nivel 1 — El Pentagrama y las Notas
- **1.1** Las cinco líneas — líneas y espacios del pentagrama
- **1.2** La Clave de Sol — qué es y para qué sirve
- **1.3** Do, Re, Mi, Fa, Sol — primeras 5 notas con piano interactivo
- **1.4** La, Si, Do — completar la escala completa
- **1.5** Las notas bajo el pentagrama — el Do central y líneas adicionales
- **1.6** ¡Leo mi primera melodía! — Oda a la Alegría en partitura karaoke

---

## 🗂️ Estructura de archivos

```
music-reading-course/
├── index.html              # Catálogo principal de cursos
├── css/
│   └── main.css            # Sistema de diseño global (variables, botones, cards…)
├── js/
│   ├── course.js           # Datos del curso, motor de progreso (localStorage), AudioEngine
│   └── staff.js            # Renderizador de pentagramas SVG y teclado de piano
├── nivel-0/
│   ├── index.html          # Vista general del nivel (progreso por lección)
│   ├── leccion-1.html      # ¿Qué es el sonido?
│   ├── leccion-2.html      # Sonido y silencio
│   ├── leccion-3.html      # El ritmo está en todas partes
│   └── leccion-4.html      # Test final del nivel
├── nivel-1/
│   ├── index.html          # Vista general del nivel
│   ├── leccion-1.html      # Las cinco líneas
│   ├── leccion-2.html      # La Clave de Sol
│   ├── leccion-3.html      # Do, Re, Mi, Fa, Sol
│   ├── leccion-4.html      # La, Si, Do
│   ├── leccion-5.html      # Notas bajo el pentagrama
│   └── leccion-6.html      # ¡Leo mi primera melodía!
├── nivel-2/
│   └── index.html          # Próximamente — El Ritmo
├── nivel-3/
│   └── index.html          # Próximamente — Melodías Reales
├── nivel-4/
│   └── index.html          # Próximamente — Más Allá del Do Mayor
└── especificos/
    └── index.html          # Próximamente — Cursos por instrumento
```

---

## ➕ Cómo añadir una lección nueva

1. **Crear el archivo HTML** de la lección (p.ej. `nivel-2/leccion-1.html`) siguiendo la plantilla de cualquier lección existente.
2. **Registrar la lección** en el array `levels[n].lessons` dentro de `js/course.js`, con su `id`, `title`, `url` y `duration`.
3. **Desplegar**: hacer `git push` a `main`. GitHub Pages actualiza automáticamente en 1-2 minutos.

### Añadir un nivel nuevo

1. Crear la carpeta `nivel-N/` con `index.html` y sus lecciones.
2. Añadir el nivel al array `COURSE_DATA.levels` en `js/course.js` con `available: true`.
3. La tarjeta aparece automáticamente en la página principal con el progreso correcto.

### Añadir un curso específico

1. Crear carpeta `cursos/nombre-instrumento/` con su `index.html`.
2. Añadir entrada en el objeto `especificos.lessons` en `js/course.js`.

---

## 🛠️ Tecnologías

| Componente | Tecnología |
|------------|-----------|
| Interfaz | HTML5 + CSS3 + JavaScript vanilla |
| Notación musical | SVG generado dinámicamente (`js/staff.js`) |
| Audio | Web Audio API (síntesis en tiempo real) |
| Progreso | localStorage (sin backend) |
| Tipografía | [Nunito](https://fonts.google.com/specimen/Nunito) (Google Fonts) |
| Despliegue | GitHub Pages (rama `main`, raíz `/`) |

---

## 🚀 Desarrollo local

No se necesita servidor ni instalación. Basta con abrir `index.html` en el navegador, o usar un servidor local simple:

```bash
# Con Python
python3 -m http.server 8000

# Con Node.js
npx serve .
```

---

## 📄 Licencia

Proyecto educativo de uso libre. Puedes adaptarlo y reutilizarlo con atribución.
