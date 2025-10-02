'use client'
import React, { useState, useEffect } from 'react'
import MessagesSidebar from './MessagesSidebar'
import ChatHeader from './ChatHeader'
import ChatJobCard from './ChatJobCard'
import MessageContent from './MessageContent'
import ChatInput from './ChatInput'
import { useChats } from '../hooks/useChats'

const MessagesPage = () => {
	const [activeId, setActiveId] = useState<number | null>(null)
	const { data, isLoading, error } = useChats(0, 10)

	const activeChat = data?.content?.find(chat => chat.id === activeId)

	useEffect(() => {
		if (data?.content && data.content.length > 0 && activeId === null) {
			setActiveId(data.content[0].id)
		}
	}, [data?.content, activeId])

	if (isLoading) {
		return (
			<div className='w-full min-h-screen '>
				<div className='bg-white p-6 rounded-2xl shadow-sm mb-6'>
					<h2 className='font-bold text-2xl text-[#282F3D]'>Messages</h2>
				</div>
				<div className='flex justify-center items-center h-64'>
					<div className='animate-spin rounded-full h-8 w-8 border-b-2 border-[#07B012]'></div>
				</div>
			</div>
		)
	}

	if (error) {
		return (
			<div className='w-full min-h-screen'>
				<div className='bg-white p-6 rounded-2xl shadow-sm mb-6'>
					<h2 className='font-bold text-2xl text-[#282F3D]'>Messages</h2>
				</div>
				<div className='flex justify-center items-center h-64 text-red-600 bg-white rounded-2xl shadow-sm'>
					<div className='text-center'>
						<p className='font-semibold'>Error loading chats</p>
						<p className='text-sm mt-1'>{error.message}</p>
					</div>
				</div>
			</div>
		)
	}

	return (
		<div className='w-full min-h-screen '>
			{/* Header */}
			<div className='bg-white p-6 rounded-2xl shadow-sm mb-6'>
				<h2 className='font-bold text-2xl text-[#282F3D]'>Messages</h2>
			</div>

			{/* Main content */}
			<div className='w-full min-h-[calc(100vh-200px)] bg-white rounded-2xl shadow-sm flex overflow-hidden'>
				<MessagesSidebar activeId={activeId} setActiveId={setActiveId} />
				<div className='flex-1 flex flex-col min-h-[600px]'>
					<ChatHeader chat={activeChat} />
					<ChatJobCard chat={activeChat} />
					<MessageContent chatId={activeId} />
					<ChatInput chatId={activeId} />
				</div>
			</div>
		</div>
	)
}

export default MessagesPage
