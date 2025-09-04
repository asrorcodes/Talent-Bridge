'use client'
import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { FaCheckCircle } from 'react-icons/fa'

interface Skill {
	name: string
	experience: string
}

const skills: Skill[] = [
	{ name: 'Google Cloud Platform (GCP)', experience: '1 - 2 years' },
	{ name: 'Microsoft Azure', experience: '3 - 4 years' },
	{ name: 'IBM Cloud', experience: '1 - 2 years' },
	{ name: 'Oracle Cloud Infrastructure', experience: '4 - 5 years' },
	{ name: 'DigitalOcean', experience: '2 - 3 years' },
	{ name: 'Alibaba Cloud', experience: '5 - 6 years' },
	{ name: 'Heroku', experience: '1 - 2 years' },
	{ name: 'Linode', experience: '3 - 4 years' },
	{ name: 'Vultr', experience: '2 - 3 years' },
	{ name: 'Rackspace', experience: '4 - 5 years' },
	{ name: 'Salesforce Cloud', experience: '1 - 2 years' },
	{ name: 'Cloudflare', experience: '3 - 4 years' },
	{ name: 'Red Hat OpenShift', experience: '5 - 6 years' },
]

const SkillsTab = () => {
	return (
		<div className='space-y-6'>
			{/* Heading */}
			<div>
				<h3 className='text-[20px] font-bold text-[#282F3D]'>Skills</h3>
				<p className='text-sm text-[#697696]'>
					Explore the core competencies and strengths of this talent.
				</p>
			</div>

			{/* Skills Grid */}
			<div className='flex flex-wrap gap-4'>
				{skills.map((skill, idx) => (
					<Card
						key={idx}
						className='flex items-center gap-3 bg-[#F4F6FC] px-4 py-3 rounded-xl shadow-sm hover:shadow transition border-l-4 border-[#32C949]'
					>
						<CardContent className='flex gap-[6px] items-center p-0'>
							{/* Check Icon */}
							<FaCheckCircle className='text-[#07B012] w-5 h-5' />

							{/* Text */}
							<div className='flex gap-[6px] items-center'>
								<p className='text-[#282F3D] text-[16px] font-medium leading-none tracking-tight'>
									{skill.name}
								</p>
								<p className='text-[#697696] text-[16px] font-normal leading-none tracking-tight mt-1'>
									{skill.experience}
								</p>
							</div>
						</CardContent>
					</Card>
				))}
			</div>
		</div>
	)
}

export default SkillsTab
