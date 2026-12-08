# Weathy App

Weathy is a responsive weather dashboard for looking up current conditions and forecast information for cities around the world. The project is in the core weather dashboard phase, with city search and hourly and weekly forecast views built around the WeatherAPI service.

## Features

- Search for a city or country by entering a location in the header search box.
- View the current temperature and general weather condition.
- Check the chance of rain for the selected location.
- Browse a six-point today's forecast at 6 AM, 9 AM, 12 PM, 3 PM, 6 PM, and 9 PM.
- Review a 7-day forecast with daily weather descriptions and high/low temperatures.
- View air-condition details, including:
  - Real-feel temperature
  - Wind speed
  - Chance of rain
  - UV index
- Display weather icons for clear, partly cloudy, cloudy, rainy, snowy, foggy, and thunderstorm conditions.
- Use an input-validation message when no city or country is entered.
- Navigate with a responsive layout for desktop and mobile screens.

## Current Phase

The core dashboard UI and WeatherAPI integration are implemented. The repository currently combines the weather dashboard assets (`styles/`, `scripts/`, and `images/`) with a React and Vite application shell.

## Built With

- React
- Vite
- JavaScript
- HTML and CSS
- WeatherAPI forecast data
- Day.js
- Font Awesome

## Getting Started

### Prerequisites

- Node.js
- npm
- A WeatherAPI API key

### Installation

```bash
npm install
npm run dev
```

Open the local address displayed by Vite in your browser.

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## WeatherAPI Integration

The weather lookup requests a 7-day forecast using:

```text
https://api.weatherapi.com/v1/forecast.json
```

The request includes the selected city, current conditions, hourly forecast data, daily forecast data, and alert availability. If you replace or update the API integration, keep the key out of source control and provide it through a Vite environment variable such as `VITE_WEATHER_API_KEY`.

## Project Structure

```text
src/                    React and Vite application entry files
scripts/getWeather.js   Weather search and API rendering logic
styles/                 Dashboard and responsive component styles
images/                 Weather condition artwork
public/                 Public static assets
```

## Available Scripts

- `npm run dev` - Start the Vite development server
- `npm run build` - Build the app for production
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint
