from flask import Flask, jsonify, request, render_template
import json

app = Flask(__name__)

DATA_FILE = "data.json"

@app.route("/")
def home():
    return render_template("index.html")

# Read the JSON file
def load_data():
    with open(DATA_FILE, "r", encoding="utf-8") as file:
        return json.load(file)


# Save changes to the JSON file
def save_data(data):
    with open(DATA_FILE, "w", encoding="utf-8") as file:
        json.dump(data, file, indent=4)


# Get all game data
@app.route("/api/data", methods=["GET"])
def get_data():
    data = load_data()
    return jsonify(data)


# Update an objective
@app.route("/api/complete", methods=["POST"])
def complete_objective():

    data = load_data()
    update = request.get_json()

    objective_id = update["id"]
    player = update["player"]
    completed = update["completed"]

    for category in data["objectives"].values():

        for objective in category:

            if objective["id"] == objective_id:

                objective[player] = completed

                save_data(data)

                return jsonify({"success": True})

    return jsonify({"error": "Objective not found"}), 404


if __name__ == "__main__":
    app.run(debug=True)
