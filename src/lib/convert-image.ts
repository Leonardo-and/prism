import sharp, { type FormatEnum } from 'sharp'

export async function convertImage(
  imagePath: string,
  outputPath: string,
  format: keyof FormatEnum
) {
  await sharp(imagePath).toFormat(format).toFile(outputPath)
}
