import { CNavItem, CNavGroup } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import * as icons from '@coreui/icons'

export const buildMenuTree = (menus) => {
  const map = new Map()
  const roots = []

  // Bước 1: tạo map
  menus.forEach((item) => {
    map.set(item.id, {
      name: item.name,
      url: item.path,
      icon: item.icon || null,
      parentId: item.parentId,
      children: [],
    })
  })

  // Bước 2: build tree
  menus.forEach((item) => {
    const node = map.get(item.id)
    if (item.parentId) {
      map.get(item.parentId)?.children.push(node)
    } else {
      roots.push(node)
    }
  })

  // Bước 3: build full path + convert sang CoreUI
  const buildWithPrefix = (nodes, parentPath = '') => {
    return nodes.map((n) => {
      const fullUrl = parentPath ? `${parentPath}/${n.url.replace(/^\//, '')}` : n.url

      const children = n.children.length ? buildWithPrefix(n.children, fullUrl) : null

      // 👉 convert sang CoreUI format
      if (children) {
        return {
          component: CNavGroup,
          name: n.name,
          icon: n.icon,
          items: children,
        }
      }

      return {
        component: CNavItem,
        name: n.name,
        to: fullUrl,
        icon: n.icon,
      }
    })
  }

  return buildWithPrefix(roots)
}
