'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import flash from '@/assets/icons/grayFlash.svg'
import arrow from '@/assets/icons/blackArrowDown.svg'

const Faq: React.FC = () => {
	const [activeIndex, setActiveIndex] = useState<number | null>(null)

	const toggleFaq = (index: number) => {
		setActiveIndex(prevIndex => (prevIndex === index ? null : index))
	}

	const faqs = [
		{
			question:
				'What are the benefits of participating in projects on this platform?',
			answer:
				"By participating in our projects, you'll gain hands-on experience, build a professional portfolio, collaborate with industry experts, and develop real-world skills that employers value. You'll also receive mentorship and feedback to help accelerate your learning journey.",
		},
		{
			question:
				'What types of project directions are available on the platform?',
			answer:
				'We offer diverse project directions including Web Development, Mobile Development, UI/UX Design, Data Science, Machine Learning, DevOps, and Quality Assurance. Each direction is carefully curated to match industry demands and trends.',
		},
		{
			question: 'What software and tools will I need to use the platform?',
			answer:
				"You'll need a computer with internet access and basic development tools specific to your chosen direction. For most projects, you'll use industry-standard tools like Git, VS Code, and project-specific frameworks. We provide detailed setup guides for all required software.",
		},
		{
			question: 'Is the platform suitable for beginners?',
			answer:
				'Yes! Our platform is designed to accommodate all skill levels. We offer projects ranging from beginner to advanced, with comprehensive learning resources and supportive community to help you grow regardless of your starting point.',
		},
		{
			question: 'How can I track my progress on the platform?',
			answer:
				'Our platform features a comprehensive progress tracking system that monitors your project completions, skill development, and learning milestones. You can view detailed analytics, earn certificates, and showcase your achievements on your profile.',
		},
	]

	return (
		<div className='flex flex-col items-center w-full py-12 md:py-20 lg:py-[120px] px-4 sm:px-6 lg:px-8'>
			<div className='flex items-start justify-between max-w-[1200px] w-full min-[1500px]:max-w-[1440px] flex-col lg:flex-row gap-8 lg:gap-12'>
				{/* Left Section - Header */}
				<div className='w-full lg:max-w-[500px] xl:max-w-[600px]'>
					<div className='py-2 px-3 sm:py-[6px] sm:px-[12px] rounded-full bg-[#F4F6FC] text-[#364057] text-xs sm:text-sm md:text-[14px] font-[500] flex items-center gap-1 sm:gap-[2px] w-fit'>
						<Image
							src={flash}
							alt='flash'
							width={14}
							height={14}
							className='w-3 h-3 sm:w-4 sm:h-4'
						/>
						FAQ
					</div>
					<h2 className='text-[#282F3D] text-2xl sm:text-3xl md:text-4xl lg:text-[48px] leading-7 sm:leading-9 md:leading-[52px] lg:leading-[56px] font-[700] pt-3 sm:pt-4 lg:pt-4'>
						Everything you need to know in one place
					</h2>
				</div>

				{/* Right Section - FAQ Items */}
				<div className='space-y-3 sm:space-y-[4px] w-full lg:max-w-[500px] xl:max-w-[634px]'>
					{faqs.map((faq, index) => (
						<div
							key={index}
							className={`cursor-pointer rounded-lg sm:rounded-[12px] px-4 sm:px-5 lg:px-[20px] py-3 sm:py-4 lg:py-[16px] w-full bg-[#F4F6FC] border border-[#FFFFFF0D] transition-all duration-300 ease-in-out overflow-hidden ${
								activeIndex === index
									? 'max-h-[500px]'
									: 'max-h-[60px] sm:max-h-[56px]'
							}`}
						>
							<div
								className='flex justify-between items-start gap-3 sm:gap-4'
								onClick={() => toggleFaq(index)}
							>
								<p className='text-[#282F3D] text-sm sm:text-base lg:text-[18px] font-[500] leading-5 sm:leading-8  flex-1'>
									{faq.question}
								</p>
								<div
									className={`flex-shrink-0 transition-all duration-200 mt-1 ${
										activeIndex === index ? 'rotate-180' : 'rotate-0'
									}`}
								>
									<Image
										src={arrow}
										alt='arrow'
										width={20}
										height={20}
										className='w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6'
									/>
								</div>
							</div>

							<div
								className={`transition-all duration-300 ${
									activeIndex === index
										? 'opacity-100 pt-3 sm:pt-[12px] max-h-[1000px]'
										: 'opacity-0 max-h-0 overflow-hidden'
								}`}
							>
								<p className='text-[#364057] text-sm sm:text-[16px] font-[400] sm:font-[500] leading-5 sm:leading-6 lg:leading-[24px]'>
									{faq.answer}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default Faq
