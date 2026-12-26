import type { Locale } from '../lib/site.ts'
import type { Content } from './types.ts'
import { en } from './en.ts'
import { fr } from './fr.ts'

export const content: Record<Locale, Content> = { en, fr }
