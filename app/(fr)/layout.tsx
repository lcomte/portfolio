import type { ReactNode } from 'react'
import { Shell } from '@/components/shell'
import '../styles/base.css'

export default function Layout({ children }: { children: ReactNode }) {
  return <Shell locale="fr">{children}</Shell>
}
