import { notFound } from 'next/navigation'

// Unknown admin addresses show the admin's own "page not found" inside the panel, not the global one.
export default function UnknownAdminPage() {
  notFound()
}
