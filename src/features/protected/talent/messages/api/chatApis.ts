import axiosInstance from '@/shared/api/axiosInstance'

// Get all chats
export const getTalentChats = (params: { page: number; size: number }) => {
	return axiosInstance.get(`/v1/chats/talent`, { params })
}

// Search chats
export const searchTalentChats = (params: {
	search: string
	page?: number
	size?: number
}) => {
	return axiosInstance.get(`/v1/chats/talent/search`, { params })
}

// Get unread count
export const getUnreadCount = () => {
	return axiosInstance.get(`/v1/chats/unread-count`)
}

// Mark chat as read
export const markChatAsRead = (chatId: number) => {
	return axiosInstance.post(`/v1/chats/${chatId}/mark-as-read`)
}
