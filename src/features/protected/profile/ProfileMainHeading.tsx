import React from 'react'

interface ProfileMainHeadingProps {
	title: string
	description: string
}

const ProfileMainHeading: React.FC<ProfileMainHeadingProps> = ({
	title,
	description,
}) => {
	return (
		<div className='w-[400px]'>
			<h3 className='font-semibold text-[18px] leading-none tracking-normal text-[#282F3D]'>
				{title}
			</h3>
			<p className='text-[14px] leading-[18px] tracking-normal text-[#697696] mt-2'>
				{description}
			</p>
		</div>
	)
}

export default ProfileMainHeading
