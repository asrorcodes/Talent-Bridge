'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { useParams } from 'next/navigation'
import {
	FaMapMarkerAlt,
	FaClock,
	FaUserTie,
	FaBriefcase,
	FaTrophy,
	FaGraduationCap,
	FaTools,
	FaInfoCircle,
	FaCheckCircle,
	FaGithub,
	FaTwitter,
	FaLinkedin,
} from 'react-icons/fa'
import { IoHome, IoTime } from 'react-icons/io5'
import { MdAttachMoney, MdKeyboardArrowRight } from 'react-icons/md'
import { BsCheckCircleFill } from 'react-icons/bs'

import avatarProfilePhoto from '@/assets/icons/bro.svg'
import profileHeaderImage from '@/assets/images/profile-header-image.png'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import AssessmentsTab from './AssessmentsTab'
import WorkExperienceTab from './WorkExperienceTab'
import AchievementsTab from './AchievementsTab'
import EducationTab from './EducationTab'
import SkillsTab from './SkillsTab'
import MoreDetailsTab from './MoreDetailsTab'
import InfoBox from '../InfoBox'

const TalentDetailsPage = () => {
	const { name } = useParams()
	const decodedName = decodeURIComponent(name as string)
	const [activeTab, setActiveTab] = useState('Assessments')
	const [showMore, setShowMore] = useState(false)

	const user = {
		name: 'Akbarali Khasanov',
		role: 'Web Developer',
		location: 'Ankara, Turkey',
		monthlySalary: '$8,100.00',
		experience: '3 years',
		workingHours: 'Full-Time (40hr/week)',
		timeOverlap: '8 hours with your time zone',
		description:
			'Simi is a passionate Product Manager and self-proclaimed “Data Nerd” with over 7 years of experience across diverse roles, including product ownership, development, design, customer engagement, growth product management, data analysis, product metrics, product partnerships, and operations. His background spans sectors such as banking, finance, logistics, and accounting, with specific expertise in discounting, inventory management, and business development. Simi has successfully delivered B2B and B2C products that have collectively generated over $100 million in transactions for banks, financial service companies, and logistics firms. Additionally, he has hands-on experience with HubSpot, bringing a deep, data-driven approach to product management and strategic decision-making. Simi is very experienced with a host of data tools such as Looker Studio, Power BI, Tableau, Metabase and Grafana.',
		github: 'https://github.com/akbarali',
		twitter: 'https://twitter.com/akbarali',
		linkedin: 'https://linkedin.com/in/akbarali',
	}

	const tabs = [
		{ label: 'Assessments', icon: <FaCheckCircle /> },
		{ label: 'Work Experience', icon: <FaBriefcase /> },
		{ label: 'Achievements', icon: <FaTrophy /> },
		{ label: 'Education', icon: <FaGraduationCap /> },
		{ label: 'Skills', icon: <FaTools /> },
		{ label: 'More Details', icon: <FaInfoCircle /> },
	]

	const socialLinks = [
		{ icon: <FaGithub />, href: user.github },
		{ icon: <FaTwitter />, href: user.twitter },
		{ icon: <FaLinkedin />, href: user.linkedin },
	]

	const renderTabContent = () => {
		switch (activeTab) {
			case 'Assessments':
				return <AssessmentsTab />
			case 'Work Experience':
				return <WorkExperienceTab />
			case 'Achievements':
				return <AchievementsTab />
			case 'Education':
				return <EducationTab />
			case 'Skills':
				return <SkillsTab />
			case 'More Details':
				return <MoreDetailsTab />
			default:
				return null
		}
	}

	return (
		<>
			{/* Breadcrumb */}
			<nav className='flex items-center gap-2 text-sm text-[#475467]'>
				<IoHome className='w-5 h-5 text-[#99A7C4]' />
				<MdKeyboardArrowRight className='w-4 h-4 text-[#D0D5DD]' />
				<span className='font-medium'>Frontend Developer</span>
				<MdKeyboardArrowRight className='w-4 h-4 text-[#D0D5DD]' />
				<span className='font-semibold text-[#07B012]'>{decodedName}</span>
			</nav>

			{/* Profile Header */}
			<Image
				src={profileHeaderImage}
				alt='Profile Header'
				className='w-full h-[200px] rounded-t-2xl mt-5 object-cover'
			/>

			{/* User Info Card */}
			<Card className='bg-white px-6 pt-6 rounded-2xl shadow-sm -mt-5 space-y-6'>
				<div className='flex flex-col gap-4'>
					<div className='flex items-center justify-between gap-4 -mt-[90px]'>
						<div className='bg-white rounded-full border-4 border-white shadow-md'>
							<Image
								src={avatarProfilePhoto}
								alt={`${user.name} profile`}
								width={160}
								height={160}
								className='rounded-full object-cover'
							/>
						</div>
						<div className='flex gap-2'>
							{socialLinks.map(({ icon, href }, i) => (
								<a
									key={i}
									href={href}
									target='_blank'
									rel='noopener noreferrer'
									className='text-[#282F3D] hover:text-[#2E90FA] transition text-xl'
								>
									<Card className='p-2 rounded-[10px] bg-white shadow-md'>
										{icon}
									</Card>
								</a>
							))}
						</div>
					</div>

					<div>
						<div className='flex items-center gap-2'>
							<h2 className='font-bold text-[24px] text-[#282F3D]'>
								{user.name}
							</h2>
							<BsCheckCircleFill className='text-[#2E90FA] w-5 h-5' />
						</div>

						<div className='relative'>
							<p
								className={`text-base text-[#697696] mt-3 transition-all duration-300 ${
									showMore ? '' : 'line-clamp-3'
								}`}
							>
								{user.description}
							</p>
							{!showMore && (
								<div className='absolute bottom-[32px] left-0 right-0 h-6 bg-gradient-to-t from-white to-transparent pointer-events-none' />
							)}
							<Button
								variant='link'
								onClick={() => setShowMore(prev => !prev)}
								className='mt-2 text-sm text-[#ABB6CE] hover:underline'
							>
								{showMore ? 'Less' : 'More'}
							</Button>
						</div>
					</div>
				</div>

				<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm'>
					<InfoBox
						label='USD/Month'
						value={user.monthlySalary}
						icon={<MdAttachMoney />}
					/>
					<InfoBox
						label='Professional Experience'
						value={user.experience}
						icon={<FaBriefcase />}
					/>
					<InfoBox
						label='Working hours overlap'
						value={user.timeOverlap}
						icon={<IoTime />}
					/>
					<InfoBox label='Role' value={user.role} icon={<FaUserTie />} />
					<InfoBox
						label='Location'
						value={user.location}
						icon={<FaMapMarkerAlt />}
					/>
					<InfoBox
						label='Working Hours'
						value={user.workingHours}
						icon={<FaClock />}
					/>
				</div>

				{/* Tabs Navigation */}
				<div className='overflow-x-auto pt-8'>
					<div className='flex gap-10 border-t border-gray-200 min-w-max'>
						{tabs.map(tab => (
							<Button
								key={tab.label}
								variant='ghost'
								className={`flex items-center h-[50px] gap-2 py-4 whitespace-nowrap transition-all ${
									activeTab === tab.label
										? 'text-[#282F3D] font-semibold border-b-2 border-[#07B012]'
										: 'text-[#697696] hover:text-[#282F3D]'
								}`}
								onClick={() => setActiveTab(tab.label)}
							>
								{tab.icon}
								<span>{tab.label}</span>
							</Button>
						))}
					</div>
				</div>
			</Card>

			{/* Active Tab Content */}
			<Card className='bg-white p-6 rounded-2xl shadow-sm mt-6'>
				{renderTabContent()}
			</Card>
		</>
	)
}

export default TalentDetailsPage
