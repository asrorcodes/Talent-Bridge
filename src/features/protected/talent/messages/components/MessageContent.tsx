// components/MessageContent.tsx
import React, { useEffect, useRef } from 'react'
import { useMessages } from '../hooks/useMessages'
import Image from 'next/image'
import messageAvatar from '@/assets/icons/message-avatar.png'

interface MessageContentProps {
	chatId: number | null
}

const MessageContent: React.FC<MessageContentProps> = ({ chatId }) => {
	const { data: messagesData, isLoading, error } = useMessages(chatId)
	const messagesEndRef = useRef<HTMLDivElement>(null)

	const messages = messagesData?.content || []

	// Yangi message yozilganda pastga scroll qilish
	useEffect(() => {
		messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
	}, [messages])

	if (!chatId) {
		return (
			<div className='flex-1 p-4 flex items-center justify-center text-gray-500 bg-gray-50'>
				<div className='text-center'>
					<div className='text-4xl mb-2'>💬</div>
					<p className='text-lg font-medium'>
						Select a chat to start messaging
					</p>
					<p className='text-sm text-gray-400 mt-1'>
						Choose a conversation from the sidebar
					</p>
				</div>
			</div>
		)
	}

	if (isLoading) {
		return (
			<div className='flex-1 p-4 flex items-center justify-center bg-gray-50'>
				<div className='text-center'>
					<div className='animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2'></div>
					<p className='text-gray-500'>Loading messages...</p>
				</div>
			</div>
		)
	}

	if (error) {
		return (
			<div className='flex-1 p-4 flex items-center justify-center bg-gray-50'>
				<div className='text-center text-red-600'>
					<p>Error loading messages</p>
					<p className='text-sm'>{error.message}</p>
				</div>
			</div>
		)
	}

	return (
		<div className='flex-1 p-4 overflow-y-auto bg-gray-50'>
			{messages.length === 0 ? (
				<div className='flex items-center justify-center h-full'>
					<div className='text-center text-gray-500'>
						<div className='text-3xl mb-2'>👋</div>
						<p className='font-medium'>No messages yet</p>
						<p className='text-sm'>
							Start the conversation by sending a message
						</p>
					</div>
				</div>
			) : (
				<div className='space-y-4'>
					{messages.map(message => {
						const messageTime = new Date(message.createdAt).toLocaleTimeString(
							[],
							{
								hour: '2-digit',
								minute: '2-digit',
							}
						)
						const messageDate = new Date(message.createdAt).toLocaleDateString()

						return (
							<div key={message.id} className='flex gap-3'>
								{/* User avatar */}
								<div className='flex-shrink-0'>
									{message.senderProfilePhotoUrl ? (
										<Image
											src={message.senderProfilePhotoUrl}
											alt={message.senderFullName}
											width={40}
											height={40}
											className='rounded-full object-cover'
										/>
									) : (
										<Image
											src={messageAvatar}
											alt='User avatar'
											width={40}
											height={40}
											className='rounded-full'
										/>
									)}
								</div>

								{/* Message content */}
								<div className='flex-1 min-w-0'>
									{/* Sender name and time */}
									<div className='flex items-center gap-2 mb-1'>
										<span className='font-semibold text-sm text-gray-800'>
											{message.senderFullName}
										</span>
										<span className='text-xs text-gray-500'>{messageTime}</span>
										{message.isEdited && (
											<span className='text-xs text-gray-400'>(edited)</span>
										)}
									</div>

									{/* Reply message */}
									{message.replyToContent && (
										<div className='text-xs p-2 mb-2 rounded bg-gray-100 border-l-2 border-blue-500'>
											<div className='font-medium text-gray-600'>
												Replying to:
											</div>
											<div className='truncate text-gray-500'>
												{message.replyToContent}
											</div>
										</div>
									)}

									{/* Main message content */}
									<div className='bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-200'>
										<p className='text-gray-800 break-words'>
											{message.content}
										</p>

										{/* File attachment */}
										{message.fileUrl && (
											<div className='mt-2 pt-2 border-t border-gray-100'>
												<a
													href={message.fileUrl}
													target='_blank'
													rel='noopener noreferrer'
													className='inline-flex items-center gap-1 text-sm text-blue-500 hover:text-blue-600'
												>
													<svg
														className='w-4 h-4'
														fill='none'
														stroke='currentColor'
														viewBox='0 0 24 24'
													>
														<path
															strokeLinecap='round'
															strokeLinejoin='round'
															strokeWidth={2}
															d='M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13'
														/>
													</svg>
													{message.fileName || 'Download file'}
												</a>
											</div>
										)}
									</div>

									{/* Read status */}
									<div className='flex items-center gap-1 mt-1'>
										{message.isRead ? (
											<>
												<span className='text-xs text-green-500'>✓✓ Read</span>
												<span className='text-xs text-gray-400'>
													{message.readAt
														? new Date(message.readAt).toLocaleTimeString()
														: ''}
												</span>
											</>
										) : (
											<span className='text-xs text-gray-400'>✓ Sent</span>
										)}
									</div>
								</div>
							</div>
						)
					})}
					<div ref={messagesEndRef} />
				</div>
			)}
		</div>
	)
}

export default MessageContent
