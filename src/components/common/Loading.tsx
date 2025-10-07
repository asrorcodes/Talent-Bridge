'use client'

import { Loader2 } from 'lucide-react'

const Loading = () => {
	return (
		<div className='flex flex-col items-center justify-center min-h-[60vh] space-y-4'>
			{/* Spinner */}
			<div className='relative'>
				<div className='absolute inset-0 rounded-full border-4 border-green-200 animate-ping' />
				<Loader2 className='h-10 w-10 text-green-600 animate-spin relative z-10' />
			</div>

			{/* Loading text */}
			<p className='text-gray-600 text-sm md:text-base animate-pulse'>
				Loading, please wait...
			</p>
		</div>
	)
}

export default Loading
