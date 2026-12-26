import type { SupabaseClient } from '@supabase/supabase-js'
import { templatePages } from '@/lib/notion-data'

export async function ensureTemplatePagesForUser(supabase: SupabaseClient, userId: string) {
  const { count, error: countError } = await supabase
    .from('pages')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId)

  if (countError) throw countError
  if (count && count > 0) return

  const rows = templatePages.map((page) => ({
    user_id: userId,
    id: page.id,
    title: page.title,
    icon: page.icon,
    cover: page.cover ?? null,
    parent_id: page.parentId ?? null,
    favorite: page.favorite ?? false,
    blocks: page.blocks,
  }))

  const { error } = await supabase.from('pages').insert(rows)
  if (error) throw error
}