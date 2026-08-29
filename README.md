# 🚀 StudySprint AI

A serverless study companion that turns any topic into a personalized study plan, quick-reference notes, and a 5-question knowledge check — then recommends what to review next based on your quiz score.

Built for the **AWS Builder Center Weekend Challenge: Builder Showcase (Aug 28–31, 2026)**.

---

## ✨ What it does

1. Enter a topic, your skill level, and how much time you have.
2. StudySprint generates:
   - 📚 A step-by-step study plan broken into timed stages
   - 📝 Concise key-concept notes
   - 🎯 A 5-question knowledge check
3. After the quiz, it shows your score and a recommendation on what to revisit.

No login, no database, no setup for the user — just enter a topic and go.

---

## 🏗️ Architecture

```text
┌──────────────┐        HTTPS/POST        ┌────────────────┐
│   React UI    │  ───────────────────▶   │  AWS Lambda    │
│ (AWS Amplify) │  ◀───────────────────   │ (Function URL) │
└──────────────┘        JSON response      └────────────────┘
```

- **Frontend:** React + Vite, hosted on **AWS Amplify**
- **Backend:** **AWS Lambda**, exposed via a Lambda **Function URL** (no API Gateway needed — keeps the architecture simple and cost-free)
- **Content generation:** Structured, topic-aware generation logic running inside Lambda

This keeps the stack minimal: two AWS services, no servers to manage, and effectively $0 running cost at this scale (both Lambda and Amplify fall well within AWS's free tier for a project like this).

> **Note:** The backend is architected so that the generation logic in Lambda can be swapped for an **Amazon Bedrock** (Nova Micro) call with no changes to the frontend — this is a planned enhancement once Bedrock account quotas are available.

---

## 🧰 Tech stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite |
| Backend | Python 3.13, AWS Lambda |
| Hosting | AWS Amplify |
| API | Lambda Function URL (CORS-enabled) |

---

## 📁 Project structure

```text
studysprint-ai/
├── backend/
│   ├── lambda_function.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── ...
├── .gitignore
└── README.md
```

---

## ⚙️ Running it locally

### Backend (Lambda)
The backend is deployed as an AWS Lambda function with a Function URL. To adapt `backend/lambda_function.py` for your own AWS account:
1. Create a Lambda function (Python 3.13 runtime).
2. Paste in `lambda_function.py`.
3. Enable a Function URL with CORS configured for your frontend's origin.

### Frontend (React)
```bash
cd frontend
npm install

# create a .env file with your Lambda Function URL:
echo "VITE_API_URL=https://YOUR-LAMBDA-URL.lambda-url.REGION.on.aws" > .env

npm run dev
```
Then open `http://localhost:5173`.

---

## ☁️ AWS services used

- **AWS Lambda** — serverless backend, handles study-plan generation
- **AWS Lambda Function URLs** — direct HTTPS endpoint for the frontend, no API Gateway required
- **AWS Amplify** — frontend hosting and deployment

---

## 🎯 Why this design

The goal was to demonstrate a real, working serverless architecture without unnecessary complexity — no database, no authentication, no orchestration layers. Every part of the stack exists because it's needed:

- Lambda Function URLs instead of API Gateway (simpler, no added cost)
- No persistent storage — each study session is generated fresh
- Frontend and backend are fully decoupled, so the generation logic (currently rule-based) can be upgraded to a generative AI model later without any frontend changes

---

## 📌 Status

| Component | Status |
|---|---|
| React frontend | ✅ |
| Quiz + scoring | ✅ |
| Lambda backend | ✅ |
| Function URL + CORS | ✅ |
| React → Lambda integration | ✅ |
| Amplify deployment | 🔨 |
| Amazon Bedrock integration | ⏳ Planned enhancement |

---

## 📄 License

MIT
