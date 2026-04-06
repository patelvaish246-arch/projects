from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
import csv
import os
from datetime import datetime

app = Flask(__name__, template_folder="templates")
CORS(app)

FILE = "data.csv"

# ===== CREATE CSV FILE =====
if not os.path.exists(FILE):
    with open(FILE, mode='w', newline='') as f:
        writer = csv.writer(f)
        writer.writerow(["id","name","email","phone","department","year","event","fee","time"])


# =========================
# 🔵 PAGE ROUTES (IMPORTANT)
# =========================

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/dashboard')
def dashboard():
    return render_template('dashboard.html')

@app.route('/register')
def register_page():
    return render_template('register.html')


# =========================
# 🔵 API ROUTES
# =========================

@app.route('/api/register', methods=['POST'])
def register():
    data = request.json

    required = ["name", "email", "phone", "dept", "year", "event"]
    for field in required:
        if field not in data or not data[field]:
            return jsonify({"error": f"{field} is required"}), 400

    new_id = int(datetime.now().timestamp())

    with open(FILE, mode='a', newline='') as f:
        writer = csv.writer(f)
        writer.writerow([
            new_id,
            data["name"],
            data["email"],
            data["phone"],
            data["dept"],
            data["year"],
            data["event"],
            data.get("fee", 0),
            datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        ])

    return jsonify({"message": "Registration successful"})


@app.route('/api/registrations', methods=['GET'])
def get_data():
    result = []

    with open(FILE, mode='r') as f:
        reader = csv.DictReader(f)
        for row in reader:
            result.append(row)

    return jsonify(result)


@app.route('/api/delete/<id>', methods=['DELETE'])
def delete(id):
    rows = []

    with open(FILE, mode='r') as f:
        reader = csv.DictReader(f)
        for row in reader:
            if row["id"] != id:
                rows.append(row)

    with open(FILE, mode='w', newline='') as f:
        writer = csv.DictWriter(f, fieldnames=["id","name","email","phone","department","year","event","fee","time"])
        writer.writeheader()
        writer.writerows(rows)

    return jsonify({"message": "Deleted successfully"})


# =========================
# RUN SERVER    
# =========================
if __name__ == "__main__":
    app.run(debug=True, port=8080)