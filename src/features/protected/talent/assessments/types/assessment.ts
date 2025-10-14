export interface AssessmentStage {
	id: number
	type: 'MULTIPLE_CHOICE' | 'THEORY'
	typeDisplayName: string | null
	difficulty: 'EASY' | 'MEDIUM' | 'HARD'
	difficultyDisplayName: string | null
	timeLimitMinutes: number
	orderIndex: number
	score: number | null
	completed: boolean
	startTime: string | null
	endTime: string | null
	questions?: any[]

	assessmentCompleted?: boolean
	totalScore?: number | null
}

export interface Assessment {
	id: number
	name: string
	type: string
	typeDisplayName: string | null
	jobId: number
	jobTitle: string
	roleName: string | null
	deadline: string
	stages: AssessmentStage[]
	assignedUsers: any | null
	createdAt: string
	updatedAt: string
	totalScore: number | null
}

export interface AssessmentsResponse {
	success: boolean
	message: string
	data: Assessment[]
}

export type AssessmentTab = 'new' | 'inprogress' | 'completed'

export interface StartAssessmentResponse {
	success: boolean
	message: string
	data: AssessmentStage
}

export interface SubmitTestAnswers {
	questionId: number
	selectedOptionId: number
}

export interface SubmitTheoryAnswers {
	questionId: number
	answerText: string
}

export interface SubmitTestRequest {
	testAnswers: SubmitTestAnswers[]
}

export interface SubmitTheoryRequest {
	theoryAnswers: SubmitTheoryAnswers[]
}
