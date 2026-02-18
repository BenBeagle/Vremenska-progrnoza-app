import { saveLocationKey, getLocationKey, clearLocationKey } from './storage.js';
import { fetchLocationSuggestions, fetchLocationByKey } from './search.js';
import { fetchForecast,renderForecast,fetchCurrentTemp } from './forecast.js';

const searchInput = document.getElementById('search-input');
const resultsDiv = document.getElementById('results');
const selectedLocationDiv = document.getElementById('selected-location');
const locationNameSpan = document.getElementById('location-name');
const removeBtn = document.getElementById('remove-location');
const forecastOptions = document.getElementById('forecast-options');

const displaySelectedLocation = async key => {
  const location = await fetchLocationByKey(key);
  if (!location) return;

  locationNameSpan.textContent = location.LocalizedName + ', ' + location.Country.LocalizedName;
  selectedLocationDiv.style.display = 'block';
  document.getElementById('search-container').style.display = 'none';
  forecastOptions.style.display = 'block';
  handleForecastOption(key, 1);
};

const handleForecastOption = async (key, days) => {
  document.querySelectorAll('#forecast-options button').forEach(btn => {
    btn.classList.remove('active');
    if (parseInt(btn.dataset.days) === days) btn.classList.add('active');
  });

  const forecastData = await fetchForecast(key, days);
  const currentTemp = days === 1 ? await fetchCurrentTemp(key) : null;
  renderForecast(forecastData, days, currentTemp);
};

searchInput.addEventListener('input', async e => {
  const query = e.target.value.trim();
  if (!query) {
    resultsDiv.innerHTML = '';
    return;
  }

  const locations = await fetchLocationSuggestions(query);
  resultsDiv.innerHTML = '';

  locations.forEach(loc => {
    const div = document.createElement('div');
    div.textContent = loc.LocalizedName + ', ' + loc.Country.LocalizedName;
    div.className = 'result-item';
    div.addEventListener('click', () => {
      saveLocationKey(loc.Key);
      displaySelectedLocation(loc.Key);
      resultsDiv.innerHTML = '';
    });
    resultsDiv.appendChild(div);
  });
});

removeBtn.addEventListener('click', () => {
  clearLocationKey();
  selectedLocationDiv.style.display = 'none';
  forecastOptions.style.display = 'none';
  document.getElementById('search-container').style.display = 'block';
  document.getElementById('forecast').innerHTML = '';
});

document.querySelectorAll('#forecast-options button').forEach(btn => {
  btn.addEventListener('click', () => {
    const key = getLocationKey();
    if (!key) return;
    const days = parseInt(btn.dataset.days);
    handleForecastOption(key, days);
  });
});


const savedKey = getLocationKey();
if (savedKey) displaySelectedLocation(savedKey);
