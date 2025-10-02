'use client'
import React, { useState, useDeferredValue } from 'react'
import { FiSearch } from 'react-icons/fi'
import MessageItem from './MessageItem'
import { useChats, useSearchChats, useUnreadCount } from '../hooks/useChats'

export interface SidebarMessage {
	id: number
	title: string
	time: string
	description: string
	chatData?: any
	profilePhotoUrl?: string | null
	unreadCount?: number | null
}

interface MessagesSidebarProps {
	activeId: number | null
	setActiveId: (id: number) => void
}

const MessagesSidebar: React.FC<MessagesSidebarProps> = ({
	activeId,
	setActiveId,
}) => {
	const [searchTerm, setSearchTerm] = useState('')
	const deferredSearchTerm = useDeferredValue(searchTerm)

	const { data: chatsData, isLoading: chatsLoading } = useChats(0, 20)
	const { data: searchData, isLoading: searchLoading } = useSearchChats(
		deferredSearchTerm,
		0,
		20
	)
	const { data: unreadData } = useUnreadCount()

	const formatChatsToMessages = (chats: any[]): SidebarMessage[] => {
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
			unreadCount: chat.unreadCount,
			chatData: chat,
		}))
	}

	const getMessageList = (): SidebarMessage[] => {
		if (deferredSearchTerm && searchData?.content) {
			return formatChatsToMessages(searchData.content)
		}
		if (chatsData?.content) {
			return formatChatsToMessages(chatsData.content)
		}
		return []
	}

	const messageList = getMessageList()
	const isLoading = chatsLoading || (deferredSearchTerm && searchLoading)

	return (
		<div className='min-w-[360px] border-r border-[#E2E6F5] bg-white h-full flex flex-col'>
			{/* Header with search and unread count */}
			<div className='p-4 border-b border-[#E2E6F5] bg-[#C7FAC34D]'>
				<div className='flex items-center justify-between mb-3'>
					<h3 className='font-bold text-lg text-[#282F3D]'>Messages</h3>
					{unreadData && unreadData.totalUnread > 0 && (
						<div className='bg-[#07B012] text-white px-2 py-1 rounded-full text-xs font-semibold'>
							{unreadData.totalUnread} unread
						</div>
					)}
				</div>

				<div className='relative w-full'>
					<label className='relative block w-full'>
						<FiSearch className='absolute left-4 top-1/2 -translate-y-1/2 text-[#99A7C4] text-xl pointer-events-none' />
						<input
							type='text'
							placeholder='Search conversations...'
							value={searchTerm}
							onChange={e => setSearchTerm(e.target.value)}
							className='w-full rounded-xl bg-white border border-[#E2E6F5] py-2.5 pl-11 pr-3 outline-none font-medium text-[16px] leading-[20px] text-[#697696] focus:border-[#07B012] focus:ring-2 focus:ring-[#C7FAC34D] transition-colors'
						/>
					</label>
				</div>
			</div>

			{/* Messages list */}
			<div className='flex-1 overflow-y-auto'>
				{isLoading ? (
					<div className='flex items-center justify-center h-32'>
						<div className='animate-spin rounded-full h-6 w-6 border-b-2 border-[#07B012]'></div>
					</div>
				) : messageList.length === 0 ? (
					<div className='flex items-center justify-center h-32 text-gray-500 text-center px-4'>
						{deferredSearchTerm
							? 'No conversations found'
							: 'No conversations yet'}
					</div>
				) : (
					<ul>
						{messageList.map(msg => (
							<MessageItem
								key={msg.id}
								{...msg}
								isActive={activeId === msg.id}
								onClick={() => setActiveId(msg.id)}
							/>
						))}
					</ul>
				)}
			</div>
		</div>
	)
}

export default MessagesSidebar
