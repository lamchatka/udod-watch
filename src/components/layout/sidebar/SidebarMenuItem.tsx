'use client'

import { useIconHover } from '@animateicons/react'
import { IMenuItem } from './menu.data'
import Link from 'next/link'

export function SidebarMenuItem({ item }: { item: IMenuItem }) {
  const { ref, triggerProps } = useIconHover()

  return (
    <li key={item.link} {...triggerProps}>
      <Link href={item.link}>
        <item.icon ref={ref} />
        <span>{item.label}</span>
      </Link>
    </li>
  )
}
