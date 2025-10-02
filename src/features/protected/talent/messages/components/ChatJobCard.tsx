'use client'
import React from 'react'
import { Chat } from '../hooks/useChats'

interface ChatJobCardProps {
	chat?: Chat
}

const ChatJobCard: React.FC<ChatJobCardProps> = ({ chat }) => {
	if (!chat) {
		return (
			<div className='p-4 border-b border-gray-200 bg-blue-50'>
				<div className='h-4 bg-gray-200 rounded w-24 mb-2'></div>
				<div className='h-3 bg-gray-200 rounded w-16'></div>
			</div>
		)
	}

	return (
		<div className='p-4 border-b border-gray-200 bg-blue-50'>
			<div className='flex items-center justify-between'>
				<div>
					<h4 className='font-medium text-sm text-gray-800'>
						{chat.assessmentName}
					</h4>
					<p className='text-xs text-gray-600 mt-1'>Assessment in progress</p>
				</div>
				<div className='px-2 py-1 bg-blue-100 rounded-lg'>
					<span className='text-xs font-medium text-blue-600'>Active</span>
				</div>
			</div>
		</div>
	)
}

export default ChatJobCard
