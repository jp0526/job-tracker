from engine.engine import Session
from models.models import Jobs, Company
from datetime import date

session = Session()

accenture = Company(name='Accenture')
csr = Jobs(name='Customer support', date_applied=date(2026, 11, 23), company=accenture)

session.add(csr)
session.commit()
session.close()