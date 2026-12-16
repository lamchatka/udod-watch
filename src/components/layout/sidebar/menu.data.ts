import {
  AtSignIcon,
  GraduationCapIcon,
  ClapperboardIcon,
  CrownIcon,
  FlameIcon,
  GlobeIcon,
  CastIcon,
  MicVocalIcon,
  MonitorPlayIcon,
  NotebookPenIcon,
  MessageCircleIcon,
  ServerIcon,
  TelescopeIcon,
  TrophyIcon,
  WandSparklesIcon,
  ZapIcon
} from '@animateicons/react/lucide'
import { PAGES } from '@/config/pages.config'
import type { IAnimatedIcon } from '@/types/animated-icons.types'
import { isExternal } from 'util/types'

export interface IMenuItem {
  icon: IAnimatedIcon
  label: string
  link: string
  isExternal?: boolean
}

interface IMenuSection {
  title: string
  items: IMenuItem[]
}

export const menuData: IMenuSection[] = [
  {
    title: 'Библиотека',
    items: [
      {
        icon: FlameIcon,
        label: 'Новинки',
        link: PAGES.NEW_RELEASES
      },
      {
        icon: ClapperboardIcon,
        label: 'Фильмы',
        link: PAGES.MOVIES
      },
      {
        icon: MonitorPlayIcon,
        label: 'Сериалы',
        link: PAGES.SERIES
      },
      {
        icon: WandSparklesIcon,
        label: 'Аниме',
        link: PAGES.ANIME
      },
      {
        icon: MicVocalIcon,
        label: 'Концерты',
        link: PAGES.CONCERTS
      },
      {
        icon: TelescopeIcon,
        label: 'Докуфильмы',
        link: PAGES.DOCUMENTARIES
      },
      {
        icon: GlobeIcon,
        label: 'Докусериал',
        link: PAGES.DOCUSERIES
      },
      {
        icon: CastIcon,
        label: 'ТВ Шоу',
        link: PAGES.TV_SHOWS
      }
    ]
  },
  {
    title: 'Остальное',
    items: [
      {
        icon: TrophyIcon,
        label: 'Награды',
        link: PAGES.AWARDS
      },
      {
        icon: NotebookPenIcon,
        label: 'Киноблог',
        link: PAGES.BLOG
      },
      {
        icon: GraduationCapIcon,
        label: 'Инструкции',
        link: PAGES.GUIDES
      },
      {
        icon: CrownIcon,
        label: 'Купить Pro',
        link: PAGES.PRO
      }
    ]
  },
  {
    title: 'Контакты',
    items: [
      {
        icon: AtSignIcon,
        label: 'Почта',
        link: PAGES.MAIL,
        isExternal: true
      },
      {
        icon: MessageCircleIcon,
        label: 'Telegram',
        link: PAGES.TELEGRAM,
        isExternal: true
      },
      {
        icon: ZapIcon,
        label: 'Спидтест',
        link: PAGES.SPEEDTEST
      },
      {
        icon: ServerIcon,
        label: 'Статус сайта',
        link: PAGES.STATUS
      }
    ]
  }
]
