'use client'

import React from 'react'
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

interface TimeUpModalProps {
	open: boolean
	onOpenChange: (open: boolean) => void
	onContinue: () => void
}

export const TimeUpModal: React.FC<TimeUpModalProps> = ({
	open,
	onOpenChange,
	onContinue,
}) => {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className='max-w-md w-[90%] sm:w-full rounded-2xl p-6 sm:p-8'>
				<DialogHeader>
					<DialogTitle className='text-center text-lg sm:text-xl text-red-600 font-semibold'>
						Time's Up! ⏰
					</DialogTitle>
				</DialogHeader>

				<div className='text-center py-4 sm:py-6'>
					<div className='text-3xl sm:text-4xl mb-3 sm:mb-4'>⏱️</div>
					<p className='text-base sm:text-lg font-semibold mb-2 text-gray-800'>
						The time for this stage has expired
					</p>
					<p className='text-sm sm:text-base text-gray-600 leading-relaxed px-2 sm:px-6'>
						Your answers will be automatically submitted. You can continue to
						the next stage.
					</p>
				</div>

				<DialogFooter className='mt-4 sm:mt-6'>
					<Button
						onClick={onContinue}
						className='w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-medium text-sm sm:text-base py-2 sm:py-3 px-4 sm:px-6 rounded-lg transition-all'
					>
						Continue to Next Stage
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	)
}
