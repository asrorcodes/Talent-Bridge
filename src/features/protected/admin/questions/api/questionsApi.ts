import axiosInstance from '@/shared/api/axiosInstance'

export interface Role {
	id: number
	name: string
	description: string
}

export interface Option {
	id: number
	optionText: string
	isCorrect: boolean
}

export interface TestQuestion {
	id: number
	questionText: string
	theoreticalAnswer: string | null
	difficultyLevel: 'EASY' | 'MEDIUM' | 'HARD'
	generatedByAI: boolean
	roles: Role[]
	options: Option[]
	createdAt: string
	updatedAt: string
}

export interface TestQuestionResponse {
	success: boolean
	message: string
	data: TestQuestion
}

export interface TestQuestionsListResponse {
	success: boolean
	message: string
	data: {
		content: TestQuestion[]
		pageNumber: number
		pageSize: number
		totalElements: number
		totalPages: number
		last: boolean
		first: boolean
	}
}

export interface CreateTestQuestionRequest {
	questionText: string
	difficultyLevel: 'EASY' | 'MEDIUM' | 'HARD'
	roleIds: number[]
	options: Omit<Option, 'id'>[]
	theoreticalAnswer?: string
}

export interface UpdateTestQuestionRequest extends CreateTestQuestionRequest {
	id: number
}

export interface QuestionsFilter {
	roleId?: number
	difficultyLevel?: string
	search?: string
	page?: number
	size?: number
	sortBy?: string
	sortDirection?: 'ASC' | 'DESC'
}

// GET all questions with filters
export const getQuestions = async (
	filters: QuestionsFilter = {}
): Promise<TestQuestionsListResponse> => {
	const params = new URLSearchParams()

	Object.entries(filters).forEach(([key, value]) => {
		if (value !== undefined && value !== null && value !== '') {
			params.append(key, value.toString())
		}
	})

	const response = await axiosInstance.get(`/admin/test-questions?${params}`)
	return response.data
}

// GET single question by ID
export const getQuestionById = async (
	id: number
): Promise<TestQuestionResponse> => {
	const response = await axiosInstance.get(`/admin/test-questions/${id}`)
	return response.data
}

// CREATE new question
export const createQuestion = async (
	data: CreateTestQuestionRequest
): Promise<TestQuestionResponse> => {
	const response = await axiosInstance.post('/admin/test-questions', data)
	return response.data
}

// UPDATE question
export const updateQuestion = async (
	data: UpdateTestQuestionRequest
): Promise<TestQuestionResponse> => {
	const response = await axiosInstance.put(
		`/admin/test-questions/${data.id}`,
		data
	)
	return response.data
}

// DELETE question
export const deleteQuestion = async (
	id: number
): Promise<{ success: boolean; message: string; data: null }> => {
	const response = await axiosInstance.delete(`/admin/test-questions/${id}`)
	return response.data
}
