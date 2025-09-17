'use client'

import { Loader2 } from 'lucide-react'

const Loading = ({}) => {
	return (
		<div className='flex flex-col items-center justify-center p-6'>
			<Loader2 className='animate-spin h-8 w-8 text-green-600 mb-2' />
		</div>
	)
}

export default Loading
