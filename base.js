const xhr = new XMLHttpRequest();
    

    xhr.onload = function() {
        if(xhr.staus === 200){
            const data = JSON.parse(xhrresponseText);
        }
    };

    xhr.open("GET", "player.json");
    xhr.send();