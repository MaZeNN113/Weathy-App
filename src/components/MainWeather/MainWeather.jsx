import './MainWeather.css'

function MainWeather() {
  return (
    <div className='main-weather'>
      <div className='weather-text'>
        <div className='city'>${data.location.name}</div>

        <div className='rain-chance'>
          Chance of rain: ${data.current.chance_of_rain}%
        </div>

        <div className='city-temp'>${Math.round(data.current.temp_c)}°</div>
      </div>

      <div className='weather-emoji-container'>
        <img
          src='images/weather_icons_${getWeatherImage(data.current.condition.code)}.png'
          className='weather-image'
        />
      </div>
    </div>
  );
}

export default MainWeather;