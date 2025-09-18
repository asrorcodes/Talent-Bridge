import { useQuery } from '@tanstack/react-query'
import { getMyAchievements } from '../api/achievementsApi'

export const useAchievements = () => {
	return useQuery({
		queryKey: ['achievements'],
		queryFn: getMyAchievements,
	})
}
