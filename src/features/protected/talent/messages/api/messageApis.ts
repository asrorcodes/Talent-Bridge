import axiosInstance from '@/shared/api/axiosInstance'

// Get chat messages
export const getChatMessages = (
	chatId: number,
	params: { page?: number; size?: number } = {}
) => {
	return axiosInstance.get(`/v1/messages/chat/${chatId}`, { params })
}

// Send message
export const sendMessage = (messageData: {
	content: string
	chatId: number
	fileUrl?: string
	fileName?: string
	messageType?: 'TEXT' | 'FILE' | 'TEXT_WITH_FILE'
}) => {
	return axiosInstance.post('/v1/messages', messageData)
}
