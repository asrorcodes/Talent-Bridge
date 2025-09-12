import { useQuery } from '@tanstack/react-query'
import { fetchSkills, Skill } from '../api/skillsApi'

export const useSkills = (query: string) => {
	return useQuery<Skill[]>({
		queryKey: ['skills', query],
		queryFn: () => fetchSkills(query),
		enabled: query.length > 0,
	})
}
