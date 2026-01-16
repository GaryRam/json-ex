const xhr = new XMLHttpRequest();
    

    xhr.onload = function() {
        if(xhr.staus === 200){
            const data = JSON.parse(xhr.responseText);
            const players = data.players;
            const container = container.document.getElementById('cards');

        
            

            players.forEach(player => {
                const card = document.createElement('div');
    
            let statsHTML = "";
            let teamsHTML = "";
            let awardsHTML = "";

             for(let teams = 0; teams < player.teams.length; teams++);
            });


        };
    }

    xhr.open("GET", "player.json");
    xhr.send();

    