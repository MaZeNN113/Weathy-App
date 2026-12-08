import dayjs from 'dayjs';
const today = dayjs();

const searchInput = document.getElementById('search-box');

searchInput.addEventListener('keydown', (event) => {
  const cityName = searchInput.value.trim();

  if (event.key === 'Enter') {
    if (cityName) {
      console.log(cityName);
      fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=249085e15af34328ad0161221260511&q=${cityName}&days=7&aqi=no&alerts=yes`,
      )
        .then((response) => response.json())
        .then((data) => {
          console.log(data);

          const html = `
            <div class="weather-details">
              
            </div>
          `;

          document.querySelector('main').innerHTML = html;
        })
        .catch((error) => {
          console.error(error);
          document.querySelector('main').innerHTML = error;
        });
    } else {
      const existingMessage = document.querySelector('.error-message-display');
      if (existingMessage) {
        existingMessage.remove();
      }

      const errorMessage = document.createElement('p');
      errorMessage.textContent = 'Please add a valid country or city';
      errorMessage.classList.add('error-message-display');

      document.querySelector('main').appendChild(errorMessage);

      return;
    }
  }
});

function getWeatherImage(code) {
  if (code === 1000) {
    return 'clear';
  } else if (code === 1003) {
    return 'partly_cloudy';
  } else if (code === 1006 || code === 1009) {
    return 'cloudy';
  } else if (code === 1012) {
    return 'haze';
  } else if (
    code === 1276 ||
    code === 1273 ||
    code === 1243 ||
    code === 1240 ||
    code === 1201 ||
    code === 1198 ||
    code === 1095 ||
    code === 1192 ||
    code === 1189 ||
    code === 1186 ||
    code === 1183 ||
    code === 1180 ||
    code === 1063
  ) {
    return 'rain';
  } else if (code === 1135 || code === 1147) {
    return 'fog';
  } else if (code === 1087) {
    return 'thunderstorm';
  } else if (
    code === 1066 ||
    code === 1282 ||
    code === 1258 ||
    code === 1225 ||
    code === 1222 ||
    code === 1219 ||
    code === 1216 ||
    code === 1213 ||
    code === 1210 ||
    code === 1114
  ) {
    return 'snow';
  } else {
    return 'sunrise';
  }
}

{
  /* <img src="images/weather_icons_clear_night.png" class=""> */
}
