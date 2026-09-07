# Atelier Vanden

Demo de arquitectura e interiorismo para casas y oficinas. Next.js 16.3.4, React 19, Tailwind CSS 4, Framer Motion y Lucide. Conserva el entorno y las dependencias del proyecto original.

## Desarrollo

```sh
npm install
npm run dev
```

Abre la dirección que muestre Next.js. Si ya existe un servidor para este proyecto, reutilízalo.

## Experiencia

- Portada fotográfica con escenas de luz y movimiento que respeta la preferencia de movimiento reducido.
- Presentación del estudio y servicios para vivienda u oficina.
- Portafolio filtrable, galería horizontal opcional y favoritos guardados solamente en el navegador.
- Fichas de proyecto con fotografías, paleta, mobiliario y dossier imprimible. El diálogo de impresión del navegador permite guardar como PDF.
- Explorador de materiales con ajuste de tono y temperatura de luz.
- Tablero de inspiración: fotografías JPG, PNG o WebP de hasta 8 MB, anotaciones y referencias de mobiliario que se pueden mover con ratón, tacto o teclado.
- Comparación conceptual que funciona con un control de rango nativo, teclado y pantalla táctil.
- Proceso interactivo de cinco etapas, preguntas frecuentes y planificador de alcance.
- Solicitud de conversación con fechas futuras, validación y descarga de un resumen.

## Contenido y límites de la demo

Atelier Vanden es la identidad de muestra heredada del proyecto. El portafolio, los datos y las imágenes de Unsplash son referencias conceptuales: no representan obras verificadas del estudio. El comparador usa fotografías diferentes, no un antes/después de una misma obra. El laboratorio aproxima colores sobre la imagen completa; no genera renders ni reconoce superficies. Las piezas de mobiliario son referencias fotográficas sin escala real.

Los valores del planificador son ilustrativos. Antes de presentar una propuesta comercial definitiva, hay que sustituirlos por parámetros del arquitecto y confirmar alcance, impuestos, permisos y calendario.

El formulario **no envía datos ni reserva citas**. No hay servicios externos de correo ni agenda conectados. Sus datos se mantienen en memoria mientras el diálogo está abierto; el resumen se descarga solo al solicitarlo. Las fotografías cargadas permanecen en memoria y desaparecen al recargar. Los favoritos sí se conservan en `localStorage` y se pueden quitar desde el portafolio.

## Verificación

```sh
npm run lint
npm test
npm run check:assets
npm run build
```

Las pruebas del planificador requieren Node.js 24 o una versión que soporte ejecutar TypeScript directamente. Cubren superficies inválidas, coherencia de rangos, fines de semana y cambio de año. Las fechas son preferencias ilustrativas; no validan festivos ni disponibilidad real.

La comprobación de imágenes requiere red y guarda su resultado en `artifacts/asset-check.json`. La compilación y estas pruebas no sustituyen la revisión visual en navegadores y dispositivos.

## Archivos principales

- `src/app/page.tsx`: orden de secciones y coordinación del formulario.
- `src/app/globals.css`: dirección visual y comportamiento adaptable.
- `src/components/ui/Modal.tsx`: diálogos nativos con foco contenido, Escape y restauración del foco.
- `src/components/WallSimulator.tsx`: paleta y tablero de inspiración.
- `src/utils/projectPlanning.ts`: cálculos y fechas del planificador.
- `src/data/studioData.ts`: datos conceptuales del portafolio y referencias.

Para publicar, conectar un servicio de contacto real y reemplazar los datos de muestra por material aprobado por el estudio. Esta entrega mantiene el flujo local de Next.js del repositorio.
