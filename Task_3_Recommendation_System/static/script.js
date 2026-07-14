function recommendFood(){

    const selectedFood = document.getElementById("foodSelect").value;

    const foodList = document.getElementById("foodList");

    const button = document.querySelector("button");

    button.disabled = true;

    button.innerHTML = "Finding...";

    fetch("/recommend_food",{

        method:"POST",

        headers:{

            "Content-Type":"application/json"

        },

        body:JSON.stringify({

            food:selectedFood

        })

    })

    .then(response => response.json())

    .then(data => {

        setTimeout(function(){

            foodList.innerHTML = "";

            if(data.foods.length === 0){

                foodList.innerHTML = `

                    <div class="food-card">

                        No similar foods found.

                    </div>

                `;

            }

            else{

                data.foods.forEach(function(food){

                    const card = document.createElement("div");

                    card.className = "food-card";

                    card.innerHTML = `

                        <strong>🍽 ${food}</strong>

                        <br>

                        Similar Food Category

                    `;

                    foodList.appendChild(card);

                });

            }

            button.disabled = false;

            button.innerHTML = "Find Similar Foods";

        },400);

    })

    .catch(function(){

        foodList.innerHTML = `

            <div class="food-card">

                Something went wrong.

            </div>

        `;

        button.disabled = false;

        button.innerHTML = "Find Similar Foods";

    });

}