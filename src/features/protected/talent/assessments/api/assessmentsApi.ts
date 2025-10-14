import {
	AssessmentsResponse,
	StartAssessmentResponse,
	SubmitTestRequest,
	SubmitTheoryRequest,
} from '../types/assessment'
import axiosInstance from '@/shared/api/axiosInstance'

export const assessmentsApi = {
	getAssessments: async (): Promise<AssessmentsResponse> => {
		const response = await axiosInstance.get('/talent/assessments')
		return response.data
	},

	startAssessment: async (
		assessmentId: number
	): Promise<StartAssessmentResponse> => {
		const response = await axiosInstance.post(
			`/talent/assessments/${assessmentId}/start`
		)
		return response.data
	},

	submitTest: async (
		assessmentId: number,
		stageId: number,
		payload: SubmitTestRequest
	) => {
		const response = await axiosInstance.post(
			`/talent/assessments/${assessmentId}/stages/${stageId}/submit`,
			payload
		)
		return response.data
	},

	submitTheory: async (
		assessmentId: number,
		stageId: number,
		payload: SubmitTheoryRequest
	) => {
		const response = await axiosInstance.post(
			`/talent/assessments/${assessmentId}/stages/${stageId}/submit`,
			payload
		)
		return response.data
	},
}
