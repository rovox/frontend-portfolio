---
title: "Berka Bank Case — End-to-end MLOps Pipeline"
description: "MLOps module final project: a client-scoring model for credit card assignment, versioned with DVC, tracked in MLflow and served through FastAPI in Docker."
technologies: ["Python", "scikit-learn", "DVC", "MLflow", "FastAPI", "Docker"]
githubUrl: "https://github.com/Isma9000/caso_berka_project"
category: "data"
order: 6.2
tags: ["data"]
year: "2026"
context: "Team final project of Module V, MLOps and Model Deployment, Data Science Diploma (UMSS). Data: the PKDD'99 Czech bank dataset (Berka), condensed into a 5,369-row mining table."
problem: "Classify bank clients as good or bad candidates for a credit card, and take that model from notebook to a reproducible, served product."
result:
  value: "F1 0.97"
  label: "Random Forest on the test set (ROC-AUC 0.998), against F1 0.88 for logistic regression."
contributions:
  - "DVC pipeline (preprocess → train) so every model can be rebuilt from versioned data."
  - "MLflow tracking with nested runs and a Model Registry stage for the chosen model."
  - "FastAPI + Pydantic prediction API in Docker, with pytest tests and Ruff linting."
challenge: "The target label is built from heuristic rules (income, activity, balance and no defaults), so the very high scores mostly reflect those rules. The project states this limit openly instead of presenting the metrics as real-world performance."
---
