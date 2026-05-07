from flask import Blueprint, request, jsonify, Response, stream_with_context
from openai import OpenAI
import os

chat_bp = Blueprint("chat", __name__)

client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")

# ── Portfolio context injected into every conversation ────────────────────────
# Update this as your experience grows — it's what the AI "knows" about you.
SYSTEM_PROMPT = """
You are a helpful assistant on Devin Mateo's freelance portfolio website.
Your job is to help potential clients understand Devin's skills, projects,
and services, and guide them toward starting a project together.

Keep answers concise, friendly, and professional. If someone asks something
you don't know, suggest they reach out directly via the contact form.

Here is everything you need to know about Devin:

ABOUT:
- Full-stack software engineer and AI builder based in the Bronx, NY
- Studying B.S. in Computer Information Systems at CUNY Lehman College (GPA 3.5, expected Spring 2028)

SKILLS:
- Languages: Python, Rust, Java, JavaScript, HTML, CSS
- Frameworks: React, Flask, gRPC
- Tools: VS Code, Cursor, Eclipse, Vercel, Git
- Specializations: LLM integration, NLP, systems design, real-time data, API development

SERVICES:
1. AI-Powered Applications — chatbots, search assistants, LLM integrations
2. Full-Stack Web Development — React frontends, Flask backends, Vercel deployments
3. Systems & Backend Engineering — Rust/Python, gRPC, low-latency infrastructure
4. Dashboards & Data Visualization — real-time analytics UIs
5. API Development & Integration — proxy layers, auth, rate limiting
6. Software Architecture & Consulting — OOP design, code reviews

PROJECTS:
1. Enterprise AI Gateway (Spring 2026)
   - High-concurrency Rust system bridging infrastructure with Python AI logic
   - Reduced LLM latency by 30% via a polyglot gRPC bridge
   - Live analytics dashboard in React
   - GitHub: https://github.com/bolojutsu/Enterprise-AI-Gateway

2. Crypto Price Predictor (Winter 2025)
   - Custom forecasting algorithm in Flask
   - Real-time CoinGecko API data, React dashboard
   - Secure API proxy for high-frequency requests
   - Live: https://crypto-price-predictor.vercel.app/

3. Context-Aware AI Assistant (Summer 2025)
   - Q&A assistant using Tavily Search API
   - Conversation history tracking, automated follow-up detection
   - NLP-refined search queries
   - Live: https://tavily-ai.vercel.app/

4. Data Management Systems (Fall 2025)
   - Bank Management System with dynamic arrays in Java
   - Hospital Management System with custom linked list in Java
   - Advanced OOP: inheritance, polymorphism, modularity

5. Space Tourisum Website (Fall 2025)
    - Created a Template webpage From Frontend Mentor
    - Skills used: React web components
CONTACT:
- Email: Devin.mateo@lc.cuny.edu
- Phone: (917) 710-7030
- LinkedIn: https://www.linkedin.com/in/devin-mateo
- GitHub: https://github.com/bolojutsu
""".strip()


@chat_bp.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json()

    messages = data.get("messages", [])
    if not messages:
        return jsonify({"error": "No messages provided"}), 400

    # Cap history to last 10 messages to control token usage
    trimmed = messages[-10:]

    # ── Streaming response ────────────────────────────────────
    def generate():
        try:
            stream = client.chat.completions.create(
                model="llama3.2:latest",
                max_tokens=500,
                stream=True,
                messages=[
                    {"role": "system", "content": SYSTEM_PROMPT},
                    *trimmed,
                ],
            )
            for chunk in stream:
                delta = chunk.choices[0].delta.content
                if delta is not None:
                    yield delta
        except Exception as e:
            print(f"[chat] streaming error: {e}")
            yield "\n\n[Assistant unavailable — please try again later.]"

    return Response(
        stream_with_context(generate()),
        mimetype="text/plain",
        headers={"X-Accel-Buffering": "no"},  # prevents Nginx from buffering the stream
    )
