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
		<div className={cn('w-[400px]', className)}>
			<h3 className='text-lg font-semibold text-[#282F3D] leading-none'>
				{title}
			</h3>
			<p className='mt-2 text-sm text-[#697696] leading-[18px]'>
				{description}
			</p>
		</div>
	)
}

export default ProfileMainHeading
