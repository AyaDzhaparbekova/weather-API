const apiKey = "81262f40bfaacf176b487d9d657f8eb2";

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", getWeather);

function getWeather() {
  const city = document.getElementById("cityInput").value;

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(response => response.json())
    .then(data => {
      if (data.cod !== 200) {
        document.getElementById("error").innerText = data.message;
        return;
      }

      document.getElementById("weather").innerHTML =
        `Temperature: ${data.main.temp}°C <br>
         Weather: ${data.weather[0].description}`;

      document.getElementById("error").innerText = "";
    })
    .catch(() => {
      document.getElementById("error").innerText = "Error getting weather";
    });
}





