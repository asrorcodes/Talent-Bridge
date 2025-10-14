import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
	addEducationApi,
	updateEducationApi,
	deleteEducationApi,
	EducationPayload,
} from '../api/educationApi'

// Add
export const useAddEducation = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: addEducationApi,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['profile'] })
		},
	})
}

// Update
export const useUpdateEducation = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ id, payload }: { id: number; payload: EducationPayload }) =>
			updateEducationApi(id, payload),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['profile'] })
		},
	})
}

// Delete
export const useDeleteEducation = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (id: number) => deleteEducationApi(id),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['profile'] })
		},
	})
}
