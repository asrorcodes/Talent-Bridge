import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
	getTalentChats,
	searchTalentChats,
	getUnreadCount,
	markChatAsRead,
} from '../api/chatApis'
import { ChatResponse, UnreadCountResponse, Chat } from '../types/chat'

export const useChats = (page: number = 0, size: number = 10) => {
	return useQuery<ChatResponse, Error>({
		queryKey: ['chats', 'talent', page, size],
		queryFn: () =>
			getTalentChats({ page, size }).then(response => response.data),
		staleTime: 3000,
	})
}

export const useSearchChats = (
	searchTerm: string,
	page: number = 0,
	size: number = 10
) => {
	return useQuery<ChatResponse, Error>({
		queryKey: ['chats', 'search', searchTerm, page, size],
		queryFn: () =>
			searchTalentChats({ search: searchTerm, page, size }).then(
				response => response.data
			),
		enabled: searchTerm.length > 0,
		staleTime: 3000,
	})
}

export const useUnreadCount = () => {
	return useQuery<UnreadCountResponse, Error>({
		queryKey: ['chats', 'unread-count'],
		queryFn: () => getUnreadCount().then(response => response.data),
		staleTime: 3000,
		refetchInterval: 30 * 1000,
	})
}

export const useMarkAsRead = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (chatId: number) => markChatAsRead(chatId),
		onSuccess: (_, chatId) => {
			// Update chats list
			queryClient.setQueryData<ChatResponse>(
				['chats', 'talent', 0, 10],
				oldData => {
					if (!oldData?.content) return oldData

					return {
						...oldData,
						content: oldData.content.map(chat =>
							chat.id === chatId ? { ...chat, unreadCount: 0 } : chat
						),
					}
				}
			)

			// Update unread count
			queryClient.invalidateQueries({ queryKey: ['chats', 'unread-count'] })
		},
	})
}

// Export Chat type for components
export type { Chat }
