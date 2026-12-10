---
title: "Detección de fraude con tarjeta — MLP vs CNN 1D"
description: "Trabajo final del módulo de Deep Learning: dos redes neuronales comparadas sobre 284.807 transacciones, de las que solo el 0,17 % son fraude."
technologies: ["Python", "Keras 3", "PyTorch", "scikit-learn", "pandas"]
category: "data"
order: 6.1
tags: ["data"]
year: "2026"
context: "Trabajo final del módulo de Deep Learning, Diplomado en Ciencia de Datos (UMSS). Dataset público de tarjetas europeas, septiembre de 2013: variables V1–V28 (PCA), Time y Amount."
problem: "Detectar transacciones fraudulentas cuando solo 492 de 284.807 (0,17 %) lo son, de modo que la exactitud no sirve y cada fraude no detectado cuesta dinero."
result:
  value: "F1 0,73"
  label: "MLP en el conjunto de prueba (PR-AUC 0,69, recall 0,74), frente a F1 0,49 de la CNN 1D."
contributions:
  - "Partición estratificada entrenamiento / validación / prueba y escalado ajustado solo con entrenamiento."
  - "MLP (64-32-16 con BatchNorm y Dropout) y CNN 1D entrenadas con parada temprana según la PR-AUC de validación."
  - "Umbral de decisión elegido con la curva precisión-recall en lugar del 0,5 por defecto."
challenge: "Desbalance extremo de clases. Se abordó con pesos de clase, PR-AUC y F1 como métricas objetivo y un umbral ajustado. La comparación también mostró por qué la CNN queda atrás: las variables PCA no tienen un orden espacial que las convoluciones puedan aprovechar."
---
