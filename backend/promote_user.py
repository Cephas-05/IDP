from sqlmodel import Session, select
from database import engine
from models import User
import sys

def promote_user(email):
    with Session(engine) as session:
        statement = select(User).where(User.email == email)
        user = session.exec(statement).first()
        
        if not user:
            print(f"❌ User with email '{email}' not found.")
            return

        user.is_admin = True
        session.add(user)
        session.commit()
        print(f"✅ Success! {email} is now an Administrator. 👑")
        print("Please refresh your browser or log in again to see the Admin link.")

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python promote_user.py <email>")
    else:
        promote_user(sys.argv[1])
