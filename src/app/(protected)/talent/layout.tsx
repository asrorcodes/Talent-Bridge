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
		// agar token yaroqsiz bo‘lsa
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

		// faqat talent panelidagi sahifalarda tekshiradi
		if (pathname.startsWith('/talent')) {
			// agar sign-up sahifasida bo‘lsa, tekshirmaydi
			if (pathname.startsWith('/talent/sign-up')) return

			// token yo‘q yoki muddati o‘tgan bo‘lsa
			if (!token || isTokenExpired(token)) {
				localStorage.clear()
				router.replace('/talent/login')
				return
			}

			// ro‘yxatdan o‘tish tugallanmagan bo‘lsa
			if (registrationStep !== 'COMPLETED') {
				router.replace('/talent/sign-up')
				return
			}

			// foydalanuvchi tipi noto‘g‘ri bo‘lsa
			if (userType !== 'TALENT') {
				router.replace('/talent/login')
				return
			}
		}
	}, [pathname, router])

	// login va sign-up sahifalarida layout ko‘rinmasin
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
