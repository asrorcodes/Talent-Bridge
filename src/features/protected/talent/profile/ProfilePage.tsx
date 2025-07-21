'use client'
import { useState } from 'react'
import Link from 'next/link'
import ProfileAbout from './ProfileAbout'
import {
	Achievements,
	EducationExperience,
	Identity,
	ProfileSocial,
	ResumeUploadForm,
	WorkExperience,
	YourSkils,
} from '..'

const ProfilePage = () => {
	const profileNav = [
		{ title: 'Profile', value: 'profile' },
		{ title: 'Resume / CV', value: 'resume-cv' },
	]

	const [activeTab, setActiveTab] = useState('profile')

	const renderContent = () => {
		switch (activeTab) {
			case 'overview':
				return <div>Overview content goes here.</div>
			case 'profile':
				return (
					<div className='mt-6 space-y-10'>
						<ProfileAbout />
						<hr className='border-[#E2E6F5]' />
						<ProfileSocial />
						<hr className='border-[#E2E6F5]' />
						<WorkExperience />
						<hr className='border-[#E2E6F5]' />
						<EducationExperience />
						<hr className='border-[#E2E6F5]' />
						<YourSkils />
						<hr className='border-[#E2E6F5]' />
						<Achievements />
						<hr className='border-[#E2E6F5]' />
						<Identity />
					</div>
				)
			case 'resume-cv':
				return (
					<div>
						<ResumeUploadForm />
					</div>
				)
			default:
				return null
		}
	}

	return (
		<div className='w-full'>
			{/* Header */}
			<div className='bg-white p-6 rounded-2xl shadow-profile-shadow'>
				<h2 className='font-semibold text-xl md:text-2xl text-gray-800'>
					Edit your Talent Bridge profile
				</h2>
			</div>

			{/* Navigation */}
			<div className='bg-white mt-6 p-4 rounded-xl shadow-sm'>
				<div className='bg-[#F4F6FC] rounded-lg p-2 flex gap-2 flex-wrap'>
					{profileNav.map(item => (
						<button
							key={item.value}
							onClick={() => setActiveTab(item.value)}
							className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
								activeTab === item.value
									? 'bg-white shadow-md text-gray-800 font-semibold'
									: 'text-[#697696] hover:text-gray-800'
							}`}
						>
							{item.title}
						</button>
					))}
				</div>
			</div>

			{/* Tab Content */}
			<div className='mt-6 bg-white p-6 rounded-xl shadow-sm'>
				{renderContent()}
			</div>
		</div>
	)
}

export default ProfilePage
