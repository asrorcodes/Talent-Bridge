import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { HiArrowLongLeft } from 'react-icons/hi2'
import { FaAppleAlt } from 'react-icons/fa'
import discoverImage1 from '@/assets/images/discover-article-card-image1.png'
import checkMark from '@/assets/icons/checkmark.svg'

const DiscoverDetailsPage = () => {
	return (
		<div className='w-full space-y-6'>
			{/* Header */}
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

			{/* Main Content */}
			<Card className='rounded-2xl shadow-sm border border-[#1C293D14] overflow-hidden'>
				{/* Banner */}
				<div
					className='relative w-full h-[350px] group'
					style={{
						backgroundImage: `url(${discoverImage1.src})`,
						backgroundSize: 'cover',
						backgroundPosition: 'center',
					}}
				>
					<div className='absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300' />
					<div className='absolute inset-0 flex items-end p-5'>
						<h2 className='text-white font-bold text-2xl md:text-3xl leading-snug max-w-[85%] line-clamp-3'>
							Hiring Now: 5 Startups Merging the Tech and Sports Industries in
							2023
						</h2>
					</div>
				</div>

				<CardContent className='p-6 space-y-6'>
					{/* Company Info */}
					<div className='flex items-start gap-4'>
						<div className='w-12 h-12 flex items-center justify-center bg-black rounded-lg'>
							<FaAppleAlt className='text-white text-xl' />
						</div>
						<div className='flex-1'>
							<h3 className='flex items-center gap-2 font-semibold text-[20px] leading-[28px] text-[#282F3D]'>
								Apple Inc. 🍏
							</h3>
							<p className='text-[#697696] text-sm flex items-center gap-2'>
								LLC "Apple" • Cupertino, California
								<Image src={checkMark} alt='verified' />
							</p>
						</div>
					</div>

					{/* Article Body */}
					<div className='space-y-4'>
						<h2 className='font-bold text-[20px] leading-6 text-[#282F3D]'>
							Apple Inc.
						</h2>
						<h3 className='font-bold text-[20px] leading-6 text-[#282F3D]'>
							The best mental health care for your workforce
						</h3>
						<p className='text-[#364057] text-base leading-[26px] font-medium'>
							Lyra is transforming mental health care through technology with a
							human touch to help people feel emotionally healthy at work and at
							home. We work with industry leaders, such as Morgan Stanley, Uber,
							Amgen, and other Fortune 500 companies, to improve access to
							effective, high-quality mental health care for their employees and
							their families. With our innovative digital care platform and
							global provider network, 10 million people can receive the best
							care and feel better, faster. Founded by David Ebersman, former
							CFO of Facebook and Genentech, Lyra has raised more than $900
							million. Our roles can be full-time in our Burlingame, CA
							headquarters, OR virtual (remote candidates must be based in the
							United States).
						</p>
					</div>

					{/* Jobs Section */}
					<div className='space-y-4'>
						<h3 className='font-bold text-[20px] leading-6 text-[#282F3D]'>
							Jobs at Lyra Health
						</h3>
						<p className='text-[#364057] text-base leading-[26px] font-medium'>
							More than 50 million Americans suffer from a behavioral health
							condition such as depression, anxiety, or substance abuse, and the
							current health care system is failing too many of them. The result
							is avoidable suffering for people and their families — plus
							billions in avoidable costs.
							<br />
							At Lyra, we believe that convenient access to high-quality
							behavioral health care is critical to solving this problem. We
							believe the entire journey needs to be rethought - including
							making getting care easy and convenient. This is not an easy task,
							so we’ve assembled the best minds in data scientist, engineering,
							product, and behavioral health care. We strive to foster a culture
							where cross-functional teams collaborate to solve difficult
							problems, push one another to do their best work, and celebrate
							their wins along the way.
						</p>

						{/* Example Job */}
						<div className='p-4 rounded-xl border shadow-sm bg-gray-50'>
							<h4 className='font-semibold text-[#282F3D]'>1. AthleteAI</h4>
							<p className='text-[#364057] text-sm mt-1'>
								<strong>Location:</strong> Boston, MA
								<br />
								<strong>Founded:</strong> 2019
								<br />
								<strong>Funding:</strong> $12M Series A
							</p>
							<p className='text-[#364057] text-sm mt-2'>
								AthleteAI is revolutionizing sports training with their
								AI-powered performance analytics platform. Using computer vision
								and machine learning, their technology provides real-time
								feedback to athletes and coaches, helping to optimize training
								regimens and prevent injuries. The company is currently
								expanding their engineering team and looking for machine
								learning engineers, full-stack developers, and UX designers who
								are passionate about sports and technology.
							</p>
						</div>
					</div>
				</CardContent>
			</Card>
		</div>
	)
}

export default DiscoverDetailsPage
