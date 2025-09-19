'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Search } from 'lucide-react'
import { Achievement } from '../../api/achievementsApi'
import { cn } from '@/lib/utils'
import { useCompanies } from '../../../dashboard/hooks/useCompanies'
import { Company } from '../../../dashboard/api/companiesApi'

type Props = {
	initialData?: Achievement
	onSubmit: (formData: FormData) => void
	onCancel: () => void
	isLoading?: boolean
}

const AchievementForm: React.FC<Props> = ({
	initialData,
	onSubmit,
	onCancel,
	isLoading,
}) => {
	// State-lar
	const [certificateName, setCertificateName] = useState(
		initialData?.certificateName || ''
	)
	const [companyName, setCompanyName] = useState(
		initialData?.company?.name || ''
	)
	const [companyId, setCompanyId] = useState(initialData?.company?.id || 0)
	const [issuedDate, setIssuedDate] = useState(initialData?.issuedDate || '')
	const [certificateLink, setCertificateLink] = useState(
		initialData?.certificateLink || ''
	)
	const [description, setDescription] = useState(initialData?.description || '')
	const [certificatePdf, setCertificatePdf] = useState<File | null>(null)

	// Kompaniyalarni olish
	const { data: companiesData } = useCompanies(0, 50)

	// Dropdown ko‘rinishini boshqarish
	const [showDropdown, setShowDropdown] = useState(false)

	// Filter
	const filteredCompanies =
		companiesData?.content.filter(c =>
			c.name.toLowerCase().includes(companyName.toLowerCase())
		) || []

	// Submit
	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()

		const formData = new FormData()
		formData.append('certificateName', certificateName)
		formData.append('companyName', companyName)
		formData.append('companyId', companyId.toString())
		formData.append('issuedDate', issuedDate)
		formData.append('certificateLink', certificateLink)
		formData.append('description', description)
		if (certificatePdf) {
			formData.append('certificatePdf', certificatePdf)
		}

		onSubmit(formData)
	}

	return (
		<form onSubmit={handleSubmit} className='space-y-8'>
			{/* Certificate name */}
			<div className='grid md:grid-cols-2 gap-6 items-center'>
				<div>
					<Label className='font-semibold text-[16px] text-[#282F3D]'>
						Certificate name
					</Label>
					<p className='text-sm text-[#697696]'>
						What name appears on your certificate?
					</p>
				</div>
				<Input
					value={certificateName}
					onChange={e => setCertificateName(e.target.value)}
					placeholder='e.g. AWS Certified Solutions Architect'
					required
				/>
			</div>

			{/* Company name (faqat borlari chiqadi) */}
			<div className='grid md:grid-cols-2 gap-6 items-center relative'>
				<div>
					<Label className='font-semibold text-[16px] text-[#282F3D]'>
						Company name
					</Label>
					<p className='text-sm text-[#697696]'>
						Where is this certificate from?
					</p>
				</div>
				<div className='relative w-full'>
					<Search className='absolute left-3 top-1/2 -translate-y-1/2 text-[#697696] w-5 h-5' />
					<Input
						value={companyName}
						onChange={e => {
							setCompanyName(e.target.value)
							setCompanyId(0)
							setShowDropdown(true) // yozilganda ochiladi
						}}
						onFocus={() => setShowDropdown(true)}
						placeholder='Search company'
						className='pl-10'
						required
					/>

					{/* Autocomplete dropdown */}
					{showDropdown && companyName && filteredCompanies.length > 0 && (
						<ul className='absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto'>
							{filteredCompanies.map((c: Company) => (
								<li
									key={c.id}
									onClick={() => {
										setCompanyName(c.name)
										setCompanyId(c.id)
										setShowDropdown(false) // tanlanganda yopiladi
									}}
									className={cn(
										'px-3 py-2 cursor-pointer hover:bg-gray-100 text-sm',
										companyId === c.id && 'bg-gray-100 font-medium'
									)}
								>
									{c.name}
								</li>
							))}
						</ul>
					)}
				</div>
			</div>

			{/* Issued date */}
			<div className='grid md:grid-cols-2 gap-6 items-center'>
				<div>
					<Label className='font-semibold text-[16px] text-[#282F3D]'>
						Issued date
					</Label>
					<p className='text-sm text-[#697696]'>
						On what date did you receive it?
					</p>
				</div>
				<Input
					type='date'
					value={issuedDate}
					onChange={e => setIssuedDate(e.target.value)}
					required
				/>
			</div>

			{/* Certificate link */}
			<div className='grid md:grid-cols-2 gap-6 items-center'>
				<div>
					<Label className='font-semibold text-[16px] text-[#282F3D]'>
						Certificate link
					</Label>
					<p className='text-sm text-[#697696]'>
						What is the link to verify this certificate?
					</p>
				</div>
				<Input
					type='url'
					value={certificateLink}
					onChange={e => setCertificateLink(e.target.value)}
					placeholder='https://example.com/certificate'
				/>
			</div>

			{/* Description */}
			<div className='grid md:grid-cols-2 gap-6 items-start'>
				<div>
					<Label className='font-semibold text-[16px] text-[#282F3D]'>
						Description
					</Label>
					<p className='text-sm text-[#697696]'>
						Short description about the certificate
					</p>
				</div>
				<Textarea
					value={description}
					onChange={e => setDescription(e.target.value)}
					placeholder='e.g. Certification for cloud architecture...'
				/>
			</div>

			{/* Certificate PDF */}
			<div className='grid md:grid-cols-2 gap-6 items-start'>
				<div>
					<Label className='font-semibold text-[16px] text-[#282F3D]'>
						Certificate file
					</Label>
					<p className='text-sm text-[#697696]'>
						Upload your certificate (PDF, JPG, PNG)
					</p>
				</div>

				<div className='space-y-2'>
					<label
						htmlFor='certificatePdf'
						className='flex items-center justify-center w-full px-4 py-3 bg-white text-sm font-medium text-[#282F3D] border border-[#E2E6F5] rounded-xl shadow-sm cursor-pointer hover:bg-muted transition'
					>
						Choose file
					</label>
					<input
						id='certificatePdf'
						type='file'
						accept='.pdf,.jpg,.png'
						onChange={e => setCertificatePdf(e.target.files?.[0] || null)}
						className='hidden'
					/>

					{certificatePdf && (
						<p className='text-sm text-[#282F3D]'>
							Selected:{' '}
							<span className='font-medium'>{certificatePdf.name}</span>
						</p>
					)}

					{!certificatePdf && initialData?.certificatePdfPath && (
						<p className='text-sm text-gray-500'>
							Current file: {initialData.certificatePdfPath}
						</p>
					)}

					<p className='text-xs text-muted-foreground'>
						Maximum file size allowed is 20MB (PDF, JPG, PNG)
					</p>
				</div>
			</div>

			{/* Buttons */}
			<div className='flex justify-end gap-6'>
				<Button
					type='button'
					variant='outline'
					onClick={onCancel}
					size='lg'
					className='rounded-xl border-[#E2E6F5] text-black hover:bg-muted'
				>
					Cancel
				</Button>
				<Button
					type='submit'
					disabled={isLoading || !companyId} // company tanlanmasa submit bo‘lmasin
					size='lg'
					className='rounded-xl bg-[#07B012] hover:bg-[#06990F] text-white'
				>
					{isLoading ? 'Saving...' : 'Save'}
				</Button>
			</div>
		</form>
	)
}

export default AchievementForm
