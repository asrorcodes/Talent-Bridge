'use client'
import React, { useState } from 'react'
import MessagesSidebar from './MessagesSidebar'
import ChatHeader from './ChatHeader'
import ChatJobCard from './ChatJobCard'
import MessageContent from './MessageContent'
import ChatInput from './ChatInput'

const messageList = [
	{
		id: 1,
		title: 'Mobile UI/UX designer (Fi...',
		time: '3:15 PM',
		description: 'ГУ YAGONA MILLIY MEHNAT TIZIMИ ID...',
	},
	{
		id: 2,
		title: 'Frontend Developer Needed...',
		time: '1:42 PM',
		description: 'A new frontend role has opened...',
	},
	{
		id: 3,
		title: 'Project Collaboration Request',
		time: '12:10 PM',
		description: 'Would you like to collaborate on...',
	},
]

const MessagesPage = () => {
	const [activeId, setActiveId] = useState<number | null>(1)

	return (
		<div className='w-full'>
			{/* Header */}
			<div className='bg-white p-6 rounded-2xl shadow-[0px_0px_1px_0px_#1C293D14]'>
				<h2 className='font-semibold text-xl md:text-2xl text-gray-800'>
					Messages
				</h2>
			</div>

			{/* Main content */}
			<div className='w-full min-h-screen bg-white mt-6 rounded-xl shadow-sm flex'>
				<MessagesSidebar
					messages={messageList}
					activeId={activeId}
					setActiveId={setActiveId}
				/>
				<div className='w-full'>
					<ChatHeader />
					<ChatJobCard />
					<MessageContent />
					<ChatInput />
				</div>
			</div>
		</div>
	)
}

export default MessagesPage
