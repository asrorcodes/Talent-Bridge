import { useQuery } from '@tanstack/react-query'
import { fetchRoles, Role } from '../api/rolesApi'

export const useRoles = (query: string) => {
	return useQuery<Role[]>({
		queryKey: ['roles', query],
		queryFn: () => fetchRoles(query),
		enabled: query.length > 0,
	})
}
