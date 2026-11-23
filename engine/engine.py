from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from models.models import Base
import os

os.makedirs('data', exist_ok=True)

engine = create_engine('sqlite:///data/job-tracker.db')
Session = sessionmaker(bind=engine)
Base.metadata.create_all(engine)