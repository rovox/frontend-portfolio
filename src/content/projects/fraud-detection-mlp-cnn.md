---
title: "Credit Card Fraud Detection — MLP vs 1D CNN"
description: "Deep Learning module final project: two neural networks compared on 284,807 card transactions, where only 0.17% are fraud."
technologies: ["Python", "Keras 3", "PyTorch", "scikit-learn", "pandas"]
category: "data"
order: 6.1
tags: ["data"]
year: "2026"
context: "Final project of the Deep Learning module, Data Science Diploma (UMSS). Public European card dataset, September 2013: features V1–V28 (PCA), Time and Amount."
problem: "Detect fraudulent transactions when only 492 of 284,807 (0.17%) are fraud, so accuracy is meaningless and every missed fraud costs money."
result:
  value: "F1 0.73"
  label: "MLP on the test set (PR-AUC 0.69, recall 0.74), against F1 0.49 for the 1D CNN."
contributions:
  - "Stratified train / validation / test split and scaling fitted only on training data."
  - "MLP (64-32-16 with BatchNorm and Dropout) and 1D CNN trained with early stopping on validation PR-AUC."
  - "Decision threshold chosen from the precision-recall curve instead of the default 0.5."
challenge: "Extreme class imbalance. Handled with class weights, PR-AUC and F1 as the target metrics, and a tuned threshold. The comparison also showed why the CNN falls behind: PCA features have no spatial order for convolutions to exploit."
---
