from flask import Blueprint, request, jsonify
import resend
import os

contact_bp = Blueprint("contact", __name__)

resend.api_key = os.getenv("RESEND_API_KEY")

YOUR_EMAIL = os.getenv("YOUR_EMAIL")
SENDER_EMAIL = os.getenv("RESEND_SENDER_EMAIL", "onboarding@resend.dev")


@contact_bp.route("/api/contact", methods=["POST"])
def contact():
    data = request.get_json()

    # ── Validate required fields ──────────────────────────────
    required = ["name", "email", "projectType", "message"]
    missing = [f for f in required if not data.get(f)]
    if missing:
        return jsonify({"error": f"Missing fields: {', '.join(missing)}"}), 400

    name = data["name"]
    email = data["email"]
    project_type = data["projectType"]
    message = data["message"]

    # ── Send notification email to you ───────────────────────
    try:
        resend.Emails.send(
            {
                "from": SENDER_EMAIL,  # replace with your verified Resend sender
                "to": YOUR_EMAIL,
                "subject": f"New inquiry: {project_type} from {name}",
                "html": f"""
                <h2>New Portfolio Inquiry</h2>
                <p><strong>Name:</strong> {name}</p>
                <p><strong>Email:</strong> {email}</p>
                <p><strong>Project Type:</strong> {project_type}</p>
                <hr />
                <p><strong>Message:</strong></p>
                <p>{message}</p>
            """,
            }
        )

        # ── Send confirmation email to the client ─────────────
        resend.Emails.send(
            {
                "from": "portfolio@yourdomain.com",
                "to": email,
                "subject": "Got your message - Devin Mateo",
                "html": f"""
                <h2>Hey {name}, thanks for reaching out!</h2>
                <p>I received your message about <strong>{project_type}</strong>
                   and will get back to you within 24-48 hours.</p>
                <br />
                <p>— Devin</p>
            """,
            }
        )

        return jsonify({"message": "Email sent successfully"}), 200

        # ── Receiving emails from different domains ─────────────

    except Exception as e:
        print(f"[contact] email error: {e}")
        return jsonify({"error": "Failed to send email"}), 500


@contact_bp.route("/api/inbound", methods=["POST"])
def inbound():
    data = request.get_json()
    if data.get("type") == "email.received":
        email_payload = data.get("data", {})
        email_id = email_payload.get("id")
        to_addresses = email_payload.get("to", [])

        for recipient in to_addresses:  # fixed typo
            if "@your-first-domain.com" in recipient:
                pass  # handle domain 1
            elif "@your-second-domain.com" in recipient:
                pass  # handle domain 2

        try:
            full_email = resend.Emails.get(email_id=email_id)
            print(f"Received email: {full_email.get('subject')}")
        except Exception as e:
            print(f"Error retrieving inbound email: {e}")

    return jsonify({"status": "received"}), 200
