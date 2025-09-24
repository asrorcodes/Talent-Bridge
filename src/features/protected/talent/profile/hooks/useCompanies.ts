import { useQuery } from '@tanstack/react-query'
import { searchCompaniesApi, Company } from '../api/companiesApi'

export const useCompanies = (query: string) => {
	return useQuery<Company[]>({
		queryKey: ['companies', query],
		queryFn: () => searchCompaniesApi(query),
		enabled: !!query,
		staleTime: 1000 * 60,
	})
}
