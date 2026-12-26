export type Block =
  | { id: string; type: 'h1' | 'h2' | 'h3' | 'p' | 'quote'; text: string }
  | { id: string; type: 'todo'; text: string; checked: boolean }
  | { id: string; type: 'bullet' | 'number'; text: string }
  | { id: string; type: 'toggle'; text: string; children: string[] }
  | { id: string; type: 'callout'; icon: string; text: string }
  | { id: string; type: 'divider' }
  | { id: string; type: 'code'; lang: string; text: string }
  | { id: string; type: 'page'; pageId: string }
  | { id: string; type: 'table'; columns: string[]; rows: string[][] }

export type NotionPage = {
  id: string
  title: string
  icon: string
  cover?: string
  parentId?: string
  favorite?: boolean
  editedAt: string
  blocks: Block[]
}

export function formatEditedAt(date: Date): string {
  const now = Date.now()
  const diff = now - date.getTime()
  const minutes = Math.floor(diff / 60_000)
  if (minutes < 1) return '방금 전'
  if (minutes < 60) return `${minutes}분 전`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}시간 전`
  const days = Math.floor(hours / 24)
  if (days < 7) return `${days}일 전`
  return date.toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' })
}

export function getChildren(pages: NotionPage[], parentId?: string) {
  return pages.filter((p) => (p.parentId ?? undefined) === (parentId ?? undefined))
}

export function getBreadcrumbs(pages: NotionPage[], id: string): NotionPage[] {
  const byId = new Map(pages.map((p) => [p.id, p]))
  const trail: NotionPage[] = []
  let current = byId.get(id)
  while (current) {
    trail.unshift(current)
    current = current.parentId ? byId.get(current.parentId) : undefined
  }
  return trail
}