import { extname, resolve } from 'node:path'
import { defineCommand } from 'citty'
import handleCliError from 'handle-cli-error'
import { convertImage } from './lib/convert-image'
import { listSupportedFormats } from './utils/list-supported-formats'
import { normalizeFormat } from './utils/normalize-format'

export const main = defineCommand({
  meta: {
    name: 'prism',
    description: 'A simple image converter CLI',
    version: '1.0.0',
  },
  args: {
    input: {
      type: 'positional',
      required: true,
      description: 'Input image file',
    },
    output: {
      type: 'positional',
      required: false,
      description: 'Output image file',
    },
    format: {
      type: 'string',
      required: false,
      alias: 'f',
      description: 'Output format (e.g., jpeg, png, webp)',
    },
    formats: {
      type: 'boolean',
      required: false,
      description: 'List all supported formats',
    },
  },
  async run({ args }) {
    try {
      if (args.formats) {
        listSupportedFormats()
        return
      }

      const { format, input, output } = args

      if (!(output || format)) {
        throw new Error(
          'Specify output format using --format or provide output path with extension'
        )
      }

      const outputExt = extname(output).replace('.', '')

      if (format && outputExt && outputExt !== format) {
        throw new Error(
          `Format mismatch: --format ${format} but output has .${outputExt} extension`
        )
      }

      const targetFormat = normalizeFormat(format || outputExt)
      const outputPath = input.replace(extname(input), `.${targetFormat}`)

      console.log(`Converting: ${resolve(input)}`)
      console.log(`Format: ${targetFormat}`)
      console.log(`Output: ${resolve(outputPath)}`)

      await convertImage(input, outputPath, targetFormat)

      console.log('✓ Conversion complete!')
    } catch (error) {
      handleCliError(error, { stack: false })
    }
  },
})
