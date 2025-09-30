'use client'
import React, { useState } from 'react'
import MessagesSidebar, { type SidebarMessage } from './MessagesSidebar'
import ChatHeader from './ChatHeader'
import ChatJobCard from './ChatJobCard'
import MessageContent from './MessageContent'
import ChatInput from './ChatInput'
import { useChats, type Chat } from '../hooks/useChats'

const MessagesPage = () => {
	const [activeId, setActiveId] = useState<number | null>(null)
	const [page] = useState<number>(0)
	const [size] = useState<number>(10)

	const { data, isLoading, error } = useChats(page, size)

	// API dan kelgan ma'lumotlarni MessagesSidebar formatiga o'tkazish
	const formatChatsToMessages = (chats: Chat[]): SidebarMessage[] => {
		return chats.map(chat => ({
			id: chat.id,
			title: chat.hrFullName,
			time: chat.lastMessageTime
				? new Date(chat.lastMessageTime).toLocaleTimeString([], {
						hour: '2-digit',
						minute: '2-digit',
				  })
				: 'No messages',
			description: chat.lastMessageContent || 'Start a conversation',
			profilePhotoUrl: chat.hrProfilePhotoUrl,
			chatData: chat,
		}))
	}

	// API dan kelgan ma'lumotlarni olish
	const getMessageList = (): SidebarMessage[] => {
		if (!data) return []

		// Type assertion yordamida
		const responseData = data as any
		if (responseData.content && Array.isArray(responseData.content)) {
			return formatChatsToMessages(responseData.content)
		}

		return []
	}

	const messageList = getMessageList()

	// Birinchi chatni active qilish
	React.useEffect(() => {
		if (messageList.length > 0 && activeId === null) {
			setActiveId(messageList[0].id)
		}
	}, [messageList, activeId])

	if (isLoading) {
		return (
			<div className='w-full'>
				<div className='bg-white p-6 rounded-2xl shadow-[0px_0px_1px_0px_#1C293D14]'>
					<h2 className='font-semibold text-xl md:text-2xl text-gray-800'>
						Messages
					</h2>
				</div>
				<div className='flex justify-center items-center h-64'>
					<div className='animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600'></div>
				</div>
			</div>
		)
	}

	if (error) {
		return (
			<div className='w-full'>
				<div className='bg-white p-6 rounded-2xl shadow-[0px_0px_1px_0px_#1C293D14]'>
					<h2 className='font-semibold text-xl md:text-2xl text-gray-800'>
						Messages
					</h2>
				</div>
				<div className='flex justify-center items-center h-64 text-red-600'>
					Xatolik yuz berdi: {error.message}
				</div>
			</div>
		)
	}

	return (
		<div className='w-full'>
			{/* Header */}
			<div className='bg-white p-6 rounded-2xl shadow-[0px_0px_1px_0px_#1C293D14]'>
				<h2 className='font-semibold text-xl md:text-2xl text-gray-800'>
					Messages
				</h2>
			</div>

			{/* Main content */}
			<div className='w-full min-h-screen bg-white mt-6 rounded-xl shadow-sm flex'>
				<MessagesSidebar
					messages={messageList}
					activeId={activeId}
					setActiveId={setActiveId}
				/>
				<div className='w-full'>
					<ChatHeader />
					<ChatJobCard />
					<MessageContent />
					<ChatInput />
				</div>
			</div>
		</div>
	)
}

export default MessagesPage
