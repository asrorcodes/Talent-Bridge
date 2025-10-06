'use client'

import React from 'react'
import { Message } from '../types'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { MoreHorizontal, Reply, Edit, Trash2 } from 'lucide-react'

interface MessageItemProps {
	message: Message
	currentUserId?: number
	onReply: (message: Message) => void
	onEdit: (message: Message) => void
	onDelete: (messageId: number) => void
}

export const MessageItem: React.FC<MessageItemProps> = ({
	message,
	currentUserId,
	onReply,
	onEdit,
	onDelete,
}) => {
	const formatMessageTime = (dateString: string) => {
		return new Date(dateString).toLocaleTimeString('uz-UZ', {
			hour: '2-digit',
			minute: '2-digit',
		})
	}

	return (
		<div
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
						<p className='text-sm break-words whitespace-pre-wrap'>
							{message.content}
						</p>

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
									[message.senderId === currentUserId ? 'left' : 'right']:
										'-1.5rem',
								}}
							>
								<MoreHorizontal className='h-3 w-3 sm:h-4 sm:w-4 text-green-700' />
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent className='border-green-200 text-xs sm:text-sm'>
							<DropdownMenuItem
								onClick={() => onReply(message)}
								className='text-green-700 focus:text-green-800 focus:bg-green-50'
							>
								<Reply className='h-3 w-3 sm:h-4 sm:w-4 mr-2' />
								Javob berish
							</DropdownMenuItem>
							{message.senderId === currentUserId && (
								<>
									<DropdownMenuItem
										onClick={() => onEdit(message)}
										className='text-green-700 focus:text-green-800 focus:bg-green-50'
									>
										<Edit className='h-3 w-3 sm:h-4 sm:w-4 mr-2' />
										Tahrirlash
									</DropdownMenuItem>
									<DropdownMenuItem
										onClick={() => onDelete(message.id)}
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
	)
}
