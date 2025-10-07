import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { notificationApi, Notification } from '../api/notificationApi'

// Bildirishnomalarni olish
export const useNotifications = () => {
	const queryClient = useQueryClient()

	const query = useQuery({
		queryKey: ['notifications'],
		queryFn: () =>
			notificationApi
				.getNotifications(0, 10)
				.then(res => res.data.data.content),
		refetchOnWindowFocus: false,
	})

	// Bitta bildirishnomani o'qilgan deb belgilash
	const markAsRead = useMutation({
		mutationFn: (id: number) => notificationApi.markAsRead(id),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['notifications'] })
		},
	})

	// Barchasini o'qilgan deb belgilash
	const markAllAsRead = useMutation({
		mutationFn: () => notificationApi.markAllAsRead(),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['notifications'] })
		},
	})

	const unReadNotifications = useMutation({
		mutationFn: () => notificationApi.unReadNotifications(),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['notifications'] })
		},
	})

	return {
		notifications: query.data as Notification[] | undefined,
		isLoading: query.isLoading,
		isError: query.isError,
		markAsRead,
		markAllAsRead,
		unReadNotifications,
		refetch: query.refetch,
	}
}
