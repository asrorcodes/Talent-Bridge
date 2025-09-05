import Link from 'next/link'
import Image from 'next/image'
import { FaAppleAlt } from 'react-icons/fa'
import checkMark from '@/assets/icons/checkmark.svg'
import view from '@/assets/icons/view.svg'

const CompanyCard: React.FC = () => {
	const companies = [
		{
			name: 'Apple Inc.',
			type: "LLC 'Apple'",
			location: 'Cupertino, California',
			description:
				'Apple Inc. is a world-renowned technology company headquartered in Cupertino, California. Founded in 1976, Apple has revolutionized the way people interact with technology through its innovative hardware products like the iPhone, iPad, MacBook.',
			followers: '1.5K',
			color: 'bg-gray-800',
		},
		{
			name: 'Google LLC',
			type: 'Alphabet Subsidiary',
			location: 'Mountain View, California',
			description:
				'Google LLC is an American multinational technology company focusing on search engine technology, online advertising, cloud computing, computer software, quantum computing, e-commerce, and artificial intelligence.',
			followers: '2.3K',
			color: 'bg-blue-500',
		},
		{
			name: 'Microsoft',
			type: 'Public Company',
			location: 'Redmond, Washington',
			description:
				'Microsoft Corporation is an American multinational technology corporation producing computer software, consumer electronics, personal computers, and related services.',
			followers: '1.8K',
			color: 'bg-green-600',
		},
	]

	return (
		<div className='bg-white p-6 rounded-xl shadow-[0px_0px_1px_0px_#1C293D14] border border-gray-100 w-[68%]'>
			<div className='flex items-center justify-between mb-6'>
				<h2 className='text-[#282F3D] font-bold text-[24px] leading-[32px]'>
					Top Companies
				</h2>
			</div>

			<div className='space-y-5'>
				{companies.map((company, index) => (
					<div key={index} className='p-5 rounded-lg border border-gray-200'>
						<div className='flex items-start gap-4'>
							<div
								className={`w-12 h-12 ${company.color} flex items-center justify-center rounded-lg`}
							>
								<FaAppleAlt className='text-white text-xl' />
							</div>

							<div className='flex-1'>
								<div>
									<h3 className='text-[#282F3D] font-semibold text-[20px] leading-[28px] flex items-center gap-2'>
										{company.name} 🍏
									</h3>
									<p className='text-[#697696] text-sm flex items-center gap-2'>
										{company.type} • {company.location}{' '}
										<Image src={checkMark} alt='icon' />
									</p>
								</div>

								<div className='relative mt-3'>
									<p className='text-sm text-gray-700 line-clamp-3'>
										{company.description}
									</p>
									<div className='absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-white to-transparent pointer-events-none' />
								</div>

								<div className='mt-4 flex items-center justify-between'>
									<Link
										href={`/company/${company.name
											.toLowerCase()
											.replace(/\s+/g, '-')}`}
									>
										<button className='px-4 py-2 bg-[#07B012] text-white text-sm font-medium rounded-lg flex items-center gap-2'>
											View Company
										</button>
									</Link>
									<div className='flex items-center gap-2 text-sm text-gray-500'>
										<Image src={view} alt='view' />
										<span>{company.followers}</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				))}
			</div>
		</div>
	)
}

export default CompanyCard
