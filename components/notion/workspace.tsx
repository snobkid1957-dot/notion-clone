'use client'

import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPageAction, updatePageBlocksAction, updatePageMetaAction } from '@/app/actions/pages'
import type { SessionUser } from '@/lib/auth'
import type { Block, NotionPage } from '@/lib/domain/page'
import { Sidebar } from './sidebar'
import { Topbar } from './topbar'
import { PageView } from './page-view'

type WorkspaceProps = {
  initialPages: NotionPage[]
  activePageId: string
  user: SessionUser
}

export function Workspace({ initialPages, activePageId, user }: WorkspaceProps) {
  const router = useRouter()
  const [pages, setPages] = useState(initialPages)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const scrollRef = useRef<HTMLDivElement>(null)
  const metaTimers = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map())
  const blockTimers = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map())

  useEffect(() => {
    setPages(initialPages)
  }, [initialPages])

  const activePage = pages.find((p) => p.id === activePageId) ?? pages[0]

  const openPage = (id: string) => {
    router.push(`/pages/${id}`)
    scrollRef.current?.scrollTo({ top: 0 })
  }

  const scheduleMetaSave = useCallback((pageId: string, patch: { title?: string }) => {
    const existing = metaTimers.current.get(pageId)
    if (existing) clearTimeout(existing)
    metaTimers.current.set(
      pageId,
      setTimeout(() => {
        void updatePageMetaAction(pageId, patch)
        metaTimers.current.delete(pageId)
      }, 800),
    )
  }, [])

  const scheduleBlocksSave = useCallback((pageId: string, blocks: Block[]) => {
    const existing = blockTimers.current.get(pageId)
    if (existing) clearTimeout(existing)
    blockTimers.current.set(
      pageId,
      setTimeout(() => {
        void updatePageBlocksAction(pageId, blocks)
        blockTimers.current.delete(pageId)
      }, 800),
    )
  }, [])

  const handleTitleChange = (pageId: string, title: string) => {
    setPages((prev) => prev.map((p) => (p.id === pageId ? { ...p, title } : p)))
    scheduleMetaSave(pageId, { title })
  }

  const handleBlocksChange = (pageId: string, blocks: Block[]) => {
    setPages((prev) => prev.map((p) => (p.id === pageId ? { ...p, blocks } : p)))
    scheduleBlocksSave(pageId, blocks)
  }

  const handleCreatePage = async (parentId?: string) => {
    const result = await createPageAction({ parentId: parentId ?? null })
    if (result.ok) {
      setPages((prev) => [...prev, result.page])
      router.push(`/pages/${result.page.id}`)
    }
  }

  if (!activePage) {
    return (
      <div className="flex h-dvh items-center justify-center text-muted-foreground">페이지가 없습니다.</div>
    )
  }

  const workspaceLabel = user.name?.trim() || user.email.split('@')[0]

  return (
    <div className="flex h-dvh overflow-hidden bg-background">
      {sidebarOpen && (
        <>
          <button
            aria-label="사이드바 닫기"
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-10 bg-foreground/20 md:hidden"
          />
          <div className="fixed inset-y-0 left-0 z-20 md:static">
            <Sidebar
              pages={pages}
              activeId={activePageId}
              workspaceLabel={workspaceLabel}
              onSelect={(id) => {
                openPage(id)
                if (window.innerWidth < 768) setSidebarOpen(false)
              }}
              onCollapse={() => setSidebarOpen(false)}
              onCreatePage={() => void handleCreatePage()}
            />
          </div>
        </>
      )}
      <main className="flex min-w-0 flex-1 flex-col">
        <Topbar
          pages={pages}
          page={activePage}
          sidebarOpen={sidebarOpen}
          onOpenSidebar={() => setSidebarOpen(true)}
          onSelect={openPage}
        />
        <div ref={scrollRef} className="flex-1 overflow-y-auto">
          <PageView
            key={activePage.id}
            page={activePage}
            pages={pages}
            onOpenPage={openPage}
            onTitleChange={(title) => handleTitleChange(activePage.id, title)}
            onBlocksChange={(blocks) => handleBlocksChange(activePage.id, blocks)}
          />
        </div>
      </main>
    </div>
  )
}