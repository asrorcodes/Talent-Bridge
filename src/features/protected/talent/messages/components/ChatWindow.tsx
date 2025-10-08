'use client'

import React, { useState, useEffect } from 'react'
import { Chat, Message } from '../types'
import { ChatHeader } from './ChatHeader'
import { MessagesList } from './MessagesList'
import { MessageInput } from './MessageInput'
import {
	useDeleteMessage,
	useEditMessage,
	useInfiniteMessages,
	useSendMessage,
} from '../hooks/useMessages'
import { useMarkAsRead } from '../hooks/useChats'
import axios from 'axios'
import axiosInstance from '@/shared/api/axiosInstance'
import { useFileUpload } from '../hooks/useFileUpload'

interface ChatWindowProps {
	chat: Chat
	currentUserId?: number
	onBack?: () => void
}

export const ChatWindow: React.FC<ChatWindowProps> = ({
	chat,
	currentUserId,
	onBack,
}) => {
	const [newMessage, setNewMessage] = useState('')
	const [replyingTo, setReplyingTo] = useState<Message | null>(null)
	const [editingMessage, setEditingMessage] = useState<Message | null>(null)

	const {
		data: infiniteMessages,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
		isLoading: messagesLoading,
		isError: messagesError,
	} = useInfiniteMessages(chat.id, 20)

	const sendMessageMutation = useSendMessage()
	const editMessageMutation = useEditMessage()
	const deleteMessageMutation = useDeleteMessage()
	const markAsReadMutation = useMarkAsRead()

	const messages = infiniteMessages?.pages.flatMap(page => page.content) || []

	//  Mark as read
	useEffect(() => {
		if (chat.unreadCount && chat.unreadCount > 0) {
			markAsReadMutation.mutate(chat.id)
		}
	}, [chat.id])

	const { uploadFile, isUploading: isFileUploading } = useFileUpload()

	//  Yangi xabar yuborish
	const handleSendMessage = async (file?: File) => {
		if (!newMessage.trim() && !file) return

		try {
			let fileUrl: string | undefined
			let fileName: string | undefined
			let messageType: 'TEXT' | 'FILE' | 'TEXT_WITH_FILE' = 'TEXT'

			//  Agar fayl bo‘lsa yuklaymiz
			if (file) {
				const uploaded = await uploadFile(file)
				fileUrl = uploaded.filePath
				fileName = uploaded.originalName

				//  Matn + Fayl
				messageType = newMessage.trim() ? 'TEXT_WITH_FILE' : 'FILE'
			} else {
				messageType = 'TEXT'
			}

			//  Payload
			const payload: any = {
				chatId: chat.id,
				messageType,
			}

			if (newMessage.trim()) {
				payload.content = newMessage
			}

			if (fileUrl) payload.fileUrl = fileUrl
			if (fileName) payload.fileName = fileName

			if (replyingTo) {
				payload.replyToId = replyingTo.id
			}

			await sendMessageMutation.mutateAsync(payload)

			setNewMessage('')
			setReplyingTo(null)
		} catch (error) {
			console.error('Xabar yuborishda xatolik:', error)
		}
	}

	//  Xabarni tahrirlash
	const handleEditMessage = async (file?: File) => {
		if (!editingMessage) return

		try {
			let fileUrl = editingMessage.fileUrl
			let fileName = editingMessage.fileName
			let messageType: 'TEXT' | 'FILE' | 'TEXT_WITH_FILE' = 'TEXT'

			// Agar yangi fayl tanlansa
			if (file) {
				const uploaded = await uploadFile(file)
				fileUrl = uploaded.filePath
				fileName = uploaded.originalName
				messageType = newMessage.trim() ? 'TEXT_WITH_FILE' : 'FILE'
			} else {
				// Faqat matn yoki eskisi qoladi
				if (newMessage.trim() && fileUrl) {
					messageType = 'TEXT_WITH_FILE'
				} else if (newMessage.trim()) {
					messageType = 'TEXT'
				} else if (fileUrl) {
					messageType = 'FILE'
				}
			}

			const payload: any = {
				messageId: editingMessage.id,
				newContent: newMessage,
				messageType,
				fileUrl,
				fileName,
			}

			await editMessageMutation.mutateAsync(payload)

			setNewMessage('')
			setEditingMessage(null)
			setReplyingTo(null)
		} catch (error) {
			console.error('Xabarni tahrirlashda xatolik:', error)
		}
	}

	const handleDeleteMessage = async (messageId: number) => {
		try {
			await deleteMessageMutation.mutateAsync(messageId)
		} catch (error) {
			console.error("Xabarni o'chirishda xatolik:", error)
		}
	}

	const handleReply = (message: Message) => {
		setReplyingTo(message)
		setEditingMessage(null)
	}

	const handleEdit = (message: Message) => {
		setEditingMessage(message)
		setNewMessage(message.content)
		setReplyingTo(null)
	}

	const cancelReplyOrEdit = () => {
		setReplyingTo(null)
		setEditingMessage(null)
		setNewMessage('')
	}

	return (
		<div className='flex flex-col h-full bg-white'>
			<ChatHeader chat={chat} onBack={onBack} />

			<MessagesList
				messages={messages}
				currentUserId={currentUserId}
				chatId={chat.id}
				hasNextPage={hasNextPage}
				isFetchingNextPage={isFetchingNextPage}
				isLoading={messagesLoading}
				isError={messagesError}
				onFetchNextPage={() => fetchNextPage()}
				onReply={handleReply}
				onEdit={handleEdit}
				onDelete={handleDeleteMessage}
			/>

			<MessageInput
				newMessage={newMessage}
				onNewMessageChange={setNewMessage}
				onSend={handleSendMessage}
				onEdit={handleEditMessage}
				onCancel={cancelReplyOrEdit}
				replyingTo={replyingTo}
				editingMessage={editingMessage}
				isSending={sendMessageMutation.isPending}
			/>
		</div>
	)
}
