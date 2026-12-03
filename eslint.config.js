import neostandard from 'neostandard'

export default [
  { ignores: neostandard.resolveIgnoresFromGitignore() },
  ...neostandard({
    env: ['node', 'vitest'],
    noJsx: true,
    noStyle: true
  })
]
