# Atelier Vanden

[**Abrir el estudio interactivo**](https://atelier-vanden-studio.netlify.app/) · [Proyectos y materiales](src/data/studioData.ts) · [Planificador](src/utils/projectPlanning.ts)

¿Cómo se vería el mismo espacio con nogal natural en lugar de microcemento? Atelier Vanden es un estudio ficticio de interiorismo donde puedes comparar acabados, armar un tablero con tu propia foto y calcular un primer rango de tiempo y costo.

![Interior de referencia del portafolio de Atelier Vanden](public/images/residence-light.jpg)

## Un recorrido de dos minutos

1. **Elige un espacio.** Filtra el portafolio por vivienda u oficina, abre un proyecto y guarda uno que quieras comparar. La ficha incluye fotografías, paleta y un dossier que puedes imprimir o guardar como PDF.
2. **Compara dos acabados.** Elige cal mineral y nogal en el [comparador](src/components/BeforeAfterSlider.tsx). Mueve la división con las flechas del teclado y luego intercambia los lados. Ambas mitades comparten la misma [escena](src/components/MaterialScene.tsx).
3. **Trae tu propia foto.** En el [tablero](src/components/WallSimulator.tsx), carga un JPG, PNG o WebP de hasta 8 MB y 40 megapíxeles. Añade referencias de mobiliario, muévelas y deja anotaciones.
4. **Cambia el alcance.** En el [planificador](src/components/EstimatorWizard.tsx), conserva la misma superficie y pasa de renovar el ambiente a transformar la distribución. Observa cómo cambian el presupuesto estimado y el calendario.

## De metros cuadrados a semanas

El cálculo está separado de la interfaz. Para 100 m², el modelo de ejemplo propone entre **8 y 12 semanas** si se conserva la distribución y entre **12 y 16 semanas** para una transformación completa. Las [pruebas](scripts/project-planning.test.mjs) cubren los límites de superficie, los rangos y la selección de días laborables al cambiar de año.

Puedes descargar un resumen con el alcance elegido. Las fechas son preferencias ilustrativas. La demo no envía datos, consulta agendas ni reserva citas.

## Qué se guarda

Los [favoritos](src/hooks/useSavedProjects.ts) permanecen en el navegador. Las fotos que subes al tablero desaparecen al recargar y los datos del formulario se mantienen en memoria mientras el diálogo está abierto.

El estudio y su portafolio son conceptuales. El comparador muestra variantes de una escena de referencia. Los muebles del tablero se usan como guía visual sin escala física. [Créditos de las imágenes](public/images/credits.json).

## Desarrollo

Next.js, React, Tailwind CSS y Framer Motion. La interfaz respeta la preferencia de movimiento reducido. Los [diálogos](src/components/ui/Modal.tsx) gestionan el foco y permiten volver al control anterior con Escape.

Usa Node.js 24 para ejecutar directamente las pruebas en TypeScript.

```sh
npm ci
npm run dev
```

Para revisar los cálculos, el código, las imágenes y la compilación, ejecuta los siguientes comandos. La verificación de recursos requiere conexión y escribe `artifacts/asset-check.json`.

```sh
npm test
npm run lint
npm run check:assets
npm run build
```

<details>
<summary>English overview</summary>

[Visit the interactive studio](https://atelier-vanden-studio.netlify.app/) to compare two finishes in the same room, build a mood board with your own photograph and explore how scope affects an estimated schedule. The projects and estimates are illustrative. Uploaded photos stay in memory, favorites are stored locally and the contact form only prepares a downloadable summary.

</details>
