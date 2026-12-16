'use client'

import { useDebounce } from '@/components/hooks/useDebounce'
import Image from 'next/image'
import Link from 'next/link'

import { useQueryState } from 'nuqs'

export function Header() {
  // Автоматическое подставление search params в URL. Минус - нужна задержка при отправке запроса на сервер
  const [searchTerm, setSearchTerm] = useQueryState('q', { defaultValue: '' })

  // Кастомный хук для задержки перед отправкой запроса на сервер
  const debouncedSearchTerm = useDebounce(searchTerm)

  console.log(debouncedSearchTerm)

  return (
    <header>
      <div>
        <Link href='/'>
          <Image
            src='/udod-watch.svg'
            alt='Udod Watch'
            width={100}
            height={24}
            priority
          />
        </Link>
        {/* TODO: custom input  */}
        <input
          placeholder='Названия или имя'
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>
      <div>
        <div>0 дн.</div>
        <Image src='/anonymous-avatar.svg' width={30} height={30} alt='' />
      </div>
    </header>
  )
}
