'use client'
import React from 'react'
import { Paperclip, SendHorizonal } from 'lucide-react'

const ChatInput = () => {
	return (
		<div className='w-full bg-white p-4 border-t border-gray-200 mt-[177px]'>
			<div className='flex items-center gap-2 bg-[#F6F8FB] rounded-md px-3 py-2'>
				<input
					type='text'
					placeholder='Type a message'
					aria-label='Message input'
					className='flex-grow bg-transparent outline-none text-sm text-gray-700 placeholder:text-gray-400'
				/>
				<button
					type='button'
					aria-label='Attach file'
					className='p-2 rounded hover:bg-gray-200 transition'
				>
					<Paperclip size={18} className='text-gray-500' />
				</button>
				<button
					type='submit'
					aria-label='Send message'
					className='flex items-center gap-1 px-4 py-1.5 rounded-md bg-green-500 hover:bg-green-600 text-white text-sm font-semibold'
				>
					Send
					<SendHorizonal size={16} />
				</button>
			</div>
		</div>
	)
}

export default ChatInput
