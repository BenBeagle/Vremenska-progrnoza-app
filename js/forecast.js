const API_KEY = 'HgCgkdRKXLFAAa29wl6hDAQTM9W4Vwt7';

export const fetchForecast = async (key, days = 1) => {
  const endpoint = days === 1 
    ? `https://dataservice.accuweather.com/forecasts/v1/daily/1day/${key}?apikey=${API_KEY}&details=true&metric=true`
    : `https://dataservice.accuweather.com/forecasts/v1/daily/5day/${key}?apikey=${API_KEY}&details=true&metric=true`;

  const res = await fetch(endpoint);
  return res.ok ? res.json() : null;
};

export const fetchCurrentTemp = async key => {
  const res = await fetch(`https://dataservice.accuweather.com/currentconditions/v1/${key}?apikey=${API_KEY}&details=true`);
  const data = await res.json();
  return data && data.length ? data[0].Temperature.Metric.Value : null;
};

export const renderForecast = (data, days, currentTemp = null) => {
  const container = document.getElementById('forecast');
  container.innerHTML = '';

  if (!data || !data.DailyForecasts) {
    container.textContent = 'No forecast available.';
    return;
  }

  data.DailyForecasts.forEach((day, i) => {
    const date = new Date(day.Date);
    const div = document.createElement('div');
    div.className = 'forecast-day';
    div.innerHTML = `
      <h3>${date.toLocaleDateString('en-US', { weekday: 'long' })} (${date.toLocaleDateString()})</h3>
      <p>Min: ${day.Temperature.Minimum.Value}°C</p>
      <p>Max: ${day.Temperature.Maximum.Value}°C</p>
      <p>Wind: ${day.Day.Wind.Speed.Value} ${day.Day.Wind.Speed.Unit}</p>
      <p>Rain: ${day.Day.PrecipitationProbability}%</p>
      <p>Snow: ${day.Day.SnowProbability || 0}%</p>
    `;

    if (i === 0 && currentTemp !== null) {
      div.innerHTML += `<p><strong>Current Temp: ${currentTemp}°C</strong></p>`;
    }

    container.appendChild(div);
  });
};
