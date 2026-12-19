from sqlalchemy.orm import declarative_base, relationship
from sqlalchemy import Column, Integer, String, Text, ForeignKey, Date, CheckConstraint
from flask_login import UserMixin

STATUSES = ['Applied', 'Interview', 'Follow up', 'Accepted', 'Rejected']
status_values = ", ".join(f"'{status}'" for status in STATUSES)

Base = declarative_base()

class User(UserMixin, Base):
    __tablename__ = 'users'
    id = Column(Integer, primary_key=True)
    username = Column(String, nullable=False, unique=True)
    email = Column(String, nullable=False, unique=True)
    password_hash = Column(String(255), nullable=False)

    jobs = relationship('Jobs', back_populates='user')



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
    user_id = Column(Integer, ForeignKey('users.id'), nullable=False)
    user = relationship('User', back_populates='jobs')
    company_id = Column(Integer, ForeignKey('company.id'), nullable=False)
    company = relationship('Company', back_populates='jobs')

    __table_args__ =(
        CheckConstraint(
            f"status IN ({status_values})", name='valid_job_status'
        ),
    )


class Company(Base):
    __tablename__ = 'company'
    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False, unique=True)
    
    jobs = relationship('Jobs', back_populates='company')