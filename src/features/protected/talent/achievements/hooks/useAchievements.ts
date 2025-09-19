import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
	getMyAchievements,
	getAchievementById,
	createAchievement,
	updateAchievement,
	deleteAchievement,
	Achievement,
} from '../api/achievementsApi'

// GET list
export const useAchievements = () => {
	return useQuery<Achievement[]>({
		queryKey: ['achievements'],
		queryFn: getMyAchievements,
	})
}

// GET by ID
export const useAchievement = (id: number) => {
	return useQuery<Achievement>({
		queryKey: ['achievement', id],
		queryFn: () => getAchievementById(id),
		enabled: !!id,
	})
}

// CREATE
export const useCreateAchievement = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: createAchievement,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['achievements'] })
		},
	})
}

// UPDATE
export const useUpdateAchievement = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: ({ id, formData }: { id: number; formData: FormData }) =>
			updateAchievement(id, formData),
		onSuccess: (_, variables) => {
			queryClient.invalidateQueries({ queryKey: ['achievements'] })
			queryClient.invalidateQueries({ queryKey: ['achievement', variables.id] })
		},
	})
}

// DELETE
export const useDeleteAchievement = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: deleteAchievement,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['achievements'] })
		},
	})
}
