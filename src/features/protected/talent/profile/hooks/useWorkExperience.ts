import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
	addWorkExperienceApi,
	deleteWorkExperienceApi,
	updateWorkExperienceApi,
	WorkExperiencePayload,
} from '../api/workExperienceApi'

// Add
export const useAddWorkExperience = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: addWorkExperienceApi,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['profile'] })
		},
	})
}

// Put
export const useUpdateWorkExperience = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({
			id,
			payload,
		}: {
			id: number
			payload: WorkExperiencePayload
		}) => updateWorkExperienceApi(id, payload),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['profile'] })
		},
	})
}

// Delete
export const useDeleteWorkExperience = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (id: number) => deleteWorkExperienceApi(id),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['profile'] })
		},
	})
}
