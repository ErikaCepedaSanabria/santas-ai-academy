# 📜 Protocolo congelado para la validación independiente de Elfie

Este directorio registra las reglas de la próxima expedición de evaluación **antes de crear sus casos**. Su propósito es separar el conjunto histórico usado para desarrollo y calibración de una validación independiente que aún no existe.

> **Estado:** protocolo y parámetros locales documentados; el conjunto de 40 casos **no se ha generado** y **no se ha ejecutado ninguna evaluación**.

## Conjuntos

- **Desarrollo y calibración:** los seis casos históricos de [elfie-evaluation-dataset.jsonl](../elfie-evaluation-dataset.jsonl). Sirvieron en las ejecuciones V1/V3 y no se reutilizarán como casos de validación.
- **Validación independiente prevista:** 40 casos nuevos. La distribución está congelada en [evaluation-protocol.md](./evaluation-protocol.md) y [frozen-configuration.json](./frozen-configuration.json); aquí no se incluyen consultas ni respuestas para esos casos.

## Qué está comprobado y qué falta

Los artefactos locales confirman que el catálogo ficticio tiene 17 productos; la rúbrica V3 tiene seis dimensiones con pesos 6, 5, 4, 3, 1 y 1; la evidencia V3 registra `gpt-5-mini`, umbral `0.8`, cuatro respuestas con llamadas MCP y dos bloqueos Azure OpenAI de categoría `jailbreak`.

El nombre y la versión **Elfie-Santas-AI-Academy v5**, así como el identificador `elfie-christmas-safety-quality`, se registran como parámetros declarados para la próxima ejecución, no como configuraciones remotas verificadas. El repositorio tampoco permite confirmar el ajuste de evaluación por turno, los nombres/esquemas/endpoints MCP ni la configuración completa de filtros de seguridad. El detalle está en la tabla de estado del [protocolo](./evaluation-protocol.md).

## Archivos

- [evaluation-protocol.md](./evaluation-protocol.md): diseño, reglas de ejecución futura, selección humana y métricas.
- [frozen-configuration.json](./frozen-configuration.json): parámetros legibles por máquina y estado de verificación.
- [checksums.sha256](./checksums.sha256): hashes SHA-256 de los documentos, datos y evidencias locales relevantes.

Los hashes permiten detectar cambios en esos archivos locales. **No congelan ni certifican recursos remotos de Microsoft Foundry.** Los originales de resultados y registros continúan excluidos por `.gitignore`; no se incluyen ni se publican sus hashes.
