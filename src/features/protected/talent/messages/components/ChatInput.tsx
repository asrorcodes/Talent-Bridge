// components/ChatInput.tsx
import React, { useState, useRef } from 'react'
import { useSendMessage } from '../hooks/useMessages'
import { useResumeUpload } from '@/hooks/publicHooks/useResumeUpload'

interface ChatInputProps {
	chatId: number | null
}

const ChatInput: React.FC<ChatInputProps> = ({ chatId }) => {
	const [message, setMessage] = useState('')
	const [selectedFile, setSelectedFile] = useState<File | null>(null)
	const textareaRef = useRef<HTMLTextAreaElement>(null)
	const fileInputRef = useRef<HTMLInputElement>(null)

	const sendMessageMutation = useSendMessage()
	const { handleUpload, isLoading: isUploading } = useResumeUpload()

	// File tanlash
	const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0]
		if (file) {
			// File turini tekshiramiz
			const allowedTypes = [
				'image/',
				'video/',
				'application/pdf',
				'application/msword',
				'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
				'text/plain',
			]

			const isValidType = allowedTypes.some(
				type => file.type.startsWith(type) || file.type === type
			)

			if (!isValidType) {
				alert('Faqat rasm, video, PDF, Word yoki text fayllarni yuklash mumkin')
				if (fileInputRef.current) {
					fileInputRef.current.value = ''
				}
				return
			}

			// File hajmini tekshiramiz (10MB)
			const maxSize = 10 * 1024 * 1024 // 10MB
			if (file.size > maxSize) {
				alert('Fayl hajmi 10MB dan kichik boʻlishi kerak')
				if (fileInputRef.current) {
					fileInputRef.current.value = ''
				}
				return
			}

			setSelectedFile(file)
		}
	}

	// File ni olib tashlash
	const handleRemoveFile = () => {
		setSelectedFile(null)
		if (fileInputRef.current) {
			fileInputRef.current.value = ''
		}
	}

	// File yuklash funksiyasi - resume upload API dan foydalanamiz
	const uploadFile = async (
		file: File
	): Promise<{ fileUrl: string; fileName: string }> => {
		try {
			const filePath = await handleUpload(file)

			if (!filePath) {
				throw new Error('File yuklash muvaffaqiyatsiz tugadi')
			}

			// Serverdan qaytgan filePath ni to'liq URL ga aylantiramiz
			// Agar backend to'liq URL qaytarmasa, base URL ni qo'shishimiz kerak
			const fileUrl = filePath.startsWith('http')
				? filePath
				: `${process.env.NEXT_PUBLIC_API_BASE_URL}${filePath}`

			return {
				fileUrl,
				fileName: file.name,
			}
		} catch (error) {
			console.error('File upload error:', error)
			throw new Error('File yuklashda xatolik yuz berdi')
		}
	}

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		if (
			(!message.trim() && !selectedFile) ||
			!chatId ||
			sendMessageMutation.isPending ||
			isUploading
		)
			return

		try {
			let messageData: any = {
				chatId,
				messageType: 'TEXT' as const,
			}

			// Agar faqat text bo'lsa
			if (message.trim() && !selectedFile) {
				messageData = {
					...messageData,
					content: message.trim(),
					messageType: 'TEXT',
				}
			}
			// Agar faqat file bo'lsa
			else if (selectedFile && !message.trim()) {
				const fileInfo = await uploadFile(selectedFile)
				messageData = {
					...messageData,
					fileUrl: fileInfo.fileUrl,
					fileName: fileInfo.fileName,
					messageType: getMessageType(selectedFile.type),
				}
			}
			// Agar text va file birga bo'lsa
			else if (message.trim() && selectedFile) {
				const fileInfo = await uploadFile(selectedFile)
				messageData = {
					...messageData,
					content: message.trim(),
					fileUrl: fileInfo.fileUrl,
					fileName: fileInfo.fileName,
					messageType: 'TEXT_WITH_FILE',
				}
			}

			sendMessageMutation.mutate(messageData)

			// Formani tozalash
			setMessage('')
			setSelectedFile(null)
			if (fileInputRef.current) {
				fileInputRef.current.value = ''
			}
			if (textareaRef.current) {
				textareaRef.current.style.height = 'auto'
			}
		} catch (error) {
			console.error('File upload error:', error)
			alert('Fayl yuklashda xatolik yuz berdi. Iltimos, qayta urinib koʻring.')
		}
	}

	// File turiga qarab message type ni aniqlash
	const getMessageType = (fileType: string): 'IMAGE' | 'VIDEO' | 'FILE' => {
		if (fileType.startsWith('image/')) return 'IMAGE'
		if (fileType.startsWith('video/')) return 'VIDEO'
		return 'FILE'
	}

	const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
		setMessage(e.target.value)

		// Auto-resize textarea
		if (textareaRef.current) {
			textareaRef.current.style.height = 'auto'
			textareaRef.current.style.height =
				Math.min(textareaRef.current.scrollHeight, 120) + 'px'
		}
	}

	const handleKeyPress = (e: React.KeyboardEvent) => {
		if (e.key === 'Enter' && !e.shiftKey) {
			e.preventDefault()
			handleSubmit(e)
		}
	}

	// File icon ni render qilish
	const renderFileIcon = () => {
		if (!selectedFile) return null

		const fileType = selectedFile.type

		if (fileType.startsWith('image/')) {
			return (
				<svg
					className='w-4 h-4 text-green-500'
					fill='none'
					stroke='currentColor'
					viewBox='0 0 24 24'
				>
					<path
						strokeLinecap='round'
						strokeLinejoin='round'
						strokeWidth={2}
						d='M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z'
					/>
				</svg>
			)
		} else if (fileType.startsWith('video/')) {
			return (
				<svg
					className='w-4 h-4 text-purple-500'
					fill='none'
					stroke='currentColor'
					viewBox='0 0 24 24'
				>
					<path
						strokeLinecap='round'
						strokeLinejoin='round'
						strokeWidth={2}
						d='M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z'
					/>
				</svg>
			)
		} else {
			return (
				<svg
					className='w-4 h-4 text-blue-500'
					fill='none'
					stroke='currentColor'
					viewBox='0 0 24 24'
				>
					<path
						strokeLinecap='round'
						strokeLinejoin='round'
						strokeWidth={2}
						d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
					/>
				</svg>
			)
		}
	}

	if (!chatId) {
		return (
			<div className='p-4 border-t border-gray-200 bg-white'>
				<div className='text-center text-gray-500 text-sm py-2'>
					Select a chat to send messages
				</div>
			</div>
		)
	}

	return (
		<div className='p-4 border-t border-gray-200 bg-white'>
			{/* Selected file ko'rsatish */}
			{selectedFile && (
				<div className='mb-3 p-2 bg-blue-50 rounded-lg flex items-center justify-between'>
					<div className='flex items-center gap-2'>
						{renderFileIcon()}
						<span className='text-sm text-blue-700'>{selectedFile.name}</span>
						<span className='text-xs text-blue-500'>
							({(selectedFile.size / 1024).toFixed(1)} KB)
						</span>
					</div>
					<button
						type='button'
						onClick={handleRemoveFile}
						className='text-red-500 hover:text-red-700'
						disabled={isUploading}
					>
						<svg
							className='w-4 h-4'
							fill='none'
							stroke='currentColor'
							viewBox='0 0 24 24'
						>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								strokeWidth={2}
								d='M6 18L18 6M6 6l12 12'
							/>
						</svg>
					</button>
				</div>
			)}

			<form onSubmit={handleSubmit} className='flex gap-3 items-end'>
				{/* File attachment button */}
				<div className='flex-shrink-0'>
					<input
						ref={fileInputRef}
						type='file'
						onChange={handleFileSelect}
						className='hidden'
						id='file-input'
						accept='image/*,video/*,.pdf,.doc,.docx,.txt'
					/>
					<label
						htmlFor='file-input'
						className={`flex items-center justify-center w-10 h-10 rounded-2xl bg-gray-100 hover:bg-gray-200 cursor-pointer transition-colors ${
							isUploading ? 'opacity-50 cursor-not-allowed' : ''
						}`}
					>
						{isUploading ? (
							<div className='animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600'></div>
						) : (
							<svg
								className='w-5 h-5 text-gray-600'
								fill='none'
								stroke='currentColor'
								viewBox='0 0 24 24'
							>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth={2}
									d='M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13'
								/>
							</svg>
						)}
					</label>
				</div>

				{/* Message input */}
				<div className='flex-1 border border-gray-300 rounded-2xl focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 transition-all'>
					<textarea
						ref={textareaRef}
						value={message}
						onChange={handleTextareaChange}
						onKeyPress={handleKeyPress}
						placeholder={
							selectedFile
								? 'Add a message (optional)...'
								: 'Type your message...'
						}
						rows={1}
						className='w-full px-4 py-3 resize-none border-none outline-none rounded-2xl text-gray-800 placeholder-gray-400 bg-transparent'
						style={{ minHeight: '48px', maxHeight: '120px' }}
						disabled={isUploading}
					/>
				</div>

				{/* Send button */}
				<button
					type='submit'
					disabled={
						(!message.trim() && !selectedFile) ||
						sendMessageMutation.isPending ||
						isUploading
					}
					className='bg-blue-500 text-white p-3 rounded-2xl hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center min-w-[48px]'
				>
					{sendMessageMutation.isPending || isUploading ? (
						<div className='animate-spin rounded-full h-4 w-4 border-b-2 border-white'></div>
					) : (
						<svg
							className='w-5 h-5'
							fill='none'
							stroke='currentColor'
							viewBox='0 0 24 24'
						>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								strokeWidth={2}
								d='M12 19l9 2-9-18-9 18 9-2zm0 0v-8'
							/>
						</svg>
					)}
				</button>
			</form>

			{sendMessageMutation.isError && (
				<div className='text-red-500 text-xs mt-2 text-center'>
					Failed to send message. Please try again.
				</div>
			)}
		</div>
	)
}

export default ChatInput
