import os
import json
import io
import pypdf
import docx2txt
from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

# Import our Pydantic schemas
from models import ListenerOutput, AssignerOutput, RouterOutput

# Load environment variables from .env file
load_dotenv()

app = FastAPI(title="AuraSync Multi-Agent Memory Orchestrator")

# Enable CORS so the browser frontend can communicate with the server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize API clients lazily
def get_gemini_client():
    from google import genai
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        raise ValueError("GEMINI_API_KEY is not set.")
    return genai.Client(api_key=api_key)

def get_mistral_client():
    from mistralai.client import Mistral
    api_key = os.environ.get("MISTRAL_API_KEY")
    if not api_key:
        raise ValueError("MISTRAL_API_KEY is not set.")
    return Mistral(api_key=api_key)

def get_groq_client():
    from groq import Groq
    api_key = os.environ.get("GROQ_API_KEY")
    if not api_key:
        raise ValueError("GROQ_API_KEY is not set.")
    return Groq(api_key=api_key)

class TranscriptRequest(BaseModel):
    transcript: str
    input_type: str = "transcript" # "transcript" or "document"

@app.post("/process-transcript", response_model=dict)
async def process_transcript(req: TranscriptRequest):
    if not req.transcript.strip():
        raise HTTPException(status_code=400, detail="Content cannot be empty.")
    
    # Verify that the user has configured keys
    missing_keys = []
    if not os.environ.get("GEMINI_API_KEY"):
        missing_keys.append("GEMINI_API_KEY")
    if not os.environ.get("MISTRAL_API_KEY"):
        missing_keys.append("MISTRAL_API_KEY")
    if not os.environ.get("GROQ_API_KEY"):
        missing_keys.append("GROQ_API_KEY")
        
    if missing_keys:
        raise HTTPException(
            status_code=400,
            detail=f"Missing API keys in environment: {', '.join(missing_keys)}. Please ensure your .env file is set up."
        )

    try:
        # --- STEP 1: Listener Agent (Gemini) ---
        print(f"Running Listener Agent (Gemini) in {req.input_type} mode...")
        gemini_client = get_gemini_client()
        
        if req.input_type == "document":
            listener_prompt = (
                "You are the Listener Agent. Parse the following project specification, retrospective, or status document. "
                "Extract a descriptive meeting or document title, estimate the creation/due date (default to today's date '2026-07-18' if unknown), "
                "and extract all decisions, action items, and open questions from the text.\n\n"
                f"Document Content:\n{req.transcript}"
            )
        else:
            listener_prompt = (
                "You are the Listener Agent. Parse the following raw meeting transcript. "
                "Extract the meeting title, estimate the meeting date (default to today '2026-07-18' if unknown), "
                "and extract all decisions, action items, and open questions.\n\n"
                f"Transcript:\n{req.transcript}"
            )
        
        gemini_response = gemini_client.models.generate_content(
            model='gemini-2.5-flash',
            contents=listener_prompt,
            config=dict(
                response_mime_type="application/json",
                response_schema=ListenerOutput,
            ),
        )
        listener_output = ListenerOutput.model_validate_json(gemini_response.text)
        print("Listener Agent Success.")

        # --- STEP 2: Assigner Agent (Mistral) ---
        print("Running Assigner Agent (Mistral)...")
        mistral_client = get_mistral_client()
        
        if req.input_type == "document":
            assigner_prompt = (
                "You are the Assigner Agent. Take the extracted items from the project document and resolve their owners and deadlines. "
                "Normalize raw deadlines into YYYY-MM-DD ISO format if possible. If an action item does not have a "
                "mentioned owner, try to infer it from the document context (e.g. who owns the section, or who is mentioned "
                "in nearby sentences). If it remains unresolvable, set owner=None. "
                "Set confidence to 'high', 'medium', or 'low' based on how explicit the assignment was.\n\n"
                f"Format the output strictly as a JSON object matching this schema:\n{AssignerOutput.model_json_schema()}"
            )
        else:
            assigner_prompt = (
                "You are the Assigner Agent. Take the extracted meeting items and resolve the owners and deadlines. "
                "Normalize raw deadlines into YYYY-MM-DD ISO format if possible. If an action item does not have a "
                "mentioned owner, try to infer it from context (e.g., who was speaking immediately before/after, "
                "or who usually performs that role). If it remains unresolvable, set owner=None. "
                "Set confidence to 'high', 'medium', or 'low' based on how explicit the assignment was.\n\n"
                f"Format the output strictly as a JSON object matching this schema:\n{AssignerOutput.model_json_schema()}"
            )
        
        mistral_response = mistral_client.chat.complete(
            model="mistral-large-latest",
            messages=[
                {"role": "system", "content": assigner_prompt},
                {"role": "user", "content": f"Meeting date context: {listener_output.meeting_date}\n\nData:\n{listener_output.model_dump_json()}"}
            ],
            response_format={"type": "json_object"}
        )
        assigner_output = AssignerOutput.model_validate_json(mistral_response.choices[0].message.content)
        print("Assigner Agent Success.")

        # --- STEP 3: Router Agent (LLaMA via Groq) ---
        print("Running Router Agent (LLaMA via Groq)...")
        groq_client = get_groq_client()
        
        router_prompt = (
            "You are the Router Agent. Take the assigner-resolved meeting details. "
            "Create a clean table structure, and compile two copy-paste ready follow-ups:\n"
            "1. Slack delivery: Short, concise, emoji bullets, tagging owners with @name, bold headers.\n"
            "2. Email delivery: A formal email with a subject line and structured body paragraphs.\n\n"
            "Format the output strictly as a JSON object matching the RouterOutput schema."
        )
        
        groq_response = groq_client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {"role": "system", "content": f"{router_prompt}\n\nSchema Requirements:\n{RouterOutput.model_json_schema()}"},
                {"role": "user", "content": f"Data to format:\n{assigner_output.model_dump_json()}"}
            ],
            response_format={"type": "json_object"}
        )
        router_output = RouterOutput.model_validate_json(groq_response.choices[0].message.content)
        print("Router Agent Success.")

        return {
            "listener": listener_output.model_dump(),
            "assigner": assigner_output.model_dump(),
            "router": router_output.model_dump()
        }

    except Exception as e:
        print(f"Error in multi-agent pipeline: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Pipeline error: {str(e)}")

@app.post("/parse-file")
async def parse_file(file: UploadFile = File(...)):
    filename = file.filename.lower()
    contents = await file.read()
    
    if filename.endswith(".pdf"):
        try:
            pdf_file = io.BytesIO(contents)
            reader = pypdf.PdfReader(pdf_file)
            text = ""
            for page in reader.pages:
                page_text = page.extract_text()
                if page_text:
                    text += page_text + "\n"
            return {"text": text.strip()}
        except Exception as e:
            raise HTTPException(status_code=400, detail=f"Failed to parse PDF: {str(e)}")
            
    elif filename.endswith(".docx") or filename.endswith(".doc"):
        try:
            doc_file = io.BytesIO(contents)
            text = docx2txt.process(doc_file)
            return {"text": text.strip()}
        except Exception as e:
            raise HTTPException(status_code=400, detail=f"Failed to parse Word document: {str(e)}")
            
    else:
        # Fallback to plain text decoding
        try:
            text = contents.decode("utf-8")
            return {"text": text}
        except UnicodeDecodeError:
            try:
                text = contents.decode("latin-1")
                return {"text": text}
            except Exception as e:
                raise HTTPException(status_code=400, detail=f"Failed to decode text file: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
