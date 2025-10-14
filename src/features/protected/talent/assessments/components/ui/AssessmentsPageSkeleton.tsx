import React from 'react'

const AssessmentsPageSkeleton = () => {
	return (
		<div className='w-full space-y-6'>
			{/* Header - Real component */}
			<div className='bg-white p-6 rounded-2xl shadow-sm border border-gray-100'>
				<h1 className='text-2xl font-bold text-gray-900'>My Assessments</h1>
			</div>

			{/* Tabs Section - Real component */}
			<div className='bg-white p-6 rounded-2xl shadow-sm border border-gray-100'>
				{/* Tabs Header - Real component */}
				<div className='bg-[#F4F6FC] rounded-lg p-1 flex gap-2 flex-wrap mb-6'>
					{['New', 'In Progress', 'Completed'].map((tab, index) => (
						<div
							key={index}
							className='px-4 py-2 rounded-md text-sm font-medium text-[#697696] bg-white shadow-sm cursor-pointer'
						>
							{tab}
						</div>
					))}
				</div>

				{/* Assessment Cards Skeleton */}
				<div className='space-y-6'>
					{[1, 2, 3].map(item => (
						<div
							key={item}
							className='border border-gray-200 rounded-2xl p-6 space-y-5 animate-pulse'
						>
							{/* Card Header */}
							<div className='flex justify-between items-start'>
								<div className='space-y-2 flex-1'>
									<div className='h-6 bg-gray-300 rounded w-1/2'></div>
									<div className='h-4 bg-gray-300 rounded w-1/3'></div>
								</div>
								<div className='h-6 bg-gray-300 rounded w-20'></div>
							</div>

							{/* Progress Bar */}
							<div className='space-y-2'>
								<div className='h-3 bg-gray-300 rounded w-full'></div>
								<div className='flex gap-1'>
									{[1, 2, 3, 4].map(stage => (
										<div
											key={stage}
											className='h-2 bg-gray-300 rounded flex-1'
										></div>
									))}
								</div>
							</div>

							{/* Info Grid */}
							<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3'>
								{[1, 2, 3, 4].map(info => (
									<div
										key={info}
										className='bg-gray-100 rounded-xl p-3 space-y-2'
									>
										<div className='h-3 bg-gray-300 rounded w-2/3'></div>
										<div className='h-4 bg-gray-300 rounded w-1/2'></div>
									</div>
								))}
							</div>

							{/* Button */}
							<div className='flex justify-end'>
								<div className='h-10 bg-gray-300 rounded w-40'></div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default AssessmentsPageSkeleton
