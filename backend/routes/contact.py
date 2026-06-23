from flask import Blueprint, request, jsonify
import resend
import os

contact_bp = Blueprint("contact", __name__)

resend.api_key = os.getenv("RESEND_API_KEY")

# This must be a verified domain in Resend to send auto-responders to clients.
# e.g., "Devin Mateo <contact@yourdomain.com>"
SENDER_EMAIL = os.getenv("RESEND_SENDER_EMAIL") 
YOUR_EMAIL = os.getenv("YOUR_EMAIL") 

@contact_bp.route("/api/contact", methods=["POST"])
def contact():
    data = request.get_json()

    sender_email = SENDER_EMAIL
    your_email = YOUR_EMAIL
    if not sender_email or not your_email:
        return jsonify({"error": "Email configuration is missing on the server"}), 500

    # ── Validate required fields ──────────────────────────────
    required = ["name", "email", "projectType", "message"]
    missing = [f for f in required if not data.get(f)]
    if missing:
        return jsonify({"error": f"Missing fields: {', '.join(missing)}"}), 400

    name = data["name"].strip()
    client_email = data["email"].strip()
    project_type = data["projectType"]
    message = data["message"].strip()

    try:
        # ── 1. Send notification email to YOU ───────────────────────
        resend.Emails.send(
            {
                "from": sender_email,
                "to": your_email,
                "subject": f"New inquiry: {project_type} from {name}",
                "reply_to": client_email, # <--- Lets you reply directly from your inbox
                "html": f"""
                <h2>New Portfolio Inquiry</h2>
                <p><strong>Name:</strong> {name}</p>
                <p><strong>Email:</strong> {client_email}</p>
                <p><strong>Project Type:</strong> {project_type}</p>
                <hr />
                <p><strong>Message:</strong></p>
                <p>{message}</p>
            """,
            }
        )

        # ── 2. Send confirmation auto-responder to the CLIENT ─────────────
        # NOTE: This will throw an error if SENDER_EMAIL is not a verified domain.
        resend.Emails.send(
            {
                "from": sender_email,
                "to": client_email,
                "subject": "Got your message - Devin Mateo",
                "reply_to": your_email, # <--- Lets the client reply directly to you
                "html": f"""
                <h2>Hey {name}, thanks for reaching out!</h2>
                <p>I received your message about <strong>{project_type}</strong>
                   and will get back to you shortly.</p>
                <br />
                <p>— Devin</p>
            """,
            }
        )

        return jsonify({"message": "Email sent successfully"}), 200

    except Exception as e:
        print(f"[contact] email error: {e}")
        # Returning the actual error string is highly useful here for debugging Resend domain blocks.
        return jsonify({"error": f"Failed to send email: {str(e)}"}), 500