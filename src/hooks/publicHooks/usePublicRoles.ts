import { Role, rolesApi } from '@/services/publicApis/rolesApi'
import { useQuery } from '@tanstack/react-query'

export const usePublicRoles = (query: string) => {
	return useQuery<Role[]>({
		queryKey: ['public-roles', query],
		queryFn: () => rolesApi.search(query),
		enabled: !!query,
	})
}
