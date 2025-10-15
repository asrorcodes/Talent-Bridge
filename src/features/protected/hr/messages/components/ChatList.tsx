'use client'

import React, { useState, useEffect } from 'react'
import { Chat } from '../types'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import {
	useInfiniteChats,
	useMarkAsRead,
	useSearchChats,
	useUnreadCount,
} from '../hooks/useChats'
import { CiSearch } from 'react-icons/ci'

interface ChatListProps {
	onSelectChat: (chat: Chat) => void
	selectedChatId?: number
	className?: string
}

export const ChatList: React.FC<ChatListProps> = ({
	onSelectChat,
	selectedChatId,
	className = '',
}) => {
	const [searchTerm, setSearchTerm] = useState('')
	const [debouncedSearch, setDebouncedSearch] = useState('')

	const {
		data: infiniteChats,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
		isLoading,
		isError,
	} = useInfiniteChats(10)

	const { data: searchResults, isLoading: isSearching } = useSearchChats(
		debouncedSearch,
		0,
		10
	)
	const { data: unreadCount } = useUnreadCount()
	const markAsReadMutation = useMarkAsRead()

	// Debounce search
	useEffect(() => {
		const timer = setTimeout(() => {
			setDebouncedSearch(searchTerm)
		}, 300)
		return () => clearTimeout(timer)
	}, [searchTerm])

	const chats = debouncedSearch
		? searchResults?.content || []
		: infiniteChats?.pages.flatMap(page => page.content) || []

	const handleChatSelect = async (chat: Chat) => {
		onSelectChat(chat)
		if (chat.unreadCount && chat.unreadCount > 0) {
			await markAsReadMutation.mutateAsync(chat.id)
		}
	}

	const formatTime = (dateString: string) => {
		const date = new Date(dateString)
		const now = new Date()
		const diffMs = now.getTime() - date.getTime()
		const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

		if (diffDays === 0) {
			// 🔽 Bu yerda hour12: true qo‘shildi
			return date.toLocaleTimeString('en-US', {
				hour: '2-digit',
				minute: '2-digit',
				hour12: true,
			})
		} else if (diffDays === 1) {
			return 'Yesterday'
		} else if (diffDays < 7) {
			return date.toLocaleDateString('en-US', { weekday: 'short' })
		} else {
			return date.toLocaleDateString('en-US', {
				day: 'numeric',
				month: 'short',
			})
		}
	}

	return (
		<div
			className={`flex flex-col h-full border-r border-[#E2E6F5] bg-white ${className}`}
		>
			{/* Header */}
			<div className='p-4 border-b border-green-200'>
				<div className='flex items-center justify-between mb-4'>
					<h2 className='text-xl font-semibold text-[#282F3D]'>Chats</h2>
					{(unreadCount ?? 0) > 0 && (
						<Badge
							variant='outline'
							className='border border-[#07B012CC] bg-[#C7FAC34D] text-[#07B012]'
						>
							{unreadCount} unread
						</Badge>
					)}
				</div>

				{/* Search */}
				<div className='relative w-full'>
					<CiSearch className='text-xl absolute left-3 top-1/2 -translate-y-1/2 text-gray-400' />
					<Input
						placeholder='Search...'
						value={searchTerm}
						onChange={e => setSearchTerm(e.target.value)}
						className='w-full pl-10 border-[#E2E6F5] focus:border-green-500 focus:ring-green-500 rounded-[10px]'
					/>
				</div>
			</div>

			{/* Chats List */}
			<ScrollArea className='flex-1'>
				<div className='space-y-1'>
					{/* Loading */}
					{isLoading && (
						<div className='space-y-3 p-3'>
							<Skeleton className='h-16 w-full bg-green-100' />
							<Skeleton className='h-16 w-full bg-green-100' />
							<Skeleton className='h-16 w-full bg-green-100' />
						</div>
					)}

					{/* Bo'sh holat */}
					{!isLoading && chats.length === 0 && (
						<div className='flex items-center justify-center h-[200px] text-gray-500'>
							<p className='text-lg font-medium'>No chats yet</p>
						</div>
					)}

					{/* Chatlar */}
					{chats.map(chat => (
						<div
							key={chat.id}
							className={`p-3 cursor-pointer transition-colors border-t ${
								selectedChatId === chat.id
									? 'bg-[#F4F6FC] border-[#E2E6F5] shadow-sm'
									: 'border-white hover:bg-[#F4F6FC]'
							} ${
								chat.unreadCount && chat.unreadCount > 0
									? 'bg-white border-[#E2E6F5]'
									: ''
							}`}
							onClick={() => handleChatSelect(chat)}
						>
							<div className='flex items-start space-x-3'>
								<Avatar className='h-12 w-12 border-2 border-gray-300'>
									<AvatarImage
										src={chat.hrProfilePhotoUrl || ''}
										alt={chat.hrFullName}
									/>
									<AvatarFallback className='bg-gray-200 text-green-800'>
										{chat.hrFullName
											.split(' ')
											.map(n => n[0])
											.join('')}
									</AvatarFallback>
								</Avatar>

								<div className='flex-1 min-w-0'>
									<div className='flex items-center justify-between'>
										<h3 className='font-semibold text-sm truncate text-[#282F3D]'>
											{chat.hrFullName}
										</h3>
										<span className='text-xs text-[#697696] whitespace-nowrap'>
											{formatTime(chat.lastMessageTime)}
										</span>
									</div>

									<div className='flex items-center justify-between mt-1'>
										<p className='text-sm text-[#364057] truncate mt-1'>
											{chat.lastMessageSenderId === chat.talentId
												? 'You: '
												: ''}
											{chat.lastMessageContent}
										</p>

										{(chat.unreadCount ?? 0) > 0 && (
											<Badge className='h-5 w-5 p-0 flex items-center justify-center bg-green-500 hover:bg-green-600'>
												{chat.unreadCount}
											</Badge>
										)}
									</div>
								</div>
							</div>
						</div>
					))}

					{/* Load more */}
					{hasNextPage && !isFetchingNextPage && (
						<div className='p-3'>
							<Button
								variant='outline'
								className='w-full border-green-300 text-green-700 hover:bg-green-50'
								onClick={() => fetchNextPage()}
							>
								Load more
							</Button>
						</div>
					)}

					{/* Loading next page */}
					{isFetchingNextPage && (
						<div className='space-y-3 p-3'>
							<Skeleton className='h-16 w-full bg-green-100' />
							<Skeleton className='h-16 w-full bg-green-100' />
						</div>
					)}
				</div>
			</ScrollArea>
		</div>
	)
}
