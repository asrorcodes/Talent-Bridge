'use client'
import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import {
	Search,
	Filter,
	Plus,
	Edit,
	Trash2,
	ChevronRight,
	ChevronLeft,
} from 'lucide-react'
import { QuestionsTable } from './QuestionsTable'
import { QuestionModal } from './QuestionModal'
import { QuestionViewModal } from './QuestionViewModal'
import {
	useQuestions,
	useCreateQuestion,
	useUpdateQuestion,
	useDeleteQuestion,
} from '../hooks/useQuestions'
import { QuestionFormData } from '../types/question'
import { TestQuestion, Role } from '../api/questionsApi'
import { RiFileExcel2Fill } from 'react-icons/ri'
import { usePublicRoles } from '@/hooks/publicHooks/usePublicRoles'

const QuestionsPage: React.FC = () => {
	const [filters, setFilters] = useState({
		search: '',
		roleId: undefined as number | undefined,
		difficultyLevel: '',
		page: 0,
		size: 10,
	})

	const [modalOpen, setModalOpen] = useState(false)
	const [viewModalOpen, setViewModalOpen] = useState(false)
	const [editingQuestion, setEditingQuestion] = useState<TestQuestion | null>(
		null
	)
	const [viewingQuestion, setViewingQuestion] = useState<TestQuestion | null>(
		null
	)
	const [mode, setMode] = useState<'add' | 'edit'>('add')
	const [showMobileFilters, setShowMobileFilters] = useState(false)

	// Role search uchun state
	const [roleSearch, setRoleSearch] = useState('')
	const [showRoleList, setShowRoleList] = useState(false)
	const [highlightedIndex, setHighlightedIndex] = useState(0)

	const { data, isLoading } = useQuestions(filters)
	const { data: roles = [] } = usePublicRoles(roleSearch)
	const createMutation = useCreateQuestion()
	const updateMutation = useUpdateQuestion()
	const deleteMutation = useDeleteQuestion()

	const handleAddQuestion = () => {
		setEditingQuestion(null)
		setMode('add')
		setModalOpen(true)
	}

	const handleEditQuestion = (question: TestQuestion) => {
		setEditingQuestion(question)
		setMode('edit')
		setModalOpen(true)
	}

	const handleViewQuestion = (question: TestQuestion) => {
		setViewingQuestion(question)
		setViewModalOpen(true)
	}

	const handleDeleteQuestion = async (id: number) => {
		if (window.confirm('Are you sure you want to delete this question?')) {
			await deleteMutation.mutateAsync(id)
		}
	}

	const handleSubmit = async (data: QuestionFormData) => {
		try {
			if (mode === 'add') {
				await createMutation.mutateAsync(data)
			} else if (editingQuestion) {
				await updateMutation.mutateAsync({ ...data, id: editingQuestion.id })
			}
			setModalOpen(false)
		} catch (error) {
			console.error('Error saving question:', error)
		}
	}

	const questions = data?.data.content || []
	const totalElements = data?.data.totalElements || 0
	const currentPage = filters.page
	const pageSize = filters.size
	const totalPages = Math.ceil(totalElements / pageSize)

	return (
		<div className='w-full inline-flex flex-col justify-start items-start'>
			{/* Header with filters */}
			<div className='self-stretch flex flex-col justify-start items-start gap-4 py-4'>
				{/* Mobile Header */}
				<div className='w-full lg:hidden flex justify-between items-center'>
					<h1 className='text-xl font-bold text-slate-800'>Questions</h1>
					<div className='flex items-center gap-2'>
						<Button
							variant='outline'
							size='icon'
							className='h-11 w-11 p-3 bg-white rounded-xl shadow-sm border-slate-200'
							onClick={() => setShowMobileFilters(!showMobileFilters)}
						>
							<Filter className='h-5 w-5' />
						</Button>
						<Button
							onClick={handleAddQuestion}
							className='h-11 px-4 bg-green-600 rounded-xl flex justify-center items-center gap-2 hover:bg-green-700'
						>
							<Plus className='w-4 h-4' />
							<span className='text-center text-white text-sm font-semibold'>
								Add
							</span>
						</Button>
					</div>
				</div>

				{/* Filters Container */}
				<div
					className={`w-full flex flex-col lg:flex-row justify-start items-start gap-3 ${
						showMobileFilters ? 'flex' : 'hidden lg:flex'
					}`}
				>
					{/* Search Input */}
					<div className='w-full lg:w-96 relative'>
						<Search className='absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-500' />
						<Input
							placeholder='Search questions...'
							value={filters.search}
							onChange={e =>
								setFilters({ ...filters, search: e.target.value, page: 0 })
							}
							className='pl-10 pr-4 py-2 bg-white rounded-xl shadow-sm border-slate-200 w-full'
						/>
					</div>

					<div className='w-full grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-1 gap-3'>
						{/* Role Filter - Endi search qilish mumkin */}
						<div className='relative'>
							<Input
								placeholder='Search roles...'
								value={roleSearch}
								onChange={e => {
									setRoleSearch(e.target.value)
									setShowRoleList(true)
									setHighlightedIndex(0)
								}}
								onFocus={() => setShowRoleList(true)}
								onBlur={() => setTimeout(() => setShowRoleList(false), 200)}
								className='h-11 px-4 bg-white rounded-xl shadow-sm border-slate-200 w-full'
							/>

							{/* Role search results */}
							{showRoleList && roleSearch && (
								<div className='absolute z-10 mt-1 w-full max-h-60 overflow-y-auto rounded-lg border bg-white shadow'>
									{roles.length > 0 ? (
										roles.map((role, index) => {
											const isHighlighted = index === highlightedIndex
											return (
												<div
													key={role.id}
													className={`px-4 py-2 cursor-pointer hover:bg-gray-100 ${
														isHighlighted ? 'bg-gray-200' : ''
													}`}
													onMouseEnter={() => setHighlightedIndex(index)}
													onClick={() => {
														setFilters({
															...filters,
															roleId: role.id,
															page: 0,
														})
														setRoleSearch(role.name)
														setShowRoleList(false)
													}}
												>
													{role.name}
												</div>
											)
										})
									) : (
										<div className='px-4 py-2 text-gray-500'>
											No roles found
										</div>
									)}
								</div>
							)}

							{/* Selected role display */}
							{filters.roleId && (
								<div className='flex flex-wrap gap-2 mt-2'>
									<span
										className='px-3 py-1 text-sm bg-[#F4F6FC] text-[#697696] rounded-full cursor-pointer'
										onClick={() => {
											setFilters({ ...filters, roleId: undefined })
											setRoleSearch('')
										}}
									>
										{roles.find(r => r.id === filters.roleId)?.name} ✕
									</span>
								</div>
							)}
						</div>

						{/* Difficulty Filter */}
						<Select
							value={filters.difficultyLevel}
							onValueChange={value =>
								setFilters({ ...filters, difficultyLevel: value, page: 0 })
							}
						>
							<SelectTrigger className='h-11 px-4 bg-white rounded-xl shadow-sm border-slate-200 w-full'>
								<SelectValue placeholder='Difficulty' />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value=' '>All Difficulties</SelectItem>
								<SelectItem value='EASY'>Easy</SelectItem>
								<SelectItem value='MEDIUM'>Medium</SelectItem>
								<SelectItem value='HARD'>Hard</SelectItem>
							</SelectContent>
						</Select>

						{/* Desktop Filter Button */}
						<Button
							variant='outline'
							size='icon'
							className='h-11 w-11 p-3 bg-white rounded-xl shadow-sm border-slate-200 hidden lg:flex'
						>
							<RiFileExcel2Fill className='text-green-700' />
						</Button>

						{/* Desktop Add Question Button */}
						<Button
							onClick={handleAddQuestion}
							className='h-11 px-4 py-2.5 bg-green-600 rounded-xl justify-center items-center gap-2 hover:bg-green-700 hidden lg:flex'
						>
							<Plus className='w-4 h-4' />
							<span className='text-center text-white text-sm font-semibold'>
								Add Question
							</span>
						</Button>
					</div>
				</div>
			</div>

			{/* Table Container with Horizontal Scroll */}
			<div className='self-stretch bg-white rounded-2xl border border-slate-200 overflow-hidden'>
				<QuestionsTable
					questions={questions}
					onEdit={handleEditQuestion}
					onView={handleViewQuestion}
					onDelete={handleDeleteQuestion}
					isLoading={isLoading}
				/>
			</div>

			{/* Pagination */}
			<div className='w-full px-4 py-4 inline-flex flex-col sm:flex-row justify-between items-center gap-4'>
				<div className='justify-start text-slate-500 text-sm font-medium leading-tight'>
					{`${currentPage * pageSize + 1}-${Math.min(
						(currentPage + 1) * pageSize,
						totalElements
					)} of ${totalElements} items`}
				</div>

				<div className='flex justify-center items-center gap-1.5'>
					{/* Previous button */}
					<Button
						variant='outline'
						size='icon'
						className='w-10 h-10 bg-white rounded-lg border-slate-200'
						disabled={currentPage === 0}
						onClick={() => setFilters({ ...filters, page: currentPage - 1 })}
					>
						<ChevronLeft className='h-4 w-4 text-slate-400' />
					</Button>

					{/* Page numbers */}
					<div className='flex justify-start items-start gap-1.5'>
						{Array.from({ length: Math.min(3, totalPages) }, (_, i) => {
							const pageNumber = i + 1
							return (
								<Button
									key={pageNumber}
									variant={currentPage === i ? 'default' : 'outline'}
									className={`w-10 h-10 rounded-lg ${
										currentPage === i
											? 'bg-green-600 text-white hover:bg-green-700'
											: 'bg-white border-slate-200 text-slate-500'
									}`}
									onClick={() => setFilters({ ...filters, page: i })}
								>
									{pageNumber}
								</Button>
							)
						})}

						{/* Ellipsis for many pages */}
						{totalPages > 3 && (
							<>
								<div className='w-10 h-10 flex items-center justify-center'>
									<span className='text-slate-700'>...</span>
								</div>
								<Button
									variant='outline'
									className='w-10 h-10 bg-white rounded-lg border-slate-200 text-slate-500'
									onClick={() =>
										setFilters({ ...filters, page: totalPages - 1 })
									}
								>
									{totalPages}
								</Button>
							</>
						)}
					</div>

					{/* Next button */}
					<Button
						variant='outline'
						size='icon'
						className='w-10 h-10 bg-white rounded-lg border-slate-200'
						disabled={currentPage >= totalPages - 1}
						onClick={() => setFilters({ ...filters, page: currentPage + 1 })}
					>
						<ChevronRight className='h-4 w-4 text-slate-400' />
					</Button>
				</div>
			</div>

			{/* Add/Edit Modal */}
			<QuestionModal
				open={modalOpen}
				onOpenChange={setModalOpen}
				onSubmit={handleSubmit}
				initialData={
					editingQuestion
						? {
								questionText: editingQuestion.questionText,
								difficultyLevel: editingQuestion.difficultyLevel,
								roleIds: editingQuestion.roles.map(role => role.id),
								options: editingQuestion.options,
								theoreticalAnswer: editingQuestion.theoreticalAnswer || '',
						  }
						: undefined
				}
				isLoading={createMutation.isPending || updateMutation.isPending}
				roles={roles.map(r => ({ ...r, description: r.description ?? '' }))}
				mode={mode}
			/>

			{/* View Modal */}
			<QuestionViewModal
				open={viewModalOpen}
				onOpenChange={setViewModalOpen}
				question={viewingQuestion}
			/>
		</div>
	)
}

export default QuestionsPage
