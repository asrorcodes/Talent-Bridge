'use client'
import React from 'react'
import Link from 'next/link'
import SignUpBanner from './SignUpBanner'
import SignUpSteps from './SignUpSteps'
import SignUpForm from './SignUpForm'
import SocialSignUpButtons from './SocialSignUpButtons'

const SignUpPage = () => {
	return (
		<div className='flex bg-white'>
			<SignUpBanner />
			<div className='flex-1 p-[64px] overflow-y-auto'>
				<h1 className='text-[#282F3D] text-[28px] font-bold'>
					Apply to join Talent bridge
				</h1>
				<p className='text-[#697696] mt-2 text-[16px]'>
					Discover exciting remote roles at the world's best companies, join a
					vibrant community, and access exclusive learning opportunities and
					benefits.
				</p>

				<SignUpSteps />
				<SignUpForm />
				<SocialSignUpButtons />

				<div className='text-center mt-4 text-[14px]'>
					<span className='text-[#697696]'>Already have an account?</span>{' '}
					<Link
						href='/talent/login'
						className='text-[#07B012] font-semibold hover:underline'
					>
						Sign in
					</Link>
				</div>
			</div>
		</div>
	)
}

export default SignUpPage
