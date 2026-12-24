import { notFound } from 'next/navigation'

/** Without a single root layout, unknown URLs need a route to keep the site around the 404. */
export default function MissingPage() {
  notFound()
}
