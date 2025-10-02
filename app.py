from flask import Flask, render_template, request, jsonify

app = Flask(__name__)


def convert_units(value, conversion):
    value = float(value)
    if conversion == "cm_to_in":
        return f"{value} cm = {round(value / 2.54, 2)} in"
    elif conversion == "in_to_cm":
        return f"{value} in = {round(value * 2.54, 2)} cm"
    elif conversion == "kg_to_lb":
        return f"{value} kg = {round(value * 2.20462, 2)} lbs"
    elif conversion == "lb_to_kg":
        return f"{value} lbs = {round(value / 2.20462, 2)} kg"
    elif conversion == "c_to_f":
        return f"{value} °C = {round((value * 9/5) + 32, 2)} °F"
    elif conversion == "f_to_c":
        return f"{value} °F = {round((value - 32) * 5/9, 2)} °C"
    elif conversion == "min_to_hr":
        return f"{value} min = {round(value / 60, 2)} hr"
    elif conversion == "hr_to_min":
        return f"{value} hr = {round(value * 60, 2)} min"
    else:
        return "Invalid conversion"

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/convert", methods=["POST"])
def convert():
    data = request.json
    value = data.get("value")
    conversion = data.get("conversion")

    try:
        result = convert_units(value, conversion)
        return jsonify({"result": result})
    except Exception as e:
        return jsonify({"error": str(e)})
    
if __name__ == "__main__":
    app.run(debug=True)
