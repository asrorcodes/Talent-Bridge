'use client'

import { keepPreviousData, useQuery } from '@tanstack/react-query'
import {
	Article,
	getArticleById,
	getArticles,
	SingleArticleResponse,
} from '../api/articlesApi'

//  All articles hook
export function useArticles(type?: string) {
	return useQuery<Article[]>({
		queryKey: ['articles', type],
		queryFn: () => getArticles(type),
		placeholderData: keepPreviousData,
	})
}

//  Single article hook
export function useArticle(id?: number) {
	return useQuery<SingleArticleResponse['data'], Error>({
		queryKey: ['article', id],
		queryFn: () => {
			if (!id) throw new Error('No article ID provided')
			return getArticleById(id)
		},
		enabled: !!id,
	})
}
