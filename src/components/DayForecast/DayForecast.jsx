import './DayForecast.css';
import { useQuery } from '@tanstack/react-query';
import { getWeatherImage } from '../../utils/getWeatherImage';

function DayForecast({ cityName }) {
  const { data, isError, isLoading } = useQuery({
    queryKey: ['dayForecast', cityName],
    queryFn: async () => {
      const response = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=249085e15af34328ad0161221260511&q=${cityName}&days=3&aqi=no&alerts=yes`,
      );
      const result = await response.json();

      if (result.error || !response.ok) {
        throw new Error(result.error?.message || 'City could not be found');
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
    <div className='day-forecast'>
      <div className='title'>Today's Forecast</div>

      <div className='days-forecast-container'>
        <div className='forecast-card'>
          <p className='hour'>6:00 AM</p>

          <img
            src={`/images/weather_icons_${getWeatherImage(data?.forecast.forecastday[0].hour[6].condition.code)}.png`}
            className='weather-image-forecast'
          />

          <div className='temp am6-temp'>
            {Math.round(data?.forecast.forecastday[0].hour[6].temp_c)}°
          </div>
        </div>

        <div className='forecast-card'>
          <p className='hour'>9:00 AM</p>

          <img
            src={`/images/weather_icons_${getWeatherImage(data?.forecast.forecastday[0].hour[9].condition.code)}.png`}
            className='weather-image-forecast'
          />

          <div className='temp am9-temp'>
            {Math.round(data?.forecast.forecastday[0].hour[9].temp_c)}°
          </div>
        </div>

        <div className='forecast-card'>
          <p className='hour'>12:00 PM</p>

          <img
            src={`/images/weather_icons_${getWeatherImage(data?.forecast.forecastday[0].hour[12].condition.code)}.png`}
            className='weather-image-forecast'
          />

          <div className='temp pm12-temp'>
            {Math.round(data?.forecast.forecastday[0].hour[12].temp_c)}°
          </div>
        </div>

        <div className='forecast-card'>
          <p className='hour'>3:00 PM</p>

          <img
            src={`/images/weather_icons_${getWeatherImage(data?.forecast.forecastday[0].hour[15].condition.code)}.png`}
            className='weather-image-forecast'
          />

          <div className='temp pm3-temp'>
            {Math.round(data?.forecast.forecastday[0].hour[15].temp_c)}°
          </div>
        </div>

        <div className='forecast-card'>
          <p className='hour'>6:00 PM</p>

          <img
            src={`/images/weather_icons_${getWeatherImage(data?.forecast.forecastday[0].hour[18].condition.code)}.png`}
            className='weather-image-forecast'
          />

          <div className='temp pm6-temp'>
            {Math.round(data?.forecast.forecastday[0].hour[18].temp_c)}°
          </div>
        </div>

        <div className='forecast-card'>
          <p className='hour'>9:00 PM</p>

          <img
            src={`/images/weather_icons_${getWeatherImage(data?.forecast.forecastday[0].hour[21].condition.code)}.png`}
            className='weather-image-forecast'
          />

          <div className='temp pm9-temp'>
            {Math.round(data?.forecast.forecastday[0].hour[21].temp_c)}°
          </div>
        </div>
      </div>
    </div>
  );
}

export default DayForecast;
