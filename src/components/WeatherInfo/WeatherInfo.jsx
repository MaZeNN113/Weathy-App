import './WeatherInfo.css';
import { useQuery } from '@tanstack/react-query';

function WeatherInfo({ cityName }) {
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
    <div className='more-details'>
      <div className='air-conditions-title'>AIR CONDITIONS</div>

      <div className='first-row-container'>
        <div className='real-feel'>
          <div className='temp-info'>
            <i className='fa-solid fa-temperature-half temp-icon'></i>

            <div className='real-feel-info'>
              <div className='real-feel-title'>Real Feel</div>

              <div className='real-feel-content'>
                {Math.round(data?.current.feelslike_c)}°
              </div>
            </div>
          </div>
        </div>

        <div className='wind'>
          <div className='wind-info'>
            <i className='fa-solid fa-wind wind-icon'></i>

            <div className='wind-info-container'>
              <div className='wind-title'>Wind</div>

              <div className='wind-content'>{data?.current.wind_kph} km/h</div>
            </div>
          </div>
        </div>
      </div>

      <div className='second-row-container'>
        <div className='chance-of-rain'>
          <div className='chance-of-rain-info'>
            <i className='fa-solid fa-droplet chance-of-rain-icon'></i>

            <div className='chance-of-rain-container'>
              <div className='chance-of-rain-title'>Chance of rain</div>

              <div className='chance-of-rain-content'>
                {data?.current.chance_of_rain}%
              </div>
            </div>
          </div>
        </div>

        <div className='uv-index-rain'>
          <div className='uv-index-info'>
            <i className='fa-solid fa-sun uv-index-icon'></i>

            <div className='uv-index-info-container'>
              <div className='uv-index-title'>UV Index</div>

              <div className='uv-index-content'>{data?.current.uv}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherInfo;
