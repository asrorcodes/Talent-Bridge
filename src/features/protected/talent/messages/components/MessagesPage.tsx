'use client'

import React, { useState, useEffect } from 'react'
import { ChatList } from './ChatList'
import { ChatWindow } from './ChatWindow'
import { Chat } from '../types'
import { useProfile } from '../../dashboard/hooks/useProfile'
import { Button } from '@/components/ui/button'

const MessagesPage: React.FC = () => {
	const [selectedChat, setSelectedChat] = useState<Chat | null>(null)
	const [isMobile, setIsMobile] = useState(false)
	const {
		data: profile,
		isLoading: profileLoading,
		isError: profileError,
	} = useProfile()

	const currentUserId = profile?.userId

	// Check if mobile view
	useEffect(() => {
		const checkMobile = () => {
			setIsMobile(window.innerWidth < 768)
		}

		checkMobile()
		window.addEventListener('resize', checkMobile)
		return () => window.removeEventListener('resize', checkMobile)
	}, [])

	// Loading skeleton for main page
	const PageSkeleton = () => (
		<>
			<header className='bg-white p-4 sm:p-6 rounded-2xl shadow-sm mb-4 sm:mb-6 animate-pulse'>
				<div className='h-8 bg-gray-300 rounded w-48'></div>
			</header>

			<main className='flex h-[calc(100vh-120px)] sm:h-[calc(100vh-140px)] bg-white rounded-2xl shadow-sm overflow-hidden'>
				<aside className='w-80 border-r border-gray-200 p-4'>
					<div className='space-y-4'>
						{[1, 2, 3, 4, 5].map(i => (
							<div key={i} className='flex gap-3 items-center'>
								<div className='h-12 w-12 bg-gray-300 rounded-full'></div>
								<div className='flex-1 space-y-2'>
									<div className='h-4 bg-gray-300 rounded w-3/4'></div>
									<div className='h-3 bg-gray-300 rounded w-1/2'></div>
								</div>
							</div>
						))}
					</div>
				</aside>
				<section className='flex-1 flex items-center justify-center'>
					<div className='text-center space-y-2'>
						<div className='h-6 bg-gray-300 rounded w-32 mx-auto'></div>
						<div className='h-4 bg-gray-300 rounded w-48 mx-auto'></div>
					</div>
				</section>
			</main>
		</>
	)

	if (profileLoading) {
		return <PageSkeleton />
	}

	if (profileError) {
		return (
			<div className='flex items-center justify-center h-64'>
				<div className='text-center'>
					<div className='text-red-600 text-lg mb-2'>
						Profilni yuklashda xatolik
					</div>
					<Button
						onClick={() => window.location.reload()}
						className='bg-red-600 hover:bg-red-700'
					>
						Qayta yuklash
					</Button>
				</div>
			</div>
		)
	}

	return (
		<>
			{/* Header - hidden on mobile when chat is open */}
			<header
				className={`bg-white p-4 sm:p-6 rounded-2xl shadow-sm mb-4 sm:mb-6 ${
					isMobile && selectedChat ? 'hidden' : 'block'
				}`}
			>
				<h2 className='font-bold text-xl sm:text-2xl text-[#282F3D]'>
					Messages
				</h2>
			</header>

			{/* Main Chat Area */}
			<main className='flex h-[calc(100vh-120px)] sm:h-[calc(100vh-140px)] bg-white rounded-2xl shadow-sm overflow-hidden'>
				{/* Chat List Sidebar - hidden on mobile when chat is selected */}
				<aside
					className={`${
						isMobile && selectedChat ? 'hidden' : 'block'
					} w-full md:w-80 border-r border-gray-200`}
				>
					<ChatList
						onSelectChat={setSelectedChat}
						selectedChatId={selectedChat?.id}
					/>
				</aside>

				{/* Chat Window */}
				<section
					className={`${isMobile && !selectedChat ? 'hidden' : 'block'} flex-1`}
				>
					{selectedChat ? (
						<ChatWindow
							chat={selectedChat}
							currentUserId={currentUserId}
							onBack={() => setSelectedChat(null)}
						/>
					) : (
						!isMobile && (
							<div className='flex items-center justify-center h-full text-gray-500'>
								<div className='text-center'>
									<h3 className='text-lg font-semibold mb-2'>Chat tanlang</h3>
									<p>
										Suhbatlashishni boshlash uchun chatlardan birini tanlang
									</p>
								</div>
							</div>
						)
					)}
				</section>
			</main>
		</>
	)
}

export default MessagesPage
