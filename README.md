# 🏥 Medical Insurance Cost Predictor (End-to-End ML App)

A full-stack Machine Learning web application that predicts annual medical insurance charges based on demographic and health indicators. Built to bridge predictive modeling (**Scikit-Learn**) with modern software architecture (**FastAPI + React**).

![Model Comparison](assets/model_comparison.png)

## 📊 Modeling & Experimentation

Trained on the Medical Cost Personal Dataset (`1,338` records) using One-Hot Encoding for categorical features (`sex`, `smoker`, `region`).

| Model                       | R² Score (Test) |   MAE ($)   |  RMSE ($)   | Key Takeaway                                                                          |
| :-------------------------- | :-------------: | :---------: | :---------: | :------------------------------------------------------------------------------------ |
| **Linear Regression**       |    `0.8069`     | `$4,177.05` | `$5,956.34` | Captures global linear trends (`age`, `smoker`), but underfits non-linear spikes.     |
| **Random Forest Regressor** |     `~0.88`     |  `~$2,500`  |  `~$4,500`  | Captures the compounding interaction between **smoking** and **high BMI ($\ge 30$)**. |

### Key Analytical Insights

- **Smoking (`smoker_yes`)** is the strongest single cost driver (+$23,078 baseline impact in linear coefficients).
- **Non-linear Interaction:** Smokers with `BMI >= 30` form a distinct upper cost cluster (`$33,000+`), which tree-based ensemble models capture accurately compared to a rigid hyperplane.

## 🏗️ Architecture

- **Machine Learning (`notebook/`):** Data cleaning, EDA, feature encoding, model benchmarking, and serialization with `joblib`.
- **Backend (`backend/`):** REST API built with **FastAPI**, **Pydantic** input validation, and CORS middleware serving the serialized `RandomForestRegressor`.
- **Frontend (`frontend/`):** Responsive UI built with **React**, **Vite**, and **Tailwind CSS** providing real-time cost estimation and risk level classification.

## 🚀 Local Setup

### 1. Run the FastAPI Backend

```bash
cd backend
python -m venv venv
source venv/Scripts/activate  # On Linux/macOS: source venv/bin/activate
pip install -r requirements.txt
python -m uvicorn main:app --reload
```
