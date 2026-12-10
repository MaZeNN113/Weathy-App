import dayjs from 'dayjs';
import './WeekForecast.css';
import { useQuery } from '@tanstack/react-query';
import { getWeatherImage } from '../../utils/getWeatherImage';

function WeekForecast({ cityName }) {
  const today = dayjs();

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
    <div className='week-forecast'>
      <p className='week-forecast-title'>3-DAY FORCAST</p>

      <div className='week-forecast-card'>
        <p className='week-day-title first-day'>Today</p>

        <div className='icon-description-container'>
          <img
            src={`images/weather_icons_${getWeatherImage(data?.forecast.forecastday[0].day.condition.code)}.png`}
            className='weather-image-forecast'
          />
          <div className='temp-description day-one-description'>
            {data?.forecast.forecastday[0].day.condition.text}
          </div>
        </div>

        <div className='degrees day-one-degrees'>
          <b>{Math.round(data?.forecast.forecastday[0].day.maxtemp_c)}</b>/
          {Math.round(data?.forecast.forecastday[0].day.mintemp_c)}°
        </div>
      </div>

      <div className='week-forecast-card'>
        <p className='week-day-title second-day'>
          {today.add(1, 'day').format('ddd')}
        </p>

        <div className='icon-description-container'>
          <img
            src={`images/weather_icons_${getWeatherImage(data?.forecast.forecastday[1].day.condition.code)}.png`}
            className='weather-image-forecast'
          />
          <div className='temp-description day-two-description'>
            {data?.forecast.forecastday[1].day.condition.text}
          </div>
        </div>

        <div className='degrees day-two-degrees'>
          <b>{Math.round(data?.forecast.forecastday[1].day.maxtemp_c)}</b>/
          {Math.round(data?.forecast.forecastday[1].day.mintemp_c)}°
        </div>
      </div>

      <div className='week-forecast-card'>
        <p className='week-day-title third-day'>
          {today.add(2, 'day').format('ddd')}
        </p>

        <div className='icon-description-container'>
          <img
            src={`images/weather_icons_${getWeatherImage(data?.forecast.forecastday[2].day.condition.code)}.png`}
            className='weather-image-forecast'
          />
          <div className='temp-description day-three-description'>
            {data?.forecast.forecastday[2].day.condition.text}
          </div>
        </div>

        <div className='degrees day-three-degrees'>
          <b> {Math.round(data?.forecast.forecastday[2].day.maxtemp_c)}</b>/
          {Math.round(data?.forecast.forecastday[2].day.mintemp_c)}°
        </div>
      </div>

      {/* <div className='week-forecast-card'>
        <p className='week-day-title fourth-day'>
          ${today.add(3, 'day').format('ddd')}
        </p>

        <div className='icon-description-container'>
          <img
            src={`images/weather_icons_${getWeatherImage(data?.forecast.forecastday[3].day.condition.code)}.png`}
            className='weather-image-forecast'
          />
          <div className='temp-description day-four-description'>
            ${data?.forecast.forecastday[3].day.condition.text}
          </div>
        </div>

        <div className='degrees day-four-degrees'>
          <b>${Math.round(data?.forecast.forecastday[3].day.maxtemp_c)}</b>/$
          {Math.round(data?.forecast.forecastday[3].day.mintemp_c)}°
        </div>
      </div> */}

      {/* <div className='week-forecast-card'>
        <p className='week-day-title fifth-day'>
          ${today.add(4, 'day').format('ddd')}
        </p>

        <div className='icon-description-container'>
          <img
            src='images/weather_icons_${getWeatherImage(data?.forecast.forecastday[4].day.condition.code)}.png'
            className='weather-image-forecast'
          />
          <div className='temp-description day-five-description'>
            ${data?.forecast.forecastday[4].day.condition.text}
          </div>
        </div>

        <div className='degrees day-five-degrees'>
          <b>${Math.round(data?.forecast.forecastday[4].day.maxtemp_c)}</b>/$
          {Math.round(data?.forecast.forecastday[4].day.mintemp_c)}°
        </div>
      </div>

      <div className='week-forecast-card'>
        <p className='week-day-title sixth-day'>
          ${today.add(5, 'day').format('ddd')}
        </p>

        <div className='icon-description-container'>
          <img
            src='images/weather_icons_${getWeatherImage(data?.forecast.forecastday[5].day.condition.code)}.png'
            className='weather-image-forecast'
          />
          <div className='temp-description day-six-description'>
            ${data?.forecast.forecastday[5].day.condition.text}
          </div>
        </div>

        <div className='degrees day-six-degrees'>
          <b>${Math.round(data?.forecast.forecastday[5].day.maxtemp_c)}</b>/$
          {Math.round(data?.forecast.forecastday[5].day.mintemp_c)}°
        </div>
      </div>

      <div className='week-forecast-card'>
        <p className='week-day-title seventh-day'>
          ${today.add(6, 'day').format('ddd')}
        </p>

        <div className='icon-description-container'>
          <img
            src='images/weather_icons_${getWeatherImage(data?.forecast.forecastday[6].day.condition.code)}.png'
            className='weather-image-forecast'
          />
          <div className='temp-description day-seven-description'>
            ${data?.forecast.forecastday[6].day.condition.text}
          </div>
        </div>

        <div className='degrees day-seven-degrees'>
          <b>${Math.round(data?.forecast.forecastday[6].day.maxtemp_c)}</b>/$
          {Math.round(data?.forecast.forecastday[6].day.mintemp_c)}°
        </div>
      </div> */}
    </div>
  );
}

export default WeekForecast;
