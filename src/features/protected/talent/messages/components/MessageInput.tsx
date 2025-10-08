'use client'

import React, { useRef, useEffect, useState } from 'react'
import { Message } from '../types'
import { Button } from '@/components/ui/button'
import { Loader2, Send, Paperclip, X } from 'lucide-react'
import toast from 'react-hot-toast'

interface MessageInputProps {
	newMessage: string
	onNewMessageChange: (message: string) => void
	onSend: (file?: File) => void
	onEdit: (file?: File) => void
	onCancel: () => void
	replyingTo?: Message | null
	editingMessage?: Message | null
	isSending?: boolean
}

export const MessageInput: React.FC<MessageInputProps> = ({
	newMessage,
	onNewMessageChange,
	onSend,
	onEdit,
	onCancel,
	replyingTo,
	editingMessage,
	isSending = false,
}) => {
	const textareaRef = useRef<HTMLTextAreaElement | null>(null)
	const fileInputRef = useRef<HTMLInputElement | null>(null)

	const [selectedFile, setSelectedFile] = useState<File | null>(null)

	// textarea balandligini auto resize
	useEffect(() => {
		const textarea = textareaRef.current
		if (textarea) {
			textarea.style.height = 'auto'
			textarea.style.height = textarea.scrollHeight + 'px'
		}
	}, [newMessage])

	// Ruxsat etilgan fayl turlari
	const allowedTypes = [
		'application/pdf',
		'application/msword',
		'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
		'image/png',
		'image/jpeg',
		'image/jpg',
	]

	const MAX_FILE_SIZE_MB = 10

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0]
		if (!file) return

		// File type check
		if (!allowedTypes.includes(file.type)) {
			toast.error('Faqat PDF, DOCX, JPG, JPEG yoki PNG yuklash mumkin!')
			e.target.value = ''
			return
		}

		// File size check
		if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
			toast.error(`Fayl hajmi ${MAX_FILE_SIZE_MB}MB dan oshmasligi kerak!`)
			e.target.value = ''
			return
		}

		setSelectedFile(file)

		e.target.value = ''
	}

	const handleSendClick = () => {
		if (editingMessage) {
			onEdit(selectedFile || undefined)
		} else {
			onSend(selectedFile || undefined)
		}
		setSelectedFile(null)
	}

	return (
		<div className='w-full border-t border-slate-200 bg-white'>
			{/* Reply yoki Edit panel */}
			{(replyingTo || editingMessage) && (
				<div className='border-t border-green-200 bg-green-50 px-3 sm:px-4 py-2 flex items-center justify-between'>
					<div className='flex-1 min-w-0'>
						<p className='text-xs sm:text-sm font-medium text-green-800 truncate'>
							{editingMessage ? 'Editing message:' : 'Replying to:'}
						</p>
						<p className='text-xs sm:text-sm text-green-600 truncate'>
							{editingMessage ? editingMessage.content : replyingTo?.content}
						</p>
					</div>
					<Button
						variant='ghost'
						size='sm'
						onClick={onCancel}
						className='text-green-700 hover:text-green-800 hover:bg-green-100 flex-shrink-0 ml-2 p-1 h-6 w-6 sm:h-8 sm:w-8'
					>
						✕
					</Button>
				</div>
			)}

			{/* Fayl preview */}
			{selectedFile && (
				<div className='flex items-center gap-2 px-4 py-2 bg-slate-50 border-t'>
					<span className='text-sm text-slate-700 truncate'>
						{selectedFile.name}
					</span>
					<button
						onClick={() => setSelectedFile(null)}
						className='text-red-500 hover:text-red-700'
					>
						<X size={18} />
					</button>
				</div>
			)}

			{/* Input qismi */}
			<div className='w-full p-3 sm:p-4 flex flex-col sm:flex-row items-end gap-3 border-t border-slate-200'>
				<div className='flex-1 w-full flex items-center gap-3'>
					{/* File select */}
					<Button
						type='button'
						variant='outline'
						onClick={() => fileInputRef.current?.click()}
						className='flex-shrink-0'
					>
						<Paperclip className='h-5 w-5' />
					</Button>
					<input
						type='file'
						ref={fileInputRef}
						className='hidden'
						accept={allowedTypes.join(',')}
						onChange={handleFileChange}
					/>

					{/* Textarea */}
					<div className='flex-1 w-full px-3.5 py-2 bg-violet-50 rounded-lg flex items-center'>
						<textarea
							ref={textareaRef}
							value={newMessage}
							onChange={e => onNewMessageChange(e.target.value)}
							disabled={isSending}
							placeholder={
								editingMessage
									? 'Edit your message...'
									: replyingTo
									? 'Write a reply...'
									: 'Write a message...'
							}
							className='flex-1 bg-transparent outline-none text-slate-700 text-sm sm:text-base placeholder:text-slate-400 resize-none overflow-hidden leading-relaxed'
							rows={1}
						/>
					</div>

					{/* Yuborish tugmasi */}
					<Button
						onClick={handleSendClick}
						disabled={(!newMessage.trim() && !selectedFile) || isSending}
						className='h-11 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-[10px] flex items-center justify-center gap-2 transition-all w-10 sm:w-24'
					>
						{isSending ? (
							<>
								<Loader2 className='h-4 w-4 animate-spin' />
								<span className='hidden sm:inline'>Sending...</span>
							</>
						) : (
							<>
								<span className='hidden sm:inline'>
									{editingMessage ? 'Update' : 'Send'}
								</span>
								<Send className='h-5 w-5' />
							</>
						)}
					</Button>
				</div>
			</div>
		</div>
	)
}
