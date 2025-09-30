'use client'
import React from 'react'
import { FiSearch } from 'react-icons/fi'
import MessageItem from './MessageItem'

export interface SidebarMessage {
	id: number
	title: string
	time: string
	description: string
	chatData?: any
	profilePhotoUrl?: string | null
}

interface MessagesSidebarProps {
	messages: SidebarMessage[]
	activeId: number | null
	setActiveId: (id: number) => void
}

const MessagesSidebar: React.FC<MessagesSidebarProps> = ({
	messages,
	activeId,
	setActiveId,
}) => {
	return (
		<div className='min-w-[360px] border-r border-[#E2E6F5]'>
			<div className='relative w-full py-4 px-4'>
				<label className='relative block w-full'>
					<FiSearch className='absolute left-4 top-1/2 -translate-y-1/2 text-[#99A7C4] text-2xl pointer-events-none' />
					<input
						type='text'
						placeholder='Search...'
						className='w-full rounded-xl bg-white border border-[#E2E6F5] py-2.5 pl-11 pr-3 outline-none font-medium text-[16px] leading-[20px] text-[#697696]'
					/>
				</label>
			</div>
			<ul>
				{messages.map(msg => (
					<MessageItem
						key={msg.id}
						id={msg.id}
						title={msg.title}
						time={msg.time}
						description={msg.description}
						isActive={activeId === msg.id}
						onClick={() => setActiveId(msg.id)}
						profilePhotoUrl={msg.profilePhotoUrl}
					/>
				))}
			</ul>
		</div>
	)
}

export default MessagesSidebar
