import DayForecast from './components/DayForecast/DayForecast';
import Header from './components/Header/Header';
import MainWeather from './components/MainWeather/MainWeather';
import WeatherInfo from './components/WeatherInfo/WeatherInfo';
import WeekForecast from './components/WeekForecast/WeekForecast';

function App() {
  return (
    <div class="weather-details">
      <Header />
      <MainWeather />
      <WeatherInfo />
      <DayForecast />
      <WeekForecast />
    </div>
  );
}

export default App;
