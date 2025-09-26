import axiosInstance from '@/shared/api/axiosInstance'

export interface Option {
	id: number
	optionText: string
}

export interface Question {
	id: number
	questionText: string
	options?: Option[]
}

export interface StageData {
	id: number
	type: 'MULTIPLE_CHOICE' | 'THEORETICAL'
	timeLimitMinutes: number
	questions: Question[]
	remainingTimeInSeconds: number
}

export interface TestAnswer {
	questionId: number
	selectedOptionId: number
}

// API submit javobi — backenddan totalScore qaytadi deb faraz qilamiz
export interface SubmitResponse {
	totalScore: number
}

// === START Assessment Stage ===
export const startAssessmentStage = async (
	assessmentId: number
): Promise<StageData> => {
	const res = await axiosInstance.post(
		`/talent/assessments/${assessmentId}/start`
	)
	return res.data.data
}

// === SUBMIT Answers ===
export const submitAssessmentStage = async (
	assessmentId: number,
	stageId: number,
	testAnswers: TestAnswer[]
): Promise<SubmitResponse> => {
	const res = await axiosInstance.post(
		`/talent/assessments/${assessmentId}/stages/${stageId}/submit`,
		{ testAnswers }
	)
	return res.data.data
}
