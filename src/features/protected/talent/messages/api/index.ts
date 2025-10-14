import axiosInstance from '@/shared/api/axiosInstance'
import {
	Chat,
	Message,
	PaginatedResponse,
	SendMessageRequest,
	EditMessageRequest,
} from '../types'

export const chatApi = {
	// Chatlar ro'yxatini olish
	getChats: async (
		page: number = 0,
		size: number = 10
	): Promise<PaginatedResponse<Chat>> => {
		const response = await axiosInstance.get(
			`/v1/chats/talent?page=${page}&size=${size}`
		)
		return response.data
	},

	// Chatlarni qidirish
	searchChats: async (
		search: string,
		page: number = 0,
		size: number = 10
	): Promise<PaginatedResponse<Chat>> => {
		const response = await axiosInstance.get(
			`/v1/chats/talent/search?search=${encodeURIComponent(
				search
			)}&page=${page}&size=${size}`
		)
		return response.data
	},

	// O'qilmagan xabarlar soni
	getUnreadCount: async (): Promise<number> => {
		const response = await axiosInstance.get('/v1/chats/unread-count')
		return response.data
	},

	// Chat ma'lumotlari
	getChat: async (chatId: number): Promise<Chat> => {
		const response = await axiosInstance.get(`/v1/chats/${chatId}`)
		return response.data
	},

	// Chatni o'qilgan deb belgilash
	markAsRead: async (chatId: number): Promise<void> => {
		await axiosInstance.post(`/v1/chats/${chatId}/mark-as-read`)
	},
}

export const messageApi = {
	// Xabarlarni olish
	getMessages: async (
		chatId: number,
		page: number = 0,
		size: number = 20
	): Promise<PaginatedResponse<Message>> => {
		const response = await axiosInstance.get(
			`/v1/messages/chat/${chatId}?page=${page}&size=${size}`
		)
		return response.data
	},

	// Xabar yuborish
	sendMessage: async (messageData: SendMessageRequest): Promise<Message> => {
		const { file, ...data } = messageData

		if (file) {
			const formData = new FormData()
			formData.append('content', data.content)
			formData.append('chatId', data.chatId.toString())
			formData.append('messageType', data.messageType)
			if (data.replyToId) {
				formData.append('replyToId', data.replyToId.toString())
			}
			formData.append('file', file)

			const response = await axiosInstance.post('/v1/messages', formData, {
				headers: {
					'Content-Type': 'multipart/form-data',
				},
			})
			return response.data
		} else {
			const response = await axiosInstance.post('/v1/messages', data)
			return response.data
		}
	},

	// Xabarni tahrirlash
	editMessage: async ({
		messageId,
		newContent,
	}: EditMessageRequest): Promise<Message> => {
		const response = await axiosInstance.put(
			`/v1/messages/${messageId}?newContent=${encodeURIComponent(newContent)}`
		)
		return response.data
	},

	// Xabarni o'chirish
	deleteMessage: async (messageId: number): Promise<void> => {
		await axiosInstance.delete(`/v1/messages/${messageId}`)
	},
}
