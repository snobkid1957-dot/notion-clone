'use client'

import { useState } from 'react'
import {
  ChevronDown,
  ChevronRight,
  ChevronsLeft,
  Ellipsis,
  House,
  Inbox,
  LayoutTemplate,
  LogOut,
  Plus,
  Search,
  Settings,
  Sparkles,
  SquarePen,
  Trash2,
} from 'lucide-react'
import { signOutAction } from '@/app/actions/auth'
import { getChildren, type NotionPage } from '@/lib/domain/page'
import { cn } from '@/lib/utils'

type SidebarProps = {
  pages: NotionPage[]
  activeId: string
  workspaceLabel: string
  onSelect: (id: string) => void
  onCollapse: () => void
  onCreatePage: () => void
}

export function Sidebar({ pages, activeId, workspaceLabel, onSelect, onCollapse, onCreatePage }: SidebarProps) {
  const favorites = pages.filter((p) => p.favorite)
  const roots = getChildren(pages)

  return (
    <aside className="group/sidebar flex h-full w-60 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sm text-sidebar-foreground">
      <div className="flex items-center gap-1 px-2 pt-2">
        <button className="flex min-w-0 flex-1 items-center gap-2 rounded-md px-2 py-1 hover:bg-hover">
          <span className="flex size-5 shrink-0 items-center justify-center rounded bg-secondary text-xs font-medium text-muted-foreground">
            {workspaceLabel.slice(0, 1)}
          </span>
          <span className="truncate font-medium text-foreground">{workspaceLabel}의 Notion</span>
          <ChevronDown className="size-3.5 shrink-0 text-muted-foreground" />
        </button>
        <button
          onClick={onCollapse}
          aria-label="사이드바 닫기"
          className="flex size-7 items-center justify-center rounded-md text-muted-foreground opacity-0 transition-opacity hover:bg-hover group-hover/sidebar:opacity-100"
        >
          <ChevronsLeft className="size-4" />
        </button>
        <button
          onClick={onCreatePage}
          aria-label="새 페이지"
          className="flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-hover"
        >
          <SquarePen className="size-4" />
        </button>
      </div>

      <nav className="flex flex-col gap-px px-2 py-2" aria-label="메인 메뉴">
        <NavItem icon={Search} label="검색" />
        <NavItem icon={Sparkles} label="Notion AI" />
        <NavItem icon={House} label="홈" />
        <NavItem icon={Inbox} label="수신함" />
      </nav>

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-2 pb-2">
        <Section title="즐겨찾기">
          {favorites.map((page) => (
            <PageItem
              key={`fav-${page.id}`}
              pages={pages}
              page={page}
              depth={0}
              activeId={activeId}
              onSelect={onSelect}
            />
          ))}
        </Section>
        <Section title="개인 페이지">
          {roots.map((page) => (
            <PageItem key={page.id} pages={pages} page={page} depth={0} activeId={activeId} onSelect={onSelect} />
          ))}
          <button
            type="button"
            onClick={onCreatePage}
            className="flex w-full items-center gap-2 rounded-md px-2 py-1 text-muted-foreground hover:bg-hover"
          >
            <Plus className="size-4" />
            <span>새 페이지 추가</span>
          </button>
        </Section>

        <div className="flex flex-col gap-px">
          <NavItem icon={Settings} label="설정" />
          <NavItem icon={LayoutTemplate} label="템플릿" />
          <NavItem icon={Trash2} label="휴지통" />
          <form action={signOutAction} className="contents">
            <button
              type="submit"
              className="flex w-full items-center gap-2 rounded-md px-2 py-1 text-left font-medium text-muted-foreground hover:bg-hover"
            >
              <LogOut className="size-4.5 shrink-0" strokeWidth={1.75} />
              <span className="truncate">로그아웃</span>
            </button>
          </form>
        </div>
      </div>
    </aside>
  )
}

function NavItem({ icon: Icon, label }: { icon: typeof Search; label: string }) {
  return (
    <button type="button" className="flex items-center gap-2 rounded-md px-2 py-1 text-left font-medium hover:bg-hover">
      <Icon className="size-4.5 shrink-0" strokeWidth={1.75} />
      <span className="truncate">{label}</span>
    </button>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true)
  return (
    <div className="flex flex-col gap-px">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="group/section flex items-center justify-between rounded-md px-2 py-1 text-xs font-medium text-muted-foreground hover:bg-hover"
      >
        <span>{title}</span>
        <Plus className="size-3.5 opacity-0 group-hover/section:opacity-100" aria-hidden />
      </button>
      {open && children}
    </div>
  )
}

function PageItem({
  pages,
  page,
  depth,
  activeId,
  onSelect,
}: {
  pages: NotionPage[]
  page: NotionPage
  depth: number
  activeId: string
  onSelect: (id: string) => void
}) {
  const children = getChildren(pages, page.id)
  const [expanded, setExpanded] = useState(depth === 0 && children.some((c) => c.id === activeId))
  const isActive = page.id === activeId

  return (
    <>
      <div
        className={cn(
          'group/item flex h-7.5 items-center gap-1 rounded-md pr-1 hover:bg-hover',
          isActive && 'bg-hover font-medium text-foreground',
        )}
        style={{ paddingLeft: 8 + depth * 12 }}
      >
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-label={expanded ? '접기' : '펼치기'}
          aria-expanded={expanded}
          className="relative flex size-5.5 shrink-0 items-center justify-center rounded hover:bg-hover"
        >
          <span className="text-base leading-none group-hover/item:opacity-0" aria-hidden>
            {page.icon}
          </span>
          <ChevronRight
            className={cn(
              'absolute size-4 text-muted-foreground opacity-0 transition-transform group-hover/item:opacity-100',
              expanded && 'rotate-90',
            )}
          />
        </button>
        <button type="button" onClick={() => onSelect(page.id)} className="min-w-0 flex-1 truncate py-1 pl-1 text-left">
          {page.title}
        </button>
        <span className="flex items-center opacity-0 group-hover/item:opacity-100">
          <span className="flex size-5.5 items-center justify-center rounded text-muted-foreground hover:bg-hover">
            <Ellipsis className="size-4" />
          </span>
        </span>
      </div>
      {expanded &&
        (children.length > 0 ? (
          children.map((child) => (
            <PageItem
              key={child.id}
              pages={pages}
              page={child}
              depth={depth + 1}
              activeId={activeId}
              onSelect={onSelect}
            />
          ))
        ) : (
          <p className="py-1 text-muted-foreground" style={{ paddingLeft: 8 + (depth + 1) * 12 + 26 }}>
            하위 페이지 없음
          </p>
        ))}
    </>
  )
}