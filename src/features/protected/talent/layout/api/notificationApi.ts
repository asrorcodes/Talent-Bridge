import axiosInstance from '@/shared/api/axiosInstance'

export interface Notification {
	id: number
	title: string
	content: string
	userId: number
	userFullName: string
	assessmentId: number
	assessmentName: string
	isRead: boolean
	readAt: string | null
	notificationType:
		| 'NEW_MESSAGE'
		| 'CHAT_CREATED'
		| 'USER_ASSIGNED'
		| 'ASSESSMENT_COMPLETED'
	notificationTypeDisplayName: string
	daysRemaining: number | null
	createdAt: string
}

export interface NotificationsResponse {
	success: boolean
	message: string
	data: {
		content: Notification[]
		pageable: {
			pageNumber: number
			pageSize: number
			sort: {
				unsorted: boolean
				sorted: boolean
				empty: boolean
			}
			offset: number
			paged: boolean
			unpaged: boolean
		}
		last: boolean
		totalPages: number
		totalElements: number
		first: boolean
		numberOfElements: number
		size: number
		number: number
		sort: {
			unsorted: boolean
			sorted: boolean
			empty: boolean
		}
		empty: boolean
	}
}

export interface ApiResponse<T> {
	success: boolean
	message: string
	data: T
}

export const notificationApi = {
	// Bildirishnomalarni olish
	getNotifications: (page = 0, size = 10) =>
		axiosInstance.get<NotificationsResponse>('/notifications', {
			params: { page, size },
		}),

	// Bitta bildirishnomani o'qilgan deb belgilash
	markAsRead: (notificationId: number) =>
		axiosInstance.put<ApiResponse<Notification>>(
			`/notifications/${notificationId}/read`
		),

	// Barcha bildirishnomalarni o'qilgan deb belgilash
	markAllAsRead: () =>
		axiosInstance.put<ApiResponse<null>>('/notifications/read-all'),

	unReadNotifications: () => {
		return axiosInstance.get<NotificationsResponse>('/notifications/unread')
	},
}
