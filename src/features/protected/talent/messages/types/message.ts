export interface Message {
	id: number
	content: string
	senderId: number
	senderFullName: string
	senderProfilePhotoUrl: string | null
	chatId: number
	isRead: boolean
	readAt: string | null
	createdAt: string
	updatedAt: string
	fileUrl: string | null
	fileName: string | null
	messageType: 'TEXT' | 'FILE' | 'TEXT_WITH_FILE'
	replyToId: number | null
	replyToContent: string | null
	isEdited: boolean
}

export interface MessageResponse {
	content: Message[]
	pageable: {
		pageNumber: number
		pageSize: number
		sort: {
			unsorted: boolean
			sorted: boolean
			empty: boolean
		}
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
	sort: {
		unsorted: boolean
		sorted: boolean
		empty: boolean
	}
	empty: boolean
}

export interface SendMessageRequest {
	content: string
	chatId: number
	fileUrl?: string
	fileName?: string
	messageType: 'TEXT' | 'FILE' | 'TEXT_WITH_FILE'
}
