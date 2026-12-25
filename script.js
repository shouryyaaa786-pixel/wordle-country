async function countries() {
    let res = await fetch("countries.json");
    let data = await res.json();

    display(data);
}

function display(data) {
    let country = Math.floor(Math.random() * data.length);

    targetCountry = data[country];



    let flagURL = `https://flagcdn.com/w320/${targetCountry.iso2.toLowerCase()}.png`;

    let flag = document.querySelector(".flag");
    flag.src = flagURL;

    console.log(targetCountry.name);
}

countries();



let textbox = document.querySelector(".input");
let message = document.querySelector(".message");
let streak = document.querySelector(".streak");

streak.textContent = `streak:${localStorage.getItem("streak") || 0}`;

textbox.addEventListener("input",()=>{
    console.log(textbox.value);
})

window.addEventListener("keydown",(e)=>{
    if(e.key==="Enter"){
        if(textbox.value.toLowerCase()===targetCountry.name.toLowerCase()){
            alert("Correct!");
            streak++;
            localStorage.setItem("streak",streak);

            window.location.reload();
        }
        else{
            message.textContent=`wrong guess again!`;

            textbox.value="";

        }
    }})
