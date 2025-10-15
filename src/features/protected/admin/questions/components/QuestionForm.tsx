import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from '@/components/ui/form'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { QuestionFormData, questionFormSchema } from '../types/question'
import { Role } from '../api/questionsApi'

interface QuestionFormProps {
	onSubmit: (data: QuestionFormData) => void
	onCancel: () => void
	initialData?: Partial<QuestionFormData>
	isLoading?: boolean
	roles: Role[]
}

export const QuestionForm: React.FC<QuestionFormProps> = ({
	onSubmit,
	onCancel,
	initialData,
	isLoading = false,
	roles,
}) => {
	const form = useForm<QuestionFormData>({
		resolver: zodResolver(questionFormSchema),
		defaultValues: initialData || {
			questionText: '',
			difficultyLevel: 'EASY',
			roleIds: [],
			options: [
				{ optionText: '', isCorrect: false },
				{ optionText: '', isCorrect: false },
				{ optionText: '', isCorrect: false },
				{ optionText: '', isCorrect: false },
			],
		},
	})

	const handleSubmit = (data: QuestionFormData) => {
		onSubmit(data)
	}

	const updateOption = (index: number, field: string, value: any) => {
		const options = form.getValues('options')
		options[index] = { ...options[index], [field]: value }
		form.setValue('options', options)
	}

	const setCorrectAnswer = (index: number) => {
		const options = form.getValues('options').map((opt, i) => ({
			...opt,
			isCorrect: i === index,
		}))
		form.setValue('options', options)
	}

	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit(handleSubmit)} className='space-y-6'>
				<FormField
					control={form.control}
					name='questionText'
					render={({ field }) => (
						<FormItem>
							<FormLabel>Question Text</FormLabel>
							<FormControl>
								<Textarea {...field} placeholder='Enter question text' />
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>

				<FormField
					control={form.control}
					name='difficultyLevel'
					render={({ field }) => (
						<FormItem>
							<FormLabel>Difficulty Level</FormLabel>
							<Select onValueChange={field.onChange} defaultValue={field.value}>
								<FormControl>
									<SelectTrigger>
										<SelectValue placeholder='Select difficulty level' />
									</SelectTrigger>
								</FormControl>
								<SelectContent>
									<SelectItem value='EASY'>Easy</SelectItem>
									<SelectItem value='MEDIUM'>Medium</SelectItem>
									<SelectItem value='HARD'>Hard</SelectItem>
								</SelectContent>
							</Select>
							<FormMessage />
						</FormItem>
					)}
				/>

				<FormField
					control={form.control}
					name='roleIds'
					render={() => (
						<FormItem>
							<FormLabel>Roles</FormLabel>
							<div className='space-y-2'>
								{roles.map(role => (
									<div key={role.id} className='flex items-center space-x-2'>
										<Checkbox
											id={`role-${role.id}`}
											checked={form.watch('roleIds').includes(role.id)}
											onCheckedChange={checked => {
												const currentRoles = form.getValues('roleIds')
												if (checked) {
													form.setValue('roleIds', [...currentRoles, role.id])
												} else {
													form.setValue(
														'roleIds',
														currentRoles.filter(id => id !== role.id)
													)
												}
											}}
										/>
										<label
											htmlFor={`role-${role.id}`}
											className='text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70'
										>
											{role.name}
										</label>
									</div>
								))}
							</div>
							<FormMessage />
						</FormItem>
					)}
				/>

				{/* Tuzatilgan qism - 1-usul */}
				<div className='space-y-4'>
					<label className='text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70'>
						Options
					</label>
					{form.watch('options').map((option, index) => (
						<div key={index} className='flex items-center space-x-2'>
							<Input
								placeholder={`Option ${index + 1}`}
								value={option.optionText}
								onChange={e =>
									updateOption(index, 'optionText', e.target.value)
								}
							/>
							<Button
								type='button'
								variant={option.isCorrect ? 'default' : 'outline'}
								onClick={() => setCorrectAnswer(index)}
							>
								{option.isCorrect ? 'Correct' : 'Mark Correct'}
							</Button>
						</div>
					))}
					{form.formState.errors.options && (
						<p className='text-sm font-medium text-destructive'>
							{form.formState.errors.options.message}
						</p>
					)}
				</div>

				<div className='flex justify-end space-x-2'>
					<Button type='button' variant='outline' onClick={onCancel}>
						Cancel
					</Button>
					<Button type='submit' disabled={isLoading}>
						{isLoading ? 'Saving...' : 'Save Question'}
					</Button>
				</div>
			</form>
		</Form>
	)
}
