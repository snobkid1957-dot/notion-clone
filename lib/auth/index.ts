import { createClient } from '@/lib/supabase/server'
import type { SessionUser } from './types'

export type { SessionUser } from './types'

export async function getSession(): Promise<SessionUser | null> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const meta = user.user_metadata as { full_name?: string; name?: string } | undefined
  return {
    id: user.id,
    email: user.email ?? '',
    name: meta?.full_name ?? meta?.name ?? null,
  }
}

export async function requireUser(): Promise<SessionUser> {
  const session = await getSession()
  if (!session) throw new Error('UNAUTHORIZED')
  return session
}