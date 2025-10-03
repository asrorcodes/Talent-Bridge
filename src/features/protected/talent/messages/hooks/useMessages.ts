import {
	useQuery,
	useInfiniteQuery,
	useMutation,
	useQueryClient,
} from '@tanstack/react-query'
import { messageApi } from '../api'
import { SendMessageRequest, EditMessageRequest } from '../types'

export const useMessages = (
	chatId: number,
	page: number = 0,
	size: number = 20
) => {
	return useQuery({
		queryKey: ['messages', chatId, page, size],
		queryFn: () => messageApi.getMessages(chatId, page, size),
		enabled: !!chatId,
	})
}	

export const useInfiniteMessages = (chatId: number, size: number = 20) => {
	return useInfiniteQuery({
		queryKey: ['messages', 'infinite', chatId],
		queryFn: ({ pageParam = 0 }) =>
			messageApi.getMessages(chatId, pageParam as number, size),
		initialPageParam: 0,
		getNextPageParam: (lastPage: any) => {
			return lastPage.last ? undefined : lastPage.number + 1
		},
		enabled: !!chatId,
	})
}

export const useSendMessage = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: messageApi.sendMessage,
		onSuccess: newMessage => {
			// Xabarlar va chatlar ro'yxatini yangilash
			queryClient.invalidateQueries({ queryKey: ['messages'] })
			queryClient.invalidateQueries({ queryKey: ['chats'] })
			queryClient.invalidateQueries({ queryKey: ['unread-count'] })

			// Optimistic update
			queryClient.setQueryData(['messages', newMessage.chatId], (old: any) => {
				if (!old) return old
				return {
					...old,
					content: [...old.content, newMessage],
				}
			})
		},
	})
}

export const useEditMessage = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: messageApi.editMessage,
		onSuccess: updatedMessage => {
			queryClient.invalidateQueries({ queryKey: ['messages'] })
			queryClient.invalidateQueries({ queryKey: ['chats'] })
		},
	})
}

export const useDeleteMessage = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: messageApi.deleteMessage,
		onSuccess: (_, messageId) => {
			queryClient.invalidateQueries({ queryKey: ['messages'] })
			queryClient.invalidateQueries({ queryKey: ['chats'] })
		},
	})
}
