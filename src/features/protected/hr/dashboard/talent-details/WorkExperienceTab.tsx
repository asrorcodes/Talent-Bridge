'use client'
import React from 'react'
import Image from 'next/image'
import experienceIcon from '@/assets/icons/work-experience-icon.png'

const workExperience = [
	{
		title: 'Lead User Experience Designer',
		date: 'January 2022 - Present (1 yr, 10 m)',
		location: 'San Francisco, CA',
		type: 'Full-time',
		company: 'Innovative Designs Inc.',
		description:
			'As a Lead User Experience Designer, I guide a dynamic team focused on creating innovative digital solutions. I collaborate closely with clients to bring their ideas to life throughout the design process. My work showcases a range of impactful projects, from brainstorming sessions to final delivery. I leverage modern design tools like Figma and Adobe XD, emphasizing user-friendly interfaces that enhance satisfaction and drive a 85% increase in user engagement. Furthermore, I conduct thorough usability tests to refine our designs based on user feedback.',
	},
	{
		title: 'Lead User Experience Designer',
		date: 'January 2022 - Present (1 yr, 10 m)',
		location: 'San Francisco, CA',
		type: 'Full-time',
		company: 'Innovative Designs Inc.',
		description:
			'As a Lead User Experience Designer, I guide a dynamic team focused on creating innovative digital solutions. I collaborate closely with clients to bring their ideas to life throughout the design process. My work showcases a range of impactful projects, from brainstorming sessions to final delivery. I leverage modern design tools like Figma and Adobe XD, emphasizing user-friendly interfaces that enhance satisfaction and drive a 85% increase in user engagement. Furthermore, I conduct thorough usability tests to refine our designs based on user feedback.',
	},
	{
		title: 'Lead User Experience Designer',
		date: 'January 2022 - Present (1 yr, 10 m)',
		location: 'San Francisco, CA',
		type: 'Full-time',
		company: 'Innovative Designs Inc.',
		description:
			'As a Lead User Experience Designer, I guide a dynamic team focused on creating innovative digital solutions. I collaborate closely with clients to bring their ideas to life throughout the design process. My work showcases a range of impactful projects, from brainstorming sessions to final delivery. I leverage modern design tools like Figma and Adobe XD, emphasizing user-friendly interfaces that enhance satisfaction and drive a 85% increase in user engagement. Furthermore, I conduct thorough usability tests to refine our designs based on user feedback.',
	},
	{
		title: 'Lead User Experience Designer',
		date: 'January 2022 - Present (1 yr, 10 m)',
		location: 'San Francisco, CA',
		type: 'Full-time',
		company: 'Innovative Designs Inc.',
		description:
			'As a Lead User Experience Designer, I guide a dynamic team focused on creating innovative digital solutions. I collaborate closely with clients to bring their ideas to life throughout the design process. My work showcases a range of impactful projects, from brainstorming sessions to final delivery. I leverage modern design tools like Figma and Adobe XD, emphasizing user-friendly interfaces that enhance satisfaction and drive a 85% increase in user engagement. Furthermore, I conduct thorough usability tests to refine our designs based on user feedback.',
	},
	{
		title: 'Lead User Experience Designer',
		date: 'January 2022 - Present (1 yr, 10 m)',
		location: 'San Francisco, CA',
		type: 'Full-time',
		company: 'Innovative Designs Inc.',
		description:
			'As a Lead User Experience Designer, I guide a dynamic team focused on creating innovative digital solutions. I collaborate closely with clients to bring their ideas to life throughout the design process. My work showcases a range of impactful projects, from brainstorming sessions to final delivery. I leverage modern design tools like Figma and Adobe XD, emphasizing user-friendly interfaces that enhance satisfaction and drive a 85% increase in user engagement. Furthermore, I conduct thorough usability tests to refine our designs based on user feedback.',
	},
]

const WorkExperienceTab = () => {
	return (
		<div className='space-y-6'>
			<div>
				<h3 className='text-[20px] font-bold text-[#282F3D]'>
					Work Experience
				</h3>
				<p className='text-sm text-[#697696]'>
					View the work experience Akbarali has gained over the years.
				</p>
			</div>

			{workExperience.map((exp, idx) => (
				<div
					key={idx}
					className='flex gap-4 border border-[#E2E6F5] rounded-lg p-4 bg-white hover:shadow-sm transition'
				>
					{/* Left image */}
					<div className='w-8 h-8 flex-shrink-0'>
						<Image
							src={experienceIcon}
							alt='Work Icon'
							width={32}
							height={32}
							className='object-contain w-full h-full'
						/>
					</div>

					{/* Right content */}
					<div className='flex-1'>
						<h4 className='font-bold text-[16px] leading-[100%] text-[#364057]'>
							{exp.title}
						</h4>
						<div className='mt-[6px] text-[14px] flex gap-1 flex-wrap'>
							<span className='font-medium text-[#364057] leading-[14px]'>
								{exp.date}
							</span>
							<span className='text-[#697696] leading-[14px]'>
								• {exp.location}
							</span>
							<span className='text-[#697696] leading-[14px]'>
								• {exp.type}
							</span>
						</div>
						<p className='mt-3 text-[16px] font-bold leading-6 text-[#364057]'>
							{exp.company}
						</p>
						<p className='mt-2 text-[14px] text-[#697696] leading-[18px]'>
							{exp.description}
						</p>
					</div>
				</div>
			))}
		</div>
	)
}

export default WorkExperienceTab
