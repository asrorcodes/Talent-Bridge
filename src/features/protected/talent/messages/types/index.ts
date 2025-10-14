export interface Chat {
	id: number
	hrId: number
	hrFullName: string
	hrProfilePhotoUrl: string | null
	talentId: number
	talentFullName: string
	talentProfilePhotoUrl: string
	assessmentId: number
	assessmentName: string
	lastMessageContent: string
	lastMessageTime: string
	lastMessageSenderId: number
	unreadCount: number | null
}

export interface Message {
	id: number
	content: string
	senderId: number
	senderFullName: string
	senderProfilePhotoUrl: string
	chatId: number
	isRead: boolean
	readAt: string | null
	createdAt: string
	updatedAt: string
	fileUrl?: string | null
	fileName: string | null
	messageType: 'TEXT' | 'TEXT_WITH_FILE'
	replyToId: number | null
	replyToContent: string | null
	isEdited: boolean
}

export interface PaginatedResponse<T> {
	content: T[]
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
	messageType: 'TEXT' | 'TEXT_WITH_FILE'
	replyToId?: number
	file?: File
}

export interface EditMessageRequest {
	messageId: number
	newContent: string
}
