from sqlmodel import Session
from database import engine, create_db_and_tables
from models import User
from utils.auth import get_password_hash

from sqlmodel import Session, select

def seed_admin():
    create_db_and_tables()
    with Session(engine) as session:
        admin_email = "cephasprincely5@gmail.com"
        
        # Check if user exists 🔍
        statement = select(User).where(User.email == admin_email)
        admin_user = session.exec(statement).first()
        
        if admin_user:
            admin_user.hashed_password = get_password_hash("123456")
            print("🔄 Admin password updated.")
        else:
            admin_user = User(
                email=admin_email,
                hashed_password=get_password_hash("123456"),
                is_admin=True,
                is_verified=True
            )
            print("✨ Admin user created.")
            
        session.add(admin_user)
        session.commit()
    print("✅ Institutional Gatekeeper Access Synchronized.")

if __name__ == "__main__":
    seed_admin()
