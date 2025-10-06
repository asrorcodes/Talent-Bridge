'use client'

import React from 'react'
import { Chat } from '../types'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft } from 'lucide-react'

interface ChatHeaderProps {
	chat: Chat
	onBack?: () => void
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({ chat, onBack }) => {
	return (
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
	)
}
