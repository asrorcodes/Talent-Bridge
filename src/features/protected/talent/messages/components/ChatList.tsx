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
	} = useInfiniteChats(10)

	const { data: searchResults } = useSearchChats(debouncedSearch, 0, 10)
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
			return date.toLocaleTimeString('uz-UZ', {
				hour: '2-digit',
				minute: '2-digit',
			})
		} else if (diffDays === 1) {
			return 'Kecha'
		} else if (diffDays < 7) {
			return date.toLocaleDateString('uz-UZ', { weekday: 'short' })
		} else {
			return date.toLocaleDateString('uz-UZ', {
				day: 'numeric',
				month: 'short',
			})
		}
	}

	return (
		<div
			className={`flex flex-col h-full border-r border-green-200 bg-white ${className}`}
		>
			<div className='p-4 border-b border-green-200'>
				<div className='flex items-center justify-between mb-4'>
					<h2 className='text-xl font-semibold text-green-900'>Chatlar</h2>
					{unreadCount && unreadCount > 0 && (
						<Badge className='bg-green-500 hover:bg-green-600'>
							{unreadCount}
						</Badge>
					)}
				</div>
				<Input
					placeholder='Qidirish...'
					value={searchTerm}
					onChange={e => setSearchTerm(e.target.value)}
					className='w-full border-green-300 focus:border-green-500 focus:ring-green-500'
				/>
			</div>

			<ScrollArea className='flex-1'>
				<div className='p-2 space-y-1'>
					{chats.map(chat => (
						<div
							key={chat.id}
							className={`p-3 rounded-lg cursor-pointer transition-colors border ${
								selectedChatId === chat.id
									? 'bg-green-50 border-green-300 shadow-sm'
									: 'border-transparent hover:bg-green-50 hover:border-green-200'
							} ${
								chat.unreadCount && chat.unreadCount > 0
									? 'bg-amber-50 border-amber-200'
									: ''
							}`}
							onClick={() => handleChatSelect(chat)}
						>
							<div className='flex items-start space-x-3'>
								<Avatar className='h-12 w-12 border-2 border-green-300'>
									<AvatarImage
										src={chat.hrProfilePhotoUrl || ''}
										alt={chat.hrFullName}
									/>
									<AvatarFallback className='bg-green-100 text-green-800'>
										{chat.hrFullName
											.split(' ')
											.map(n => n[0])
											.join('')}
									</AvatarFallback>
								</Avatar>

								<div className='flex-1 min-w-0'>
									<div className='flex items-center justify-between'>
										<h3 className='font-semibold text-sm truncate text-green-900'>
											{chat.hrFullName}
										</h3>
										<span className='text-xs text-green-600 whitespace-nowrap'>
											{formatTime(chat.lastMessageTime)}
										</span>
									</div>

									<div className='flex items-center justify-between mt-1'>
										<span className='text-xs text-green-700 font-medium truncate'>
											{chat.assessmentName}
										</span>
										{chat.unreadCount && chat.unreadCount > 0 && (
											<Badge className='h-5 w-5 p-0 flex items-center justify-center bg-green-500 hover:bg-green-600'>
												{chat.unreadCount}
											</Badge>
										)}
									</div>

									<p className='text-sm text-green-600 truncate mt-1'>
										{chat.lastMessageSenderId === chat.talentId ? 'Siz: ' : ''}
										{chat.lastMessageContent}
									</p>
								</div>
							</div>
						</div>
					))}

					{isFetchingNextPage && (
						<div className='space-y-3 p-3'>
							<Skeleton className='h-16 w-full bg-green-100' />
							<Skeleton className='h-16 w-full bg-green-100' />
						</div>
					)}

					{hasNextPage && !isFetchingNextPage && (
						<div className='p-3'>
							<Button
								variant='outline'
								className='w-full border-green-300 text-green-700 hover:bg-green-50'
								onClick={() => fetchNextPage()}
							>
								Ko'proq yuklash
							</Button>
						</div>
					)}
				</div>
			</ScrollArea>
		</div>
	)
}
