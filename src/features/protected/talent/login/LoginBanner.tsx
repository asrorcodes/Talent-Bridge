import React from 'react'
import Image from 'next/image'
import signUpImg from '@/assets/images/signUp.png'
import twitter from '@/assets/icons/signupTwitter.svg'
import instagram from '@/assets/icons/signupInstagram.svg'
import linkedin from '@/assets/icons/signupLinkedin.svg'
import telegram from '@/assets/icons/signupTelegram.svg'

const LoginBanner = () => {
	return (
		<div
			className='max-w-[698px] w-full h-screen bg-cover bg-center bg-no-repeat p-[48px] flex flex-col justify-between'
			style={{ backgroundImage: `url(${signUpImg.src})` }}
		>
			<div>
				<h2 className='text-[24px] font-[900] text-white'>Talent bridge</h2>
				<div
					className='p-3 bg-[#FFFFFF0D] border-[1px] border-[#FFFFFF0D] w-fit rounded-[12px] flex items-center mt-[32px] gap-2'
					style={{ boxShadow: '0px 8px 16px 0px #054B191F' }}
				>
					{/* Checkmark Icon */}
					<svg width='36' height='36' viewBox='0 0 36 36' fill='none'>
						<rect
							width='36'
							height='36'
							rx='18'
							fill='white'
							fillOpacity='0.05'
						/>
						<rect
							x='0.5'
							y='0.5'
							width='35'
							height='35'
							rx='17.5'
							stroke='white'
							strokeOpacity='0.05'
						/>
						<path
							d='M18 8C12.49 8 8 12.49 8 18C8 23.51 12.49 28 18 28C23.51 28 28 23.51 28 18C28 12.49 23.51 8 18 8ZM22.78 15.7L17.11 21.37C16.97 21.51 16.78 21.59 16.58 21.59C16.38 21.59 16.19 21.51 16.05 21.37L13.22 18.54C12.93 18.25 12.93 17.77 13.22 17.48C13.51 17.19 13.99 17.19 14.28 17.48L16.58 19.78L21.72 14.64C22.01 14.35 22.49 14.35 22.78 14.64C23.07 14.93 23.07 15.4 22.78 15.7Z'
							fill='white'
							fillOpacity='0.8'
						/>
					</svg>
					<div>
						<p className='text-white text-[14px] font-[600]'>
							You’re almost there!
						</p>
						<p className='text-[#FFFFFFCC] text-[12px] font-[400]'>
							Create your profile to get started.
						</p>
					</div>
				</div>
			</div>

			<div className='flex items-center justify-between pt-[32px]'>
				<p className='text-white text-[14px] font-[500]'>
					© 2025 All right reserved.
				</p>
				<div className='flex items-center gap-4'>
					{[twitter, instagram, linkedin, telegram].map((icon, idx) => (
						<a key={idx} href='#'>
							<Image src={icon} alt='social icon' width={20} height={20} />
						</a>
					))}
				</div>
			</div>
		</div>
	)
}

export default LoginBanner
