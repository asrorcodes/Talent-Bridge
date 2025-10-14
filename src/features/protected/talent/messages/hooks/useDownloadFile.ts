import axiosInstance from '@/shared/api/axiosInstance'

export const downloadChatFile = async (category: string, filename: string) => {
	try {
		const response = await axiosInstance.get(
			`/files/download/${category}/${filename}`,
			{
				responseType: 'blob',
			}
		)

		// serverdagi fayl nomini olish
		const contentDisposition = response.headers['content-disposition']
		const fileNameFromHeader =
			contentDisposition?.split('filename=')[1]?.replace(/"/g, '') || filename

		// blobni urlga aylantirish
		const url = window.URL.createObjectURL(new Blob([response.data]))
		const link = document.createElement('a')
		link.href = url
		link.setAttribute('download', fileNameFromHeader)
		document.body.appendChild(link)
		link.click()
		link.remove()
		window.URL.revokeObjectURL(url)
	} catch (error) {
		console.error('Faylni yuklab olishda xatolik:', error)
	}
}
