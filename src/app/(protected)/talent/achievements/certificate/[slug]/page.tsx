import Image from 'next/image'
import React from 'react'
import CertificateImage from '@/assets/images/certificate.png'
import Breadcrumb from '@/components/common/Breadcrumb'

type Props = {
	params: { slug: string }
}

const Certificate = ({ params }: Props) => {
	return (
		<>
			<Breadcrumb
				items={[
					{ href: '/talent/dashboard', label: '' },
					{ href: '/achievements', label: 'Achievements' },
				]}
			/>
			<Image
				src={CertificateImage}
				alt='Certificate'
				width={1104}
				height={792}
				className='w-full mt-5'
			/>
		</>
	)
}

export default Certificate
