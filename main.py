from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
import pickle
import pandas as pd
import os

app = FastAPI(title="House Price Prediction API")

# Enable CORS for frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the Scikit-Learn Model
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
model_path = os.path.join(BASE_DIR, 'linear_regression_model.pkl')

try:
    with open(model_path, 'rb') as f:
        model = pickle.load(f)
    print("Model loaded successfully.")
except Exception as e:
    print(f"Error loading model: {e}")
    model = None

# Define the expected input payload
class PredictionRequest(BaseModel):
    GrLivArea: float
    BedroomAbvGr: int
    FullBath: int
    YearBuilt: int

@app.post("/predict")
def predict_price(request: PredictionRequest):
    if model is None:
        return {"error": "Model not loaded properly."}
    
    # Format the input data into a Pandas DataFrame
    # This ensures the feature names match the ones used during model training
    data = {
        "GrLivArea": [request.GrLivArea],
        "BedroomAbvGr": [request.BedroomAbvGr],
        "FullBath": [request.FullBath],
        "YearBuilt": [request.YearBuilt]
    }
    df = pd.DataFrame(data)
    
    # Make the prediction
    prediction = model.predict(df)
    
    # Return the predicted price
    return {"predicted_price": prediction[0]}

# Mount the static directory for the frontend UI
static_dir = os.path.join(BASE_DIR, "static")
if not os.path.exists(static_dir):
    os.makedirs(static_dir)

app.mount("/", StaticFiles(directory=static_dir, html=True), name="static")

if __name__ == "__main__":
    import uvicorn
    # Start the local development server
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
