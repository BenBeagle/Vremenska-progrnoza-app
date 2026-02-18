const API_KEY = 'HgCgkdRKXLFAAa29wl6hDAQTM9W4Vwt7';

export const fetchLocationSuggestions = async query => {
  const res = await fetch(`https://dataservice.accuweather.com/locations/v1/cities/autocomplete?apikey=${API_KEY}&q=${query}`);
  return res.ok ? res.json() : [];
};

export const fetchLocationByKey = async key => {
  const res = await fetch(`https://dataservice.accuweather.com/locations/v1/${key}?apikey=${API_KEY}`);
  return res.ok ? res.json() : null;
};
