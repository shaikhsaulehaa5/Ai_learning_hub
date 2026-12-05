import os

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from groq import Groq
from pydantic import BaseModel, Field

app = FastAPI(title="AI Learning Hub API")

load_dotenv()


class TutorQuestion(BaseModel):
    question: str = Field(min_length=1, max_length=1000)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:3000",
        "http://127.0.0.1:5500",
        "https://shaikhsaulehaa5.github.io",
    ],
    allow_methods=["GET","POST"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "Welcome to the AI Learning Hub API"}


@app.get("/api/lessons")
def get_lessons():
    return {
        "lessons": [
            {"id": "ai", "title": "Artificial Intelligence"},
            {"id": "ml", "title": "Machine Learning"},
            {"id": "genai", "title": "Generative AI"},
        ]
    }
@app.post("/api/ask")
def ask_tutor(payload: TutorQuestion):
    question = payload.question.strip()

    if not question:
        raise HTTPException(status_code=400, detail="Please enter a question.")

    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        raise HTTPException(status_code=503, detail="The AI tutor is not configured.")

    try:
        client = Groq(api_key=api_key)
        result = client.chat.completions.create(
            model="openai/gpt-oss-20b",
            messages=[
                {
                    "role": "system",
                    "content": "You are a friendly AI tutor for beginners. Answer in plain language using 3 to 5 short sentences. Explain unfamiliar terms and include one everyday example. Avoid Markdown tables, headings, and formatting symbols. End with one simple question that checks the learner's understanding."
                },
                {"role": "user", "content": question},
            ],
        )
        return {"answer": result.choices[0].message.content}
    except Exception as error:
        print("Groq request failed:", error)
        raise HTTPException(
            status_code=502,
            detail="The tutor could not answer right now. Please try again.",
            ) from error
