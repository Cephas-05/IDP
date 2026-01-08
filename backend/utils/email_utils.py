import os
from fastapi_mail import ConnectionConfig, FastMail, MessageSchema, MessageType
from itsdangerous import URLSafeTimedSerializer
from pydantic import EmailStr
from dotenv import load_dotenv

load_dotenv()

SECRET_KEY = os.getenv("SECRET_KEY", "seductive_secret_shhh")
serializer = URLSafeTimedSerializer(SECRET_KEY)

conf = ConnectionConfig(
    MAIL_USERNAME=os.getenv("MAIL_USERNAME", ""),
    MAIL_PASSWORD=os.getenv("MAIL_PASSWORD", ""),
    MAIL_FROM=os.getenv("MAIL_FROM", "noreply@aurallon.ai"),
    MAIL_PORT=587,
    MAIL_SERVER="smtp.gmail.com",
    MAIL_STARTTLS=True,
    MAIL_SSL_TLS=False,
    USE_CREDENTIALS=True,
    VALIDATE_CERTS=True
)

def generate_verification_token(email: str):
    return serializer.dumps(email, salt="email-confirm")

def verify_verification_token(token: str, expiration: int = 3600):
    try:
        email = serializer.loads(token, salt="email-confirm", max_age=expiration)
        return email
    except:
        return None

async def send_verification_email(email: EmailStr, token: str):
    verification_url = f"http://localhost:5173/verify-email?token={token}"
    
    html = f"""
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
        <h2 style="color: #6366f1; text-align: center;">Welcome to Aurallon</h2>
        <p>Darling, your journey to effortless invoice extraction begins here. Please verify your email to unlock the full power of Aurallon.</p>
        <div style="text-align: center; margin: 30px 0;">
            <a href="{verification_url}" style="background-color: #6366f1; color: white; padding: 12px 25px; text-decoration: none; border-radius: 5px; font-weight: bold;">Verify My Email</a>
        </div>
        <p style="font-size: 12px; color: #777;">If the button above doesn't work, copy and paste this link: <br> {verification_url}</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
        <p style="text-align: center; color: #999; font-size: 11px;">&copy; 2026 Aurallon AI. Seductive Intelligence.</p>
    </div>
    """
    
    message = MessageSchema(
        subject="Verify your Aurallon account",
        recipients=[email],
        body=html,
        subtype=MessageType.html
    )
    
    fm = FastMail(conf)
    await fm.send_message(message)
