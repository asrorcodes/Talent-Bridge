'use client'

import { useState, useEffect } from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'

import ProfileAbout from './ProfileAbout'
import MoreDetails from './MoreDetails'
import WorkExperience from './WorkExperience'
// import EducationExperience from './EducationExperience'
import YourSkils from './YourSkils'
import ResumeUploadForm from './ResumeUploadForm'
import ProfieSocial from './ProfieSocial'
import { useProfile, useUpdateProfile } from '../hooks/useProfile'
import Loading from '@/components/common/Loading'
import Error from '@/components/common/Error'

const ProfilePage = () => {
	const { data: profile, isLoading, isError } = useProfile()
	const updateProfileMutation = useUpdateProfile()

	const [formData, setFormData] = useState<any>(null)
	console.log(profile)

	useEffect(() => {
		if (profile) {
			setFormData(profile)
		}
	}, [profile])

	const handleSave = () => {
		if (!formData) return

		const payload = {
			profileImageUrl: formData.profileImageUrl,
			countryId: formData.countryId,
			roleIds: formData.roles,
			yearsOfExperience: formData.yearsOfExperience,
			bio: formData.bio,
			firstName: formData.firstName,
			lastName: formData.lastName,
			email: formData.email,
			expectedSalary: formData.expectedSalary,
			// websiteUrl: formData.websiteUrl,
			// linkedinUrl: formData.linkedinUrl,
			// githubUrl: formData.githubUrl,
			// twitterUrl: formData.twitterUrl,
			// englishLevel: formData.englishLevel,
			// resumeFilePath: formData.resumeFilePath,
			// howDidYouHearAboutUs: formData.howDidYouHearAboutUs,
			// expectedSalary: formData.expectedSalary,
			// skillIds: formData.skills?.map((s: any) => s.id) || [],
			// newSkillNames: [], // agar yangi skill qo'shish bo'lsa
			// workExperiences: formData.workExperiences || [],
			// educations: formData.educations || [],
			// languages: formData.languages || [],
		}

		console.log('API ga yuborilayotgan data:', payload)

		updateProfileMutation.mutate(payload)
	}

	if (isLoading) return <Loading />
	if (isError) return <Error message='Error loading profile' />

	const profileNav = [
		{ title: 'Profile', value: 'profile' },
		{ title: 'Resume / CV', value: 'resume-cv' },
	]

	return (
		<div className='w-full'>
			{/* Header */}
			<div className='bg-white p-6 rounded-2xl shadow-[0px_0px_1px_0px_#1C293D14]'>
				<h2 className='font-semibold text-xl md:text-2xl text-gray-800'>
					Edit your Talent Bridge profile
				</h2>
			</div>

			{/* Navigation */}
			<div className='bg-white mt-6 p-4 rounded-xl shadow-sm'>
				<Tabs defaultValue='profile' className='w-full'>
					<TabsList className='bg-[#F4F6FC] rounded-lg p-2 flex gap-2 flex-wrap justify-start'>
						{profileNav.map(item => (
							<TabsTrigger
								key={item.value}
								value={item.value}
								className='px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 data-[state=active]:bg-white data-[state=active]:shadow-md data-[state=active]:text-gray-800 data-[state=active]:font-semibold text-[#697696] hover:text-gray-800'
							>
								{item.title}
							</TabsTrigger>
						))}
					</TabsList>

					{/* Profile Tab */}
					<TabsContent value='profile'>
						<div className='mt-6 bg-white p-6 rounded-xl shadow-sm space-y-10'>
							<ProfileAbout formData={formData} setFormData={setFormData} />
							<Separator className='bg-[#E2E6F5]' />
							{/* <ProfieSocial formData={formData} setFormData={setFormData} /> */}
							<Separator className='bg-[#E2E6F5]' />
							{/* <WorkExperience formData={formData} setFormData={setFormData} /> */}
							<Separator className='bg-[#E2E6F5]' />
							{/* <EducationExperience /> */}
							<Separator className='bg-[#E2E6F5]' />
							{/* <YourSkils formData={formData} setFormData={setFormData} /> */}
							<Separator className='bg-[#E2E6F5]' />
							{/* <MoreDetails formData={formData} setFormData={setFormData} /> */}
						</div>
						<button
							onClick={handleSave}
							className='m-4 px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600'
						>
							{isLoading ? 'Saving' : 'Save'}
						</button>
					</TabsContent>

					{/* Resume Tab */}
					<TabsContent value='resume-cv'>
						<div className='mt-6 bg-white p-6 rounded-xl shadow-sm'>
							<ResumeUploadForm />
						</div>
					</TabsContent>
				</Tabs>
			</div>
		</div>
	)
}

export default ProfilePage
