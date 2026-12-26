'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Image as ImageIcon, MessageSquare, Smile } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Block, NotionPage } from '@/lib/domain/page'
import { BlockList } from './blocks'

type PageViewProps = {
  page: NotionPage
  pages: NotionPage[]
  onOpenPage: (id: string) => void
  onTitleChange: (title: string) => void
  onBlocksChange: (blocks: Block[]) => void
}

export function PageView({ page, pages, onOpenPage, onTitleChange, onBlocksChange }: PageViewProps) {
  const [title, setTitle] = useState(page.title)
  const [blocks, setBlocks] = useState(page.blocks)

  useEffect(() => {
    setTitle(page.title)
    setBlocks(page.blocks)
  }, [page.id, page.title, page.blocks])

  const pagesById = new Map(pages.map((p) => [p.id, p]))

  return (
    <article className="pb-40">
      {page.cover && (
        <div className="group/cover relative h-[30vh] max-h-70 w-full">
          <Image src={page.cover} alt="" fill priority className="object-cover" sizes="100vw" />
          <div className="absolute right-4 bottom-3 hidden gap-px overflow-hidden rounded-md bg-background/90 text-xs text-muted-foreground opacity-0 transition-opacity group-hover/cover:opacity-100 sm:flex">
            <button type="button" className="px-2 py-1 hover:bg-hover">
              커버 변경
            </button>
            <button type="button" className="px-2 py-1 hover:bg-hover">
              위치 변경
            </button>
          </div>
        </div>
      )}

      <div className="mx-auto w-full max-w-[708px] px-6 sm:px-12 md:px-0">
        <div className={cn('group/header', page.cover ? '-mt-10' : 'pt-20')}>
          <button
            type="button"
            className="relative flex size-20 items-center justify-center rounded-md text-7xl leading-none hover:bg-hover"
            aria-label="아이콘 변경"
          >
            {page.icon}
          </button>
          <div className="flex h-8 items-center gap-1 pt-2 text-sm text-faint opacity-0 transition-opacity group-hover/header:opacity-100">
            {!page.cover && (
              <button type="button" className="flex items-center gap-1.5 rounded-md px-1.5 py-1 hover:bg-hover">
                <ImageIcon className="size-4" />
                커버 추가
              </button>
            )}
            <button type="button" className="flex items-center gap-1.5 rounded-md px-1.5 py-1 hover:bg-hover">
              <Smile className="size-4" />
              아이콘 변경
            </button>
            <button type="button" className="flex items-center gap-1.5 rounded-md px-1.5 py-1 hover:bg-hover">
              <MessageSquare className="size-4" />
              댓글 추가
            </button>
          </div>
          <h1
            contentEditable
            suppressContentEditableWarning
            spellCheck={false}
            data-placeholder="새 페이지"
            className="pt-1 pb-3 text-[40px] leading-tight font-bold text-balance outline-none"
            onInput={(e) => {
              const next = e.currentTarget.textContent ?? ''
              setTitle(next)
              onTitleChange(next)
            }}
          >
            {title}
          </h1>
        </div>

        <BlockList
          blocks={blocks}
          pagesById={pagesById}
          onOpenPage={onOpenPage}
          onBlocksChange={(next) => {
            setBlocks(next)
            onBlocksChange(next)
          }}
        />
      </div>
    </article>
  )
}