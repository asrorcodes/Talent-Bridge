// QuestionsTable.tsx
import React from 'react'
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Edit, Trash2, Eye } from 'lucide-react'
import { TestQuestion } from '../api/questionsApi'

interface QuestionsTableProps {
	questions: TestQuestion[]
	onEdit: (question: TestQuestion) => void
	onView: (question: TestQuestion) => void
	onDelete: (id: number) => void
	isLoading?: boolean
}

export const QuestionsTable: React.FC<QuestionsTableProps> = ({
	questions,
	onEdit,
	onView,
	onDelete,
	isLoading = false,
}) => {
	if (isLoading) {
		return (
			<div className='flex justify-center items-center py-8'>
				<div className='animate-spin rounded-full h-8 w-8 border-b-2 border-green-600'></div>
			</div>
		)
	}

	if (questions.length === 0) {
		return (
			<div className='flex justify-center items-center py-8 text-slate-500'>
				No questions found
			</div>
		)
	}

	const getDifficultyColor = (difficulty: string) => {
		switch (difficulty) {
			case 'EASY':
				return 'bg-green-100 text-green-800'
			case 'MEDIUM':
				return 'bg-yellow-100 text-yellow-800'
			case 'HARD':
				return 'bg-red-100 text-red-800'
			default:
				return 'bg-gray-100 text-gray-800'
		}
	}

	const getDifficultyText = (difficulty: string) => {
		switch (difficulty) {
			case 'EASY':
				return 'Easy'
			case 'MEDIUM':
				return 'Medium'
			case 'HARD':
				return 'Hard'
			default:
				return difficulty
		}
	}

	return (
		<div className='w-full overflow-x-auto'>
			<Table className='min-w-[800px] w-full'>
				<TableHeader>
					<TableRow className='border-b border-slate-200'>
						<TableHead className='w-12 text-center border-r border-slate-200 whitespace-nowrap'>
							#
						</TableHead>
						<TableHead className='min-w-[300px] text-slate-500 whitespace-nowrap'>
							Question text
						</TableHead>
						<TableHead className='w-40 text-slate-500 whitespace-nowrap'>
							Role
						</TableHead>
						<TableHead className='w-28 text-slate-500 whitespace-nowrap'>
							Difficulty
						</TableHead>
						<TableHead className='w-24 text-slate-500 whitespace-nowrap'>
							Source
						</TableHead>
						<TableHead className='w-28 text-slate-500 border-l border-slate-200 whitespace-nowrap'>
							Action
						</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{questions.map((question, index) => (
						<TableRow
							key={question.id}
							className='border-b border-slate-200 hover:bg-slate-50'
						>
							<TableCell className='w-12 text-center text-slate-700 font-medium border-r border-slate-200 whitespace-nowrap'>
								{question.id}
							</TableCell>
							<TableCell className='min-w-[300px] text-slate-700 font-medium'>
								<div
									className='max-w-[400px] truncate'
									title={question.questionText}
								>
									{question.questionText}
								</div>
							</TableCell>
							<TableCell className='w-40 text-slate-700 font-medium'>
								<div
									className='max-w-[180px] truncate'
									title={question.roles.map(role => role.name).join(', ')}
								>
									{question.roles.map(role => role.name).join(', ')}
									{question.roles.length > 2 && '...'}
								</div>
							</TableCell>
							<TableCell className='w-28 text-slate-700 font-medium'>
								<span
									className={`px-2 py-1 rounded-full text-xs ${getDifficultyColor(
										question.difficultyLevel
									)} whitespace-nowrap`}
								>
									{getDifficultyText(question.difficultyLevel)}
								</span>
							</TableCell>
							<TableCell className='w-24 text-slate-700 font-medium whitespace-nowrap'>
								{question.generatedByAI ? 'AI' : 'Admin'}
							</TableCell>
							<TableCell className='w-28 border-l border-slate-200'>
								<div className='flex justify-start items-center gap-1'>
									<Button
										variant='ghost'
										size='icon'
										className='h-8 w-8 hover:bg-slate-200'
										onClick={() => onView(question)}
									>
										<Eye className='h-4 w-4 text-gray-600' />
									</Button>
									<Button
										variant='ghost'
										size='icon'
										className='h-8 w-8 hover:bg-slate-200'
										onClick={() => onEdit(question)}
									>
										<Edit className='h-4 w-4 text-gray-600' />
									</Button>
									<Button
										variant='ghost'
										size='icon'
										className='h-8 w-8 hover:bg-slate-200'
										onClick={() => onDelete(question.id)}
									>
										<Trash2 className='h-4 w-4 text-red-500' />
									</Button>
								</div>
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	)
}
