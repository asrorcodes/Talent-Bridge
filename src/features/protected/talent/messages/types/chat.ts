export interface Chat {
	id: number
	hrFullName: string
	hrProfilePhotoUrl?: string | null
	assessmentName: string
	lastMessageContent?: string
	lastMessageTime?: string
	lastMessageSenderId?: number
	unreadCount: number
	createdAt: string
	updatedAt: string
}

export interface ChatResponse {
	content: Chat[]
	pageable: {
		pageNumber: number
		pageSize: number
		sort: { unsorted: boolean; sorted: boolean; empty: boolean }
		offset: number
		unpaged: boolean
		paged: boolean
	}
	last: boolean
	totalPages: number
	totalElements: number
	first: boolean
	numberOfElements: number
	size: number
	number: number
	sort: { unsorted: boolean; sorted: boolean; empty: boolean }
	empty: boolean
}

export interface UnreadCountResponse {
	totalUnread: number
}
