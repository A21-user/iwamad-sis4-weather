export type City = {
  name: string;
  latitude: number;
  longitude: number;
};

export type CurrentWeather = {
  temperature_2m: number;
  relative_humidity_2m: number;
  weather_code: number;
};

export async function searchCity(
  name: string
): Promise<City> {
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1`
  );

  if (!response.ok) {
    throw new Error('Could not load the weather');
  }

  const data = await response.json();

  if (!data.results?.length) {
    throw new Error('City not found');
  }

  return data.results[0];
}

export async function getCurrentWeather(
  latitude: number,
  longitude: number
): Promise<CurrentWeather> {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code`
  );

  if (!response.ok) {
    throw new Error('Could not load the weather');
  }

  const data = await response.json();

  return data.current;
}