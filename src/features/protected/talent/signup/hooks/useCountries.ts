import { useQuery } from '@tanstack/react-query'
import { fetchCountries, Country } from '../api/countriesApi'

export const useCountries = (query: string) => {
	return useQuery<Country[]>({
		queryKey: ['countries', query],
		queryFn: () => fetchCountries(query),
		enabled: query.length > 0,
	})
}
