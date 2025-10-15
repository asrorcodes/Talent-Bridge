import {
	useQuery,
	useInfiniteQuery,
	useMutation,
	useQueryClient,
} from '@tanstack/react-query'
import { chatApi, messageApi } from '../api'
import { SendMessageRequest, EditMessageRequest } from '../types'

export const useChats = (page: number = 0, size: number = 10) => {
	return useQuery({
		queryKey: ['chats', page, size],
		queryFn: () => chatApi.getChats(page, size),
	})
}

export const useInfiniteChats = (size: number = 10) => {
	return useInfiniteQuery({
		queryKey: ['chats', 'infinite', size],
		queryFn: ({ pageParam = 0 }) => chatApi.getChats(pageParam as number, size),
		initialPageParam: 0,
		getNextPageParam: (lastPage: any) => {
			return lastPage.last ? undefined : lastPage.number + 1
		},
	})
}

export const useSearchChats = (
	search: string,
	page: number = 0,
	size: number = 10
) => {
	return useQuery({
		queryKey: ['chats', 'search', search, page, size],
		queryFn: () => chatApi.searchChats(search, page, size),
		enabled: search.length > 0,
	})
}

export const useUnreadCount = () => {
	return useQuery({
		queryKey: ['unread-count'],
		queryFn: chatApi.getUnreadCount,
		refetchInterval: 30000, // 30 soniyada bir yangilash
	})
}

export const useChat = (chatId: number) => {
	return useQuery({
		queryKey: ['chat', chatId],
		queryFn: () => chatApi.getChat(chatId),
		enabled: !!chatId,
	})
}

export const useMarkAsRead = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: chatApi.markAsRead,
		onSuccess: (_, chatId) => {
			// Chat ro'yxatini yangilash
			queryClient.invalidateQueries({ queryKey: ['chats'] })
			queryClient.invalidateQueries({ queryKey: ['unread-count'] })
			queryClient.invalidateQueries({ queryKey: ['chat', chatId] })
		},
	})
}
