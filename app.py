from flask import Flask, render_template, request, redirect, url_for, jsonify, flash
from engine.engine import Session
from models.models import Jobs, Company, STATUSES, User
from datetime import date
from flask_login import LoginManager, login_user, logout_user, login_required, current_user
from werkzeug.security import check_password_hash, generate_password_hash
import os
from dotenv import load_dotenv
from itsdangerous import URLSafeTimedSerializer, BadSignature, SignatureExpired
import smtplib
from email.message import EmailMessage

load_dotenv()

app = Flask(__name__)
app.config["SECRET_KEY"] = os.getenv("SECRET_KEY")
app.config['MAIL_USERNAME'] = os.getenv('MAIL_USERNAME')
app.config['MAIL_PASSWORD'] = os.getenv('MAIL_PASSWORD')
app.config['MAIL_SERVER'] = os.getenv('MAIL_SERVER', 'smtp.gmail.com')
app.config['MAIL_PORT'] = int(os.getenv('MAIL_PORT', 587))

def generate_reset_token(user_id):
    serializer = URLSafeTimedSerializer(app.config['SECRET_KEY'])

    return serializer.dumps(user_id, salt='password-reset')

def verify_reset_token(token):
    serializer = URLSafeTimedSerializer(app.config['SECRET_KEY'])

    try:
        user_id = serializer.loads(
            token,
            salt='password-reset',
            max_age=1800
        )
        return user_id

    except (BadSignature, SignatureExpired):
        return None
    
def send_reset_email(user):

    token = generate_reset_token(user.id)

    reset_url = url_for(
        'reset_password',
        token=token,
        _external=True
    )

    message = EmailMessage()

    message['Subject'] = 'Job Tracker - Password Reset'
    message['From'] = app.config['MAIL_USERNAME']
    message['To'] = user.email

    message.set_content(f"""
Hello {user.username},

We received a request to reset your Job Tracker password.

Click the link below to reset your password:

{reset_url}

This link will expire in 30 minutes.

If you did not request a password reset, you can ignore this email.

Thank you,
Job Tracker Team
""")

    with smtplib.SMTP(
        app.config['MAIL_SERVER'],
        app.config['MAIL_PORT']
    ) as server:

        server.starttls()

        server.login(
            app.config['MAIL_USERNAME'],
            app.config['MAIL_PASSWORD']
        )

        server.send_message(message)

login_manager = LoginManager()
login_manager.init_app(app)
login_manager.login_view = "login"
login_manager.login_message = None

@login_manager.user_loader
def load_user(user_id):
    with Session() as session:
        user = session.get(User, int(user_id))
        if user is not None:
            return user
        return None

#LOGIN PAGE
@app.route("/login", methods=['GET', 'POST'])
def login():
    with Session() as session:
        if request.method == 'POST':
            username = request.form['username']
            password = request.form['password']
            user = session.query(User).filter_by(username=username).first()
            if user is None:
                flash("Invalid username or password", "error")
                return redirect(url_for('login'))
            if not check_password_hash(user.password_hash, password):
                flash("Invalid username or password", "error")
                return redirect(url_for('login'))
            login_user(user)
            flash("Login successfully!", "success")
            return redirect(url_for('home'))
        return render_template('login.html')

#register
@app.route('/register', methods=['POST'])
def register():
    with Session() as session:
        email_input = request.form['email']
        username_input = request.form['username']
        existing_email = session.query(User).filter_by(email=email_input).first()
        existing_username = session.query(User).filter_by(username=username_input).first()
        if existing_email is not None:
            flash("Email already exists. Please use another email.", "error")
            return redirect(url_for('login', open_register=1))
        if existing_username is not None:
            flash("Username is already taken. Please choose another.", "error")
            return redirect(url_for('login', open_register=1))
        password_input = request.form['password']
        confirm_password_input = request.form['confirm_password']
        if password_input != confirm_password_input:
            flash("Passwords do not match.", "error")
            return redirect(url_for('login', open_register=1))
        new_user = User(
            email = email_input,
            username = username_input,
            password_hash = generate_password_hash(password_input)
        )
        session.add(new_user)
        session.commit()
        flash("Account successfully created", "success")
        return redirect(url_for('login'))
    
#LOGOUT
@app.route('/logout', methods=['POST'])
@login_required
def logout():
    logout_user()
    flash("You have been logged out successfully!", "logout")
    return redirect(url_for('login'))

#HOME PAGE
@app.route("/")
@login_required
def home():
    with Session() as session:
        jobs = session.query(Jobs).filter(Jobs.status.notin_(['Rejected', 'Accepted']), Jobs.user_id == current_user.id).all()
        total_applications = session.query(Jobs).filter_by(user_id=current_user.id).count()
        applied_applications = session.query(Jobs).filter_by(user_id=current_user.id, status='Applied').count()
        accepted_applications = session.query(Jobs).filter_by(user_id=current_user.id, status='Accepted').count()
        rejected_applications = session.query(Jobs).filter_by(user_id=current_user.id, status='Rejected').count()
        interview_applications = session.query(Jobs).filter_by(user_id=current_user.id, status='Interview').count()
        followup_applications = session.query(Jobs).filter_by(user_id=current_user.id, status='Follow up').count()
        return render_template(
            'home.html', jobs = jobs, 
            statuses = STATUSES,
            total_applications = total_applications,
            applied_applications = applied_applications,
            accepted_applications = accepted_applications,
            rejected_applications = rejected_applications,
            interview_applications = interview_applications,
            followup_applications = followup_applications
            )

#PROFILE
@app.route('/profile', methods=['POST'])
@login_required
def profile():
    with Session() as session:
        user = session.get(User, current_user.id)

        username = request.form.get('username')
        username_exist = session.query(User).filter(User.username == username, User.id != current_user.id).first()
        if username_exist is not None:
            flash("Username already taken.", "error")
            return redirect(url_for('home', open_profile= 1))
        
        email = request.form.get('email')
        email_exist = session.query(User).filter(User.email == email, User.id != current_user.id).first()
        if email_exist is not None:
            flash("There is an account connected to this email.", "error")
            return redirect(url_for('home', open_profile= 1))

        current_password = request.form.get('current_password')
        new_password = request.form.get('new_password')
        confirm_password = request.form.get('confirm_password')

        if current_password or new_password or confirm_password:
                if not current_password:
                    return jsonify(
                        success=False,
                        field="current_password",
                        message="Please enter your current password."
                    ), 400

                if not check_password_hash(user.password_hash, current_password):
                    return jsonify(
                        success=False,
                        field="current_password",
                        message="Current password is incorrect."
                    ), 400

                if not new_password:
                    return jsonify(
                        success=False,
                        field="new_password",
                        message="New password cannot be empty."
                    ), 400

                if not confirm_password:
                    return jsonify(
                        success=False,
                        field="confirm_password",
                        message="Please confirm your new password."
                    ), 400

                if new_password != confirm_password:
                    return jsonify(
                        success=False,
                        field="confirm_password",
                        message="Passwords do not match."
                    ), 400

                user.password_hash = generate_password_hash(new_password)
                
        user.username = username
        user.email = email
        session.commit()
        flash("Profile updated successfully", "success")
        return redirect(url_for('home'))

#ADD
@app.route("/add_application", methods=['GET', 'POST'])
@login_required
def add_application():
    with Session() as session:
        if request.method == 'POST':
            company_name = request.form['company_name']
            company = session.query(Company).filter_by(name=company_name).first()
            if company is None:
                company = Company(name=company_name)
            job_name = request.form['job_name']
            description = request.form.get('description') or None
            date_applied = date.fromisoformat(request.form['date_applied'])
            follow_up_date = date.fromisoformat(request.form['followup_date']) if request.form.get('followup_date') else None
            job_link = request.form.get('job_link') or None
            notes = request.form.get('notes') or None
            session.add(Jobs(
                user_id=current_user.id,
                name=job_name, 
                date_applied=date_applied, 
                company=company,
                description=description,
                followup_date=follow_up_date,
                job_link=job_link,
                notes=notes
                ))
            session.commit()
            flash("Application added successfully!", "success")
            return redirect(url_for('home'))
        else:
            return  render_template('add_application.html')


#EDIT/UPDATE
@app.route('/edit-job/<int:job_id>', methods=['GET', 'POST'])
@login_required
def edit_application(job_id):
    with Session() as session:
        job_data = session.query(Jobs).filter_by(id=job_id, user_id=current_user.id).first()
        if job_data is None:
            return "Not found", 404
        if request.method == 'POST':
            job = request.form['job_name']
            description = request.form.get('description') or None
            company_name = request.form['company_name']
            company = session.query(Company).filter_by(name=company_name).first()
            if company is None:
                company = Company(name=company_name)
            date_applied = date.fromisoformat(request.form["date_applied"])
            follow_up_date = date.fromisoformat(request.form['followup_date']) if request.form.get('followup_date') else None
            job_link = request.form.get('job_link') or None
            notes = request.form.get('notes') or None
            change_status = request.form.get('status')
            if change_status not in STATUSES:
                return 'Invalid status', 400
            job_data.name = job
            job_data.description = description
            job_data.company = company
            job_data.date_applied = date_applied
            job_data.followup_date = follow_up_date
            job_data.job_link = job_link
            job_data.notes = notes
            job_data.status = change_status
            session.commit()
            flash("Application edit successfully!", "success")
            return redirect(url_for('home'))
        
        return jsonify({
            'id': job_data.id,
            'job_name': job_data.name,
            'company': job_data.company.name,
            'date_applied': job_data.date_applied.isoformat(),

            'description': job_data.description or "",
            'followup_date': job_data.followup_date.isoformat() if job_data.followup_date else "",
            'status': job_data.status,
            'notes': job_data.notes or "",
            'job_link': job_data.job_link or ""
        })
    
#DELETE
@app.route('/delete_job/<int:job_id>', methods=['POST'])
@login_required
def delete_job(job_id):
    with Session() as session:
        job_data = session.query(Jobs).filter_by(id=job_id, user_id=current_user.id).first()
        if job_data is None:
            return "Not found", 404
        session.delete(job_data)
        session.commit()
        flash("Application deleted successfully!", "success")
        return redirect(url_for('home'))

#Archive
@app.route('/archive')
@login_required
def archive():
    with Session() as session:
        jobs = session.query(Jobs).filter_by(user_id=current_user.id, status='Rejected').all()
        return render_template('archive.html', jobs=jobs)

#Accepted application
@app.route('/accepted_jobs')
@login_required
def accepted_jobs():
    with Session() as session:
        jobs = session.query(Jobs).filter_by(user_id=current_user.id, status='Accepted').all()
        return render_template('accepted_application.html', jobs=jobs)

#Profile validation
@app.route('/check-username')
@login_required
def check_username():
    username = request.args.get('username', '').strip()

    if not username:
        return jsonify(available=False)

    with Session() as session:
        username_exist = session.query(User).filter(
            User.username == username,
            User.id != current_user.id
        ).first()

        return jsonify(available=username_exist is None)

@app.route('/check-email')
@login_required
def check_email():
    email = request.args.get("email", "").strip()

    if not email:
        return jsonify(available=False)

    with Session() as session:
        email_exist = session.query(User).filter(User.email == email, User.id != current_user.id).first()

    return jsonify(available=email_exist is None)

@app.route('/check-current-password', methods=['POST'])
@login_required
def check_current_password():
    current_password = request.form.get('current_password', '')

    if not current_password:
        return jsonify(valid=False)

    with Session() as session:
        user = session.get(User, current_user.id)

        is_valid = check_password_hash(
            user.password_hash,
            current_password
        )

        return jsonify(valid=is_valid)

@app.route('/forgot-password', methods=['POST'])
def forgot_password():

    email = request.form.get('email', '').strip()

    if not email:
        flash('Please enter your email address.', 'error')
        return redirect(url_for('login'))

    try:
        with Session() as session:

            user = session.query(User).filter_by(email=email).first()

            if user:
                send_reset_email(user)

    except Exception:
        app.logger.exception("Failed to send password reset email")

    flash(
        'If an account exists with that email, a password reset link has been sent.',
        'success'
    )

    return redirect(url_for('login'))

@app.route('/reset-password/<token>', methods=['GET', 'POST'])
def reset_password(token):

    user_id = verify_reset_token(token)

    if user_id is None:
        return "Invalid or expired reset link.", 400

    if request.method == 'POST':

        new_password = request.form.get('new_password', '')
        confirm_password = request.form.get('confirm_password', '')

        if not new_password or not confirm_password:
            flash("Both password fields are required.", "error")
            return redirect(url_for('reset_password', token=token))

        if new_password != confirm_password:
            flash("Passwords do not match.", "error")
            return redirect(url_for('reset_password', token=token))

        with Session() as session:
            user = session.get(User, user_id)

            if user is None:
                return "Invalid account.", 400

            user.password_hash = generate_password_hash(new_password)
            session.commit()

        flash("Password successfully reset. Please log in.", "success")
        return redirect(url_for('login'))

    return render_template('reset_password.html', token=token)

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=False
    )
