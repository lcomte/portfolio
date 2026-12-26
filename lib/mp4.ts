import { readFileSync } from 'node:fs'
import { join } from 'node:path'

/** Durée d'un MP4 en secondes, lue dans son en-tête « mvhd ». */
export function videoDuration(publicPath: string): number | undefined {
  const file = readFileSync(join(process.cwd(), 'public', publicPath))
  const at = file.indexOf('mvhd')
  if (at < 0) return undefined
  const wide = file[at + 4] === 1
  const scale = file.readUInt32BE(at + (wide ? 24 : 16))
  const length = wide ? Number(file.readBigUInt64BE(at + 28)) : file.readUInt32BE(at + 20)
  return scale ? length / scale : undefined
}
