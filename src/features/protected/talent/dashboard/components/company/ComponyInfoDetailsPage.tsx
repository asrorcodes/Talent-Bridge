'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Image from 'next/image'
import { useParams } from 'next/navigation'
import checkMark from '@/assets/icons/checkmark.svg'
import componyLogo from '@/assets/icons/apple-logo.png'
import Loading from '@/components/common/Loading'
import Error from '@/components/common/Error'
import { useCompany } from '../../hooks/useCompany'

const CompanyInfoDetailsPage = () => {
	const params = useParams()
	const companyId = Number(params?.slug)
	const { data: company, isLoading, isError } = useCompany(companyId)

	if (isLoading) return <Loading />
	if (isError || !company)
		return <Error message='Failed to fetch company details' />

	return (
		<div className='w-full p-6 space-y-6'>
			<Card className='rounded-2xl shadow-sm'>
				<CardHeader className='flex flex-col'>
					<Image
						src={company.logoUrl || componyLogo}
						alt='company logo'
						width={80}
						height={80}
						className='rounded-xl'
					/>
					<div className='flex items-start gap-4 mt-4'>
						<div className='flex-1'>
							<CardTitle className='text-[24px] leading-[32px] font-bold text-[#282F3D] flex items-center gap-2'>
								{company.name}{' '}
								{company.isVerified && (
									<Image
										src={checkMark}
										alt='verified'
										width={16}
										height={16}
									/>
								)}
							</CardTitle>
							<p className='text-sm text-[#697696] flex items-center gap-2 mt-1'>
								{company.industry || 'N/A'} • {company.location || 'N/A'}
							</p>
							<p className='text-base font-medium text-[#697696] mt-4'>
								{company.description || 'No description available'}
							</p>
						</div>
					</div>
				</CardHeader>

				<CardContent className='p-6 space-y-8'>
					<section>
						<h2 className='text-lg font-semibold'>About us</h2>
						<p className='text-sm text-muted-foreground mt-2'>
							{company.description || 'N/A'}
						</p>
					</section>
					<section>
						<h2 className='text-lg font-semibold'>Employees</h2>
						<p className='text-sm text-muted-foreground mt-2'>
							{company.employeeCount || 'N/A'}
						</p>
					</section>

					<section>
						<h2 className='text-lg font-semibold'>Founded Year</h2>
						<p className='text-sm text-muted-foreground mt-2'>
							{company.foundedYear || 'N/A'}
						</p>
					</section>

					<section>
						<h2 className='text-lg font-semibold'>Website</h2>
						<p className='text-sm text-muted-foreground mt-2'>
							{company.website ? (
								<a
									href={company.website}
									target='_blank'
									rel='noopener noreferrer'
									className='text-blue-600 hover:underline'
								>
									{company.website}
								</a>
							) : (
								'N/A'
							)}
						</p>
					</section>
				</CardContent>
			</Card>
		</div>
	)
}

export default CompanyInfoDetailsPage
