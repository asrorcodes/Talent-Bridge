'use client'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

const ProtectedRoute = () => {
	const router = useRouter()

	useEffect(() => {
		const token = localStorage.getItem('accessToken')

		if (!token) {
			router.push('/talent/sign-up')
		}
	}, [router])

	return null
}

export default ProtectedRoute
