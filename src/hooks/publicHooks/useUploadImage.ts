import {
	uploadImage,
	UploadImageResponse,
} from '@/services/publicApis/uploadImage'
import { useMutation } from '@tanstack/react-query'

export const useUploadImage = () => {
	return useMutation<UploadImageResponse, Error, File>({
		mutationFn: (file: File) => uploadImage(file),
	})
}
