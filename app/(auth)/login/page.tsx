import { AuthShell } from '@/components/auth/auth-shell'
import { GoogleLoginButton } from './google-login-button'

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>
}) {
  const { next, error } = await searchParams

  return (
    <AuthShell title="로그인">
      <div className="space-y-4 rounded-lg border border-border bg-card p-6 shadow-sm">
        {error ? (
          <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive" role="alert">
            로그인에 실패했습니다. 다시 시도해 주세요.
          </p>
        ) : null}
        <p className="text-center text-sm text-muted-foreground">Google 계정으로 워크스페이스에 접속합니다.</p>
        <GoogleLoginButton next={next} />
      </div>
    </AuthShell>
  )
}