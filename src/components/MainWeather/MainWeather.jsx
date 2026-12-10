import './MainWeather.css';
import { useQuery } from '@tanstack/react-query';
import { getWeatherImage } from '../../utils/getWeatherImage';

function MainWeather({ cityName }) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['dayForecast', cityName],
    queryFn: async () => {
      const response = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=249085e15af34328ad0161221260511&q=${cityName}&days=3&aqi=no&alerts=yes`,
      );
      const result = await response.json();

      if (result.error || !response.ok) {
        throw new Error(
          result.error?.message || 'City could not be found',
        );
      }

      return result;
    },
  });

  if (!cityName.trim()) {
    return <h1> Please add a city </h1>;
  }

  if (isLoading) {
    return <h1> Loading... </h1>;
  }

  if (isError) {
    return <h1> City is not found </h1>;
  }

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
