import { useQuery } from '@tanstack/react-query'
import { Assessment, getAssessments } from '../api/assessmentsApi'

export const useAssessments = () => {
	return useQuery<Assessment[], Error>({
		queryKey: ['assessments'],
		queryFn: getAssessments,
		staleTime: 1000 * 60 * 5,
	})
}
