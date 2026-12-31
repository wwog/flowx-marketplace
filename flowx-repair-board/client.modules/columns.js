import { element, button, stages } from './ui.js'
import { columnFor, groupCards, dropAction } from './activity.js'

// 视图筛选、卡片密度和折叠只保存为窗口偏好，重新打开时不会重放任何业务动作。
export function laneView(content, storage, detail) {
  const compact = new Set(['submitted'])
  const folded = new Set()
  let dragging
  const changed = new Set()
  async function restore() {
    const saved = await storage.get('layout').catch(() => undefined)
    for (const [key, value] of Object.entries(saved || {})) {
      if (!Object.hasOwn(stages, key) || changed.has(key)) continue
      if (value?.folded) folded.add(key)
      if (value?.compact) compact.add(key)
      else compact.delete(key)
    }
  }
  function toggle(id, set) {
    changed.add(id)
    if (set.has(id)) set.delete(id)
    else set.add(id)
    const state = Object.fromEntries(Object.keys(stages).map(key => [key, {
      compact: compact.has(key), folded: folded.has(key),
    }]))
    void storage.set('layout', state).catch(() => {})
  }
  function clear() {
    dragging = null
    for (const col of content.children) delete col.dataset.drop
  }

  function draw(items, view, filter, by, card, render) {
    const scroll = new Map([...content.children].map(col => [col.dataset.stage, col.scrollTop]))
    const listScroll = content.classList.contains('fx-repair-list') ? content.scrollTop : 0
    const horizontal = content.scrollLeft
    content.replaceChildren()
    content.className = view === 'board' ? 'fx-repair-board' : 'fx-repair-list'
    function groups(parent, values, tight) {
      for (const [name, group] of groupCards(values, by)) {
        if (name) {
          const label = element('div', 'fx-repair-group', name)
          label.append(element('small', '', group.length))
          parent.append(label)
        }
        const fragment = document.createDocumentFragment()
        for (const item of group) {
          const tile = card(item, tight)
          if (view === 'board' && Object.keys(stages).some(id => dropAction(item, id))) {
            tile.draggable = true
            tile.ondragstart = event => {
              if (event.target.closest('input,label')) return event.preventDefault()
              dragging = item
              event.dataTransfer.effectAllowed = 'move'
              event.dataTransfer.setData('text/plain', item.id)
              for (const col of content.children) if (dropAction(item, col.dataset.stage)) col.dataset.drop = 'allowed'
            }
            tile.ondragend = clear
          }
          fragment.append(tile)
        }
        parent.append(fragment)
      }
    }
    if (view === 'list') {
      groups(content, items, true)
      content.scrollTop = listScroll
      return
    }
    for (const [id, [label, tone]] of Object.entries(stages)) {
      if (filter && id !== filter) continue
      const column = element('section', 'fx-repair-column')
      column.dataset.stage = id
      column.style.setProperty('--stage', 'var(--fx-' + tone + ')')
      const group = items.filter(item => columnFor(item) === id)
      const collapsed = !filter && folded.has(id)
      const tight = compact.has(id)
      const heading = element('h2')
      const fold = button(label, () => { toggle(id, folded); render() })
      fold.setAttribute('aria-expanded', String(!collapsed))
      fold.disabled = !!filter
      const density = button(tight ? '展开' : '紧凑', () => { toggle(id, compact); render() }, 'fx-btn-ghost')
      density.setAttribute('aria-label', label + ' · 切换卡片密度')
      density.setAttribute('aria-pressed', String(tight))
      heading.append(fold, element('small', '', group.length))
      column.append(heading)
      content.append(column)
      if (collapsed) { column.classList.add('fx-repair-folded'); continue }
      heading.append(density)
      column.ondragover = event => {
        if (dragging && dropAction(dragging, id)) {
          event.preventDefault()
          event.dataTransfer.dropEffect = 'move'
        }
      }
      column.ondrop = event => {
        event.preventDefault()
        const item = dragging
        clear()
        const move = item && dropAction(item, id)
        if (move) detail(item, move)
      }
      groups(column, group, tight)
      if (!group.length) column.append(element('div', 'fx-repair-empty', '暂无工单'))
      column.scrollTop = scroll.get(id) || 0
    }
    content.scrollLeft = horizontal
  }
  return { draw, restore, dragging: () => !!dragging }
}
