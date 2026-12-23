# Job Tracker

A web-based job application tracking system built with **Python, Flask, SQLAlchemy, JavaScript, and SQLite**. It helps users manage their job applications, monitor application progress, and keep their account information secure.

## Features

### Authentication & Account Management

- User registration and login.
- Secure password hashing.
- User-specific account management.
- Edit profile information.
- Real-time username and email availability checking.
- Real-time password validation.
- Change password functionality.
- Forgot password and email-based password reset using Gmail SMTP.
- Time-limited password reset tokens.

### Job Application Management

- Add new job applications.
- View application details.
- Edit existing applications.
- Delete applications.
- Track application status:
  - Applied
  - Interview
  - Follow up
  - Accepted
  - Rejected
- Archive rejected applications.
- View accepted applications.

### Dashboard & Statistics

- Application overview dashboard.
- Application statistics sidebar.
- Application counts categorized by status.
- Interactive dashboard elements.

### User Interface

- Custom HTML dialogs.
- Real-time form validation using JavaScript.
- Inline validation feedback.
- Custom password visibility toggles.
- Flash notifications and toast messages.
- Purple and lavender-themed interface.
- CSS transitions and animations.

## Tech Stack

| Technology    | Purpose                                    |
| ------------- | ------------------------------------------ |
| Python        | Backend programming                        |
| Flask         | Web framework                              |
| SQLAlchemy    | ORM and database operations                |
| SQLite        | Database                                   |
| Alembic       | Database migrations                        |
| Flask-Login   | User authentication and session management |
| Werkzeug      | Password hashing and verification          |
| JavaScript    | Frontend interactivity and validation      |
| HTML5 & CSS3  | Structure and styling                      |
| python-dotenv | Environment variable management            |
| itsdangerous  | Secure, time-limited password reset tokens |
| smtplib       | Email delivery through Gmail SMTP          |

## Project Structure

```text
job-tracker/
│
├── app.py
├── README.md
├── requirements.txt
├── .env.example
├── .gitignore
├── alembic.ini
│
├── engine/
│   └── engine.py
│
├── models/
│   └── models.py
│
├── migrations/
│   ├── env.py
│   ├── script.py.mako
│   └── versions/
│
├── static/
│   ├── app.js
│   ├── login.js
│   ├── reset_password.js
│   ├── style.css
│   └── login.css
│
└── templates/
    ├── login.html
    ├── home.html
    ├── archive.html
    ├── accepted_application.html
    ├── add_application.html
    ├── edit_job.html
    ├── delete_confirmation.html
    ├── forgot_password.html
    ├── profile.html
    ├── register.html
    ├── reset_password.html
    ├── view_job.html
    └── partials/
```

*Note: The structure above represents the main project files. Some templates and supporting files may vary as the project evolves.*

## Installation & Setup

### Prerequisites

- Python 3.14 (used in the current development environment).
- pip.
- Git (optional).
- Gmail account for password reset email functionality.

SQLite is used for local database storage, so a separate database server is not required.

### 1. Clone or Extract the Project

If using Git:

```bash
git clone <repository-url>
cd job-tracker
```

Alternatively, extract the project ZIP and navigate to its directory.

### 2. Create a Virtual Environment

**Windows PowerShell:**

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

**macOS / Linux:**

```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install Dependencies

Create a `requirements.txt` file containing:

```text
Flask
Flask-Login
SQLAlchemy
Alembic
Werkzeug
itsdangerous
python-dotenv
```

Then install the dependencies:

```bash
python -m pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory, alongside `app.py`.

Example:

```env
SECRET_KEY=your_persistent_secret_key

MAIL_USERNAME=your_gmail@gmail.com
MAIL_PASSWORD=your_google_app_password
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
```

**Environment variable descriptions:**

| Variable      | Description                                                            |
| ------------- | ---------------------------------------------------------------------- |
| SECRET_KEY    | Persistent Flask secret key used for signing sessions and reset tokens |
| MAIL_USERNAME | Gmail account used to send password reset emails                       |
| MAIL_PASSWORD | Google App Password used for SMTP authentication                       |
| MAIL_SERVER   | Gmail SMTP server                                                      |
| MAIL_PORT     | SMTP port using STARTTLS                                               |

Generate a secure secret key using:

```bash
python -c "import secrets; print(secrets.token_hex(32))"
```

Copy the generated value into `SECRET_KEY`.

**Gmail configuration:**

1. Enable 2-Step Verification on your Google Account.
2. Generate a Google App Password.
3. Use that App Password for `MAIL_PASSWORD`.

Do not use your regular Gmail password.

**Important:** Never upload or commit your actual `.env` file to GitHub.

### 5. Set Up the Database

The project uses SQLite and SQLAlchemy.

If using the existing database, ensure the database file is located where the database engine configuration expects it.

To create or update the database schema using Alembic:

```bash
alembic upgrade head
```

Run migrations from the project root directory.

For a fresh installation, verify the database URL in `engine/engine.py` and `alembic.ini` before running migrations.

### 6. Optional: Create Initial User and Seed Data

The project includes helper scripts for development and testing.

```bash
python create_initial_user.py
python seed.py
```

Review these scripts before running them, especially if they contain predefined credentials or existing database assumptions.

`updated_password.py` is a password utility script. Review its contents before execution.

### 7. Run the Application

Start Flask:

```bash
python app.py
```

Open the local application in your browser:

```text
http://127.0.0.1:5000
```

You can now register an account, log in, and start managing job applications.


## Running with Docker

The project includes Docker support to build and run the Job Tracker application inside a container.

### Prerequisites

- Docker Desktop
- Docker Engine running

### 1. Configure Environment Variables

Create a `.env` file using the provided `.env.example` template.

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env
```

**macOS / Linux:**

```bash
cp .env.example .env
```

Update the `.env` file with your actual credentials:

```env
SECRET_KEY=your_persistent_secret_key

MAIL_USERNAME=your_gmail@gmail.com
MAIL_PASSWORD=your_google_app_password
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
```

Never commit or share your actual `.env` file.

### 2. Build the Docker Image

From the project root directory, run:

```bash
docker build -t job-tracker .
```

**Command explanation:**

- `docker build` builds the Docker image.
- `-t job-tracker` assigns a name to the image.
- `.` specifies the current directory as the build context.

### 3. Run the Docker Container

Run the following command:

```bash
docker run -d --name job-tracker -p 5000:5000 --env-file .env -v job-tracker-data:/job-tracker/data job-tracker
```

**Command explanation:**

| Option | Purpose |
|---|---|
| `-d` | Runs the container in detached mode |
| `--name job-tracker` | Assigns a name to the container |
| `-p 5000:5000` | Maps host port 5000 to container port 5000 |
| `--env-file .env` | Passes environment variables to the container |
| `-v job-tracker-data:/job-tracker/data` | Mounts a persistent Docker volume for SQLite database storage |
| `job-tracker` | Specifies the Docker image to run |

### 4. Access the Application

Open your browser and navigate to:

```text
http://localhost:5000
```

The Job Tracker application should now be accessible through your local browser.

### 5. View Container Logs

To monitor application logs:

```bash
docker logs -f job-tracker
```

Press `Ctrl + C` to stop following the logs. This does not stop the container.

### 6. Stop and Start the Container

Stop the container:

```bash
docker stop job-tracker
```

Start it again:

```bash
docker start job-tracker
```

Check running containers:

```bash
docker ps
```

### 7. Database Persistence Using Docker Volumes

The application uses a Docker named volume called `job-tracker-data`.

The volume is mounted inside the container at:

```text
/job-tracker/data
```

This keeps the SQLite database independent of the container's writable layer.

Database records persist even when the container is stopped, removed, and recreated, provided the same Docker volume is reused.

To view available Docker volumes:

```bash
docker volume ls
```

**Important:** Removing a container does not automatically remove its named volume. Avoid deleting `job-tracker-data` unless you intentionally want to remove its stored database.

### 8. Rebuild the Image After Code Changes

Whenever application code or Docker configuration changes, rebuild the image:

```bash
docker build -t job-tracker .
```

Remove the existing container:

```bash
docker rm -f job-tracker
```

Run a new container using the updated image:

```bash
docker run -d --name job-tracker -p 5000:5000 --env-file .env -v job-tracker-data:/job-tracker/data job-tracker
```

The existing `job-tracker-data` volume will be reused, preserving your SQLite database.


## Password Reset Workflow

The application supports email-based password recovery.

1. The user selects **Forgot Password?** on the Login page.
2. The user submits their registered email address.
3. Flask searches for the associated account.
4. If an account exists, the application generates a signed reset token.
5. Gmail SMTP sends a password reset link.
6. The user opens the reset link and enters a new password.
7. Flask validates the token and updates the stored password hash.

Reset tokens are configured to expire after **30 minutes**.

## Security Considerations

- Passwords are stored using Werkzeug password hashing.
- Flask uses a persistent secret key loaded from environment variables.
- Gmail credentials are stored in `.env`.
- Password reset tokens are signed and time-limited.
- Password reset responses avoid revealing whether an email address is registered.
- Account-specific job records are associated with their respective users.

Additional production security improvements should include password reset token one-time-use protection, request rate limiting, HTTPS, and stronger email delivery infrastructure.

## Development Notes

- Frontend validation is handled through JavaScript event listeners.
- Backend validation is handled through Flask routes.
- Fetch API is used for asynchronous validation requests.
- JSON responses communicate validation results between Flask and JavaScript.
- Database operations are managed through SQLAlchemy sessions.
- Alembic manages database schema migrations.

## Before Publishing to GitHub

Check the following:

- [ ] Remove `.env` from tracked Git files.
- [ ] Add `.env` and `.venv/` to `.gitignore`.
- [ ] Create a `.env.example` containing placeholder values only.
- [ ] Add and verify `requirements.txt`.
- [ ] Remove unnecessary duplicate database files.
- [ ] Remove `__pycache__/` and `.pyc` files.
- [ ] Remove personal credentials and test accounts.
- [ ] Avoid uploading local database files containing personal information.
- [ ] Review utility scripts for hardcoded credentials.
- [ ] Make sure no real Gmail App Password or SECRET_KEY is committed.

---

**Job Tracker** — A personal project built to practice and apply Flask development, SQLAlchemy, JavaScript, database management, authentication, and frontend development.
