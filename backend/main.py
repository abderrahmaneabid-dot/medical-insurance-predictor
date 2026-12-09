import joblib
import pandas as pd
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

# 1. Initialisation dial l-API
app = FastAPI(title="Medical Insurance Cost Predictor API")

# 2. CORS: Kat-sma7 l React (port 5173) y-hder m3a FastAPI (port 8000) bla ma y-blockih l-browser
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 3. Chargement dial l-modèle o smiyat l-colonnes li sauvegardina f Colab
model = joblib.load("insurance_model.pkl")
model_columns = joblib.load("model_columns.pkl")


# 4. Schema dial l-Input (Pydantic kay-vérifier belli l-utilisateur sift ar9am s7a7)
class PatientInput(BaseModel):
    age: int = Field(..., ge=18, le=100, example=32)
    sex: str = Field(..., example="male")          # "male" aw "female"
    bmi: float = Field(..., ge=10.0, le=65.0, example=27.5)
    children: int = Field(..., ge=0, le=10, example=1)
    smoker: str = Field(..., example="no")         # "yes" aw "no"
    region: str = Field(..., example="southeast")  # "northeast", "northwest", "southeast", "southwest"


@app.get("/")
def health_check():
    return {"status": "API khddama mzyan!"}


@app.post("/predict")
def predict_insurance(patient: PatientInput):
    # N-sawbo dictionnaire khawi fih 0 f ga3 l-colonnes li kay-tsenna l-modèle
    input_dict = {col: 0 for col in model_columns}

    # N-3amro l-ar9am l-mobachira
    input_dict["age"] = patient.age
    input_dict["bmi"] = patient.bmi
    input_dict["children"] = patient.children

    # N-tbe9o nefs l-One-Hot Encoding li derna f Colab
    if patient.sex.lower() == "male" and "sex_male" in input_dict:
        input_dict["sex_male"] = 1

    if patient.smoker.lower() == "yes" and "smoker_yes" in input_dict:
        input_dict["smoker_yes"] = 1

    region_col = f"region_{patient.region.lower()}"
    if region_col in input_dict:
        input_dict[region_col] = 1

    # N-7awlo l DataFrame b nefs tartib l-colonnes dial l-entraînement
    df_input = pd.DataFrame([input_dict])[model_columns]

    # T-tawa9o3
    prediction = float(model.predict(df_input)[0])

    # N-7eddo mostawa l-khatar 3la 7sab l-iktichaf li derna f l-graphe
    if prediction >= 25000:
        risk_level = "High"
    elif prediction >= 12000:
        risk_level = "Moderate"
    else:
        risk_level = "Low"

    return {
        "predicted_charges": round(prediction, 2),
        "currency": "USD",
        "risk_level": risk_level,
    }