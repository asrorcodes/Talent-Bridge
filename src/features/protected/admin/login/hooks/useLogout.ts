'use client'

import { useRouter } from 'next/navigation'
import { logout as clearAuth } from '../api/logout'

export const useLogout = () => {
	const router = useRouter()

	const handleLogout = () => {
		clearAuth()
		router.replace('/admin/login')
	}

	return handleLogout
}
