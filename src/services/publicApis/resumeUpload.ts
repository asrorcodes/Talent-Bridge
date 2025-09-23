import axiosInstance from '@/shared/api/axiosInstance'

export interface UploadResumeResponse {
	success: boolean
	message: string
	data: {
		originalName: string
		size: string
		filePath: string
	}
}

export const uploadResume = async (
	file: File
): Promise<UploadResumeResponse> => {
	const formData = new FormData()
	formData.append('file', file)

	const { data } = await axiosInstance.post<UploadResumeResponse>(
		'/files/upload/resume',
		formData,
		{
			headers: {
				'Content-Type': 'multipart/form-data',
			},
		}
	)
	return data
}

export interface UpdateResumePayload {
	resumeFilePath: string
}

export const updateResume = async (payload: UpdateResumePayload) => {
	const { data } = await axiosInstance.put('/talent/profile/resume', payload)
	return data
}

export const deleteResume = async () => {
	const { data } = await axiosInstance.delete('/talent/profile/resume')
	return data
}
