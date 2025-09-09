'use client'

import { Search } from 'lucide-react'
import Breadcrumb from '@/components/common/Breadcrumb'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'

const AddAchievmentsPage = () => {
	return (
		<>
			<Breadcrumb
				items={[
					{ href: '/talent/dashboard', label: 'Dashboard' },
					{ href: '/talent/achievements', label: 'Achievements' },
					{ href: '#', label: 'Add achievements' },
				]}
			/>

			<Card className='mt-6 rounded-2xl shadow-[0px_0px_1px_0px_#1C293D14]'>
				<CardContent className='p-6 space-y-8'>
					{/* Certificate name */}
					<div className='grid md:grid-cols-2 gap-6 items-center'>
						<div>
							<Label className='font-semibold text-[16px] leading-[100%] tracking-[0] text-[#282F3D]'>
								Certificate name
							</Label>
							<p className='font-normal text-[14px] leading-[18px] tracking-[0] text-[#697696]'>
								What name appears on your certificate?
							</p>
						</div>
						<Input type='text' placeholder='Certificate name' />
					</div>

					{/* Company name */}
					<div className='grid md:grid-cols-2 gap-6 items-center'>
						{/* Left text */}
						<div>
							<Label className='font-semibold text-[16px] leading-[100%] tracking-[0] text-[#282F3D]'>
								Company name
							</Label>
							<p className='font-normal text-[14px] leading-[18px] tracking-[0] text-[#697696]'>
								Where is this certificate from?
							</p>
						</div>

						{/* Input with search icon */}
						<div className='relative'>
							<Search className='absolute left-3 top-1/2 -translate-y-1/2 text-[#697696] w-5 h-5' />
							<Input
								type='search'
								placeholder='Company name'
								className='pl-10'
							/>
						</div>
					</div>

					{/* Issued date */}
					<div className='grid md:grid-cols-2 gap-6 items-center'>
						<div>
							<Label className='font-semibold text-[16px] leading-[100%] tracking-[0] text-[#282F3D]'>
								Issued date
							</Label>
							<p className='font-normal text-[14px] leading-[18px] tracking-[0] text-[#697696]'>
								On what date did you receive it?
							</p>
						</div>
						<Input type='date' />
					</div>

					{/* Certificate ID */}
					<div className='grid md:grid-cols-2 gap-6 items-center'>
						<div>
							<Label className='font-semibold text-[16px] leading-[100%] tracking-[0] text-[#282F3D]'>
								Certificate ID
							</Label>
							<p className='font-normal text-[14px] leading-[18px] tracking-[0] text-[#697696]'>
								Which identification number appears on it?
							</p>
						</div>
						<Input type='text' placeholder='PSM-123456789' />
					</div>

					{/* Certificate link */}
					<div className='grid md:grid-cols-2 gap-6 items-center'>
						<div>
							<Label className='font-semibold text-[16px] leading-[100%] tracking-[0] text-[#282F3D]'>
								Certificate link
							</Label>
							<p className='font-normal text-[14px] leading-[18px] tracking-[0] text-[#697696]'>
								What is the link to verify this certificate?
							</p>
						</div>
						<Input type='url' placeholder='https://' />
					</div>

					{/* Certificate file */}
					<div className='grid md:grid-cols-2 gap-6 items-start'>
						<div>
							<Label className='font-semibold text-[16px] leading-[100%] tracking-[0] text-[#282F3D]'>
								Certificate PDF file
							</Label>
							<p className='font-normal text-[14px] leading-[18px] tracking-[0] text-[#697696]'>
								Can you upload your certificate file?
							</p>
						</div>
						<div className='space-y-2'>
							<Input type='file' accept='.pdf,.jpg,.png' />
							<p className='text-xs text-muted-foreground'>
								Maximum file size allowed is 20MB (PDF, JPG, PNG)
							</p>
						</div>
					</div>

					{/* Submit button */}
					<div className='flex justify-end gap-6'>
						<Button
							size='lg'
							variant='outline'
							className='rounded-xl border-[#E2E6F5] text-black hover:bg-muted'
						>
							Cancel
						</Button>
						<Button
							size='lg'
							className='rounded-xl bg-[#07B012] hover:bg-[#06990F] text-white'
						>
							Save
						</Button>
					</div>
				</CardContent>
			</Card>
		</>
	)
}

export default AddAchievmentsPage
