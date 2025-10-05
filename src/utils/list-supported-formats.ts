import { format as formatList } from 'sharp'

export function listSupportedFormats() {
  console.log('Supported formats:')
  for (const formatName of Object.keys(formatList)) {
    console.log(` ${formatName}`)
  }
}
