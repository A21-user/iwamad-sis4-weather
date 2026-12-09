import { useQuery } from '@tanstack/react-query';
import { searchCity, getCurrentWeather } from './weather';

export function useCityWeather(name: string) {
  return useQuery({
    queryKey: ['weather', name.toLowerCase()],

    staleTime: 5 * 60 * 1000,

    networkMode: 'always',

    retry: (count, error) =>
      error.message !== 'City not found' && count < 2,

    queryFn: async () => {
      const city = await searchCity(name);

      const weather = await getCurrentWeather(
        city.latitude,
        city.longitude
      );

      return { city, weather };
    },
  });
}