'use client'

import axiosInstance from '@/shared/api/axiosInstance'

export type Company = {
	id: number
	name: string
	logoUrl?: string
	website?: string
	location?: string
	isVerified?: boolean
}

export type Article = {
	id: number
	title: string
	content?: string
	type: string
	imageUrl?: string
	company?: Company
	viewCount?: number
	createdAt: string
}

type AllArticlesResponse = {
	success: boolean
	message: string
	data: {
		content: Article[]
		page: number
		size: number
		totalElements: number
		totalPages: number
		first: boolean
		last: boolean
		hasNext: boolean
		hasPrevious: boolean
	}
}

export type SingleArticleResponse = {
	success: boolean
	message: string
	data: {
		article: Article
		relatedArticles: Article[]
	}
}

// Get all articles
export async function getArticles(type?: string): Promise<Article[]> {
	const res = await axiosInstance.get<AllArticlesResponse>('/articles', {
		params: { type },
	})
	return res.data.data.content
}

// Get single article
export async function getArticleById(
	id: number
): Promise<SingleArticleResponse['data']> {
	const res = await axiosInstance.get<SingleArticleResponse>(`/articles/${id}`)
	return res.data.data
}
