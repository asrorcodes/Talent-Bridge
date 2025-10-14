'use client'

import clsx from 'clsx'
import { useState, useEffect } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import FileIcon from '@/assets/icons/file-icon.svg'
import FileIconLight from '@/assets/icons/file-icon-light.svg'
import ProfileMainHeading from './ProfileMainHeading'
import Image from 'next/image'
import { useResumeUpload } from '@/hooks/publicHooks/useResumeUpload'

interface ResumeUploadFormProps {
	formData: any
	setFormData: React.Dispatch<React.SetStateAction<any>>
}

const ResumeUploadForm: React.FC<ResumeUploadFormProps> = ({
	formData,
	setFormData,
}) => {
	const [file, setFile] = useState<File | null>(null)
	const [dragActive, setDragActive] = useState(false)
	const [error, setError] = useState<string | null>(null)

	const { isLoading, resumePath, handleUpload, handleUpdate, handleDelete } =
		useResumeUpload()

	useEffect(() => {
		if (formData?.resumeFilePath) {
			const fileName = formData.resumeFilePath.split('/').pop() || 'resume'
			const fakeFile = new File([], fileName)
			setFile(fakeFile)
		}
	}, [formData?.resumeFilePath])

	const addFile = async (newFile: File) => {
		setError(null)

		if (newFile.size > 20 * 1024 * 1024) {
			setError(`❌ ${newFile.name} hajmi 20MB dan katta`)
			return
		}

		// Delete old resume if exists
		if (resumePath) {
			await handleDelete()
			setFile(null)
		}

		setFile(newFile)

		// Automatic upload
		const filePath = await handleUpload(newFile)
		if (filePath) {
			await handleUpdate(filePath)
			// FormData ni yangilash - bu Profile tabdagi formData ni ham yangilaydi
			setFormData((prev: any) => ({
				...prev,
				resumeFilePath: filePath,
			}))
		}
	}

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.files && e.target.files[0]) addFile(e.target.files[0])
	}

	const handleDrag = (e: React.DragEvent<HTMLDivElement>, active: boolean) => {
		e.preventDefault()
		if (e.type === 'drop') {
			setDragActive(false)
			if (e.dataTransfer.files && e.dataTransfer.files[0])
				addFile(e.dataTransfer.files[0])
		} else {
			setDragActive(active)
		}
	}

	return (
		<div className='mt-8 flex flex-col gap-6'>
			<ProfileMainHeading
				title='Resume / CV'
				description='Upload your latest resume or CV so startups know who you are.'
			/>

			{/* Drop zone */}
			<div
				role='button'
				tabIndex={0}
				onDragOver={e => handleDrag(e, true)}
				onDragLeave={e => handleDrag(e, false)}
				onDrop={e => handleDrag(e, false)}
				className={clsx(
					'flex flex-col justify-center items-center gap-4 border-2 border-dashed rounded-xl transition-colors py-6 focus:outline-none cursor-pointer',
					dragActive
						? 'border-blue-500 bg-blue-50'
						: 'border-[#07B012] bg-white'
				)}
			>
				<div className='flex flex-col items-center gap-2 px-4 text-center'>
					<div className='flex items-center justify-center w-20 h-20 bg-white shadow rounded-full'>
						<Image src={FileIcon} alt='file icon' className='w-9 h-9' />
					</div>
					<p className='text-sm sm:text-lg font-semibold text-[#282F3D] mt-6'>
						Drag or Drop your resume
					</p>
					<label className='px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 cursor-pointer hover:bg-slate-100 flex items-center gap-2'>
						<Image
							src={FileIconLight}
							alt='pdf file icon'
							className='w-4 h-4'
						/>
						Choose file
						<Input
							type='file'
							accept='.pdf,.doc,.docx,.jpg,.png'
							onChange={handleFileChange}
							className='hidden'
						/>
					</label>
					<p className='text-xs sm:text-sm text-slate-500'>
						Maximum file size allowed is 20MB
					</p>
					{error && <p className='text-xs text-red-600 mt-2'>{error}</p>}
				</div>
			</div>

			{/* File display */}
			{file && (
				<div className='flex justify-between items-center p-3 bg-slate-50 rounded-xl'>
					<span className='text-sm font-medium text-slate-800 truncate max-w-[70%]'>
						{file.name}
					</span>
				</div>
			)}

			{/* Loading state */}
			{isLoading && <p className='text-sm text-gray-500 mt-2'>Uploading...</p>}
		</div>
	)
}

export default ResumeUploadForm
