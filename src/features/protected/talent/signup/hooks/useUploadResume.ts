import { useMutation } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { uploadResume } from '../api/filesApi'

export const useUploadResume = () => {
	return useMutation({
		mutationFn: uploadResume,
		// onSuccess: data => {
		// 	toast.success(data.message || ' Resume uploaded successfully')
		// },
		// onError: () => {
		// 	toast.error('Resume upload failed')
		// },
	})
}
