'use client'

/**
 * Renders nothing. An "undo" toast outlives the page that made it, and a Server Action can only run on a page that
 * bundles it (otherwise Next forwards it to /admin/..., which the admin host rewrite turns into a 404). The panel
 * layout passes the undo actions here so that every admin page bundles them.
 */
export function BundleActions({ actions }: { actions: ((...args: never[]) => Promise<unknown>)[] }) {
  void actions
  return null
}
