'use client'

import { useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { AdminNavbar, AdminSidebar } from '@/features/protected/admin'

function isTokenExpired(token: string): boolean {
	try {
		const payload = JSON.parse(atob(token.split('.')[1]))
		const exp = payload.exp * 1000
		return Date.now() > exp
	} catch {
		// agar token noto‘g‘ri yoki yaroqsiz bo‘lsa
		return true
	}
}

export default function AdminLayout({
	children,
}: {
	children: React.ReactNode
}) {
	const pathname = usePathname()
	const router = useRouter()

	useEffect(() => {
		const token = localStorage.getItem('accessToken')
		const userType = localStorage.getItem('userType')

		// faqat admin yo‘nalishlarida tekshiradi
		if (pathname.startsWith('/admin')) {
			// token yo‘q yoki muddati o‘tgan bo‘lsa
			if (!token || isTokenExpired(token)) {
				localStorage.clear()
				router.replace('/admin/login')
				return
			}

			// foydalanuvchi turi ADMIN bo‘lmasa
			if (userType !== 'ADMIN') {
				localStorage.clear()
				router.replace('/admin/login')
				return
			}
		}
	}, [pathname, router])

	// login sahifasida layout ko‘rinmasin
	const authPages = ['/admin/login']
	const hideLayout = authPages.some(path => pathname.startsWith(path))

	if (hideLayout) {
		return <>{children}</>
	}

	return (
		<div className='flex h-screen overflow-hidden bg-white'>
			<AdminSidebar />
			<div className='flex flex-1 flex-col overflow-hidden'>
				<AdminNavbar />
				<main className='flex-1 overflow-y-auto p-6 bg-[#F4F6FC]'>
					{children}
				</main>
			</div>
		</div>
	)
}
