import axiosInstance from '@/shared/api/axiosInstance'

export interface UploadImageResponse {
	success: boolean
	message: string
	data: {
		originalName: string
		size: string
		filePath: string
		imageUrl: string
	}
}

export const uploadImage = async (file: File): Promise<UploadImageResponse> => {
	const formData = new FormData()
	formData.append('file', file)

	const response = await axiosInstance.post<UploadImageResponse>(
		'/files/upload/image',
		formData,
		{
			headers: {
				'Content-Type': 'multipart/form-data',
			},
		}
	)

	return response.data
}
