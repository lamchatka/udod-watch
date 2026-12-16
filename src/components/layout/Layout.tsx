import { PropsWithChildren } from 'react'
import { Header } from './header/Header'
import { Sidebar } from './sidebar/Sidebar'

export function Layout({ children }: PropsWithChildren) {
  return (
    <div>
      <Header />
      <div>
        <Sidebar />
        <main>{children}</main>
        <footer></footer>
      </div>
    </div>
  )
}
