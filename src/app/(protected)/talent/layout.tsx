'use client'

import { useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { Navbar, SideBar } from '@/features/protected/talent'

function isTokenExpired(token: string): boolean {
	try {
		const payload = JSON.parse(atob(token.split('.')[1]))
		const exp = payload.exp * 1000
		return Date.now() > exp
	} catch {
		return true
	}
}

export default function Layout({ children }: { children: React.ReactNode }) {
	const pathname = usePathname()
	const router = useRouter()

	useEffect(() => {
		const token = localStorage.getItem('accessToken')
		const registrationStep = localStorage.getItem('registrationStep')
		const userType = localStorage.getItem('userType')

		if (pathname.startsWith('/talent/dashboard')) {
			if (!token || isTokenExpired(token)) {
				localStorage.clear()
				router.replace('/talent/login')
				return
			}

			if (registrationStep !== 'COMPLETED') {
				router.replace('/talent/sign-up')
				return
			}

			if (userType !== 'TALENT') {
				router.replace('/talent/login')
				return
			}
		}
	}, [pathname, router])

	const authPages = ['/talent/login', '/talent/sign-up']
	const hideLayout = authPages.some(path => pathname.startsWith(path))

	if (hideLayout) {
		return <>{children}</>
	}

	return (
		<div>
			<Navbar />
			<div className='flex min-h-screen sm:p-5 bg-blue-50'>
				<SideBar />
				<main className='flex-1 p-4'>{children}</main>
			</div>
		</div>
	)
}
