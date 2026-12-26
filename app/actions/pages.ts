'use server'

import { revalidatePath } from 'next/cache'
import type { Block } from '@/lib/domain/page'
import { requireUser } from '@/lib/auth'
import { PageServiceError, pageService } from '@/lib/services/page-service'

function revalidatePage(pageId: string) {
  revalidatePath(`/pages/${pageId}`)
  revalidatePath('/pages/[pageId]', 'page')
}

export async function listPagesAction() {
  const user = await requireUser()
  return pageService.listPages(user.id)
}

export async function getPageAction(pageId: string) {
  const user = await requireUser()
  return pageService.getPage(pageId, user.id)
}

export async function createPageAction(input?: { title?: string; parentId?: string | null; icon?: string }) {
  const user = await requireUser()
  try {
    const page = await pageService.createPage(user.id, input ?? {})
    revalidatePath('/pages/[pageId]', 'page')
    return { ok: true as const, page }
  } catch (e) {
    if (e instanceof PageServiceError) return { ok: false as const, error: e.message }
    throw e
  }
}

export async function updatePageMetaAction(
  pageId: string,
  patch: { title?: string; icon?: string; cover?: string | null; favorite?: boolean },
) {
  const user = await requireUser()
  try {
    const page = await pageService.updateMeta(user.id, pageId, patch)
    revalidatePage(pageId)
    return { ok: true as const, page }
  } catch (e) {
    if (e instanceof PageServiceError) return { ok: false as const, error: e.message }
    throw e
  }
}

export async function updatePageBlocksAction(pageId: string, blocks: Block[]) {
  const user = await requireUser()
  try {
    const page = await pageService.updateBlocks(user.id, pageId, blocks)
    revalidatePage(pageId)
    return { ok: true as const, page }
  } catch (e) {
    if (e instanceof PageServiceError) return { ok: false as const, error: e.message }
    throw e
  }
}

export async function deletePageAction(pageId: string) {
  const user = await requireUser()
  try {
    await pageService.deletePage(user.id, pageId)
    revalidatePath('/pages/[pageId]', 'page')
    return { ok: true as const }
  } catch (e) {
    if (e instanceof PageServiceError) return { ok: false as const, error: e.message }
    throw e
  }
}