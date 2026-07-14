const inputBox = document.getElementById("userInput");

inputBox.addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        chatNow();

    }

});


function chatNow(){

    const userText = inputBox.value.trim();

    if(userText === ""){

        return;

    }

    const conversationArea = document.getElementById("conversationArea");

    const userMessage = document.createElement("div");

    userMessage.className = "user-message";

    userMessage.innerHTML = "👤 " + userText;

    conversationArea.appendChild(userMessage);

    fetch("/chat",{

        method:"POST",

        headers:{

            "Content-Type":"application/json"

        },

        body:JSON.stringify({

            message:userText

        })

    })

    .then(response => response.json())

    .then(data => {

        const botMessage = document.createElement("div");

        botMessage.className = "bot-message";

        botMessage.innerHTML = "🤖 " + data.reply;

        conversationArea.appendChild(botMessage);

        conversationArea.scrollTop = conversationArea.scrollHeight;

    });

    inputBox.value = "";

    inputBox.focus();

}