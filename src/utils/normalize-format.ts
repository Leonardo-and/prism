import { type FormatEnum, format as formatList } from 'sharp'

const DOT_REGEX = /^\./
const SUPPORTED_FORMATS = Object.keys(formatList)

export function normalizeFormat(input: string): keyof FormatEnum {
  const format = input.toLowerCase().replace(DOT_REGEX, '')

  const aliases: Record<string, string> = {
    jpg: 'jpeg',
  }

  const normalized = aliases[format] || format

  const isValidFormat = SUPPORTED_FORMATS.includes(normalized)

  if (!isValidFormat) {
    throw new Error(
      `Invalid format "${input}". Supported formats: ${SUPPORTED_FORMATS.join(', ')}`
    )
  }

  return normalized as keyof FormatEnum
}
