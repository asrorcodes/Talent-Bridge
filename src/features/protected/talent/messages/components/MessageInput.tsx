'use client'

import React, { useRef, useEffect } from 'react'
import { Message } from '../types'
import { Button } from '@/components/ui/button'
import { Loader2, Send } from 'lucide-react'

interface MessageInputProps {
	newMessage: string
	onNewMessageChange: (message: string) => void
	onSend: () => void
	onEdit: () => void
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

	// Har safar matn o‘zgarsa, textarea balandligini moslash
	useEffect(() => {
		const textarea = textareaRef.current
		if (textarea) {
			textarea.style.height = 'auto' // balandlikni qayta hisoblashdan oldin reset
			textarea.style.height = textarea.scrollHeight + 'px'
		}
	}, [newMessage])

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

			{/* Input qismi */}
			<div className='w-full p-3 sm:p-4 flex flex-col sm:flex-row items-end gap-3 border-t border-slate-200'>
				<div className='flex-1 w-full flex items-center gap-3'>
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
							rows={1} // boshlang‘ich balandlik
						/>
					</div>

					{/* Yuborish tugmasi */}
					<Button
						onClick={editingMessage ? onEdit : onSend}
						disabled={!newMessage.trim() || isSending}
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
