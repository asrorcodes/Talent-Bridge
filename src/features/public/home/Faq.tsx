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
		<div className='flex flex-col items-center w-full py-[120px]'>
			<div className='flex items-start justify-between max-w-[1200px] w-full min-[1500px]:max-w-[1440px] max-sm:flex-col max-sm:gap-[40px]'>
				<div className='max-w-[600px] w-full'>
					<p className='py-[6px] px-[12px] rounded-full bg-[#F4F6FC] text-[#364057] text-[14px] font-[500] flex items-center gap-[2px] w-fit'>
						<Image src={flash} alt='flash' width={16} height={16} />
						FAQ
					</p>
					<h2 className='text-[#282F3D] text-[48px] leading-[56px] font-[700] pt-4'>
						Everything you need to know in one place
					</h2>
				</div>

				<div className='space-y-[4px] max-w-full'>
					{faqs.map((faq, index) => (
						<div
							key={index}
							className={`cursor-pointer rounded-[12px] px-[20px] py-[16px] w-[634px] bg-[#F4F6FC] border border-[#FFFFFF0D] transition-all duration-300 ease-in-out overflow-hidden ${
								activeIndex === index
									? 'max-h-[500px]'
									: 'max-h-[56px] max-sm:max-h-[76px]'
							} max-sm:max-w-[300px] max-sm:w-full sm:max-w-[634px] sm:w-full`}
						>
							<div
								className='flex justify-between items-center'
								onClick={() => toggleFaq(index)}
							>
								<p className='text-[#282F3D] text-[18px] font-[500] leading-[28px]'>
									{faq.question}
								</p>
								<Image
									src={arrow}
									alt='arrow'
									width={24}
									height={24}
									className={`transition-all duration-200 ${
										activeIndex === index ? 'rotate-180' : 'rotate-0'
									}`}
								/>
							</div>

							<div
								className={`transition-opacity duration-300 ${
									activeIndex === index ? 'opacity-100 pt-[12px]' : 'opacity-0'
								}`}
							>
								<p className='text-[#364057] text-[16px] font-[500] leading-[24px]'>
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
