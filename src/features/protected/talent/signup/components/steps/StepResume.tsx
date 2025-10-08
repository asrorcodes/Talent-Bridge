'use client'

import React, { useState } from 'react'
import clsx from 'clsx'
import Image from 'next/image'
import { X } from 'lucide-react'
import toast from 'react-hot-toast'
import {
	Select,
	SelectTrigger,
	SelectValue,
	SelectContent,
	SelectItem,
} from '@/components/ui/select'
import FileIcon from '@/assets/icons/file-icon.svg'
import FileIconLight from '@/assets/icons/file-icon-light.svg'
import { useUploadResume } from '../../hooks/useUploadResume'
import { useStep3 } from '../../hooks/useStep3'
import { useRouter } from 'next/navigation'

type Props = {
	onBack: () => void
}

export default function StepResume({ onBack }: Props) {
	const [file, setFile] = useState<File | null>(null)
	const [resumePath, setResumePath] = useState<string | null>(null)
	const [dragActive, setDragActive] = useState(false)
	const [heardFrom, setHeardFrom] = useState<string>('')
	const router = useRouter()
	const { mutate: uploadResume, isPending: isUploading } = useUploadResume()
	const { mutate: submitStep3, isPending: isSubmitting } = useStep3()

	const MAX_BYTES = 20 * 1024 * 1024
	const ACCEPTED_EXT = ['pdf', 'doc', 'docx']

	const formatBytes = (bytes: number) => {
		if (bytes === 0) return '0 B'
		const k = 1024
		const sizes = ['B', 'KB', 'MB', 'GB']
		const i = Math.floor(Math.log(bytes) / Math.log(k))
		return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`
	}

	const validateAndSet = (f: File) => {
		const ext = f.name.split('.').pop()?.toLowerCase()
		if (!ext || !ACCEPTED_EXT.includes(ext)) {
			toast.error('Only .pdf, .doc, .docx files are allowed')
			return false
		}
		if (f.size > MAX_BYTES) {
			toast.error(`File size should be less than 20MB`)
			return false
		}
		return true
	}

	const handleFileUpload = (selectedFile: File) => {
		if (!validateAndSet(selectedFile)) return

		// Avval faylni set qilish
		setFile(selectedFile)

		// Upload resume immediately
		uploadResume(selectedFile, {
			onSuccess: (res: any) => {
				setResumePath(res.data.filePath)
				toast.success('Resume uploaded successfully!')
			},
			onError: (error: any) => {
				toast.error(error?.response?.data?.message || 'Resume upload failed')
				setFile(null)
				setResumePath(null)
			},
		})
	}

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const selectedFile = e.target.files?.[0]
		if (selectedFile) {
			handleFileUpload(selectedFile)
		}
		// Inputni reset qilish yangi fayl tanlash uchun
		e.target.value = ''
	}

	const handleDrag = (e: React.DragEvent<HTMLDivElement>, active: boolean) => {
		e.preventDefault()
		e.stopPropagation()
		if (e.type === 'drop') {
			setDragActive(false)
			if (e.dataTransfer.files?.[0]) handleFileUpload(e.dataTransfer.files[0])
		} else {
			setDragActive(active)
		}
	}

	const removeFile = () => {
		setFile(null)
		setResumePath(null)
	}

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		if (!resumePath) return toast.error('Please upload your resume')
		if (!heardFrom) return toast.error('Please select how you heard about us')

		submitStep3(
			{
				resumeFilePath: resumePath,
				howDidYouHearAboutUs: heardFrom,
			},
			{
				onSuccess: () => {
					toast.success('Registration completed successfully!')
					router.push('/talent/dashboard')
				},
				onError: (error: any) => {
					toast.error(error?.response?.data?.message || 'Registration failed')
				},
			}
		)
	}

	return (
		<form onSubmit={handleSubmit} className='space-y-6'>
			{/* Drop zone */}
			<div
				role='button'
				tabIndex={0}
				onDragOver={e => handleDrag(e, true)}
				onDragLeave={e => handleDrag(e, false)}
				onDrop={e => handleDrag(e, false)}
				className={clsx(
					'flex flex-col justify-center items-center gap-4 border-2 border-dashed rounded-xl transition-colors cursor-pointer py-6',
					dragActive
						? 'border-blue-500 bg-blue-50'
						: 'border-[#07B012] bg-white'
				)}
			>
				<div className='flex flex-col items-center gap-2 px-4 text-center'>
					<div className='flex items-center justify-center w-20 h-20 bg-white shadow rounded-full'>
						<Image src={FileIcon} alt='file icon' className='w-9 h-9' />
					</div>
					<p className='text-sm sm:text-lg font-semibold text-[#282F3D] mt-2'>
						Drag or Drop your resume
					</p>
					<label className='px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 cursor-pointer hover:bg-slate-100 flex items-center gap-2'>
						<Image
							src={FileIconLight}
							alt='file icon'
							className='w-4 h-4'
							width={20}
							height={20}
						/>
						Choose file
						<input
							type='file'
							accept='.pdf,.doc,.docx'
							onChange={handleFileChange}
							className='hidden'
						/>
					</label>
					<p className='text-xs sm:text-sm text-slate-500'>
						Maximum size: 20MB — formats: .pdf, .doc, .docx
					</p>
				</div>
			</div>

			{/* Selected file */}
			{file && (
				<div className='flex items-center justify-between p-3 bg-slate-50 rounded-xl'>
					<div className='flex items-center gap-3 truncate max-w-[80%]'>
						<div className='w-10 h-10 flex items-center justify-center bg-white rounded-md shadow'>
							<Image src={FileIconLight} alt='file icon' className='w-5 h-5' />
						</div>
						<div className='truncate'>
							<div className='text-sm font-medium text-slate-800 truncate'>
								{file.name}
							</div>
							<div className='text-xs text-slate-500'>
								{formatBytes(file.size)}
							</div>
							{isUploading && (
								<div className='text-xs text-blue-500'>Uploading...</div>
							)}
						</div>
					</div>
					<button
						type='button'
						onClick={removeFile}
						disabled={isUploading}
						className='text-slate-500 hover:text-red-600 p-2 rounded-md disabled:opacity-50'
					>
						<X size={16} />
					</button>
				</div>
			)}

			{/* Heard from select */}
			<div>
				<label className='block text-sm font-medium text-slate-700 mb-2'>
					How did you hear about us?
				</label>
				<Select value={heardFrom} onValueChange={setHeardFrom}>
					<SelectTrigger className='w-full h-[52px] px-4 bg-white rounded-[12px] border border-[#E2E6F5] text-[#282F3D]'>
						<SelectValue placeholder='Choose an option' />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value='linkedin'>LinkedIn</SelectItem>
						<SelectItem value='twitter'>Twitter</SelectItem>
						<SelectItem value='facebook'>Facebook</SelectItem>
						<SelectItem value='instagram'>Instagram</SelectItem>
						<SelectItem value='youtube'>YouTube</SelectItem>
						<SelectItem value='telegram'>Telegram</SelectItem>
						<SelectItem value='friend'>Friend / Referral</SelectItem>
						<SelectItem value='search'>Search engine</SelectItem>
						<SelectItem value='other'>Other</SelectItem>
					</SelectContent>
				</Select>
			</div>

			{/* Actions */}
			<div className='flex gap-3 pt-4'>
				<button
					type='button'
					onClick={onBack}
					disabled={isSubmitting}
					className='w-1/2 py-3 bg-gray-200 rounded-[12px] font-medium text-[#282F3D] disabled:opacity-50'
				>
					Back
				</button>
				<button
					type='submit'
					className={`w-1/2 py-3 rounded-[12px] font-medium text-white ${
						file && resumePath && heardFrom && !isUploading
							? 'bg-[#07B012]'
							: 'bg-[#07B01280] cursor-not-allowed'
					}`}
					disabled={
						!file || !resumePath || !heardFrom || isSubmitting || isUploading
					}
				>
					{isSubmitting ? 'Submitting...' : 'Sign Up'}
				</button>
			</div>
		</form>
	)
}
