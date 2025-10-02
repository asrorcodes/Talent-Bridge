'use client'
import React from 'react'
import { Chat } from '../hooks/useChats'

interface ChatHeaderProps {
	chat?: Chat
}

const ChatHeader: React.FC<ChatHeaderProps> = ({ chat }) => {
	if (!chat) {
		return (
			<div className='p-4 border-b border-gray-200'>
				<div className='h-6 bg-gray-200 rounded w-32'></div>
			</div>
		)
	}

	return (
		<div className='p-4 border-b border-gray-200'>
			<h3 className='font-semibold text-lg'>{chat.hrFullName}</h3>
			<p className='text-sm text-gray-500'>{chat.assessmentName}</p>
		</div>
	)
}

export default ChatHeader
