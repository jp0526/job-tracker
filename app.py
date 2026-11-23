from flask import Flask, render_template
from engine.engine import Session
from models.models import Jobs

app = Flask(__name__)

@app.route("/")
def home():
    with Session() as session:
        jobs = session.query(Jobs).all()
        return render_template('home.html', jobs = jobs)

if __name__ == "__main__":
    app.run(debug=True)