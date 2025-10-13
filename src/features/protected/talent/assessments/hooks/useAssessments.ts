import { useMutation, useQuery } from '@tanstack/react-query'
import { assessmentsApi } from '../api/assessmentsApi'
import { categorizeAssessments } from '../utils/assessmentUtils'
import { useRouter } from 'next/navigation'

export const useAssessments = () => {
	const { data, isLoading, error } = useQuery({
		queryKey: ['assessments'],
		queryFn: assessmentsApi.getAssessments,
	})

	const categorizedAssessments = data?.data
		? categorizeAssessments(data.data)
		: { new: [], inprogress: [], completed: [] }

	return {
		assessments: data?.data || [],
		categorizedAssessments,
		isLoading,
		error,
	}
}

// start assessment
export const useStartAssessment = () => {
	const router = useRouter()

	return useMutation({
		mutationFn: (assessmentId: number) =>
			assessmentsApi.startAssessment(assessmentId),
		onSuccess: (response, assessmentId) => {
			if (response?.success) {
				router.push(`/talent/assessments/${assessmentId}`)
			}
		},
	})
}
