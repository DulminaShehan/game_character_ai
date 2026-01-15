🚀 Project Features

Upload human photo

Detect body pose

Convert photo to game character style

Suggest best pose (hero, action, casual)

Save final AI image

🧠 Technologies Used

Python

FastAPI

MediaPipe (Pose Detection)

Stable Diffusion (Image to Game Character)

OpenCV

React / HTML / CSS (Frontend)

game_character_ai/
│
├── backend/
│   ├── main.py
│   ├── pose_detect.py
│   ├── game_style.py
│   ├── pose_logic.py
│   ├── requirements.txt
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│
├── uploads/
├── outputs/
│   ├── pose_results/
│   ├── game_characters/
│
├── models/
├── venv/
└── README.md
⚙️ Setup Instructions
1. Clone Project
git clone <your-github-repo-link>
cd game_character_ai

2. Create Virtual Environment
python -m venv venv
venv\Scripts\activate   # Windows
source venv/bin/activate  # Linux/Mac

3. Install Dependencies
pip install -r backend/requirements.txt

▶️ Run Backend
cd backend
uvicorn main:app --reload


Open in browser:

http://127.0.0.1:8000/docs


Upload image and test API.

🧪 AI Pipeline

Upload image

Detect pose using MediaPipe

Convert image to game character using Stable Diffusion

Suggest best pose

Save final image

🎯 Project Goal

Build an AI system that:

Turns humans into game characters

Adds intelligent pose suggestions

Works as a web app

🔮 Future Plans

Video pose animation

Multiple game styles

Mobile app version

Custom trained models

👨‍💻 Author

Created by: Dulmina Shehan
Country: Sri Lanka 🇱🇰
Project Type: AI + Computer Vision

