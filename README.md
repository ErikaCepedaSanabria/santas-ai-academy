# Santa's AI Academy

Una aplicación web educativa con temática navideña. Acompaña a Elfie, una elfa digital, en tres misiones para ayudar a Papá Noel.

## Cómo ejecutar

1. Descarga o descomprime la carpeta del proyecto.
2. Para utilizar el catálogo de la misión 2, abre una terminal en la carpeta del proyecto y ejecuta `python3 -m http.server 8000`.
3. Abre `http://localhost:8000` en el navegador. (En Windows también puedes usar `python -m http.server 8000`.)
4. Pulsa **Descubrir las misiones** y abre la misión 1 o la 2. La misión 3 sigue siendo una vista previa.

El servidor es el módulo incluido con Python; no hace falta instalar paquetes. No se utilizan claves API, servicios externos ni servicios de pago. La aplicación carga sus archivos desde tu propio equipo. Si abres `index.html` directamente con `file://`, la misión 1 funciona, pero el navegador bloquea `fetch` del catálogo JSON por seguridad; la misión 2 muestra instrucciones para iniciar el servidor local.

## Archivos

- `index.html`: estructura de la página, bienvenida, Elfie y las tres misiones.
- `styles.css`: paleta, ilustración provisional hecha con CSS y diseño adaptable.
- `script.js`: reglas de las misiones 1 y 2, persistencia local y apertura de las vistas previas.
- `catalogo.json`: catálogo ficticio del taller con identificadores, categorías, precios, existencias y alternativas.
- `README.md`: estas instrucciones.

## Misión 1: La carta perdida

Abre la primera misión, escribe una carta o selecciona uno de los tres ejemplos y pulsa **Pedir ayuda a Elfie**. La simulación busca palabras clave en un catálogo local: bicicletas, libros, muñecas, videojuegos, patines y peluches. Muestra los tipos de regalo que reconoce y los nombres que no consigue identificar con seguridad. Si no reconoce ningún regalo, pide más pistas.

Después de analizar al menos una carta puedes pulsar **Completar misión**. El progreso cambia a 1/3 y se guarda en el `localStorage` del navegador. **Reiniciar progreso** borra ese dato y vuelve a 0/3.

### Limitaciones de la simulación

La misión utiliza coincidencias de palabras y reglas sencillas en JavaScript; no utiliza un modelo de IA ni envía la carta a ningún servicio. No entiende el contexto, las negaciones, las faltas de ortografía ni todos los sinónimos, y puede confundir una palabra conocida que aparezca en otro sentido. La lista de regalos que no reconoce es orientativa, no una interpretación completa de la carta. La explicación educativa de la misión amplía esta diferencia.

La misión 3 sigue siendo una vista previa sin implementar. La etiqueta de Microsoft Foundry solo describe la idea de la misión: esta aplicación no se conecta a Foundry ni a API o servicios de pago.

## Cómo reproducir la misión

### Misión 1: La carta perdida

Escribe una carta o selecciona uno de los tres ejemplos y pulsa **Pedir ayuda a Elfie**. La simulación busca palabras clave en un catálogo local: bicicletas, libros, muñecas, videojuegos, patines y peluches. Muestra los tipos reconocidos y los regalos que no consigue identificar con seguridad. Si no reconoce ninguno, pide más pistas.

Esta misión utiliza coincidencias de palabras y reglas sencillas; no entiende el contexto, las negaciones ni todos los sinónimos. No utiliza un modelo de IA ni envía la carta a ningún servicio.

### Misión 2: El taller inteligente

Abre la misión mientras ejecutas el servidor local. Selecciona uno o varios productos, establece el presupuesto máximo y pulsa **Consultar al taller**. Elfie calcula el coste con los precios del JSON, comprueba el stock y el presupuesto, y presenta productos disponibles, agotados y alternativas más económicas que estén en stock y estén vinculadas en el catálogo.

Los botones de escenario rellenan la selección para probar las reglas:

- **Compra válida:** libro de cuentos y puzzle de estrellas; total **32,49 €**, presupuesto **40 €**, ambos disponibles.
- **Presupuesto insuficiente:** bicicleta y set de construcción; total **124,89 €**, presupuesto **100 €**. El taller muestra la diferencia y alternativas más económicas definidas para esos regalos.
- **Producto agotado:** patines lavanda; precio **54,90 €**, presupuesto **80 €**, stock cero. Se ofrece el patinete rosa, si sigue disponible en los datos locales.

Los productos, precios, existencias y alternativas de [`catalogo.json`](./catalogo.json) son **completamente ficticios y simulados**. No son ofertas ni inventario real. Las reglas no crean productos, valores ni alternativas: solo leen el catálogo fijo y comparan los datos seleccionados.

Una consulta válida (todos los productos con stock y total dentro del presupuesto) habilita **Completar misión**. El progreso suma las misiones 1 y 2 completadas y se guarda en `localStorage`; cuando ambas se completan, muestra **2/3**. **Reiniciar progreso** borra el estado guardado de las dos misiones implementadas.

La misión enseña automatización determinista con datos estructurados y condiciones explícitas. Un agente de IA puede decidir si llama a herramientas y utilizar sus resultados, pero esta misión no incluye ningún modelo ni agente.
