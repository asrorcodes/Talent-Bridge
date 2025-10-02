import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getChatMessages, sendMessage } from '../api/messageApis'
import { Message, MessageResponse, SendMessageRequest } from '../types/message'
import { useMarkAsRead } from './useChats'

export const useMessages = (
	chatId: number | null,
	page: number = 0,
	size: number = 50
) => {
	const { mutate: markAsRead } = useMarkAsRead()

	return useQuery<MessageResponse, Error>({
		queryKey: ['messages', chatId, page, size],
		queryFn: () => {
			if (!chatId) throw new Error('Chat ID required')
			return getChatMessages(chatId, { page, size }).then(
				response => response.data
			)
		},
		enabled: !!chatId,
		staleTime: 3000,
	})
}

// Messages yuklanganda mark as read qilish uchun alohida hook
export const useMarkMessagesAsRead = () => {
	const { mutate: markAsRead } = useMarkAsRead()

	const markChatAsRead = (chatId: number) => {
		markAsRead(chatId)
	}

	return { markChatAsRead }
}

export const useSendMessage = () => {
	const queryClient = useQueryClient()

	return useMutation<Message, Error, SendMessageRequest>({
		mutationFn: (messageData: SendMessageRequest) => {
			const requestBody: any = {
				chatId: messageData.chatId,
				messageType: messageData.messageType,
			}

			switch (messageData.messageType) {
				case 'TEXT':
					requestBody.content = messageData.content
					break
				case 'FILE':
					requestBody.fileUrl = messageData.fileUrl
					requestBody.fileName = messageData.fileName
					break
				case 'TEXT_WITH_FILE':
					requestBody.content = messageData.content
					requestBody.fileUrl = messageData.fileUrl
					requestBody.fileName = messageData.fileName
					break
				default:
					requestBody.content = messageData.content
			}

			return sendMessage(requestBody).then(response => response.data)
		},
		onSuccess: (newMessage: Message, variables: SendMessageRequest) => {
			// Update messages cache
			queryClient.setQueryData<MessageResponse>(
				['messages', variables.chatId, 0, 50],
				(oldData: MessageResponse | undefined) => {
					if (!oldData) {
						return {
							content: [newMessage],
							pageable: {
								pageNumber: 0,
								pageSize: 50,
								sort: { unsorted: false, sorted: true, empty: false },
								offset: 0,
								unpaged: false,
								paged: true,
							},
							last: true,
							totalPages: 1,
							totalElements: 1,
							first: true,
							numberOfElements: 1,
							size: 50,
							number: 0,
							sort: { unsorted: false, sorted: true, empty: false },
							empty: false,
						}
					}

					return {
						...oldData,
						content: [newMessage, ...oldData.content],
						totalElements: oldData.totalElements + 1,
						numberOfElements: oldData.numberOfElements + 1,
					}
				}
			)

			// Update chats list with last message
			queryClient.setQueryData<any>(
				['chats', 'talent', 0, 10],
				(oldData: any) => {
					if (!oldData?.content) return oldData

					return {
						...oldData,
						content: oldData.content.map((chat: any) =>
							chat.id === variables.chatId
								? {
										...chat,
										lastMessageContent:
											newMessage.content ||
											`Sent a ${newMessage.messageType.toLowerCase()}`,
										lastMessageTime: newMessage.createdAt,
										lastMessageSenderId: newMessage.senderId,
										unreadCount: 0,
								  }
								: chat
						),
					}
				}
			)

			// Update unread count
			queryClient.invalidateQueries({ queryKey: ['chats', 'unread-count'] })
		},
	})
}
