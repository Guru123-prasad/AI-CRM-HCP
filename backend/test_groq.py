import os
from dotenv import load_dotenv
from langchain_groq import ChatGroq

load_dotenv()

print("API Key Loaded:", os.getenv("GROQ_API_KEY") is not None)

llm = ChatGroq(
    model="llama-3.1-8b-instant",
    api_key=os.getenv("GROQ_API_KEY")
)

response = llm.invoke(
    "Write a one-line summary about meeting Dr Rahul regarding CardioPlus."
)

print(response.content)
