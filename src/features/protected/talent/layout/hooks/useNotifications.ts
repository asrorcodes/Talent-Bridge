import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { notificationsApi } from '../api/notificationsApi'

export const useNotifications = (page = 0, size = 10) => {
	const queryClient = useQueryClient()

	const { data, isLoading, isError } = useQuery({
		queryKey: ['notifications', page, size],
		queryFn: () => notificationsApi.getAll(page, size),
	})

	const notifications = data?.content ?? []
	const totalPages = data?.totalPages ?? 1

	const { data: count = 0, isLoading: countLoading } = useQuery({
		queryKey: ['notifications-count'],
		queryFn: notificationsApi.getCount,
		// refetchInterval: 10000,
	})

	const markAsReadMutation = useMutation({
		mutationFn: (id: number) => notificationsApi.markAsRead(id),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['notifications'] })
			queryClient.invalidateQueries({ queryKey: ['notifications-count'] })
		},
	})

	const markAllAsReadMutation = useMutation({
		mutationFn: notificationsApi.markAllAsRead,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['notifications'] })
			queryClient.invalidateQueries({ queryKey: ['notifications-count'] })
		},
	})

	return {
		notifications,
		totalPages,
		count,
		isLoading,
		countLoading,
		isError,
		markAsRead: markAsReadMutation.mutate,
		markAllAsRead: markAllAsReadMutation.mutate,
	}
}
