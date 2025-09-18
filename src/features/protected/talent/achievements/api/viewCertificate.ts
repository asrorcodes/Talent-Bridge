import axiosInstance from '@/shared/api/axiosInstance'

export const getCertificateById = async (id: number): Promise<string> => {
	const response = await axiosInstance.get(
		`/achievements/${id}/certificate/download`,
		{
			responseType: 'blob',
		}
	)

	const blob = new Blob([response.data], { type: 'application/pdf' })
	return URL.createObjectURL(blob)
}
