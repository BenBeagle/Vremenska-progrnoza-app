export const saveLocationKey = key => localStorage.setItem('locationKey', key);

export const getLocationKey = () => localStorage.getItem('locationKey');

export const clearLocationKey = () => localStorage.removeItem('locationKey');
