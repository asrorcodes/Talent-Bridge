import axiosInstance from '@/shared/api/axiosInstance'

export const uploadResume = async (file: File) => {
	const formData = new FormData()
	formData.append('file', file)

	const { data } = await axiosInstance.post('/files/upload/resume', formData, {
		headers: {
			'Content-Type': 'multipart/form-data',
		},
	})
	return data
}
