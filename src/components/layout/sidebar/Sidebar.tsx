import { menuData } from './menu.data'
import { SidebarMenuItem } from './SidebarMenuItem'

export function Sidebar() {
  return (
    <div>
      <nav>
        {menuData.map(item => (
          <div key={item.title}>
            <ul>
              {item.items.map(item => (
                <SidebarMenuItem item={item} />
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  )
}
