import { useQuery } from '@tanstack/react-query'
import { searchUniversitiesApi, University } from '../api/universitiesApi'

export const useUniversities = (query: string) => {
	return useQuery<University[]>({
		queryKey: ['universities', query],
		queryFn: () => searchUniversitiesApi(query),
		enabled: !!query,
		staleTime: 1000 * 60,
	})
}
