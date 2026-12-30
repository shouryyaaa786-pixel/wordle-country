let flag;
let targetCountry;
let countriesData = [];
let dist;
async function countries() {
    let res = await fetch("countries.json");
    countriesData = await res.json();

    display(countriesData);
}

function display(data) {
    let country = Math.floor(Math.random() * data.length);

    targetCountry = data[country];






    let flagURL = `https://flagcdn.com/w320/${targetCountry.iso2.toLowerCase()}.png`;

    flag = document.querySelector(".flag");
    flag.src = flagURL;




}
countries();



let continent = document.querySelector(".continent");


let capital = document.querySelector(".capital");
let textbox = document.querySelector(".input");
let message = document.querySelector(".message");
let streakCount = Number(localStorage.getItem("streak")) || 0;

let streak = document.querySelector(".streak");


streak.textContent = `Streak: ${streakCount} `;

textbox.addEventListener("input", () => {
    console.log(textbox.value);
})

textbox.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {


        let guess = textbox.value.trim();
        let guessedCntry = countriesData.find((country) => {
            return country.name.toLowerCase() === guess.toLowerCase();
        });

        if (guessedCntry) {
            // let lat1=guessedCntry.lat;
            // let lon1=guessedCntry.lon;

            dist = distance(guessedCntry, targetCountry); console.log(dist.toFixed(2) + "km");
        } else {
            message.textContent = "country not found";
        }
        if (textbox.value.toLowerCase() === targetCountry.name.toLowerCase()) {
            alert("Correct!");
            streakCount++;
            localStorage.setItem("streak", streakCount);

            // window.location.reload();
        }
        else {
            message.hidden = false;
            message.textContent = `wrong guess again! ${dist.toFixed(2)} Km away from ${guessedCntry.name}`;

            textbox.value = "";
            streakCount = 0;
            localStorage.setItem("streak", streakCount);

            // window.location.reload();

        }
    }
})


let mode = document.querySelectorAll(".mode");

let difficulty;

// console.log(targetCountry);
// console.log(targetCountry.continent);
// console.log(targetCountry.capital);

mode.forEach((btn) => {
    btn.addEventListener("click", () => {


        difficulty = btn.value;
        //  console.log(difficulty);
        if (difficulty === "easy") {
            // window.location.reload();
            continent.hidden = false;
            continent.textContent = targetCountry.continent;

            capital.hidden = false;
            capital.textContent = targetCountry.capital;
            flag.hidden = false;
            textbox.hidden = false;
            change.hidden = false;


            // console.log(difficulty);



        } else if (difficulty === "medium") {
            continent.hidden = false;
            continent.textContent = targetCountry.continent;
            flag.hidden = false;
            textbox.hidden = false;
            change.hidden = false;


            // console.log("medium")
        } else if (difficulty === "hard") {
            flag.hidden = false;
            textbox.hidden = false;
            change.hidden = false;
            // console.log("hard")
        }
        else if (difficulty === "extreme") {
             textbox.hidden = false;

        }


        mode.forEach((btn) => {
            btn.hidden = true;
        })
    })
})


function distance(guessedcntry, targetCountry) {
    let lat1 = guessedcntry.lat * Math.PI / 180;
    let lon1 = guessedcntry.lon * Math.PI / 180;


    let lat2 = targetCountry.lat * Math.PI / 180;
    let lon2 = targetCountry.lon * Math.PI / 180;

    let dlat = lat2 - lat1;
    let dlon = lon2 - lon1;

    console.log("Guessed coordinates:", guessedcntry.lat, guessedcntry.lon);
    console.log("Target coordinates:", targetCountry.lat, targetCountry.lon);
    console.log("Latitude difference:", dlat);
    console.log("Longitude difference:", dlon);
    console.log("Target country:", targetCountry.name);

    let i = Math.sin(dlat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dlon / 2) ** 2;

    let c = 2 * Math.atan2(Math.sqrt(i), Math.sqrt(1 - i));

    let R = 6371;
    let distance = R * c

    return distance;


}



let change = document.querySelector(".change")

change.addEventListener("click", () => {
    window.location.reload();
})



