'use client'

import { useState } from 'react'
import { ArrowUpRight, Check, ChevronRight, FileText, GripVertical, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Block, NotionPage } from '@/lib/domain/page'

type BlockListProps = {
  blocks: Block[]
  pagesById: Map<string, NotionPage>
  onOpenPage: (id: string) => void
  onBlocksChange: (blocks: Block[]) => void
}

export function BlockList({ blocks, pagesById, onOpenPage, onBlocksChange }: BlockListProps) {
  let numberIndex = 0

  const patchBlock = (blockId: string, updater: (block: Block) => Block) => {
    onBlocksChange(blocks.map((b) => (b.id === blockId ? updater(b) : b)))
  }

  return (
    <div className="flex flex-col">
      {blocks.map((block) => {
        numberIndex = block.type === 'number' ? numberIndex + 1 : 0
        return (
          <BlockRow
            key={block.id}
            block={block}
            index={numberIndex}
            pagesById={pagesById}
            onOpenPage={onOpenPage}
            onPatch={(updater) => patchBlock(block.id, updater)}
          />
        )
      })}
      <div
        contentEditable
        suppressContentEditableWarning
        data-placeholder="입력하거나 '/'를 눌러 명령어 사용"
        className="mt-1 min-h-7 px-0.5 py-0.75 leading-relaxed outline-none"
      />
    </div>
  )
}

type BlockProps = {
  block: Block
  index: number
  pagesById: Map<string, NotionPage>
  onOpenPage: (id: string) => void
  onPatch: (updater: (block: Block) => Block) => void
}

export function BlockRow({ block, index, pagesById, onOpenPage, onPatch }: BlockProps) {
  return (
    <div className="group/block relative flex items-start md:-ml-12 md:pl-12">
      <div
        className={cn(
          'absolute left-0 hidden items-center md:flex opacity-0 transition-opacity group-hover/block:opacity-100',
          handleOffset(block.type),
        )}
      >
        <span className="flex size-6 items-center justify-center rounded text-faint hover:bg-hover" aria-hidden>
          <Plus className="size-4" />
        </span>
        <span className="flex h-6 w-4.5 cursor-grab items-center justify-center rounded text-faint hover:bg-hover" aria-hidden>
          <GripVertical className="size-4" />
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <BlockContent block={block} index={index} pagesById={pagesById} onOpenPage={onOpenPage} onPatch={onPatch} />
      </div>
    </div>
  )
}

function handleOffset(type: Block['type']) {
  if (type === 'h1') return 'top-6'
  if (type === 'h2') return 'top-5'
  if (type === 'h3') return 'top-3.5'
  return 'top-1'
}

function Editable({
  text,
  className,
  placeholder,
  onTextChange,
}: {
  text: string
  className?: string
  placeholder?: string
  onTextChange: (text: string) => void
}) {
  return (
    <div
      contentEditable
      suppressContentEditableWarning
      spellCheck={false}
      data-placeholder={placeholder ?? "입력하거나 '/'를 눌러 명령어 사용"}
      className={cn('min-w-0 flex-1 whitespace-pre-wrap break-words outline-none', className)}
      onInput={(e) => onTextChange(e.currentTarget.textContent ?? '')}
    >
      {text}
    </div>
  )
}

function BlockContent({ block, index, pagesById, onOpenPage, onPatch }: BlockProps) {
  const textPatch = (text: string) => {
    if ('text' in block) onPatch((b) => ({ ...b, text }) as Block)
  }

  switch (block.type) {
    case 'h1':
      return <Editable text={block.text} placeholder="제목 1" className="mt-8 mb-1 py-1 text-3xl font-semibold leading-tight" onTextChange={textPatch} />
    case 'h2':
      return <Editable text={block.text} placeholder="제목 2" className="mt-6 mb-px py-1 text-2xl font-semibold leading-tight" onTextChange={textPatch} />
    case 'h3':
      return <Editable text={block.text} placeholder="제목 3" className="mt-4 mb-px py-1 text-xl font-semibold leading-snug" onTextChange={textPatch} />
    case 'p':
      return <Editable text={block.text} className="my-px px-0.5 py-0.75 leading-relaxed" onTextChange={textPatch} />
    case 'quote':
      return (
        <div className="my-1 border-l-[3px] border-foreground px-3.5 py-0.5">
          <Editable text={block.text} className="text-lg leading-relaxed" onTextChange={textPatch} />
        </div>
      )
    case 'todo':
      return (
        <TodoBlock
          text={block.text}
          checked={block.checked}
          onToggle={(checked) => onPatch((b) => (b.type === 'todo' ? { ...b, checked } : b))}
          onTextChange={textPatch}
        />
      )
    case 'bullet':
      return (
        <div className="my-px flex items-start py-0.75 leading-relaxed">
          <span className="flex w-6 shrink-0 justify-center text-xl leading-6.5" aria-hidden>
            •
          </span>
          <Editable text={block.text} onTextChange={textPatch} />
        </div>
      )
    case 'number':
      return (
        <div className="my-px flex items-start py-0.75 leading-relaxed">
          <span className="w-6 shrink-0 text-center tabular-nums">{index}.</span>
          <Editable text={block.text} onTextChange={textPatch} />
        </div>
      )
    case 'toggle':
      return <ToggleBlock text={block.text} items={block.children} onTextChange={textPatch} />
    case 'callout':
      return (
        <div className="my-1 flex items-start gap-2 rounded-md bg-muted px-4 py-4 leading-relaxed">
          <span className="text-xl leading-6" aria-hidden>
            {block.icon}
          </span>
          <Editable text={block.text} onTextChange={textPatch} />
        </div>
      )
    case 'divider':
      return (
        <div className="py-2.5">
          <hr className="border-t border-input" />
        </div>
      )
    case 'code':
      return (
        <div className="my-1 rounded-md bg-muted">
          <div className="px-4 pt-3 text-xs text-muted-foreground">{block.lang}</div>
          <pre className="overflow-x-auto px-4 pt-2 pb-5 font-mono text-sm leading-relaxed">
            <code>{block.text}</code>
          </pre>
        </div>
      )
    case 'page': {
      const target = pagesById.get(block.pageId)
      if (!target) return null
      return (
        <button
          type="button"
          onClick={() => onOpenPage(target.id)}
          className="my-px flex w-full items-center gap-1.5 rounded-md px-0.5 py-0.75 text-left hover:bg-hover"
        >
          <span className="relative flex w-6 justify-center text-lg leading-none" aria-hidden>
            {target.icon || <FileText className="size-5 text-muted-foreground" />}
            <ArrowUpRight className="absolute -right-0.5 -bottom-1 size-2.5 rounded-sm bg-background text-muted-foreground" />
          </span>
          <span className="font-medium underline decoration-border decoration-1 underline-offset-4">{target.title}</span>
        </button>
      )
    }
    case 'table':
      return <TableBlock columns={block.columns} rows={block.rows} />
  }
}

function TodoBlock({
  text,
  checked,
  onToggle,
  onTextChange,
}: {
  text: string
  checked: boolean
  onToggle: (checked: boolean) => void
  onTextChange: (text: string) => void
}) {
  return (
    <div className="my-px flex items-start gap-1 py-0.75 leading-relaxed">
      <span className="flex h-6.5 w-6 shrink-0 items-center justify-center">
        <button
          type="button"
          role="checkbox"
          aria-checked={checked}
          aria-label={text}
          onClick={() => onToggle(!checked)}
          className={cn(
            'flex size-4 items-center justify-center rounded-[3px] border-[1.5px] transition-colors',
            checked ? 'border-primary bg-primary text-primary-foreground' : 'border-foreground/80 hover:bg-hover',
          )}
        >
          {checked && <Check className="size-3" strokeWidth={3} />}
        </button>
      </span>
      <Editable
        text={text}
        placeholder="할 일"
        onTextChange={onTextChange}
        className={cn(checked && 'text-muted-foreground line-through decoration-muted-foreground/60')}
      />
    </div>
  )
}

function ToggleBlock({
  text,
  items,
  onTextChange,
}: {
  text: string
  items: string[]
  onTextChange: (text: string) => void
}) {
  const [open, setOpen] = useState(false)
  return (
    <div className="my-px">
      <div className="flex items-start py-0.75 leading-relaxed">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? '토글 접기' : '토글 펼치기'}
          className="flex h-6.5 w-6 shrink-0 items-center justify-center rounded hover:bg-hover"
        >
          <ChevronRight className={cn('size-4 transition-transform', open && 'rotate-90')} fill="currentColor" />
        </button>
        <Editable text={text} placeholder="토글" onTextChange={onTextChange} />
      </div>
      {open && (
        <div className="pl-6">
          {items.map((item) => (
            <div key={item} className="py-0.75 leading-relaxed">
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

const statusStyles: Record<string, string> = {
  '진행 중': 'bg-[#d3e5ef] text-[#183347]',
  완료: 'bg-[#dbeddb] text-[#1c3829]',
  '시작 전': 'bg-muted text-foreground',
}

function TableBlock({ columns, rows }: { columns: string[]; rows: string[][] }) {
  return (
    <div className="my-3 overflow-x-auto">
      <div className="mb-1 flex items-center gap-1 border-b border-border pb-1.5 text-sm">
        <span className="flex items-center gap-1.5 border-b-2 border-foreground px-1 pb-1 font-medium">표</span>
        <span className="px-2 pb-1 text-muted-foreground">보드</span>
        <span className="px-2 pb-1 text-muted-foreground">타임라인</span>
      </div>
      <table className="w-full min-w-xl border-collapse text-sm">
        <thead>
          <tr className="text-left text-muted-foreground">
            {columns.map((col) => (
              <th key={col} className="border-y border-r border-border px-2 py-1.5 font-normal last:border-r-0">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="hover:bg-hover/50">
              {row.map((cell, i) => (
                <td key={i} className="border-b border-r border-border px-2 py-1.5 last:border-r-0">
                  {i === 0 ? (
                    <span className="flex items-center gap-1.5 font-medium">
                      <FileText className="size-4 text-muted-foreground" />
                      {cell}
                    </span>
                  ) : i === 1 ? (
                    <span className={cn('rounded-sm px-1.5 py-0.5 text-xs', statusStyles[cell])}>{cell}</span>
                  ) : (
                    cell
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <button
        type="button"
        className="flex w-full items-center gap-1.5 border-b border-border px-2 py-1.5 text-sm text-muted-foreground hover:bg-hover"
      >
        <Plus className="size-4" />새 항목
      </button>
    </div>
  )
}