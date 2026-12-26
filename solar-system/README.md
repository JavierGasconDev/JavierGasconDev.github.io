# Solar System Explorer · TECH 03

Demo estática del portfolio. Abre `index.html` desde el sitio publicado o desde un servidor HTTP local. No requiere compilación, paquetes ni servicios externos.

## Controles

- Arrastra la vista para cambiar la orientación. Usa la rueda o los botones + y − para ajustar el zoom.
- Selecciona un objeto en la escena o en el catálogo. «Centrar objeto» acerca la cámara al seleccionado.
- Pausa la simulación, cambia la velocidad y activa o desactiva órbitas y nombres.
- Con la vista enfocada, las flechas giran la cámara, + y − cambian el zoom y Espacio pausa o reanuda.
- El selector ES / EN cambia el idioma y comparte la preferencia del portfolio.

## Implementación

JavaScript y Canvas 2D con proyección ortográfica de coordenadas orbitales tridimensionales. Las superficies se generan mediante ruido procedural y se rasterizan en esferas iluminadas. Los fotogramas de las esferas se reutilizan para reducir el coste de renderizado.

La escena es una representación artística. Las distancias, los radios y las velocidades están ajustados de forma independiente para mantener visibles los planetas. Las órbitas son circulares y coplanares. No es una efeméride ni un simulador gravitacional. Los datos del catálogo son valores físicos aproximados.

## Pruebas

Con Node.js 18 o posterior, ejecuta `node solar-system/tests/logic.cjs` desde la raíz del portfolio. Las pruebas ejercitan la lógica y los controles con un DOM y un contexto Canvas simulados. La apariencia visual requiere revisión en un navegador real.
