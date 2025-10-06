'use client'

import React from 'react'
import { Message } from '../types'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'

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
	const handleKeyPress = (e: React.KeyboardEvent) => {
		if (e.key === 'Enter' && !e.shiftKey) {
			e.preventDefault()
			if (editingMessage) {
				onEdit()
			} else {
				onSend()
			}
		}
	}

	return (
		<>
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
						onClick={onCancel}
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
						onChange={e => onNewMessageChange(e.target.value)}
						onKeyDown={handleKeyPress}
						placeholder='Xabar yozing...'
						className='min-h-[50px] sm:min-h-[60px] resize-none border-green-300 focus:border-green-500 focus:ring-green-500 text-sm'
						disabled={isSending}
					/>
					<Button
						onClick={editingMessage ? onEdit : onSend}
						disabled={!newMessage.trim() || isSending}
						className='self-end bg-green-600 hover:bg-green-700 text-white text-xs sm:text-sm px-3 sm:px-4 py-2 h-auto min-w-[80px]'
					>
						{isSending ? (
							<div className='flex items-center gap-1'>
								<div className='h-3 w-3 border-2 border-white border-t-transparent rounded-full animate-spin' />
								<span className='hidden sm:inline'>Yuborilmoqda...</span>
							</div>
						) : editingMessage ? (
							'Tahrirlash'
						) : (
							'Yuborish'
						)}
					</Button>
				</div>
			</div>
		</>
	)
}
