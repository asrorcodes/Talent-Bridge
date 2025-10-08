'use client'

import { useState } from 'react'
import axiosInstance from '@/shared/api/axiosInstance'

interface UploadResult {
	filePath: string
	originalName: string
}

export const useFileUpload = () => {
	const [isUploading, setIsUploading] = useState(false)
	const [error, setError] = useState<Error | null>(null)

	const uploadFile = async (file: File): Promise<UploadResult> => {
		setIsUploading(true)
		setError(null)

		try {
			const formData = new FormData()
			formData.append('file', file)

			const res = await axiosInstance.post(
				`/files/upload/document?category=chats`,
				formData,
				{
					headers: {
						'Content-Type': 'multipart/form-data',
					},
				}
			)

			return res.data.data
		} catch (err: any) {
			setError(err)
			throw err
		} finally {
			setIsUploading(false)
		}
	}

	return { uploadFile, isUploading, error }
}
