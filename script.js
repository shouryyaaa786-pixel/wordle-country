async function countries() {
    let res = await fetch("countries.json");
    let data = await res.json();

    display(data);
}

function display(data) {
    let country = Math.floor(Math.random() * data.length);

    targetCountry = data[country];
    continent=data[continent];
    capital=data[capital];



    let flagURL = `https://flagcdn.com/w320/${targetCountry.iso2.toLowerCase()}.png`;

    let flag = document.querySelector(".flag");
    flag.src = flagURL;

    console.log(targetCountry.name);

     
}

countries();


let continent=document.querySelector(".continent");


let capital=document.querySelector(".capital");
let textbox = document.querySelector(".input");
let message = document.querySelector(".message");
let streakCount=Number(localStorage.getItem("streak"))||0;

let streak = document.querySelector(".streak");


streak.textContent = `Streak: ${streakCount} `;

textbox.addEventListener("input",()=>{
    console.log(textbox.value);
})

textbox.addEventListener("keydown",(e)=>{
    if(e.key==="Enter"){
        if(textbox.value.toLowerCase()===targetCountry.name.toLowerCase()){
            alert("Correct!");
            streakCount++;
            localStorage.setItem("streak",streakCount);

            window.location.reload();
        }
        else{
            message.textContent=`wrong guess again!`;

            textbox.value="";
            streakCount=0;
            localStorage.setItem("streak",streakCount);

            window.location.reload();

        }
    }})


    let mode=document.querySelectorAll(".mode");

    let difficulty;



mode.forEach((btn)=>{
    btn.addEventListener("click",()=>{
       
        difficulty=btn.value;
        //  console.log(difficulty);
         if(difficulty=="easy"){
        // continent.hidden=false;
        // capital.hidden=false;
        // flag.hidden=false
        console.log(difficulty);
        


     }else if(difficulty="medium"){
        console.log("medium")
     }else{
        console.log("hard")
     }
    })})



