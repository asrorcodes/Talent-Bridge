'use client'

import { useParams } from 'next/navigation'
import Breadcrumb from '@/components/common/Breadcrumb'
import { useViewCertificate } from '../../hooks/useViewCertificate'
import Loading from '@/components/common/Loading'
import Error from '@/components/common/Error'

const ViewCertificate = () => {
	const { slug } = useParams() as { slug: string }
	const achievementId = Number(slug)

	const { data: pdfUrl, isLoading, isError } = useViewCertificate(achievementId)

	return (
		<>
			<Breadcrumb
				items={[
					{ href: '/talent/dashboard', label: '' },
					{ href: '/talent/achievements', label: 'Achievements' },
					{ href: 'certificate', label: 'Certificate' },
				]}
			/>

			<div className='mt-5'>
				{isLoading && <Loading />}
				{isError && <Error message='Failed to load certificate' />}
				{pdfUrl && (
					<iframe
						src={pdfUrl}
						className='w-full h-[80vh] border rounded-lg'
					></iframe>
				)}
			</div>
		</>
	)
}

export default ViewCertificate
