import { appendFileSync, existsSync } from 'node:fs'

const helpers = { 'create-lang': 'scripts/create-lang', 'setup-lang': 'scripts/setup', nursery: 'scripts/nursery' }
const names = [...new Set((process.env.PACKAGE_NAMES || '').split(',').map(name => name.trim()))]
if (names.some(name => !/^[a-z][a-z0-9-]*$/.test(name))) throw new Error('Provide comma-separated package names')
const matrix = names.map(name => {
  const directory = helpers[name] || `packages/${name}`
  if (!existsSync(`${directory}/package.json`)) throw new Error(`Unknown package: ${name}`)
  return { directory, prebuild: !helpers[name] }
})
appendFileSync(process.env.GITHUB_OUTPUT, `matrix=${JSON.stringify(matrix)}\n`)
