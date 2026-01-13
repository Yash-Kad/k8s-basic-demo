from flask import Flask, jsonify
import json
import os

app = Flask(__name__)

@app.route("/people", methods=["GET"])
def get_people():
    # Adding error handling for missing file
    if not os.path.exists("details.json"):
        return jsonify([{"name": "System", "age": "No data found"}])
    with open("details.json", "r") as file:
        data = json.load(file)
    return jsonify(data)

if __name__ == "__main__":
    app.run(port=8000, host="0.0.0.0")
