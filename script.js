const cityInput =
document.getElementById("cityInput");

const searchBtn =
document.getElementById("searchBtn");

const weatherCard =
document.getElementById("weatherCard");

const API_KEY =
"9e58748de970a1294eb67d0ddfaef43d";

async function getWeather(city){

try{

weatherCard.innerHTML =
"<p>Loading...</p>";

const response = await fetch(

`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`

);

if(!response.ok){

throw new Error(
"City not found"
);

}

const data =
await response.json();

displayWeather(data);

}

catch(error){

weatherCard.innerHTML =

`<p>${error.message}</p>`;

}

}

function displayWeather(data){

const city =
data.name;

const country =
data.sys.country;

const temp =
data.main.temp;

const humidity =
data.main.humidity;

const wind =
data.wind.speed;

const description =
data.weather[0].description;

weatherCard.innerHTML =

`
<h2>${city}, ${country}</h2>

<p class="weather-value">
🌡 Temperature:
${temp} °C
</p>

<p class="weather-value">
💧 Humidity:
${humidity}%
</p>

<p class="weather-value">
🌬 Wind Speed:
${wind} m/s
</p>

<p class="weather-value">
☁ Condition:
${description}
</p>
`;

}

searchBtn.addEventListener("click",()=>{

const city =
cityInput.value.trim();

if(city){

getWeather(city);

}

});

cityInput.addEventListener(
"keypress",
(e)=>{

if(e.key==="Enter"){

searchBtn.click();

}

});