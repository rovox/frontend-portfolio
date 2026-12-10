---
title: "Trufi App — Expected Route-query Demand per H3 Zone"
description: "Diploma monograph: expected Trufi App queries per H3 hexagon in metropolitan Cochabamba, used to rank where volunteers should map transit routes next."
technologies: ["Python", "GeoPandas", "h3-py", "PySAL", "statsmodels", "scikit-learn"]
category: "data"
order: 6
tags: ["data"]
role: "Individual monograph"
year: "2026"
context: "Final monograph of the Data Science Diploma (UMSS), defended in October 2026. Data: 1.93 million Trufi App queries (2022–2024), Kontur population and a GTFS of 141 lines, over 1,381 populated H3 zones."
problem: "Trufi Association maps routes with volunteers and needs to know where demand is highest and least covered. Raw query counts do not answer that, because they depend on population and on where the app is already used."
result:
  value: "−50%"
  label: "Error (Poisson deviance) against the global-rate baseline on 352 unseen zones; Spearman 0.88. The top 20 zones hold 79.7% of unresolved demand."
contributions:
  - "CRISP-DM process from query logs and population grids to H3 zones."
  - "Seven techniques compared: rate baselines, Poisson and negative binomial GLMs, and Poisson gradient boosting."
  - "Priority ranking that crosses expected demand with existing route coverage."
challenge: "Counts were heavily overdispersed and spatially autocorrelated (Moran's I 0.72), so random cross-validation would leak neighbours. I used spatial block cross-validation with 20% of blocks held out from the start, and picked the model with a 1-SE rule fixed before seeing results."
---
