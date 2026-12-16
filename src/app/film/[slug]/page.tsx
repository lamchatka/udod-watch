import type { Metadata } from 'next'

type FilmPageProps = {
  params: Promise<{ slug: string }>
}

function formatFilmTitle(slug: string) {
  return decodeURIComponent(slug)
    .replace(/[-_]+/g, ' ')
    .replace(/\b\p{L}/gu, letter => letter.toLocaleUpperCase('ru-RU'))
}

export async function generateMetadata({
  params
}: FilmPageProps): Promise<Metadata> {
  const { slug } = await params
  const title = formatFilmTitle(slug)
  const description = `Описание фильма «${title}»: сюжет, жанр и подробности просмотра в онлайн-кинотеатре Udod Watch.`
  const path = `/film/${encodeURIComponent(slug)}`

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'video.movie',
      title: `${title} — смотреть фильм онлайн`,
      description,
      url: path,
      siteName: 'Udod Watch',
      locale: 'ru_RU'
    },
    twitter: {
      card: 'summary',
      title: `${title} — смотреть фильм онлайн`,
      description
    }
  }
}

export default async function FilmPage({ params }: FilmPageProps) {
  const { slug } = await params
  const title = formatFilmTitle(slug)

  return (
    <main className='mx-auto flex w-full max-w-5xl flex-1 flex-col gap-4 px-6 py-16'>
      <a className='text-sm text-zinc-500 hover:text-zinc-900' href='/'>
        ← Udod Watch
      </a>
      <h1 className='text-4xl font-semibold tracking-tight'>{title}</h1>
      <p className='max-w-2xl text-lg leading-8 text-zinc-600'>
        Страница фильма в онлайн-кинотеатре Udod Watch. Здесь появятся описание,
        жанр, год выпуска и информация о просмотре.
      </p>
    </main>
  )
}
