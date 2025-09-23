import { countriesApi, Country } from '@/services/publicApis/countriesApi'
import { useQuery } from '@tanstack/react-query'

export const usePublicCountries = (query: string) => {
	return useQuery<Country[]>({
		queryKey: ['public-countries', query],
		queryFn: () => countriesApi.search(query),
		enabled: !!query,
	})
}
