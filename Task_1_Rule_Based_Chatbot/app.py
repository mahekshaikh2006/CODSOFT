from flask import Flask, render_template, request, jsonify
from datetime import datetime

app = Flask(__name__)


def get_reply(user_text):

    message = user_text.lower().strip()

    words = message.split()

    if "hello" in words or "hi" in words or "hey" in words:
        return "Hello! Nice to meet you. 😊"

    elif "how" in words and "are" in words:
        return "I'm doing well. Hope you're having a great day!"

    elif "name" in words:
        return "I'm a Rule-Based Chatbot created using Flask."

    elif "python" in words:
        return "Python is simple, powerful, and widely used for AI."

    elif "flask" in words:
        return "Flask is a lightweight Python framework used to build web applications."

    elif "html" in words:
        return "HTML is used to create the structure of a webpage."

    elif "css" in words:
        return "CSS is used to design and style web pages."

    elif "javascript" in words:
        return "JavaScript makes websites interactive."

    elif "ai" in words:
        return "Artificial Intelligence enables machines to perform tasks that usually require human intelligence."

    elif "time" in words:
        return "Current Time : " + datetime.now().strftime("%I:%M %p")

    elif "date" in words:
        return "Today's Date : " + datetime.now().strftime("%d-%m-%Y")

    elif "thanks" in words or "thank" in words:
        return "Happy to help! 😊"

    elif "bye" in words:
        return "Goodbye! Have a wonderful day."

    elif "help" in words:
        return "You can ask me about Python, HTML, CSS, JavaScript, AI, date or time."

    else:
        return "Sorry! I don't have an answer for that yet."


@app.route("/")
def home():

    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():

    user_text = request.json["message"]

    reply = get_reply(user_text)

    return jsonify({

        "reply": reply

    })


if __name__ == "__main__":
    app.run(debug=True)