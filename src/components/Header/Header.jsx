import './Header.css';

function Header({ handleCity, cityName, getWeather }) {
  return (
    <header>
      <div className='left-section'>
        <a href='index.html'>
          <div className='logo-container'>
            <i className='fa-solid fa-sun weathy-icon'></i>
          </div>
        </a>
      </div>

      <div className='middle-section'>
        <div className='search-box-container'>
          <input
            type='text'
            id='search-box'
            placeholder='Enter city'
            onChange={handleCity}
            onKeyDown={(event) => event.key === 'Enter' && getWeather(cityName)}
          />
        </div>
      </div>

      <div className='right-section'>
        <button className='dark-mode-button'>
          <i className='fa-solid fa-moon dark-mode-icon'></i>
        </button>
      </div>
    </header>
  );
}

export default Header;
