import React from 'react'
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog'
import { QuestionForm } from './QuestionForm'
import { QuestionFormData } from '../types/question'
import { Role } from '../api/questionsApi'

interface QuestionModalProps {
	open: boolean
	onOpenChange: (open: boolean) => void
	onSubmit: (data: QuestionFormData) => void
	initialData?: Partial<QuestionFormData>
	isLoading?: boolean
	roles: Role[]
	mode: 'add' | 'edit'
}

export const QuestionModal: React.FC<QuestionModalProps> = ({
	open,
	onOpenChange,
	onSubmit,
	initialData,
	isLoading,
	roles,
	mode,
}) => {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className='max-w-4xl max-h-[90vh] overflow-y-auto p-0 bg-transparent border-none shadow-none'>
				<div className='w-full inline-flex flex-col justify-start items-start gap-3.5'>
					<div className='self-stretch flex flex-col justify-start items-end'>
						<div className='self-stretch px-5 py-4 bg-white rounded-3xl shadow-[0px_0px_1px_0px_rgba(28,41,61,0.08)] flex flex-col justify-start items-end gap-8 overflow-hidden'>
							<DialogHeader className='w-full p-0'>
								<DialogTitle className='self-stretch justify-start text-slate-800 text-lg font-bold font-["Inter"]'>
									{mode === 'add' ? 'Add New Question' : 'Edit Question'}
								</DialogTitle>
							</DialogHeader>
							<QuestionForm
								onSubmit={onSubmit}
								onCancel={() => onOpenChange(false)}
								initialData={initialData}
								isLoading={isLoading}
								roles={roles}
							/>
						</div>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	)
}
