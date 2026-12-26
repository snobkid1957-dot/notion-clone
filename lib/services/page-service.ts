import type { Block } from '@/lib/domain/page'
import { pageRepository } from '@/lib/repositories/page-repository'

export class PageServiceError extends Error {
  constructor(
    message: string,
    readonly code: 'NOT_FOUND' | 'FORBIDDEN' | 'HAS_CHILDREN' | 'INVALID_PARENT',
  ) {
    super(message)
    this.name = 'PageServiceError'
  }
}

export const pageService = {
  listPages(userId: string) {
    return pageRepository.findManyByUser(userId)
  },

  async getPage(pageId: string, userId: string) {
    const page = await pageRepository.findByIdForUser(pageId, userId)
    if (!page) throw new PageServiceError('페이지를 찾을 수 없습니다.', 'NOT_FOUND')
    return page
  },

  async createPage(
    userId: string,
    input: { title?: string; parentId?: string | null; icon?: string },
  ) {
    if (input.parentId) {
      const parent = await pageRepository.findByIdForUser(input.parentId, userId)
      if (!parent) throw new PageServiceError('상위 페이지가 없습니다.', 'INVALID_PARENT')
    }
    const id = `page-${crypto.randomUUID()}`
    return pageRepository.create({
      userId,
      id,
      title: input.title?.trim() || '새 페이지',
      icon: input.icon,
      parentId: input.parentId ?? null,
    })
  },

  async updateMeta(
    userId: string,
    pageId: string,
    patch: { title?: string; icon?: string; cover?: string | null; favorite?: boolean },
  ) {
    await pageService.getPage(pageId, userId)
    const updated = await pageRepository.updateMeta(userId, pageId, patch)
    if (!updated) throw new PageServiceError('페이지를 찾을 수 없습니다.', 'NOT_FOUND')
    return updated
  },

  async updateBlocks(userId: string, pageId: string, blocks: Block[]) {
    await pageService.getPage(pageId, userId)
    const updated = await pageRepository.updateBlocks(userId, pageId, blocks)
    if (!updated) throw new PageServiceError('페이지를 찾을 수 없습니다.', 'NOT_FOUND')
    return updated
  },

  async deletePage(userId: string, pageId: string) {
    await pageService.getPage(pageId, userId)
    const children = await pageRepository.countChildren(userId, pageId)
    if (children > 0) {
      throw new PageServiceError('하위 페이지가 있어 삭제할 수 없습니다.', 'HAS_CHILDREN')
    }
    const ok = await pageRepository.delete(userId, pageId)
    if (!ok) throw new PageServiceError('페이지를 찾을 수 없습니다.', 'NOT_FOUND')
  },
}