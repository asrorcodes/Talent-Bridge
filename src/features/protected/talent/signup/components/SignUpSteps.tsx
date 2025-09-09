const getStageCircleStyle = (status: 'completed' | 'current' | 'upcoming') => {
	if (status === 'completed') return 'bg-[#07B012] text-white'
	if (status === 'current') return 'bg-[#D6F3DD] text-[#07B012]'
	return 'bg-[#E2E6F5] text-[#697696]'
}

const SignUpSteps = () => {
	return (
		<div className='flex items-center py-6'>
			{/* Stage 1 */}
			<div className='flex items-center gap-3'>
				<div
					className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-semibold ${getStageCircleStyle(
						'completed'
					)}`}
				>
					1
				</div>
				<div>
					<p className='text-sm text-[#697696]'>Step 1</p>
					<p className='pt-1 text-base font-medium text-[#282F3D]'>Account</p>
				</div>
			</div>

			{/* Line */}
			<div className='flex-1 mx-2 h-0 border-t-2 border-dashed border-[#E2E6F5]' />

			{/* Stage 2 */}
			<div className='flex items-center gap-3'>
				<div
					className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-semibold ${getStageCircleStyle(
						'current'
					)}`}
				>
					2
				</div>
				<div>
					<p className='text-sm text-[#697696]'>Step 2</p>
					<p className='pt-1 text-base font-medium text-[#282F3D]'>
						Experience
					</p>
				</div>
			</div>

			{/* Line */}
			<div className='flex-1 mx-2 h-0 border-t-2 border-dashed border-[#E2E6F5]' />

			{/* Stage 3 */}
			<div className='flex items-center gap-3'>
				<div
					className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-semibold ${getStageCircleStyle(
						'upcoming'
					)}`}
				>
					3
				</div>
				<div>
					<p className='text-sm text-[#697696]'>Step 3</p>
					<p className='pt-1 text-base font-medium text-[#282F3D]'>Resume</p>
				</div>
			</div>
		</div>
	)
}

export default SignUpSteps
