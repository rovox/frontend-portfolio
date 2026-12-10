---
title: "Trufi App — Demanda esperada de consultas por zona H3"
description: "Monografía del diplomado: consultas esperadas de Trufi App por hexágono H3 en el eje metropolitano de Cochabamba, para priorizar dónde mapear rutas."
technologies: ["Python", "GeoPandas", "h3-py", "PySAL", "statsmodels", "scikit-learn"]
category: "data"
order: 6
tags: ["data"]
role: "Monografía individual"
year: "2026"
context: "Monografía final del Diplomado en Ciencia de Datos (UMSS), defendida en octubre de 2026. Datos: 1,93 millones de consultas de Trufi App (2022–2024), población de Kontur y un GTFS de 141 líneas, sobre 1.381 zonas H3 pobladas."
problem: "Trufi Association mapea rutas con voluntarios y necesita saber dónde la demanda es mayor y está menos cubierta. El conteo bruto de consultas no lo responde, porque depende de la población y de dónde ya se usa la app."
result:
  value: "−50 %"
  label: "Error (deviance de Poisson) frente a la tasa global en 352 zonas no vistas; Spearman 0,88. Las 20 zonas prioritarias concentran el 79,7 % de la demanda sin resolver."
contributions:
  - "Proceso CRISP-DM desde los registros de consultas y la grilla de población hasta las zonas H3."
  - "Siete técnicas comparadas: tasas base, GLM Poisson y binomial negativa, y gradient boosting Poisson."
  - "Ranking de prioridad que cruza la demanda esperada con la cobertura de rutas existente."
challenge: "Los conteos tenían fuerte sobredispersión y autocorrelación espacial (I de Moran 0,72), así que una validación cruzada aleatoria filtraría información de los vecinos. Usé validación cruzada por bloques espaciales con el 20 % de los bloques reservado desde el inicio y elegí el modelo con una regla 1-SE fijada antes de ver resultados."
---
