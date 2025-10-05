import { defineCommand, runMain } from 'citty'

const main = defineCommand({
  meta: {
    name: 'prism',
    description: 'A simple image converter CLI',
    version: '1.0.0',
  },
  run() {
    console.log('prism converter')
  },
})

await runMain(main)
