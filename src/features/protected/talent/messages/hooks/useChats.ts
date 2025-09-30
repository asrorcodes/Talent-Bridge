import { useQuery } from '@tanstack/react-query'
import { getTalentChats } from '../api/chatApis'

export interface Chat {
	id: number
	hrId: number
	hrFullName: string
	hrProfilePhotoUrl: string | null
	talentId: number
	talentFullName: string
	talentProfilePhotoUrl: string | null
	assessmentId: number
	assessmentName: string
	lastMessageContent: string | null
	lastMessageTime: string | null
	lastMessageSenderId: number | null
	unreadCount: number | null
}

export interface ChatResponse {
	content: Chat[]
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
	numberOfElements: number
	first: boolean
	size: number
	number: number
	sort: {
		unsorted: boolean
		sorted: boolean
		empty: boolean
	}
	empty: boolean
}

export const useChats = (page: number = 0, size: number = 10) => {
	return useQuery({
		queryKey: ['chats', 'talent', page, size],
		queryFn: () =>
			getTalentChats({ page, size }).then(response => response.data),
		staleTime: 5 * 60 * 1000,
	})
}
