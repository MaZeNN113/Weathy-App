import { useState } from 'react';
import DayForecast from './components/DayForecast/DayForecast';
import Header from './components/Header/Header';
import MainWeather from './components/MainWeather/MainWeather';
import WeatherInfo from './components/WeatherInfo/WeatherInfo';
import WeekForecast from './components/WeekForecast/WeekForecast';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

function App() {
  const client = new QueryClient();
  const [cityName, setCityName] = useState('');

  function handleCity(event) {
    if (!cityName) {
      return <h1>Hello</h1>;
    } else {
      setCityName(event.target.value);
    }
  }

  return (
    <div class='weather-details'>
      <QueryClientProvider client={client}>
        <Header handleCity={handleCity} />
        <MainWeather cityName={cityName} />
        <WeatherInfo cityName={cityName} />
        <DayForecast cityName={cityName} />
        <WeekForecast cityName={cityName} />
      </QueryClientProvider>
    </div>
  );
}

export default App;

// https://api.weatherapi.com/v1/forecast.json?key=249085e15af34328ad0161221260511&q=${cityName}&days=3&aqi=no&alerts=yes
