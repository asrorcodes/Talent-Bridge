import { useQuery } from '@tanstack/react-query'
import { Assessment, getAssessments } from '../api/assessmentsApi'

export const useAssessments = () =>
	useQuery<Assessment[], Error>({
		queryKey: ['assessments'],
		queryFn: getAssessments,
	})
