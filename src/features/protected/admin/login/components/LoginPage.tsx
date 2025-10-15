'use client'
import React from 'react'
import LoginBanner from './LoginBanner'
import LoginForm from './LoginForm'
import Link from 'next/link'
import { IoChevronBack } from 'react-icons/io5'

const LoginPage = () => {
	return (
		<div className='flex h-screen bg-white'>
			<LoginBanner />
			<div className='flex-1 overflow-y-auto'>
				<div className='max-w-[600px] mx-auto lg:py-[64px] py-4 px-5 flex flex-col min-h-screen'>
					<Link
						href='/'
						className='w-9 h-9 bg-[#EBEFFA] rounded-[16px] flex items-center justify-center'
					>
						<IoChevronBack className='text-xl text-[#99A7C4]' />
					</Link>
					<div className='flex-grow'>
						<h2 className='text-[#282F3D] text-[28px] font-[700] mt-[28px]'>
							Welcome back!
						</h2>
						<p className='text-[#697696] mt-2 text-[16px]'>
							Sign in to explore remote jobs at top companies, connect with a
							thriving community, and unlock exclusive learning perks.
						</p>

						<LoginForm />
					</div>
				</div>
			</div>
		</div>
	)
}

export default LoginPage
