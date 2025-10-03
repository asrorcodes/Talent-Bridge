'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Chat, Message } from '../types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { MoreHorizontal, Reply, Edit, Trash2, Menu, X, ArrowLeft } from 'lucide-react'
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
	const messagesEndRef = useRef<HTMLDivElement>(null)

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

	// Scroll to bottom when new messages arrive
	useEffect(() => {
		messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
	}, [messages])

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

	const handleKeyPress = (e: React.KeyboardEvent) => {
		if (e.key === 'Enter' && !e.shiftKey) {
			e.preventDefault()
			if (editingMessage) {
				handleEditMessage()
			} else {
				handleSendMessage()
			}
		}
	}

	const formatMessageTime = (dateString: string) => {
		return new Date(dateString).toLocaleTimeString('uz-UZ', {
			hour: '2-digit',
			minute: '2-digit',
		})
	}

	const cancelReplyOrEdit = () => {
		setReplyingTo(null)
		setEditingMessage(null)
		setNewMessage('')
	}

	// Loading skeleton for messages
	const MessageSkeleton = () => (
		<div className="flex gap-3 animate-pulse">
			<div className="flex-shrink-0">
				<div className="h-8 w-8 bg-gray-300 rounded-full"></div>
			</div>
			<div className="flex-1 space-y-2">
				<div className="h-4 bg-gray-300 rounded w-3/4"></div>
				<div className="h-4 bg-gray-300 rounded w-1/2"></div>
				<div className="h-3 bg-gray-300 rounded w-1/4"></div>
			</div>
		</div>
	)

	return (
		<div className='flex flex-col h-full bg-gradient-to-b from-green-50 to-white'>
			{/* Chat Header */}
			<div className='border-b border-green-200 bg-white p-3 sm:p-4'>
				<div className='flex items-center space-x-3'>
					{onBack && (
						<Button
							variant='ghost'
							size='sm'
							onClick={onBack}
							className='md:hidden mr-1 p-2'
						>
							<ArrowLeft className='h-4 w-4' />
						</Button>
					)}
					<Avatar className='h-8 w-8 sm:h-10 sm:w-10 border-2 border-green-300'>
						<AvatarImage
							src={chat.hrProfilePhotoUrl || ''}
							alt={chat.hrFullName}
						/>
						<AvatarFallback className='bg-green-100 text-green-800 text-xs sm:text-sm'>
							{chat.hrFullName
								.split(' ')
								.map(n => n[0])
								.join('')}
						</AvatarFallback>
					</Avatar>
					<div className='flex-1 min-w-0'>
						<h3 className='font-semibold text-green-900 truncate text-sm sm:text-base'>
							{chat.hrFullName}
						</h3>
						<p className='text-xs sm:text-sm text-green-600 truncate'>
							{chat.assessmentName}
						</p>
					</div>
					{chat.unreadCount && chat.unreadCount > 0 && (
						<Badge className='bg-green-500 hover:bg-green-600 text-xs'>
							{chat.unreadCount}
						</Badge>
					)}
				</div>
			</div>

			{/* Messages Area */}
			<ScrollArea className='flex-1 p-2 sm:p-4'>
				<div className='space-y-3 sm:space-y-4'>
					{/* Loading state */}
					{messagesLoading && (
						<div className="space-y-4">
							{[1, 2, 3, 4, 5].map((i) => (
								<MessageSkeleton key={i} />
							))}
						</div>
					)}

					{/* Error state */}
					{messagesError && (
						<div className="text-center py-8">
							<div className="text-red-600 text-sm mb-2">
								Xabarlarni yuklashda xatolik yuz berdi
							</div>
							<Button
								variant="outline"
								size="sm"
								onClick={() => window.location.reload()}
								className="border-red-300 text-red-700"
							>
								Qayta urinish
							</Button>
						</div>
					)}

					{/* Messages content */}
					{!messagesLoading && !messagesError && (
						<>
							{hasNextPage && (
								<div className='text-center'>
									<Button
										variant='outline'
										size='sm'
										onClick={() => fetchNextPage()}
										disabled={isFetchingNextPage}
										className='border-green-300 text-green-700 hover:bg-green-50 text-xs'
									>
										{isFetchingNextPage ? (
											<div className="flex items-center gap-2">
												<div className="h-3 w-3 border-2 border-green-600 border-t-transparent rounded-full animate-spin" />
												Yuklanmoqda...
											</div>
										) : (
											'Oldingi xabarlar'
										)}
									</Button>
								</div>
							)}

							{messages.length === 0 && !messagesLoading ? (
								<div className="text-center py-8">
									<div className="text-gray-500 text-sm">
										Hozircha xabarlar yo'q. Suhbatni boshlang!
									</div>
								</div>
							) : (
								messages.map(message => (
									<div
										key={message.id}
										className={`flex gap-2 sm:gap-3 ${
											message.senderId === currentUserId ? 'flex-row-reverse' : ''
										}`}
									>
										<Avatar className='h-7 w-7 sm:h-8 sm:w-8 border border-green-200'>
											<AvatarImage
												src={message.senderProfilePhotoUrl || ''}
												alt={message.senderFullName}
											/>
											<AvatarFallback className='bg-green-100 text-green-800 text-xs'>
												{message.senderFullName
													.split(' ')
													.map(n => n[0])
													.join('')}
											</AvatarFallback>
										</Avatar>

										<div
											className={`flex-1 max-w-[80%] sm:max-w-[70%] ${
												message.senderId === currentUserId ? 'text-right' : ''
											}`}
										>
											{/* Reply Preview */}
											{message.replyToId && (
												<div className='mb-1 p-2 text-xs border-l-2 border-green-500 bg-green-50 rounded'>
													<div className='font-medium text-green-700'>
														{message.replyToContent?.startsWith('Siz: ')
															? 'Siz'
															: message.senderFullName}
													</div>
													<div className='text-green-600 truncate'>
														{message.replyToContent?.replace('Siz: ', '')}
													</div>
												</div>
											)}

											{/* Message Bubble */}
											<div className='group relative'>
												<div
													className={`inline-block px-3 py-2 sm:px-4 sm:py-2 rounded-2xl shadow-sm ${
														message.senderId === currentUserId
															? 'bg-green-600 text-white'
															: 'bg-white text-gray-900 border border-green-200'
													}`}
												>
													<p className='text-sm break-words whitespace-pre-wrap'>{message.content}</p>

													{message.fileUrl && (
														<a
															href={message.fileUrl}
															target='_blank'
															rel='noopener noreferrer'
															className='block mt-1 sm:mt-2 text-xs sm:text-sm underline truncate'
														>
															📎 {message.fileName}
														</a>
													)}

													<div
														className={`flex items-center gap-1 sm:gap-2 mt-1 text-xs ${
															message.senderId === currentUserId
																? 'text-green-200'
																: 'text-green-600'
														}`}
													>
														<span>{formatMessageTime(message.createdAt)}</span>
														{message.isEdited && <span>(tahrir)</span>}
														{message.senderId === currentUserId && (
															<span>{message.isRead ? '✓✓' : '✓'}</span>
														)}
													</div>
												</div>

												{/* Message Actions */}
												<DropdownMenu>
													<DropdownMenuTrigger asChild>
														<Button
															variant='ghost'
															size='sm'
															className='absolute top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white border border-green-200 shadow-sm p-1 h-6 w-6 sm:h-8 sm:w-8'
															style={{
																[message.senderId === currentUserId
																	? 'left'
																	: 'right']: '-1.5rem',
															}}
														>
															<MoreHorizontal className='h-3 w-3 sm:h-4 sm:w-4 text-green-700' />
														</Button>
													</DropdownMenuTrigger>
													<DropdownMenuContent className='border-green-200 text-xs sm:text-sm'>
														<DropdownMenuItem
															onClick={() => setReplyingTo(message)}
															className='text-green-700 focus:text-green-800 focus:bg-green-50'
														>
															<Reply className='h-3 w-3 sm:h-4 sm:w-4 mr-2' />
															Javob berish
														</DropdownMenuItem>
														{message.senderId === currentUserId && (
															<>
																<DropdownMenuItem
																	onClick={() => {
																		setEditingMessage(message)
																		setNewMessage(message.content)
																		setReplyingTo(null)
																	}}
																	className='text-green-700 focus:text-green-800 focus:bg-green-50'
																>
																	<Edit className='h-3 w-3 sm:h-4 sm:w-4 mr-2' />
																	Tahrirlash
																</DropdownMenuItem>
																<DropdownMenuItem
																	onClick={() => handleDeleteMessage(message.id)}
																	className='text-red-600 focus:text-red-700 focus:bg-red-50'
																>
																	<Trash2 className='h-3 w-3 sm:h-4 sm:w-4 mr-2' />
																	O'chirish
																</DropdownMenuItem>
															</>
														)}
													</DropdownMenuContent>
												</DropdownMenu>
											</div>
										</div>
									</div>
								))
							)}
						</>
					)}

					<div ref={messagesEndRef} />
				</div>
			</ScrollArea>

			{/* Reply/Edit Indicator */}
			{(replyingTo || editingMessage) && (
				<div className='border-t border-green-200 bg-green-50 px-3 sm:px-4 py-2 flex items-center justify-between'>
					<div className='flex-1 min-w-0'>
						<p className='text-xs sm:text-sm font-medium text-green-800 truncate'>
							{editingMessage ? 'Xabarni tahrirlash:' : 'Javob berish:'}
						</p>
						<p className='text-xs sm:text-sm text-green-600 truncate'>
							{editingMessage ? editingMessage.content : replyingTo?.content}
						</p>
					</div>
					<Button
						variant='ghost'
						size='sm'
						onClick={cancelReplyOrEdit}
						className='text-green-700 hover:text-green-800 hover:bg-green-100 flex-shrink-0 ml-2 p-1 h-6 w-6 sm:h-8 sm:w-8'
					>
						✕
					</Button>
				</div>
			)}

			{/* Message Input */}
			<div className='border-t border-green-200 bg-white p-3 sm:p-4'>
				<div className='flex gap-2'>
					<Textarea
						value={newMessage}
						onChange={e => setNewMessage(e.target.value)}
						onKeyDown={handleKeyPress}
						placeholder='Xabar yozing...'
						className='min-h-[50px] sm:min-h-[60px] resize-none border-green-300 focus:border-green-500 focus:ring-green-500 text-sm'
						disabled={sendMessageMutation.isPending}
					/>
					<Button
						onClick={editingMessage ? handleEditMessage : handleSendMessage}
						disabled={!newMessage.trim() || sendMessageMutation.isPending}
						className='self-end bg-green-600 hover:bg-green-700 text-white text-xs sm:text-sm px-3 sm:px-4 py-2 h-auto min-w-[80px]'
					>
						{sendMessageMutation.isPending ? (
							<div className="flex items-center gap-1">
								<div className="h-3 w-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
								<span className="hidden sm:inline">Yuborilmoqda...</span>
							</div>
						) : editingMessage ? (
							'Tahrirlash'
						) : (
							'Yuborish'
						)}
					</Button>
				</div>
			</div>
		</div>
	)
}