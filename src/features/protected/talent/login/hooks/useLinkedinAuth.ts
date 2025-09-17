'use client'
import { useState } from 'react'
import request from '@/shared/api/axiosInstance'

export const useLinkedinAuth = () => {
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)

	const login = async () => {
		setLoading(true)
		setError(null)
		try {
			const redirectUri = 'http://localhost:3000/oauth2/redirect'
			const response = await request.get(
				`/api/oauth2/authorize/linkedin?redirectUri=${encodeURIComponent(
					redirectUri
				)}`
			)

			if (response.data.success) {
				const authUrl = response.data.data.authUrl
				window.location.href = `https://api.talentbridge.uz${authUrl}`
			} else {
				setError('Failed to get LinkedIn auth URL')
			}
		} catch (err: any) {
			console.error(err)
			setError('LinkedIn login failed')
		} finally {
			setLoading(false)
		}
	}

	return { login, loading, error }
}
