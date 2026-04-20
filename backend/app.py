from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv
from routes.contact import contact_bp
from routes.chat import chat_bp
import os


load_dotenv()


def create_app():
    app = Flask(__name__)
    frontend_url = os.getenv("FRONTEND_URL")
    allowed_origins = [
        "https://freelancedashboard-pi.vercel.app",  # Production
        "http://localhost:5173",  # Vite Default
        "http://localhost:3000",
    ]
    CORS(app, origins=allowed_origins)
    app.register_blueprint(contact_bp)
    app.register_blueprint(chat_bp)
    return app


if __name__ == "__main__":
    create_app().run(debug=True)
