import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
	getQuestions,
	getQuestionById,
	createQuestion,
	updateQuestion,
	deleteQuestion,
	TestQuestion,
	CreateTestQuestionRequest,
	UpdateTestQuestionRequest,
	QuestionsFilter,
} from '../api/questionsApi'

const QUESTIONS_QUERY_KEY = 'questions'

// GET all questions
export const useQuestions = (filters: QuestionsFilter = {}) => {
	return useQuery({
		queryKey: [QUESTIONS_QUERY_KEY, filters],
		queryFn: () => getQuestions(filters),
		staleTime: 5 * 60 * 1000, // 5 minutes
	})
}

// GET single question
export const useQuestion = (id: number) => {
	return useQuery({
		queryKey: [QUESTIONS_QUERY_KEY, id],
		queryFn: () => getQuestionById(id),
		enabled: !!id,
	})
}

// CREATE question
export const useCreateQuestion = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: createQuestion,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [QUESTIONS_QUERY_KEY] })
		},
	})
}

// UPDATE question
export const useUpdateQuestion = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: updateQuestion,
		onSuccess: (data, variables) => {
			queryClient.invalidateQueries({ queryKey: [QUESTIONS_QUERY_KEY] })
			queryClient.invalidateQueries({
				queryKey: [QUESTIONS_QUERY_KEY, variables.id],
			})
		},
	})
}

// DELETE question
export const useDeleteQuestion = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: deleteQuestion,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [QUESTIONS_QUERY_KEY] })
		},
	})
}
