import { useQuery } from '@tanstack/react-query'
import { CompaniesResponse, getCompanies } from '../api/companiesApi'

export const useCompanies = (page = 0, size = 10) => {
	return useQuery<CompaniesResponse, Error>({
		queryKey: ['companies', page, size],
		queryFn: () => getCompanies(page, size),
		staleTime: 1000 * 60,
		gcTime: 1000 * 60 * 5,
		placeholderData: previousData => previousData,
	})
}
