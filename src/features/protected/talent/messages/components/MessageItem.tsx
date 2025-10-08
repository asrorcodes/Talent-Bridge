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
import {
	MoreVertical,
	Edit,
	Trash2,
	Reply,
	CheckCheck,
	Check,
} from 'lucide-react'
import { CiFileOn } from 'react-icons/ci'
import { FaFileDownload } from 'react-icons/fa'
import { downloadChatFile } from '../hooks/useDownloadFile'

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
	const isOwn = message.senderId === currentUserId

	const formatMessageTime = (dateString: string) => {
		return new Date(dateString).toLocaleTimeString('en-US', {
			hour: '2-digit',
			minute: '2-digit',
		})
	}

	// Faylni yuklab olish URL
	const getDownloadUrl = (fileUrl: string) => {
		// Masalan, serverdan keladigan fileUrl:  "chats/chats_20251008_161207_94ac4698.pdf"
		return `https://api.talentbridge.uz/api/files/download/${fileUrl}`
	}

	return (
		<div
			className={`w-full px-2 py-3 flex items-start gap-3 ${
				isOwn ? 'justify-end' : 'justify-start'
			}`}
		>
			{/* Avatar for other users */}
			{!isOwn && (
				<Avatar className='w-7 h-7 bg-neutral-100 rounded-full border border-gray-200 shrink-0'>
					<AvatarImage
						src={message.senderProfilePhotoUrl || ''}
						alt={message.senderFullName}
					/>
					<AvatarFallback className='bg-neutral-100 text-gray-800 font-semibold'>
						{message.senderFullName
							.split(' ')
							.map(n => n[0])
							.join('')}
					</AvatarFallback>
				</Avatar>
			)}

			{/* Message Body */}
			<div className='flex-1 flex flex-col gap-1.5 min-w-0'>
				{/* Date */}
				<div
					className={`flex items-center gap-2 text-slate-500 text-xs sm:text-sm font-normal ${
						isOwn ? 'justify-end' : 'justify-start'
					}`}
				>
					<span>
						{new Date(message.createdAt).toLocaleDateString('en-US', {
							month: 'short',
							day: 'numeric',
							year: 'numeric',
						})}
					</span>
				</div>

				{/* Message bubble */}
				<div
					className={`inline-flex flex-col gap-2 max-w-full ${
						isOwn ? 'items-end' : 'items-start'
					}`}
				>
					<div
						className={`w-full sm:w-auto max-w-[90%] sm:max-w-[420px] md:max-w-[500px] lg:max-w-[600px]
						px-3.5 py-3 rounded-xl flex flex-col gap-2 shadow-sm break-words
						${isOwn ? 'bg-green-50' : 'bg-violet-50'}
						`}
					>
						{/* Header with name and menu */}
						<div className='flex justify-between items-start gap-2'>
							<div className='text-green-600 text-sm sm:text-base font-semibold leading-tight truncate'>
								{message.senderFullName}
							</div>

							{/* Dropdown menu */}
							<DropdownMenu>
								<DropdownMenuTrigger asChild>
									<Button
										variant='ghost'
										size='icon'
										className='h-6 w-6 p-0 hover:bg-slate-100'
									>
										<MoreVertical className='w-4 h-4 text-slate-500' />
									</Button>
								</DropdownMenuTrigger>

								<DropdownMenuContent className='w-48 sm:w-56 rounded-xl shadow-[0px_10px_30px_rgba(28,65,92,0.25)]'>
									{/* Only show Edit/Delete for own messages */}
									{isOwn && (
										<>
											<DropdownMenuItem
												onClick={() => onEdit(message)}
												className='text-slate-600 font-medium hover:bg-slate-50 cursor-pointer'
											>
												<Edit className='w-4 h-4 mr-2 text-slate-500' />
												Edit
											</DropdownMenuItem>
											<DropdownMenuItem
												onClick={() => onDelete(message.id)}
												className='text-red-600 font-medium hover:bg-red-50 cursor-pointer'
											>
												<Trash2 className='w-4 h-4 mr-2 text-red-500' />
												Delete
											</DropdownMenuItem>
										</>
									)}

									{/* Everyone can reply */}
									<DropdownMenuItem
										onClick={() => onReply(message)}
										className='text-slate-600 font-medium hover:bg-slate-50 cursor-pointer'
									>
										<Reply className='w-4 h-4 mr-2 text-slate-500' />
										Reply
									</DropdownMenuItem>
								</DropdownMenuContent>
							</DropdownMenu>
						</div>

						{/* Reply preview */}
						{message.replyToId && (
							<div className='px-2 py-1 border-l-2 border-green-500 bg-violet-100 text-slate-600 text-xs sm:text-sm rounded break-words'>
								{message.replyToContent}
							</div>
						)}
						{/* Message content */}
						<p className='text-slate-800 text-sm sm:text-base font-medium leading-snug break-words whitespace-pre-wrap'>
							{message.content}
						</p>

						{/* File attachment */}
						{message.fileUrl && (
							<div
								onClick={() => {
									const filename = message.fileUrl?.split('/').pop()
									if (!filename) return
									downloadChatFile('chats', filename)
								}}
								className='mt-2 w-full max-w-xs border rounded-lg bg-white shadow-sm hover:shadow-md transition p-3 flex items-center gap-3 cursor-pointer'
							>
								<div className='flex-shrink-0'>
									<CiFileOn className='text-green-600 w-8 h-8' />
								</div>

								<div className='flex-1 min-w-0'>
									<p className='text-sm font-medium text-gray-800 truncate'>
										{message.fileName || 'Fayl'}
									</p>
								</div>

								{/* download icon */}
								<FaFileDownload className='text-green-500 w-5 h-5' />
							</div>
						)}
					</div>

					{/* Time and read status */}
					<div className='flex items-center gap-1 text-slate-500 text-[11px] sm:text-xs font-normal'>
						<span>{formatMessageTime(message.createdAt)}</span>
						{isOwn &&
							(message.isRead ? (
								<CheckCheck className='w-3 h-3 text-green-500 ml-1' />
							) : (
								<Check className='w-3 h-3 text-gray-400 ml-1' />
							))}
					</div>
				</div>
			</div>

			{/* Avatar for own messages */}
			{isOwn && (
				<Avatar className='w-7 h-7 bg-neutral-100 rounded-full border border-gray-200 shrink-0'>
					<AvatarImage
						src={message.senderProfilePhotoUrl || ''}
						alt={message.senderFullName}
					/>
					<AvatarFallback className='bg-neutral-100 text-gray-800 font-semibold'>
						{message.senderFullName
							.split(' ')
							.map(n => n[0])
							.join('')}
					</AvatarFallback>
				</Avatar>
			)}
		</div>
	)
}
