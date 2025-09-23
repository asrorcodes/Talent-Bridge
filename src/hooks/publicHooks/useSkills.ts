import { useQuery } from '@tanstack/react-query'
import { getSkills } from '@/services/publicApis/skillsApi'

export const useSkills = () => {
	return useQuery({
		queryKey: ['skills'],
		queryFn: getSkills,
		staleTime: 1000 * 60 * 5,
	})
}
