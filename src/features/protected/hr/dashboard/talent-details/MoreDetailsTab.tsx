'use client'
import React from 'react'
import { FaCheckCircle } from 'react-icons/fa'

interface Language {
	name: string
	level: string
}

const languages: Language[] = [
	{ name: 'Русский', level: 'Родной' },
	{ name: 'Английский', level: 'B2' },
	{ name: 'Немецкий', level: 'A2' },
]

const MoreDetailsTab = () => {
	return (
		<div className='space-y-6'>
			{/* Heading */}
			<div>
				<h3 className='text-[20px] font-bold text-[#282F3D]'>More Details</h3>
				<p className='text-sm text-[#697696] mt-2'>
					Explore additional information about Akbarali.
				</p>
			</div>

			{/* Language Section */}
			<div className='space-y-3'>
				<div className='flex flex-col gap-4'>
					{languages.map((lang, index) => (
						<div
							key={index}
							className='flex items-start gap-3 bg-[#07B0120D] px-4 py-2 rounded-xl shadow-sm hover:shadow transition border-l-4 border-[#32C949] w-fit'
						>
							<div className='flex items-center gap-2'>
								{/* Check Icon */}
								<FaCheckCircle className='text-[#07B012] w-5 h-5' />

								{/* Text */}
								<p className='text-[#282F3D] text-[16px] font-medium leading-none tracking-tight'>
									{lang.name}
								</p>
								<p className='text-[#697696] text-[16px] font-normal leading-none tracking-tight mt-1'>
									{lang.level}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default MoreDetailsTab
