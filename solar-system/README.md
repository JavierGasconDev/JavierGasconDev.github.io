# Solar System Explorer · TECH 03

Explorador 3D del sistema solar para el portfolio. Utiliza Three.js, TypeScript y Vite. La versión publicada es estática y no necesita servicios externos.

## Abrir la demo

En GitHub Pages, el enlace del portfolio abre `solar-system/index.html`, que conduce a la compilación incluida en `dist/`.

Para desarrollar localmente, instala Node.js 20.19+ o 22.12+ y ejecuta desde esta carpeta

```powershell
npm ci
npm run dev
```

Para comprobar tipos, ejecutar pruebas y generar la versión publicada

```powershell
npm test
npm run build
```

Incluye los cambios de `dist/` al publicar el portfolio. Vite genera rutas relativas para funcionar dentro de GitHub Pages.

## Controles

- Arrastra para orbitar y usa la rueda, los botones o el gesto de pinza para cambiar el zoom.
- Pulsa un planeta o el catálogo para viajar hacia él. La cámara sigue su movimiento.
- Restablece la vista general con el botón correspondiente.
- Pausa la simulación, ajusta su velocidad y activa las órbitas y los nombres.
- Con la escena enfocada, las flechas giran la cámara, + y − cambian el zoom y Espacio pausa o reanuda.
- El selector ES / EN comparte la preferencia de idioma del portfolio.

## Implementación

La escena WebGL incluye esferas texturizadas, iluminación solar, atmósferas con sombreado de borde, nubes y luces nocturnas terrestres, anillos de Saturno, la Luna, estrellas y una nebulosa procedural. La cámara utiliza OrbitControls y transiciones suavizadas. Se limita la resolución de renderizado para controlar el coste en pantallas de alta densidad.

La escena es una representación artística. Los tamaños, distancias y velocidades están ajustados de forma independiente para facilitar la exploración. Las órbitas son circulares con inclinaciones aproximadas. No es una efeméride ni una simulación gravitacional. Los datos del catálogo son aproximados.

## Texturas

Texturas de **Solar System Scope**, distribuidas bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Fuente y detalles de sus mapas en [Solar System Scope Textures](https://www.solarsystemscope.com/textures/). Las imágenes originales se conservan en `public/textures/` y se copian a `dist/textures/`. La escena las aplica como materiales y mapas de superficie. Las texturas contienen interpretaciones artísticas en zonas sin datos.

## Pruebas

`npm test` comprueba el catálogo, las órbitas y la interpolación de cámara. `npm run build` comprueba TypeScript y genera los archivos de producción. La visualización requiere un navegador con WebGL 2.
