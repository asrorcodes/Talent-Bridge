import React from 'react'

const AssessmentStageSkeleton = () => {
	return (
		<div className='max-w-4xl mx-auto p-2 sm:p-6'>
			{/* Stage Header Skeleton */}
			<div className='bg-white dark:bg-gray-900 rounded-xl shadow-md p-4 sm:p-6 mb-6 sm:mb-8'>
				<div className='animate-pulse'>
					<div className='h-6 bg-gray-300 dark:bg-gray-700 rounded w-1/4 mb-4'></div>
					<div className='h-8 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-4'></div>
					<div className='flex flex-wrap gap-4'>
						<div className='h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/5'></div>
						<div className='h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/5'></div>
						<div className='h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/5'></div>
					</div>
				</div>
			</div>

			{/* Questions Skeleton */}
			<div className='space-y-4 sm:space-y-6'>
				{[1, 2, 3].map(item => (
					<div
						key={item}
						className='bg-white dark:bg-gray-900 rounded-xl shadow-md p-4 sm:p-6'
					>
						<div className='animate-pulse'>
							{/* Question Header */}
							<div className='flex items-center justify-between mb-4'>
								<div className='h-5 bg-gray-300 dark:bg-gray-700 rounded w-1/4'></div>
								<div className='h-5 bg-gray-300 dark:bg-gray-700 rounded w-1/6'></div>
							</div>

							{/* Question Text */}
							<div className='mb-6'>
								<div className='h-6 bg-gray-300 dark:bg-gray-700 rounded w-full mb-2'></div>
								<div className='h-6 bg-gray-300 dark:bg-gray-700 rounded w-3/4'></div>
							</div>

							{/* Options Skeleton */}
							<div className='space-y-3'>
								{[1, 2, 3, 4].map(option => (
									<div
										key={option}
										className='flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg'
									>
										<div className='w-5 h-5 bg-gray-300 dark:bg-gray-700 rounded-full'></div>
										<div className='h-4 bg-gray-300 dark:bg-gray-700 rounded flex-1'></div>
									</div>
								))}
							</div>
						</div>
					</div>
				))}
			</div>

			{/* Submit Button Skeleton */}
			<div className='flex justify-center mt-6 sm:mt-8'>
				<div className='h-12 bg-gray-300 dark:bg-gray-700 rounded-lg w-40 animate-pulse'></div>
			</div>
		</div>
	)
}

export default AssessmentStageSkeleton
