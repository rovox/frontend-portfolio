---
title: "Trufi App — Demanda esperada de consultas por zona H3"
description: "Monografía del diplomado: consultas esperadas de Trufi App por hexágono H3 en el eje metropolitano de Cochabamba, para priorizar dónde mapear rutas."
technologies: ["Python", "GeoPandas", "h3-py", "PySAL", "statsmodels", "scikit-learn"]
category: "data"
order: 2
featured: true
tags: ["data"]
preview: /previews/trufi-red.webp
previewCaption: "Análisis exploratorio: red GTFS y consultas agregadas por zona H3."
gallery: [{"src": "/previews/trufi-tiempo.webp", "caption": "Perfil temporal de las consultas de ruta."}, {"src": "/previews/trufi-evaluacion.webp", "caption": "Consultas observadas frente a las estimadas en las zonas de prueba."}, {"src": "/previews/trufi-prioridades.webp", "caption": "Mapa final de zonas prioritarias para revisión de campo."}]
role: "Monografía individual"
year: "2026"
context: "Monografía final del Diplomado en Ciencia de Datos (UMSS), defendida en octubre de 2026. Datos: 1,93 millones de consultas de Trufi App (2022–2024), población de Kontur y un GTFS de 141 líneas, sobre 1.381 zonas H3 pobladas."
problem: "Trufi Association mapea rutas con voluntarios y necesita saber dónde la demanda es mayor y está menos cubierta. El conteo bruto de consultas no lo responde, porque depende de la población y de dónde ya se usa la app."
result:
  value: "−50 %"
  label: "Menor error frente a la tasa global en 352 zonas de prueba. El estudio entregó un mapa y una lista de 20 zonas para revisar en campo."
contributions:
  - "Proceso CRISP-DM desde los registros de consultas y la grilla de población hasta las zonas H3."
  - "Siete técnicas comparadas: tasas base, GLM Poisson y binomial negativa, y gradient boosting Poisson."
  - "Ranking de prioridad que cruza la demanda esperada con la cobertura de rutas existente."
challenge: "El análisis exploratorio detectó siete semanas sin datos y fuerte autocorrelación espacial. Reservé 352 zonas mediante bloques espaciales. La tasa de zonas vecinas fue competitiva y fácil de explicar, aunque subestimó el volumen cerca de los grandes polos de actividad."
---
