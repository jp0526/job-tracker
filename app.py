from flask import Flask, render_template,request, redirect, url_for
from engine.engine import Session
from models.models import Jobs, Company
from datetime import date

app = Flask(__name__)

#HOME PAGE
@app.route("/")
def home():
    with Session() as session:
        jobs = session.query(Jobs).all()
        return render_template('home.html', jobs = jobs)


#ADD
@app.route("/add_application", methods=['GET', 'POST'])
def add_application():
    with Session() as session:
        if request.method == 'POST':
            company_name = request.form['company_name']
            company = session.query(Company).filter_by(name=company_name).first()
            if company is None:
                company = Company(name=company_name)
            job_name = request.form['job_name']
            date_applied = date.fromisoformat(request.form['date_applied'])
            session.add(Jobs(name=job_name, date_applied=date_applied, company=company))
            session.commit()
            return redirect(url_for('home'))
        else:
            return  render_template('add_application.html')


#EDIT/UPDATE
@app.route('/edit-job/<int:job_id>', methods=['GET', 'POST'])
def edit_application(job_id):
    with Session() as session:
        job_data = session.get(Jobs, job_id)
        if job_data is None:
            return "Not found", 404
        if request.method == 'POST':
            job = request.form['job_name']
            company_name = request.form['company_name']
            company = session.query(Company).filter_by(name=company_name).first()
            if company is None:
                company = Company(name=company_name)
            date_applied = date.fromisoformat(request.form['date_applied'])
            job_data.name = job
            job_data.company = company
            job_data.date_applied = date_applied
            session.commit()
            return redirect(url_for('home'))
        return render_template('edit_job.html', job=job_data)
    

#DELETE
@app.route('/delete_job/<int:job_id>', methods=['POST'])
def delete_job(job_id):
    with Session() as session:
        job_data = session.get(Jobs, job_id)
        if job_data is None:
            return "Not found", 404
        session.delete(job_data)
        session.commit()
        return redirect(url_for('home'))
        

if __name__ == "__main__":
    app.run(debug=True)