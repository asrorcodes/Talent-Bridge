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

	// Mark as read when chat is opened
	useEffect(() => {
		if (chat.unreadCount && chat.unreadCount > 0) {
			markAsReadMutation.mutate(chat.id)
		}
	}, [chat.id])

	const handleSendMessage = async () => {
		if (!newMessage.trim()) return

		try {
			const messageData = {
				content: newMessage,
				chatId: chat.id,
				messageType: 'TEXT' as const,
				replyToId: replyingTo?.id,
			}

			await sendMessageMutation.mutateAsync(messageData)
			setNewMessage('')
			setReplyingTo(null)
		} catch (error) {
			console.error('Xabar yuborishda xatolik:', error)
		}
	}

	const handleEditMessage = async () => {
		if (!editingMessage || !newMessage.trim()) return

		try {
			await editMessageMutation.mutateAsync({
				messageId: editingMessage.id,
				newContent: newMessage,
			})
			setNewMessage('')
			setEditingMessage(null)
		} catch (error) {
			console.error('Xabarni tahrirlashda xatolik:', error)
		}
	}

	const handleDeleteMessage = async (messageId: number) => {
		if (window.confirm("Bu xabarni o'chirmoqchimisiz?")) {
			try {
				await deleteMessageMutation.mutateAsync(messageId)
			} catch (error) {
				console.error("Xabarni o'chirishda xatolik:", error)
			}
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
		<div className='flex flex-col h-full bg-gradient-to-b from-green-50 to-white'>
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
