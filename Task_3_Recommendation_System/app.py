from flask import Flask, render_template, request, jsonify

import pandas as pd

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

app = Flask(__name__)


food_data = pd.read_csv("dataset/foods.csv")

vectorizer = TfidfVectorizer()

food_vectors = vectorizer.fit_transform(food_data["Category"])

similarity_scores = cosine_similarity(food_vectors)


def find_similar_food(selected_food):

    if selected_food not in food_data["Food"].values:

        return []

    food_index = food_data[food_data["Food"] == selected_food].index[0]

    score_list = list(enumerate(similarity_scores[food_index]))

    score_list.sort(key=lambda item: item[1], reverse=True)

    suggested_foods = []

    for item in score_list[1:6]:

        suggested_foods.append(

            food_data.iloc[item[0]]["Food"]

        )

    return suggested_foods


@app.route("/")
def home():

    return render_template(

        "index.html",

        foods=food_data["Food"].tolist()

    )


@app.route("/recommend_food", methods=["POST"])
def recommend_food():

    food_name = request.json.get("food")

    recommendations = find_similar_food(food_name)

    return jsonify({

        "foods": recommendations

    })


if __name__ == "__main__":
    app.run(debug=True)