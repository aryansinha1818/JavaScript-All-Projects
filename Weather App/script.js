const URL = ``;
const IMG_URL = "";
const api_key = "";

const form = document.querySelector("form");
const search = document.querySelector("#search");
const weather = document.querySelector("#weather");

// whenever we call a url we do async
//when response is called we do fetch, we do await
const getWeather = async (city) => {
  weather.innerHTML = `<h2> Loading</h2>`;
  const url =
    "https://api.openweathermap.org/data/2.5/weather?lat=44.34&lon=10.99&appid={api_key}";
  const response = await fetch(url);
  const data = await response.json();
  return showWeather(data);
};

const showWeather = (data) => {
  if (data.cod == "404") {
    weather.innerHTML = `<h2>City Not Found</h2>`;
    return;
  }
  weather.innerHTML = ` <div>
     <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="">
</div>
<div>
    <h2>${data.main.temp}</h2>
    <h4>${data.weather[0].main}</h4>
</div>`;
};

form.addEventListener("submit", function (e) {
  //submit - restricts reload
  getWeather(search.value);
  e.preventDefault();
});
