'use client'

import React from 'react'

interface InfoBoxProps {
	label: string
	value: string
	icon: React.ReactNode
}

const InfoBox: React.FC<InfoBoxProps> = ({ label, value, icon }) => {
	return (
		<div className='w-full px-5 py-2 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl'>
			<p className='text-sm text-[#697696]'>{label}</p>
			<span className='flex items-center gap-2 mt-3 text-sm text-[#282F3D]'>
				{icon} {value}
			</span>
		</div>
	)
}

export default InfoBox
