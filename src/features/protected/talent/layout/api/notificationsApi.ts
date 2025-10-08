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
	notificationType: string
	notificationTypeDisplayName: string
	daysRemaining: number | null
	createdAt: string
}

export interface PaginatedResponse<T> {
	content: T[]
	totalElements: number
	totalPages: number
	pageNumber: number
	pageSize: number
	first: boolean
	last: boolean
}

export const notificationsApi = {
	async getAll(page = 0, size = 10): Promise<PaginatedResponse<Notification>> {
		const res = await axiosInstance.get(
			`/notifications?page=${page}&size=${size}`
		)
		return res.data.data
	},

	async getCount(): Promise<number> {
		const res = await axiosInstance.get('/notifications/count')
		return res.data.data
	},

	async markAsRead(id: number) {
		const res = await axiosInstance.put(`/notifications/${id}/read`)
		return res.data
	},

	async markAllAsRead() {
		const res = await axiosInstance.put('/notifications/read-all')
		return res.data
	},
}
