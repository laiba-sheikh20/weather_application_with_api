let cityName = document.querySelector(".weather_city");
let dateTime = document.querySelector(".weather_datetime");
let w_forecast = document.querySelector(".weather_forecast");
let w_icon = document.querySelector(".weather_icon");
let w_temperature = document.querySelector(".weater_temperature");
let w_temp_min = document.querySelector(".weather_min");
let w_temp_max = document.querySelector(".weather_max");

let w_feelsLike = document.querySelector(".weather_feelsLike");
let w_humidity = document.querySelector(".weather_humidity");
let w_wind = document.querySelector(".weather_wind");
let w_pressure = document.querySelector(".weather_pressure");

let city_search = document.querySelector(".weather_search");
 
let city = "Karachi";

city_search.addEventListener("submit", (e) => {
    e.preventDefault();
    let cityName = document.querySelector(".city_name");
    city = cityName.value;
    getWeatherData();
    cityName.value = "";
})

const getCountryName = (countryCode) => {
  return new Intl.DisplayNames([countryCode], { type: "region" }).of(
    countryCode
  );
};

const getDateTime = (time)=>{
   const curDate = new Date(time * 1000);
   const options = {
    weekDay : "long",
    year: "numeric",
    month:"long",
    day: "numeric",
    hour: "numeric",
    minute: "numeric"
   }
   const formatter = new Intl.DateTimeFormat("en-US",options);
   return formatter.format(curDate);
}

const getWeatherData = async () => {
  const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&APPID=32368885bdc5a03abda73a03dee35750
`;
  try {
    const res = await fetch(weatherUrl);
    const data = await res.json();
    console.log(data);

    const { main, name, weather, wind, sys, dt } = data;

    cityName.innerHTML = `${name}, ${getCountryName(sys.country)}`;
    dateTime.innerHTML = getDateTime(dt);
    w_forecast.innerHTML = `${weather[0].main}`;
    w_icon.innerHTML = `<img src="http://openweathermap.org/img/wn/${weather[0].icon}@4x.png" />`;
    w_temperature.innerHTML = `${main.temp}&#176`;
    w_temp_min.innerHTML = `Min: ${main.temp_min.toFixed()}&#176`;
    w_temp_max.innerHTML = `Max: ${main.temp_max.toFixed()}&#176`;
    w_feelsLike.innerHTML = `${main.feels_like.toFixed(2)}&#176`;
    w_humidity.innerHTML = `${main.humidity}%`;
    w_wind.innerHTML = `${wind.speed}m/s`;
    w_pressure.innerHTML = `${main.pressure}hPa`;
} catch (error) {
    console.log(error);
  }
};

window.addEventListener("load", getWeatherData());
