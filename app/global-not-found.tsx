import SiteLayout from './(site)/layout'
import NotFound from './(site)/not-found'

export { metadata } from './(site)/layout'

export default function GlobalNotFound() {
  return (
    <SiteLayout>
      <NotFound />
    </SiteLayout>
  )
}
