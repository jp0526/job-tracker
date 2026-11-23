from sqlalchemy.orm import declarative_base, relationship
from sqlalchemy import Column, Integer, String, Text, ForeignKey, Date

Base = declarative_base()

class Jobs(Base):
    __tablename__ = 'jobs'
    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    date_applied = Column(Date, nullable=False)
    followup_date = Column(Date, nullable=True)
    status = Column(String, nullable=False, default='Applied')
    notes = Column(Text, nullable=True)
    job_link = Column(String, nullable=True)
    #Foreign key
    company_id = Column(Integer, ForeignKey('company.id'), nullable=False)

    company = relationship('Company', back_populates='jobs')


class Company(Base):
    __tablename__ = 'company'
    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False, unique=True)


    jobs = relationship('Jobs', back_populates='company')