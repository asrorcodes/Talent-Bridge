import { useState } from 'react'
import {
	uploadResume,
	updateResume,
	deleteResume,
} from '@/services/publicApis/resumeUpload'
import { toast } from 'react-hot-toast'

export const useResumeUpload = () => {
	const [isLoading, setIsLoading] = useState(false)
	const [resumePath, setResumePath] = useState<string | null>(null)

	const handleUpload = async (file: File) => {
		setIsLoading(true)
		try {
			const res = await uploadResume(file)
			if (res.success) {
				setResumePath(res.data.filePath)
				// toast.success('Resume uploaded successfully')
				return res.data.filePath
			} else {
				toast.error(res.message || 'Upload failed')
				return null
			}
		} catch (err: any) {
			console.error(err)
			toast.error(err?.response?.data?.message || 'Upload failed')
			return null
		} finally {
			setIsLoading(false)
		}
	}

	const handleUpdate = async (filePath: string) => {
		setIsLoading(true)
		try {
			const res = await updateResume({ resumeFilePath: filePath })
			toast.success('Resume updated successfully')
			return res
		} catch (err: any) {
			console.error(err)
			toast.error('Failed to update resume')
		} finally {
			setIsLoading(false)
		}
	}

	const handleDelete = async () => {
		setIsLoading(true)
		try {
			await deleteResume()
			setResumePath(null)
			toast.success('Resume deleted successfully')
		} catch (err: any) {
			console.error(err)
			toast.error('Failed to delete resume')
		} finally {
			setIsLoading(false)
		}
	}

	return {
		isLoading,
		resumePath,
		handleUpload,
		handleUpdate,
		handleDelete,
	}
}
