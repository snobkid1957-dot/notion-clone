import { notFound, redirect } from 'next/navigation'
import { Workspace } from '@/components/notion/workspace'
import { getSession } from '@/lib/auth'
import { PageServiceError, pageService } from '@/lib/services/page-service'

export default async function WorkspacePage({ params }: { params: Promise<{ pageId: string }> }) {
  const user = await getSession()
  if (!user) redirect('/login')

  const { pageId } = await params
  try {
    const [pages, page] = await Promise.all([
      pageService.listPages(user.id),
      pageService.getPage(pageId, user.id),
    ])
    return <Workspace initialPages={pages} activePageId={page.id} user={user} />
  } catch (e) {
    if (e instanceof PageServiceError && e.code === 'NOT_FOUND') notFound()
    throw e
  }
}