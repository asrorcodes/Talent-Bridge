'use client'
import { useMutation, useQuery } from '@tanstack/react-query'
import { assessmentsApi } from '../api/assessmentsApi'
import { categorizeAssessments } from '../utils/assessmentUtils'
import { useRouter } from 'next/navigation'
import { SubmitTestRequest, SubmitTheoryRequest } from '../types/assessment'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'

export const useAssessments = () => {
	const { data, isLoading, error } = useQuery({
		queryKey: ['assessments'],
		queryFn: assessmentsApi.getAssessments,
	})

	const categorizedAssessments = data?.data
		? categorizeAssessments(
				data.data.sort(
					(a, b) =>
						new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
				)
		  )
		: { new: [], inprogress: [], completed: [] }

	return {
		assessments: data?.data || [],
		categorizedAssessments,
		isLoading,
		error,
	}
}

export const useStartAssessment = () => {
	const router = useRouter()

	return useMutation({
		mutationFn: (assessmentId: number) =>
			assessmentsApi.startAssessment(assessmentId),

		onSuccess: (response, assessmentId) => {
			if (response?.success) {
				router.push(`/talent/assessments/${assessmentId}`)
			} else {
				toast.error(response?.message || 'Failed to start assessment.')
			}
		},

		onError: (error: any) => {
			const message =
				error?.response?.data?.message ||
				'An unexpected error occurred while starting assessment.'
			toast.error(message)
		},
	})
}
// submit assessment
export const useSubmitStage = (assessmentId: number, stageId: number) => {
	return useMutation({
		mutationFn: (data: SubmitTestRequest | SubmitTheoryRequest) => {
			if ('testAnswers' in data) {
				return assessmentsApi.submitTest(assessmentId, stageId, data)
			} else {
				return assessmentsApi.submitTheory(assessmentId, stageId, data)
			}
		},
		onSuccess: res => {
			console.log(' Stage submitted successfully:', res)
		},
		onError: err => {
			console.error(' Submit failed:', err)
		},
	})
}

export const useAssessmentStage = (
	assessmentId: string | string[] | number
) => {
	const numericId =
		typeof assessmentId === 'string'
			? parseInt(assessmentId)
			: Number(assessmentId)

	return useQuery({
		queryKey: ['assessment-stage', numericId],
		queryFn: () => assessmentsApi.startAssessment(numericId),
		enabled: !!assessmentId && !isNaN(numericId),
	})
}

export const useAssessmentTimer = (
	timeLimitMinutes: number,
	startTime: string | null
) => {
	const [timeLeft, setTimeLeft] = useState<number>(0)
	const [isTimeUp, setIsTimeUp] = useState(false)

	useEffect(() => {
		if (!startTime || !timeLimitMinutes) return

		const start = new Date(startTime).getTime()
		const end = start + timeLimitMinutes * 60 * 1000
		const now = Date.now()

		const initialTimeLeft = Math.max(0, Math.floor((end - now) / 1000))
		setTimeLeft(initialTimeLeft)
		setIsTimeUp(initialTimeLeft === 0)

		const timer = setInterval(() => {
			setTimeLeft(prev => {
				if (prev <= 1) {
					setIsTimeUp(true)
					clearInterval(timer)
					return 0
				}
				return prev - 1
			})
		}, 1000)

		return () => clearInterval(timer)
	}, [timeLimitMinutes, startTime])

	const formatTime = (seconds: number) => {
		const hours = Math.floor(seconds / 3600)
		const minutes = Math.floor((seconds % 3600) / 60)
		const secs = seconds % 60
		return `${hours.toString().padStart(2, '0')}:${minutes
			.toString()
			.padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
	}

	return { timeLeft: formatTime(timeLeft), isTimeUp, rawSeconds: timeLeft }
}
