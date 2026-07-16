// console.log("Hello check")

const apiKey="86086eca2c0ddd34d9872997aa7598e5";
let url= "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";

const searchBox = document.querySelector(".search .city")

const searchBtn = document.querySelector(".search button")


async function CheckWeather(city) {
    const response= await fetch(url +city + `&appid=${apiKey}`);

    var data = await response.json();
    console.log(data)

    document.querySelector(".City").innerHTML =data.name

    document.querySelector(".temp1").innerHTML=Math.round(data.main.temp)+"°C"
    document.querySelector(".humidity").innerHTML=data.main.humidity+"%"
    
    document.querySelector(".windspeed").innerHTML=data.wind.speed+"Km/h"

}



searchBtn.addEventListener("click",(()=>{
    
    CheckWeather(searchBox.value)

}))