import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: { canonical: '/' }
}

export default function Home() {
  return (
    <main className='mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-8 px-6 py-20'>
      <p className='text-sm font-semibold uppercase tracking-[0.2em] text-violet-600'>
        Udod Watch
      </p>
      <div className='flex max-w-3xl flex-col gap-5'>
        <h1 className='text-5xl font-semibold tracking-tight text-zinc-950 sm:text-6xl'>
          Ваш следующий любимый фильм начинается здесь
        </h1>
        <p className='max-w-2xl text-lg leading-8 text-zinc-600'>
          Онлайн-кинотеатр Udod Watch — место для больших историй, новых
          открытий и вечеров с хорошим кино.
        </p>
      </div>
      <a
        className='w-fit rounded-full bg-violet-600 px-6 py-3 font-medium text-white transition-colors hover:bg-violet-700'
        href='/film/primer-filma'
      >
        Открыть страницу фильма
      </a>
    </main>
  )
}
