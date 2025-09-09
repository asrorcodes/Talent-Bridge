'use client'

import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'

import ProfileAbout from './ProfileAbout'
import MoreDetails from './MoreDetails'
import WorkExperience from './WorkExperience'
import EducationExperience from './EducationExperience '
import YourSkils from './YourSkils'
import Identity from './Identity'
import ResumeUploadForm from './ResumeUploadForm'
import ProfieSocial from './ProfieSocial'

const ProfilePage = () => {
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
							<ProfileAbout />
							<Separator className='bg-[#E2E6F5]' />
							<ProfieSocial />
							<Separator className='bg-[#E2E6F5]' />
							<WorkExperience />
							<Separator className='bg-[#E2E6F5]' />
							<EducationExperience />
							<Separator className='bg-[#E2E6F5]' />
							<YourSkils />
							<Separator className='bg-[#E2E6F5]' />
							<MoreDetails />
							<Separator className='bg-[#E2E6F5]' />
							<Identity />
						</div>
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
