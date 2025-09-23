import React from 'react'
import { cn } from '@/lib/utils'

interface ProfileMainHeadingProps {
	title: string
	description: string
	className?: string
}

const ProfileMainHeading: React.FC<ProfileMainHeadingProps> = ({
	title,
	description,
	className,
}) => {
	return (
		<div
			className={cn(
				'w-full max-w-[400px] sm:max-w-[500px] md:max-w-[600px] lg:max-w-[700px]',
				className
			)}
		>
			<h3 className='text-base sm:text-lg md:text-xl font-semibold text-[#282F3D] leading-tight'>
				{title}
			</h3>
			<p className='mt-2 text-xs sm:text-sm md:text-base text-[#697696] leading-relaxed'>
				{description}
			</p>
		</div>
	)
}

export default ProfileMainHeading
