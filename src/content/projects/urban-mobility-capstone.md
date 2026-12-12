---
title: "Trufi App — Expected Route-query Demand per H3 Zone"
description: "Diploma monograph: expected Trufi App queries per H3 hexagon in metropolitan Cochabamba, used to rank where volunteers should map transit routes next."
technologies: ["Python", "GeoPandas", "h3-py", "PySAL", "statsmodels", "scikit-learn"]
category: "data"
order: 2
featured: true
tags: ["data"]
preview: /previews/trufi-red.webp
previewCaption: "Exploratory analysis: GTFS network and route queries aggregated by H3 area."
gallery: [{"src": "/previews/trufi-tiempo.webp", "caption": "Time profile of route queries."}, {"src": "/previews/trufi-evaluacion.webp", "caption": "Observed versus estimated queries in the held-out areas."}, {"src": "/previews/trufi-prioridades.webp", "caption": "Final map of priority areas for field review."}]
role: "Individual monograph"
year: "2026"
context: "Final monograph of the Data Science Diploma (UMSS), defended in October 2026. Data: 1.93 million Trufi App queries (2022–2024), Kontur population and a GTFS of 141 lines, over 1,381 populated H3 zones."
problem: "Trufi Association maps routes with volunteers and needs to know where demand is highest and least covered. Raw query counts do not answer that, because they depend on population and on where the app is already used."
result:
  value: "−50%"
  label: "Lower error than the citywide-rate baseline across 352 held-out areas. The study delivered a map and a list of 20 areas to check in the field."
contributions:
  - "CRISP-DM process from query logs and population grids to H3 zones."
  - "Seven techniques compared: rate baselines, Poisson and negative binomial GLMs, and Poisson gradient boosting."
  - "Priority ranking that crosses expected demand with existing route coverage."
challenge: "Exploration found a seven-week gap and strong spatial autocorrelation. I held out 352 areas in spatial blocks. The neighbouring-area rate was competitive and explainable, although it underestimated query volume near major activity centres."
---
