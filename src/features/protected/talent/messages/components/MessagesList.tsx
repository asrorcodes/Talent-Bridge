'use client'

import React, { useEffect, useRef } from 'react'
import { Message } from '../types'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { MessageItem } from './MessageItem'
import { useMarkAsRead } from '../hooks/useChats'

interface MessagesListProps {
	messages: Message[]
	currentUserId?: number
	chatId: number
	hasNextPage?: boolean
	isFetchingNextPage?: boolean
	isLoading?: boolean
	isError?: boolean
	onFetchNextPage?: () => void
	onReply: (message: Message) => void
	onEdit: (message: Message) => void
	onDelete: (messageId: number) => void
}

export const MessagesList: React.FC<MessagesListProps> = ({
	messages,
	currentUserId,
	chatId,
	hasNextPage,
	isFetchingNextPage,
	isLoading,
	isError,
	onFetchNextPage,
	onReply,
	onEdit,
	onDelete,
}) => {
	const messagesEndRef = useRef<HTMLDivElement>(null)
	const markAsReadMutation = useMarkAsRead()

	// Scroll to bottom when new messages arrive
	useEffect(() => {
		messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
	}, [messages])

	// Loading skeleton for messages
	const MessageSkeleton = () => (
		<div className='flex gap-3 animate-pulse'>
			<div className='flex-shrink-0'>
				<div className='h-8 w-8 bg-gray-300 rounded-full'></div>
			</div>
			<div className='flex-1 space-y-2'>
				<div className='h-4 bg-gray-300 rounded w-3/4'></div>
				<div className='h-4 bg-gray-300 rounded w-1/2'></div>
				<div className='h-3 bg-gray-300 rounded w-1/4'></div>
			</div>
		</div>
	)

	return (
		<ScrollArea className='flex-1 p-2 sm:p-4'>
			<div className='space-y-3 sm:space-y-4'>
				{/* Loading state */}
				{isLoading && (
					<div className='space-y-4'>
						{[1, 2, 3, 4, 5].map(i => (
							<MessageSkeleton key={i} />
						))}
					</div>
				)}

				{/* Error state */}
				{isError && (
					<div className='text-center py-8'>
						<div className='text-red-600 text-sm mb-2'>
							Xabarlarni yuklashda xatolik yuz berdi
						</div>
						<Button
							variant='outline'
							size='sm'
							onClick={() => window.location.reload()}
							className='border-red-300 text-red-700'
						>
							Qayta urinish
						</Button>
					</div>
				)}

				{/* Messages content */}
				{!isLoading && !isError && (
					<>
						{hasNextPage && (
							<div className='text-center'>
								<Button
									variant='outline'
									size='sm'
									onClick={onFetchNextPage}
									disabled={isFetchingNextPage}
									className='border-green-300 text-green-700 hover:bg-green-50 text-xs'
								>
									{isFetchingNextPage ? (
										<div className='flex items-center gap-2'>
											<div className='h-3 w-3 border-2 border-green-600 border-t-transparent rounded-full animate-spin' />
											Yuklanmoqda...
										</div>
									) : (
										'Oldingi xabarlar'
									)}
								</Button>
							</div>
						)}

						{messages.length === 0 && !isLoading ? (
							<div className='text-center py-8'>
								<div className='text-gray-500 text-sm'>
									Hozircha xabarlar yo‘q. Suhbatni boshlang!
								</div>
							</div>
						) : (
							messages
								.slice()
								.reverse()
								.map(message => (
									<MessageItem
										key={message.id}
										message={message}
										currentUserId={currentUserId}
										onReply={onReply}
										onEdit={onEdit}
										onDelete={onDelete}
									/>
								))
						)}
					</>
				)}

				<div ref={messagesEndRef} />
			</div>
		</ScrollArea>
	)
}
