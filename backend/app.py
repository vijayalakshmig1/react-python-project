from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/api/message", methods=["GET"])
def get_message():
    return jsonify({"message": "Hello from Python Backend"})

@app.route("/api/greet", methods=["POST"])
def greet():
    data = request.get_json()
    print("Received data:", data)  # <-- ADD THIS LINE
    name = data.get("name", "Guest")
    return jsonify({"message": f"Hello, {name}! Welcome from Python Backend."})

if __name__ == "__main__":
    app.run(debug=True)

