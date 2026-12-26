import type { Block, NotionPage } from '@/lib/domain/page'
import { formatEditedAt } from '@/lib/domain/page'
import { createClient } from '@/lib/supabase/server'

type PageRow = {
  user_id: string
  id: string
  title: string
  icon: string
  cover: string | null
  parent_id: string | null
  favorite: boolean
  blocks: unknown
  updated_at: string
}

function toNotionPage(row: PageRow): NotionPage {
  return {
    id: row.id,
    title: row.title,
    icon: row.icon,
    cover: row.cover ?? undefined,
    parentId: row.parent_id ?? undefined,
    favorite: row.favorite,
    editedAt: formatEditedAt(new Date(row.updated_at)),
    blocks: row.blocks as Block[],
  }
}

export const pageRepository = {
  async findManyByUser(userId: string): Promise<NotionPage[]> {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('pages')
      .select('*')
      .eq('user_id', userId)
      .order('favorite', { ascending: false })
      .order('title', { ascending: true })

    if (error) throw error
    return (data as PageRow[]).map(toNotionPage)
  },

  async findByIdForUser(pageId: string, userId: string): Promise<NotionPage | null> {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('pages')
      .select('*')
      .eq('user_id', userId)
      .eq('id', pageId)
      .maybeSingle()

    if (error) throw error
    return data ? toNotionPage(data as PageRow) : null
  },

  async countChildren(userId: string, parentId: string): Promise<number> {
    const supabase = await createClient()
    const { count, error } = await supabase
      .from('pages')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('parent_id', parentId)

    if (error) throw error
    return count ?? 0
  },

  async create(data: {
    userId: string
    id: string
    title: string
    icon?: string
    parentId?: string | null
    blocks?: Block[]
  }): Promise<NotionPage> {
    const supabase = await createClient()
    const { data: row, error } = await supabase
      .from('pages')
      .insert({
        user_id: data.userId,
        id: data.id,
        title: data.title,
        icon: data.icon ?? '📄',
        parent_id: data.parentId ?? null,
        blocks: data.blocks ?? [{ id: `${data.id}-p1`, type: 'p', text: '' }],
      })
      .select('*')
      .single()

    if (error) throw error
    return toNotionPage(row as PageRow)
  },

  async updateMeta(
    userId: string,
    pageId: string,
    patch: { title?: string; icon?: string; cover?: string | null; favorite?: boolean },
  ): Promise<NotionPage | null> {
    const supabase = await createClient()
    const update: Record<string, unknown> = {}
    if (patch.title !== undefined) update.title = patch.title
    if (patch.icon !== undefined) update.icon = patch.icon
    if (patch.cover !== undefined) update.cover = patch.cover
    if (patch.favorite !== undefined) update.favorite = patch.favorite

    const { data, error } = await supabase
      .from('pages')
      .update(update)
      .eq('user_id', userId)
      .eq('id', pageId)
      .select('*')
      .maybeSingle()

    if (error) return null
    return data ? toNotionPage(data as PageRow) : null
  },

  async updateBlocks(userId: string, pageId: string, blocks: Block[]): Promise<NotionPage | null> {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('pages')
      .update({ blocks })
      .eq('user_id', userId)
      .eq('id', pageId)
      .select('*')
      .maybeSingle()

    if (error) return null
    return data ? toNotionPage(data as PageRow) : null
  },

  async delete(userId: string, pageId: string): Promise<boolean> {
    const supabase = await createClient()
    const { error } = await supabase.from('pages').delete().eq('user_id', userId).eq('id', pageId)
    return !error
  },
}