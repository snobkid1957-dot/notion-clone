'use client'

import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'

export function GoogleLoginButton({ next }: { next?: string }) {
  const handleLogin = async () => {
    const supabase = createClient()
    const callback = new URL('/auth/callback', window.location.origin)
    if (next) callback.searchParams.set('next', next)

    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: callback.toString(),
      },
    })
  }

  return (
    <Button type="button" className="w-full" onClick={() => void handleLogin()}>
      Google로 계속하기
    </Button>
  )
}