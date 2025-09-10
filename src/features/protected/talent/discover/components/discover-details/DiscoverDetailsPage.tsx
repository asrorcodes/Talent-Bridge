import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { HiArrowLongLeft } from 'react-icons/hi2'
import checkMark from '@/assets/icons/checkmark.svg'
import componyLogo from '@/assets/icons/apple-logo.png'
import discoverImage1 from '@/assets/images/discover-article-card-image1.png'

const DiscoverDetailsPage = () => {
	return (
		<div className='w-full space-y-6'>
			{/* Back Link */}
			<Card className='rounded-2xl shadow-sm border border-[#1C293D14]'>
				<CardContent className='p-6'>
					<Link
						href='/talent/discover'
						className='flex items-center gap-3 text-xl md:text-2xl font-bold text-[#282F3D] hover:text-blue-600 transition-colors'
					>
						<HiArrowLongLeft className='text-2xl' />
						Back to Discover
					</Link>
				</CardContent>
			</Card>

			{/* Main Article */}
			<Card className='rounded-2xl shadow-sm border border-[#1C293D14] overflow-hidden'>
				{/* Banner */}
				<div
					className='relative w-full h-[350px] group bg-center bg-cover'
					style={{ backgroundImage: `url(${discoverImage1.src})` }}
				>
					<div className='absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300' />
					<div className='absolute inset-0 flex items-end p-5'>
						<h1 className='text-white font-bold text-2xl md:text-3xl leading-snug max-w-[85%] line-clamp-3'>
							Hiring Now: 5 Startups Merging the Tech and Sports Industries in
							2023
						</h1>
					</div>
				</div>

				<CardContent className='p-6 space-y-6'>
					{/* Company Info */}
					<div className='flex items-start gap-4'>
						<Image
							src={componyLogo}
							alt='Company Logo'
							className='w-12 h-12 object-contain'
						/>
						<div className='flex-1'>
							<h2 className='flex items-center gap-2 font-semibold text-lg md:text-xl text-[#282F3D]'>
								Apple Inc.
							</h2>
							<p className='text-gray-500 text-sm flex items-center gap-2'>
								LLC "Apple" • Cupertino, California
								<Image src={checkMark} alt='Verified' className='w-4 h-4' />
							</p>
						</div>
					</div>

					{/* Article Body */}
					<div className='space-y-4'>
						<h3 className='font-bold text-lg md:text-xl text-[#282F3D]'>
							Apple Inc. – The best mental health care for your workforce
						</h3>
						<p className='text-gray-700 text-base leading-7 font-medium'>
							Lyra is transforming mental health care through technology with a
							human touch to help people feel emotionally healthy at work and at
							home. We work with industry leaders, such as Morgan Stanley, Uber,
							Amgen, and other Fortune 500 companies, to improve access to
							effective, high-quality mental health care for their employees and
							their families. With our innovative digital care platform and
							global provider network, 10 million people can receive the best
							care and feel better, faster. Founded by David Ebersman, former
							CFO of Facebook and Genentech, Lyra has raised more than $900
							million. Roles can be full-time in Burlingame, CA headquarters, or
							virtual (remote candidates must be based in the US).
						</p>
					</div>

					{/* Jobs Section */}
					<div className='space-y-4'>
						<h3 className='font-bold text-lg md:text-xl text-[#282F3D]'>
							Jobs at Lyra Health
						</h3>
						<p className='text-gray-700 text-base leading-7 font-medium'>
							More than 50 million Americans suffer from a behavioral health
							condition such as depression, anxiety, or substance abuse. The
							current system is failing too many of them. At Lyra, we provide
							convenient access to high-quality behavioral health care and
							foster a collaborative culture where cross-functional teams solve
							challenging problems and celebrate wins together.
						</p>

						{/* Example Job */}
						<div className='space-y-2'>
							<h4 className='text-gray-700 text-base font-medium'>
								1. AthleteAI
							</h4>
							<p className='text-gray-700 text-sm font-medium'>
								<strong>Location:</strong> Boston, MA
								<br />
								<strong>Founded:</strong> 2019
								<br />
								<strong>Funding:</strong> $12M Series A
							</p>
							<p className='text-gray-700 text-sm font-medium'>
								AthleteAI is revolutionizing sports training with their
								AI-powered performance analytics platform. Using computer vision
								and machine learning, their technology provides real-time
								feedback to athletes and coaches. The company is currently
								expanding its engineering team and looking for passionate ML
								engineers, full-stack developers, and UX designers.
							</p>
						</div>
					</div>
				</CardContent>
			</Card>
		</div>
	)
}

export default DiscoverDetailsPage
