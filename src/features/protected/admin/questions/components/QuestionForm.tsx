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
import { Search } from 'lucide-react'
import { QuestionFormData, questionFormSchema } from '../types/question'
import { Role } from '../api/questionsApi'
import { usePublicRoles } from '@/hooks/publicHooks/usePublicRoles'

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

	const [roleSearch, setRoleSearch] = React.useState('')
	const [showRoleList, setShowRoleList] = React.useState(false)
	const [highlightedIndex, setHighlightedIndex] = React.useState(0)

	const { data: searchedRoles = [] } = usePublicRoles(roleSearch)

	// Tanlangan role ID'larni kuzatish
	const selectedRoleIds = form.watch('roleIds')

	// Tanlangan rollarni ro'yxatini olish
	const selectedRoles = React.useMemo(() => {
		return roles.filter(role => selectedRoleIds.includes(role.id))
	}, [selectedRoleIds, roles])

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

	const handleRoleSelect = (role: Role) => {
		const currentRoles = form.getValues('roleIds')
		if (currentRoles.includes(role.id)) {
			// Agar role allaqachon tanlangan bo'lsa, olib tashlaymiz
			form.setValue(
				'roleIds',
				currentRoles.filter(id => id !== role.id)
			)
		} else {
			// Yangi role qo'shamiz
			form.setValue('roleIds', [...currentRoles, role.id])
		}
		setRoleSearch('')
		setShowRoleList(false)
	}

	const handleRoleRemove = (roleId: number) => {
		const currentRoles = form.getValues('roleIds')
		form.setValue(
			'roleIds',
			currentRoles.filter(id => id !== roleId)
		)
	}

	return (
		<Form {...form}>
			<form
				onSubmit={form.handleSubmit(handleSubmit)}
				className='w-full space-y-6'
			>
				{/* Role Selection (Simplified & Interactive) */}
				<FormField
					control={form.control}
					name='roleIds'
					render={() => (
						<FormItem className='w-full'>
							<FormLabel className='justify-start text-slate-800 text-sm font-medium font-["Inter"] leading-none'>
								Roles
							</FormLabel>
							<FormControl>
								<div className='relative'>
									{/* Search Input */}
									<Input
										type='text'
										placeholder='Search roles...'
										className='pl-10 h-12 bg-white rounded-xl shadow-[0px_1px_2px_0px_rgba(37,40,45,0.10)] outline outline-1 outline-offset-[-1px] outline-slate-200'
										value={roleSearch}
										onChange={e => {
											setRoleSearch(e.target.value)
											setShowRoleList(true)
											setHighlightedIndex(0)
										}}
										onFocus={() => setShowRoleList(true)}
										onKeyDown={e => {
											if (!showRoleList || searchedRoles.length === 0) return

											if (e.key === 'ArrowDown') {
												e.preventDefault()
												setHighlightedIndex(prev =>
													prev < searchedRoles.length - 1 ? prev + 1 : prev
												)
											} else if (e.key === 'ArrowUp') {
												e.preventDefault()
												setHighlightedIndex(prev => (prev > 0 ? prev - 1 : 0))
											} else if (e.key === 'Enter') {
												e.preventDefault()
												const selectedRole = searchedRoles[highlightedIndex]
												if (!selectedRole) return

												const currentRoleIds = form.getValues('roleIds')
												if (currentRoleIds.includes(selectedRole.id)) {
													setRoleSearch('')
													setShowRoleList(false)
													return
												}

												form.setValue('roleIds', [
													...currentRoleIds,
													selectedRole.id,
												])
												setRoleSearch('')
												setShowRoleList(false)
											}
										}}
									/>

									{/* Tanlangan rollar */}
									{selectedRoles.length > 0 && (
										<div className='flex flex-wrap gap-2 mt-2'>
											{selectedRoles.map(role => (
												<span
													key={role.id}
													className='px-3 py-1 text-sm bg-[#F4F6FC] text-[#697696] rounded-full cursor-pointer flex items-center gap-1'
													onClick={() => {
														const filtered = form
															.getValues('roleIds')
															.filter(id => id !== role.id)
														form.setValue('roleIds', filtered)
													}}
												>
													{role.name} ✕
												</span>
											))}
										</div>
									)}

									{/* Qidiruv ro‘yxati */}
									{showRoleList && roleSearch && (
										<div className='absolute z-10 mt-1 w-full max-h-60 overflow-y-auto rounded-lg border bg-white shadow'>
											{searchedRoles.length > 0 ? (
												searchedRoles.map((r, index) => {
													const isSelected = selectedRoleIds.includes(r.id)
													const isHighlighted = index === highlightedIndex
													return (
														<div
															key={r.id}
															className={`px-4 py-2 cursor-pointer hover:bg-gray-100 ${
																isSelected ? 'bg-blue-50 font-medium' : ''
															} ${isHighlighted ? 'bg-gray-200' : ''}`}
															onMouseEnter={() => setHighlightedIndex(index)}
															onClick={() => {
																if (isSelected) {
																	setRoleSearch('')
																	setShowRoleList(false)
																	return
																}
																form.setValue('roleIds', [
																	...form.getValues('roleIds'),
																	r.id,
																])
																setRoleSearch('')
																setShowRoleList(false)
															}}
														>
															{r.name} {isSelected && '✓'}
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
								</div>
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>

				{/* Difficulty Level */}
				<FormField
					control={form.control}
					name='difficultyLevel'
					render={({ field }) => (
						<FormItem className='w-full'>
							<FormLabel className='justify-start text-slate-800 text-sm font-medium font-["Inter"] leading-none'>
								Difficulty Level
							</FormLabel>
							<Select onValueChange={field.onChange} defaultValue={field.value}>
								<FormControl>
									<SelectTrigger className='h-12 px-4 py-2 bg-white rounded-xl shadow-[0px_1px_2px_0px_rgba(37,40,45,0.10)] outline outline-1 outline-offset-[-1px] outline-slate-200'>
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

				{/* Question Text */}
				<FormField
					control={form.control}
					name='questionText'
					render={({ field }) => (
						<FormItem className='w-full flex flex-col'>
							<FormLabel className='justify-start text-slate-800 text-sm font-medium font-["Inter"] leading-none'>
								Question Text
							</FormLabel>
							<FormControl>
								<div className='px-4 py-3 bg-white rounded-xl shadow-[0px_1px_2px_0px_rgba(37,40,45,0.10)] outline outline-1 outline-offset-[-1px] outline-slate-200 inline-flex justify-start items-start'>
									<Textarea
										{...field}
										placeholder='Enter question text'
										className="flex-1 min-h-[80px] border-0 focus:ring-0 p-0 text-slate-800 text-base font-medium font-['Inter'] leading-tight resize-none"
									/>
								</div>
							</FormControl>
							<FormMessage />
						</FormItem>
					)}
				/>

				{/* Options Section */}
				<div className='space-y-4'>
					<label className='text-sm font-medium leading-none text-slate-800'>
						Options
					</label>
					<div className='grid gap-3'>
						{form.watch('options').map((option, index) => (
							<div
								key={index}
								className={`p-3 bg-white rounded-xl outline outline-1 outline-offset-[-1px] outline-slate-200 flex items-center gap-3 transition-colors ${
									option.isCorrect ? 'bg-green-50 outline-green-200' : ''
								}`}
							>
								<div className='flex justify-center items-center'>
									<Checkbox
										checked={option.isCorrect}
										onCheckedChange={() => setCorrectAnswer(index)}
										className={`w-5 h-5 rounded-md ${
											option.isCorrect
												? 'bg-green-200 border-green-200'
												: 'bg-white border-gray-300'
										}`}
									/>
								</div>
								<Input
									placeholder={`Option ${index + 1}`}
									value={option.optionText}
									onChange={e =>
										updateOption(index, 'optionText', e.target.value)
									}
									className="flex-1 border-0 focus:ring-0 p-0 text-slate-800 text-sm font-medium font-['Inter'] leading-none"
								/>
								{option.isCorrect && (
									<span className='text-xs font-medium text-green-600 px-2 py-1 bg-green-100 rounded-md'>
										Correct
									</span>
								)}
							</div>
						))}
					</div>
					{form.formState.errors.options && (
						<p className='text-sm font-medium text-destructive'>
							{form.formState.errors.options.message}
						</p>
					)}
				</div>

				{/* Action Buttons */}
				<div className='flex justify-end items-center gap-4 pt-6'>
					<Button
						type='button'
						variant='outline'
						onClick={onCancel}
						className='h-12 px-6 bg-white rounded-xl shadow-[0px_1px_2px_0px_rgba(37,40,45,0.10)] outline outline-1 outline-offset-[-1px] outline-slate-200 hover:bg-slate-50 min-w-[120px]'
					>
						<div className="text-center text-slate-700 text-base font-medium font-['Inter'] leading-tight">
							Cancel
						</div>
					</Button>
					<Button
						type='submit'
						disabled={isLoading}
						className='h-12 px-6 bg-green-600 rounded-xl shadow-[0px_1px_2px_0px_rgba(37,40,45,0.10)] hover:bg-green-700 min-w-[120px]'
					>
						<div className="text-center text-white text-base font-medium font-['Inter'] leading-tight">
							{isLoading ? 'Saving...' : 'Save Question'}
						</div>
					</Button>
				</div>
			</form>
		</Form>
	)
}
