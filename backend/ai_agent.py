import os
from dotenv import load_dotenv
from langchain_groq import ChatGroq

# Load .env file
load_dotenv()

# Read API Key
GROQ_API_KEY = os.getenv("GROQ_API_KEY")

# Initialize Groq LLM
llm = ChatGroq(
    model="llama-3.1-8b-instant",
    api_key=GROQ_API_KEY,
    temperature=0.3
)


def generate_summary(text: str):

    prompt = f"""
You are an AI CRM assistant for pharmaceutical sales representatives.

Analyze the doctor's meeting notes and generate a professional report.

Meeting Notes:
{text}

Return your response in the following format:

Summary:
- Short summary of the meeting.

Action Items:
- Action 1
- Action 2

Follow-up Recommendation:
- Recommended next step.
"""

    response = llm.invoke(prompt)

    return response.content
