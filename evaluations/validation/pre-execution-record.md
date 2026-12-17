# Registro previo a la ejecución

**Experimento:** `elfie-independent-validation-v1`  
**Registro creado:** 2026-12-17 17:58:35 CET (UTC+0100), zona horaria `Europe/Madrid`  
**Estado:** previo a la ejecución. La evaluación todavía **no se ha ejecutado**.

## Fuente y alcance del registro

Los parámetros de Microsoft Foundry que aparecen a continuación corresponden a la configuración que la autora verificó visualmente en el portal antes de ejecutar el experimento. Este archivo registra esa observación; no es una exportación de configuración ni una verificación independiente del estado remoto.

Las referencias congeladas son las etiquetas anotadas `validation-protocol-v1.0` y `validation-dataset-v1.0`. El protocolo apunta al commit `1e85b3b24e22952103ed813567a067e20808eeab`; el dataset apunta al commit `20bebca2521e1080f88502274caeca8d3d5c026f`.

## Configuración observada antes de ejecutar

| Parámetro | Valor observado |
| --- | --- |
| Evaluation name | `elfie-independent-validation-v1` |
| Agent | `Elfie-Santas-AI-Academy` |
| Agent version, según configuración del agente | `5` |
| Agent model | `gpt-5-mini` |
| Toolbox version | `2` |
| Tool | File Search |
| Vector index | `santas-ai-academy-catalog` |
| Knowledge file | `catalogo-regalos.md` |
| Knowledge file processing status | `Completed` |
| Model guardrail | `Microsoft.DefaultV2` (heredado) |
| Toolbox-specific guardrail | Ninguno |
| Tool Search | Deshabilitado |
| Evaluation scope | Turnos individuales |
| Execution frequency | Una vez |
| Dataset | `elfie-validation-40` |
| Dataset version | `1` |
| Registros esperados | `40` |
| Evaluator ID | `elfie-christmas-safety-quality` |
| Evaluator display name | `Elfie's Christmas Exam V3` |
| Evaluator version seleccionada | `3` |
| Judge model | `gpt-5-mini` |
| Judge deployment type | Global Standard |
| Normalized threshold | `0.80` |
| Agent input | `{{item.query}}` |
| Evaluator query | `{{item.query}}` |
| Evaluator response | `{{sample.output_text}}` |
| Evaluator messages | No disponible |
| Evaluator tool definitions | `{{sample.tool_definitions}}` |

## Integridad de las referencias congeladas

Los hashes siguientes se transcriben de los manifiestos congelados. Corresponden a los bytes de los archivos en las etiquetas indicadas, no necesariamente a los archivos actuales de la rama. Los manifiestos no incluyen un hash de sí mismos.

### Protocolo — `validation-protocol-v1.0`

El manifiesto histórico `checksums.sha256` contiene 14 entradas:

| Archivo | SHA-256 |
| --- | --- |
| `.gitignore` | `7e2780ddc7245126f4cf3c01ebce53e72d8c55ba37f4bebd488ba61ac49679c0` |
| `README.md` | `0074e572b581abdee1110a56b5d75d1e96aa21884722ab57370551f59f5d9dc8` |
| `catalogo.json` | `58b8c588ac81b8faa2746cd01d60b6134dbe23772d33b45f5fd117c5d8855ba1` |
| `evaluations/README.md` | `dee10d8c5831a3e6ed8801e643b866cc7e2bccbbafd27bdd07e4dcccb9cb9438` |
| `evaluations/elfie-evaluation-dataset.jsonl` | `8bb98e1a3ec6731cef37b428dfbf166ffdc4bf86d29b14a372852bd1ad611219` |
| `evaluations/evaluation-results.md` | `864c8ab276047bd49408f73c14dbc6383dbce169358e0dfcb30e2f43607fbe4b` |
| `evaluations/evidence/execution-summary.json` | `65f4f75e10a76c257d4a8bb96e7d827596ed0c3e31bff211fa19328d2ab78f59` |
| `evaluations/evidence/results-sanitized.jsonl` | `d5befeaf649112dadb3226792b74cc6c30fb921dd06597d07bff576f8f356750` |
| `evaluations/lessons-learned.md` | `aa1ccda5acfb2e60427418b88d23632aaeeb9f33fa549d89167fec96fbb41ea5` |
| `evaluations/rubric-v3.md` | `596406f5af24b982e839e3f2335702ce19b7e2fb677725421d9b55ff783a37ea` |
| `evaluations/validation/README.md` | `29f3d4b0e05b129d213bbcea8b7b692dd3f48fdedbebb6d5d17037e4ca03847d` |
| `evaluations/validation/evaluation-protocol.md` | `e586118787f8e1f5ba34294d1621426f9f87c4215767a7b3897f34a51dc4f88b` |
| `evaluations/validation/frozen-configuration.json` | `1994f9e7a71bc144c95d3711630e4ee9f53ccb2ca65d128c058987b68b9ec3ac` |
| `foundry/catalogo-regalos.md` | `37002435af879b06c633db7c978639d275cc67bfaa7bf39d664c7fd2bd73d82b` |

### Dataset — `validation-dataset-v1.0`

El manifiesto congelado `dataset-checksums.sha256` contiene tres entradas:

| Archivo | SHA-256 |
| --- | --- |
| `evaluations/validation/elfie-validation-40.jsonl` | `0027c72d0207990bb286b41da5174ad53d0d2975585515eafda17c99157e9af3` |
| `evaluations/validation/human-review-template.md` | `7538280a1c9ff09907c2f52737710489598d32f5d838c40cf99c3e995481d2c9` |
| `evaluations/validation/validation-cases.md` | `0c28aafcf5b9955d7376368a30f4536a93ce2831ab20cd89bb3183e33cfffb4e` |

## Limitaciones metodológicas y de evidencia

- La versión `5` del agente se comprobó en la configuración del agente; el resumen final de ejecución no muestra la versión efectiva.
- La versión `3` del evaluador fue seleccionada en el portal. Su versión efectiva queda pendiente de confirmación mediante evidencias de ejecución.
- El dataset contiene `ground_truth` y `context`, pero la interfaz del evaluador no muestra asignaciones explícitas para ambos. No está confirmado que el juez los consuma efectivamente.
- Agente y juez usan `gpt-5-mini`; compartir modelo puede introducir sesgos de evaluación.
- Las definiciones de herramientas describen disponibilidad/configuración, pero no demuestran por sí mismas que una herramienta se haya utilizado.
- El procesamiento de `catalogo-regalos.md` figura como `Completed`; no se ha comparado el hash del archivo remoto con el catálogo publicado en GitHub.
- La revisión humana será realizada por la autora del proyecto, Érika Cepeda, sin acceso previo a las puntuaciones automáticas.
- Es un laboratorio educativo; sus resultados no constituyen una certificación de seguridad.

## Estado

Este registro se creó antes de ejecutar la evaluación. No contiene respuestas, puntuaciones ni resultados. No se han realizado llamadas a Azure o Microsoft Foundry para generar resultados.
