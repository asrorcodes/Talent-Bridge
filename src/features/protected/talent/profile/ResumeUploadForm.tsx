'use client'
import { useState, useRef, ChangeEvent } from 'react'
import { FiUpload, FiFile, FiX } from 'react-icons/fi'
import ProfileMainHeading from './ProfileMainHeading'

const ResumeUploadForm = () => {
	const [fileName, setFileName] = useState<string>('')
	const [isHovered, setIsHovered] = useState<boolean>(false)
	const fileInputRef = useRef<HTMLInputElement>(null)

	const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
		if (e.target.files && e.target.files.length > 0) {
			setFileName(e.target.files[0].name)
		}
	}

	const handleDropAreaClick = () => {
		fileInputRef.current?.click()
	}

	const handleRemoveFile = () => {
		setFileName('')
		if (fileInputRef.current) {
			fileInputRef.current.value = ''
		}
	}

	return (
		<div className='mt-8 flex items-start justify-between gap-20'>
			<ProfileMainHeading
				title='About'
				description='Tell us about yourself so startups know who you are.'
			/>

			<div className='w-full flex flex-col gap-6'>
				<div
					className={`border-2 border-dashed rounded-lg p-8 text-center mb-4 cursor-pointer transition-colors
          ${isHovered ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}
					onClick={handleDropAreaClick}
					onMouseEnter={() => setIsHovered(true)}
					onMouseLeave={() => setIsHovered(false)}
				>
					<input
						type='file'
						ref={fileInputRef}
						onChange={handleFileChange}
						accept='.pdf,.doc,.docx'
						className='hidden'
					/>
					<FiUpload className='mx-auto h-8 w-8 text-gray-400 mb-2' />
					<p className='text-gray-600 font-medium'>Drag or Drop your resume</p>
					<p className='text-sm text-gray-500 mt-1'>
						Maximum file size allowed is 20MB
					</p>
				</div>

				{fileName && (
					<div className='mb-4 p-3 bg-gray-100 rounded-md flex items-center justify-between'>
						<div className='flex items-center'>
							<FiFile className='h-5 w-5 text-gray-500 mr-2' />
							<span className='text-gray-700'>{fileName}</span>
						</div>
						<button
							onClick={handleRemoveFile}
							className='text-gray-500 hover:text-gray-700'
						>
							<FiX className='h-5 w-5' />
						</button>
					</div>
				)}

				<button
					className={`w-full py-2 px-4 rounded-md transition duration-200 flex items-center justify-center
          ${
						fileName
							? 'bg-blue-600 hover:bg-blue-700 text-white'
							: 'bg-gray-200 text-gray-500 cursor-not-allowed'
					}`}
					disabled={!fileName}
				>
					<FiUpload className='mr-2' />
					Upload your files
				</button>
			</div>
		</div>
	)
}

export default ResumeUploadForm
