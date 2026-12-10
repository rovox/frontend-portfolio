---
title: "Caso Banco Berka — Pipeline MLOps de punta a punta"
description: "Trabajo final del módulo MLOps: un modelo de calificación de clientes para asignar tarjetas de crédito, versionado con DVC, registrado en MLflow y servido con FastAPI en Docker."
technologies: ["Python", "scikit-learn", "DVC", "MLflow", "FastAPI", "Docker"]
githubUrl: "https://github.com/Isma9000/caso_berka_project"
category: "data"
order: 6.2
tags: ["data"]
year: "2026"
context: "Trabajo final en equipo del Módulo V, MLOps y despliegue de modelos, Diplomado en Ciencia de Datos (UMSS). Datos: el dataset del banco checo PKDD'99 (Berka), resumido en una tabla minable de 5.369 registros."
problem: "Clasificar a los clientes del banco como buenos o malos candidatos a una tarjeta de crédito y llevar ese modelo del notebook a un producto reproducible y servido."
result:
  value: "F1 0,97"
  label: "Random Forest en el conjunto de prueba (ROC-AUC 0,998), frente a F1 0,88 de la regresión logística."
contributions:
  - "Pipeline DVC (preprocesamiento → entrenamiento) para reconstruir cada modelo desde datos versionados."
  - "Tracking en MLflow con ejecuciones anidadas y etapa en el Model Registry para el modelo elegido."
  - "API de predicción con FastAPI + Pydantic en Docker, con pruebas pytest y lint con Ruff."
challenge: "La etiqueta se construye con reglas heurísticas (ingresos, actividad, saldo y sin impagos), así que las métricas tan altas reflejan sobre todo esas reglas. El proyecto declara ese límite en lugar de presentar las cifras como rendimiento real."
---
