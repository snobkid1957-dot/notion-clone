import { ChevronsRight, Ellipsis, Lock, MessageSquare, Star } from 'lucide-react'
import { getBreadcrumbs, type NotionPage } from '@/lib/domain/page'

type TopbarProps = {
  pages: NotionPage[]
  page: NotionPage
  sidebarOpen: boolean
  onOpenSidebar: () => void
  onSelect: (id: string) => void
}

export function Topbar({ pages, page, sidebarOpen, onOpenSidebar, onSelect }: TopbarProps) {
  const crumbs = getBreadcrumbs(pages, page.id)

  return (
    <header className="flex h-11 shrink-0 items-center justify-between gap-2 bg-background px-3 text-sm">
      <div className="flex min-w-0 items-center gap-1">
        {!sidebarOpen && (
          <button
            type="button"
            onClick={onOpenSidebar}
            aria-label="사이드바 열기"
            className="flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-hover"
          >
            <ChevronsRight className="size-4.5" />
          </button>
        )}
        <nav aria-label="경로" className="flex min-w-0 items-center">
          {crumbs.map((crumb, i) => (
            <span key={crumb.id} className="flex min-w-0 items-center">
              {i > 0 && <span className="px-0.5 text-faint">/</span>}
              <button
                type="button"
                onClick={() => onSelect(crumb.id)}
                className="flex min-w-0 items-center gap-1.5 rounded-md px-1.5 py-0.5 hover:bg-hover"
              >
                <span aria-hidden>{crumb.icon}</span>
                <span className="truncate">{crumb.title}</span>
              </button>
            </span>
          ))}
          <span className="ml-1 hidden items-center gap-1 text-muted-foreground sm:flex">
            <Lock className="size-3" />
            <span className="text-xs">비공개</span>
          </span>
        </nav>
      </div>

      <div className="flex shrink-0 items-center gap-0.5 text-muted-foreground">
        <span className="mr-2 hidden text-xs md:inline">{page.editedAt} 편집</span>
        <button type="button" className="rounded-md px-2 py-1 text-foreground hover:bg-hover">
          공유
        </button>
        <IconButton label="댓글">
          <MessageSquare className="size-4.5" />
        </IconButton>
        <IconButton label="즐겨찾기">
          <Star className="size-4.5" />
        </IconButton>
        <IconButton label="더보기">
          <Ellipsis className="size-4.5" />
        </IconButton>
      </div>
    </header>
  )
}

function IconButton({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex size-7 items-center justify-center rounded-md hover:bg-hover"
    >
      {children}
    </button>
  )
}