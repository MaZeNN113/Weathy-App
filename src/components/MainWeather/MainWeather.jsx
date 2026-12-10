import './MainWeather.css';
import { useQuery } from '@tanstack/react-query';
import { getWeatherImage } from '../../utils/getWeatherImage';

function MainWeather({ cityName }) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['dayForecast', cityName],
    queryFn: () => {
      return fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=249085e15af34328ad0161221260511&q=${cityName}&days=3&aqi=no&alerts=yes`,
      )
        .then((res) => res.json())
        .then((data) => data);
    },
  });

  if (!cityName) return <h1> Please add a city </h1>;

  if (isLoading) return <h1> Loading... </h1>;

  if (isError) return <h1> Something wrong happend </h1>;

  return (
    <div className='main-weather'>
      <div className='weather-text'>
        <div className='city'> {data?.location.name} </div>

        <div className='rain-chance'>
          Chance of rain: {data?.current.chance_of_rain}%
        </div>

        <div className='city-temp'> {Math.round(data?.current.temp_c)}° </div>
      </div>

      <div className='weather-emoji-container'>
        <img
          src={`images/weather_icons_${getWeatherImage(data?.current.condition.code)}.png`}
          className='weather-image'
        />
      </div>
    </div>
  );
}

export default MainWeather;
