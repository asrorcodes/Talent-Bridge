'use client'

import React, { useState } from 'react'
import clsx from 'clsx'
import Image from 'next/image'
import {
	Select,
	SelectTrigger,
	SelectValue,
	SelectContent,
	SelectItem,
} from '@/components/ui/select'
import { X } from 'lucide-react'
import FileIcon from '@/assets/icons/file-icon.svg'
import FileIconLight from '@/assets/icons/file-icon-light.svg'

type Props = {
	onBack: () => void
	onFinish?: (file: File | null, heardFrom?: string) => Promise<void> | void
	initialFile?: File | null
	submitting?: boolean
}

export default function StepResume({
	onBack,
	onFinish,
	initialFile = null,
	submitting = false,
}: Props) {
	const [file, setFile] = useState<File | null>(initialFile)
	const [dragActive, setDragActive] = useState(false)
	const [error, setError] = useState<string | null>(null)
	const [heardFrom, setHeardFrom] = useState<string>('')
	const [uploading, setUploading] = useState(false)

	const MAX_BYTES = 20 * 1024 * 1024
	const ACCEPTED_MIMES = [
		'application/pdf',
		'application/msword',
		'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
	]

	const formatBytes = (bytes: number) => {
		if (bytes === 0) return '0 B'
		const k = 1024
		const sizes = ['B', 'KB', 'MB', 'GB']
		const i = Math.floor(Math.log(bytes) / Math.log(k))
		return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`
	}

	const validateAndSet = (f: File) => {
		setError(null)
		if (f.size > MAX_BYTES) {
			setError(`❌ ${f.name} hajmi 20MB dan katta`)
			return
		}
		if (!ACCEPTED_MIMES.includes(f.type)) {
			const ext = f.name.split('.').pop()?.toLowerCase()
			if (!['pdf', 'doc', 'docx'].includes(ext || '')) {
				setError(`❌ ${f.name} formati .pdf/.doc/.docx bo'lishi kerak`)
				return
			}
		}
		setFile(f)
	}

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.files && e.target.files[0]) validateAndSet(e.target.files[0])
	}

	const handleDrag = (e: React.DragEvent<HTMLDivElement>, active: boolean) => {
		e.preventDefault()
		e.stopPropagation()
		if (e.type === 'drop') {
			setDragActive(false)
			if (e.dataTransfer.files && e.dataTransfer.files[0]) {
				validateAndSet(e.dataTransfer.files[0])
			}
		} else {
			setDragActive(active)
		}
	}

	const removeFile = () => {
		setFile(null)
		setError(null)
	}

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		setError(null)
		if (!file) {
			setError('Iltimos fayl tanlang.')
			return
		}

		setUploading(true)
		try {
			if (onFinish) {
				await onFinish(file, heardFrom)
			} else {
				console.log('Uploading file (demo):', file)
				await new Promise(res => setTimeout(res, 800))
				alert('Signup completed successfully 🎉')
			}
		} catch (err) {
			console.error(err)
			setError('Yuklashda xatolik yuz berdi. Qayta urinib ko‘ring.')
		} finally {
			setUploading(false)
		}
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
					'flex flex-col justify-center items-center gap-4 border-2 border-dashed rounded-xl transition-colors cursor-pointer',
					dragActive
						? 'border-blue-500 bg-blue-50'
						: 'border-[#07B012] bg-white',
					'py-6'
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
						<Image src={FileIconLight} alt='file icon' className='w-4 h-4' />
						Choose file
						<input
							type='file'
							accept='.pdf,.doc,.docx'
							onChange={handleFileChange}
							className='hidden'
						/>
					</label>

					<p className='text-xs sm:text-sm text-slate-500'>
						Maximum file size allowed is 20MB — accepted: .pdf, .doc, .docx
					</p>

					{error && <p className='text-xs text-red-600 mt-2'>{error}</p>}
				</div>
			</div>

			{/* Selected file / placeholder */}
			{!file ? (
				<p className='text-sm text-slate-500'>No file added</p>
			) : (
				<div className='flex items-center justify-between p-3 bg-slate-50 rounded-xl'>
					<div className='flex items-center gap-3 truncate max-w-[80%]'>
						<div className='w-10 h-10 flex items-center justify-center bg-white rounded-md shadow'>
							<Image src={FileIcon} alt='file icon' className='w-5 h-5' />
						</div>
						<div className='truncate'>
							<div className='text-sm font-medium text-slate-800 truncate'>
								{file.name}
							</div>
							<div className='text-xs text-slate-500'>
								{formatBytes(file.size)}
							</div>
						</div>
					</div>

					<button
						type='button'
						onClick={removeFile}
						className='text-slate-500 hover:text-red-600 p-2 rounded-md'
						aria-label='Remove file'
					>
						<X size={16} />
					</button>
				</div>
			)}

			{/* How did you hear about us */}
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
					className='w-1/2 py-3 bg-gray-200 rounded-[12px] font-medium text-[#282F3D]'
				>
					Back
				</button>
				<button
					type='submit'
					className={`w-1/2 py-3 rounded-[12px] font-medium text-white ${
						file ? 'bg-[#07B012]' : 'bg-[#07B01280] cursor-not-allowed'
					}`}
					disabled={!file || uploading || submitting}
				>
					{uploading || submitting ? 'Submitting...' : 'Sign Up'}
				</button>
			</div>
		</form>
	)
}
