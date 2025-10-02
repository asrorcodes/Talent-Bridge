
// components/MessageItem.tsx
import React from 'react'
import Image from 'next/image'
import messageAvatar from '@/assets/icons/message-avatar.png'

interface MessageItemProps {
  id: number
  title: string
  time: string
  description: string
  isActive: boolean
  onClick: () => void
  profilePhotoUrl?: string | null
  unreadCount?: number | null
}

const MessageItem: React.FC<MessageItemProps> = ({
  id,
  title,
  time,
  description,
  isActive,
  onClick,
  profilePhotoUrl,
  unreadCount,
}) => {
  return (
    <li
      onClick={onClick}
      className={`cursor-pointer flex items-start gap-3 px-4 py-5 border-t border-[#E2E6F5] transition-colors ${
        isActive 
          ? 'bg-[#F4F6FC] border-l-4 border-l-[#07B012]' 
          : 'bg-white hover:bg-[#F8F9FC]'
      }`}
    >
      <div className='relative flex-shrink-0'>
        {profilePhotoUrl ? (
          <Image
            src={profilePhotoUrl}
            alt='User avatar'
            width={48}
            height={48}
            className='rounded-full object-cover'
          />
        ) : (
          <Image
            src={messageAvatar}
            alt='User avatar'
            width={48}
            height={48}
            className='rounded-full'
          />
        )}
        {unreadCount && unreadCount > 0 && (
          <div className='absolute -top-1 -right-1 bg-[#07B012] text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-semibold'>
            {unreadCount > 9 ? '9+' : unreadCount}
          </div>
        )}
      </div>
      <div className='w-full min-w-0'>
        <div className='flex justify-between items-center mb-1'>
          <p className='font-semibold text-[16px] leading-[24px] tracking-[-0.01em] text-[#282F3D] truncate'>
            {title}
          </p>
          <span className='text-[14px] text-[#697696] font-normal flex-shrink-0 ml-2'>
            {time}
          </span>
        </div>
        <p className={`font-normal text-[14px] leading-[20px] tracking-[-0.01em] truncate ${
          unreadCount && unreadCount > 0 
            ? 'text-[#07B012] font-semibold' 
            : 'text-[#364057]'
        }`}>
          {description}
        </p>
      </div>
    </li>
  )
}

export default MessageItem
