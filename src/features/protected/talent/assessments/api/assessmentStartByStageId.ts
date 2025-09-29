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
	type: 'MULTIPLE_CHOICE' | 'THEORY'
	timeLimitMinutes: number
	questions: Question[]
	remainingTimeInSeconds: number
}

export interface TestAnswer {
	questionId: number
	selectedOptionId: number
}

export interface TheoryAnswer {
	questionId: number
	answerText: string
}

// API submit javoblari
export interface SubmitResponse {
	totalScore: number
}

export interface TheorySubmitResponse {
	success: boolean
	message: string
	data: {
		score: number
	}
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

// === SUBMIT Multiple Choice Answers ===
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

// === SUBMIT Theory Answer ===
export const submitTheoryAnswer = async (
	assessmentId: number,
	stageId: number,
	answer: TheoryAnswer
): Promise<TheorySubmitResponse> => {
	const res = await axiosInstance.post(
		`/talent/assessments/${assessmentId}/stages/${stageId}/evaluate-theory`,
		answer
	)
	return res.data
}
