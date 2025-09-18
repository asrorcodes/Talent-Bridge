import { useQuery } from '@tanstack/react-query'
import { getCertificateById } from '../api/viewCertificate'

export const useViewCertificate = (id: number) => {
	return useQuery({
		queryKey: ['certificate', id],
		queryFn: () => getCertificateById(id),
		enabled: !!id,
	})
}
