import { useQuery } from '@tanstack/react-query'
import { CompanyDetail, getCompanyById } from '../api/companyApi'

export const useCompany = (id: number) => {
	return useQuery<CompanyDetail>({
		queryKey: ['company', id],
		queryFn: () => getCompanyById(id),
		staleTime: 1000 * 60,
		gcTime: 1000 * 60 * 5,
		enabled: !!id,
	})
}
