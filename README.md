# House Price Prediction AI

This repository contains a full-stack Machine Learning web application built for predicting house prices based on property features. It serves a pre-trained Scikit-Learn Linear Regression model through a modern, responsive web interface.

## 🚀 Features
- **Machine Learning Model**: Uses a Linear Regression model trained on housing data to predict property prices.
- **FastAPI Backend**: A lightweight and fast Python web server that exposes the model via a `/predict` REST API endpoint.
- **Modern UI**: A premium, glassmorphism-styled frontend built with HTML, CSS, and vanilla JavaScript (Fetch API).
- **Asynchronous Processing**: seamless user experience without page reloads.

## 📁 Project Structure
```text
/
├── housing_data.csv               # Original dataset used for training
├── house_price_prediction.ipynb   # Jupyter Notebook containing EDA and Model Training
├── linear_regression_model.pkl    # The saved (pickled) trained ML model
├── requirements.txt               # Python dependencies
├── main.py                        # FastAPI backend application
├── .gitignore                     # Git ignore rules
└── static/                        # Frontend UI assets
    ├── index.html
    ├── style.css
    └── script.js
```

## 🛠️ Local Installation & Usage

1. **Clone the repository** (if applicable):
   ```bash
   git clone <your-repository-url>
   cd "House price prediction"
   ```

2. **Install the dependencies**:
   Ensure you have Python installed. Then, install the required packages using pip:
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the FastAPI server**:
   Start the backend server using Uvicorn:
   ```bash
   uvicorn main:app --reload
   ```

4. **Access the Web App**:
   Open your browser and navigate to:
   [http://localhost:8000](http://localhost:8000)

## 🌐 Deployment
This application is designed to be easily deployed on cloud platforms such as **Render**, **Railway**, or **Hugging Face Spaces**. 
For platforms like Render/Railway, simply connect your GitHub repository, and they will automatically detect the `requirements.txt` and `main.py`. The start command to use in production is usually:
```bash
uvicorn main:app --host 0.0.0.0 --port 10000
```

## 👨‍💻 Developer
**Arup Mishra**    *(Update this line with your actual details if needed)*

---
*Developed as a Capstone Application.*
