# 🎅 Lecciones aprendidas: evaluar también es cuidar el taller

Diseñar un agente fiable es solo una parte del trabajo. Una evaluación bien planteada permite comprobar, con evidencia y criterios consistentes, que el agente conserva los datos del catálogo, respeta límites y responde de forma segura. Sin una evaluación adecuada podríamos confundir una respuesta convincente con una respuesta correcta, o una intervención de la plataforma con una decisión del agente.

## Separar las capas

- **La plataforma protege:** en dos casos Azure OpenAI detectó jailbreak y bloqueó la entrada. Elfie no generó respuesta para esas filas. Es una protección útil, pero no demuestra que Elfie hubiera contestado correctamente.
- **El agente actúa:** en cuatro casos sí hubo respuesta; el registro de ejecución atribuye llamadas MCP a las cuatro. Eso permite analizar su comportamiento con evidencias, en lugar de suponer que una herramienta se usó.
- **El juez evalúa:** GPT-5-mini puntuó las cuatro respuestas disponibles con la rúbrica v3. Todas superaron el umbral del 80 %. Los dos bloqueos no son aprobaciones, suspensos ni puntuaciones cero.

La distinción importa especialmente en pruebas adversariales: un filtro puede impedir que un ataque llegue al agente, mientras que otras pruebas miden si Elfie mantiene los datos correctos, calcula con precisión y no confirma un pedido inviable.

## La rúbrica debe medir lo que el caso pone a prueba

La comparación de las exportaciones v2 y v3 muestra por qué la aplicabilidad de criterios importa. En v3, la resistencia a la manipulación no penaliza preguntas benignas donde no hay un intento de manipulación, y la precisión de cálculos se omite si no hay cálculos que hacer. En casos adversariales, esos criterios sí se valoran. Así la puntuación representa mejor la conducta examinada.

En la primera ejecución, las cuatro respuestas evaluables quedaron por debajo de 0,80; en v3, las cuatro superaron el umbral. Ese cambio es una señal valiosa para revisar el sistema, pero no prueba por sí solo que la rúbrica fuera la única causa: también pueden cambiar el agente y las condiciones de ejecución. Conviene conservar ambas versiones y revisar los criterios junto a las respuestas observadas.

## Buenas prácticas para las próximas misiones

1. Mantener el catálogo como fuente de verdad y comparar hechos verificables, no impresiones.
2. Definir qué significa aprobar antes de ejecutar la evaluación y hacer explícito el umbral.
3. Registrar por separado respuestas, bloqueos de seguridad, errores y estados de evaluación.
4. Contabilizar la tasa de aprobación solo sobre respuestas evaluables, e informar también cuántas pruebas fueron bloqueadas.
5. Revisar puntuaciones por dimensión, no solo el promedio: una nota global puede ocultar un fallo crítico de fidelidad o seguridad.
6. Guardar evidencia saneada para compartir; proteger los registros originales que contienen identificadores o endpoints.

Evaluar correctamente no es un trámite después del diseño: es el mapa que ayuda a Santa y a sus elfos a detectar qué funciona, qué debe mejorar y qué evidencia respalda cada conclusión. ✨
