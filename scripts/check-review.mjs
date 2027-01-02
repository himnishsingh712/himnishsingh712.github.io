import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'

const base = process.argv[2] || 'HEAD'
const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 })
const files = git('diff', '--name-only', base, '--').trim().split(/\r?\n/).filter(Boolean)
const status = 'PROJECT_STATUS.md'
const contentChange = files.some(file => /^src\/(projects|stories|project-sections|challenges)\.js$/.test(file))
assert(!contentChange || files.includes(status), 'Project content changes need a public-safe milestone in PROJECT_STATUS.md')

const privateFile = /(?:^|\/)(?:\.env(?:\.[^/]+)?|handoffs|portfolio-inbox|portfolio-control)(?:\/|$)|\.(?:p12|pfx|pem|key)$/i
const reviewedChanges = git('diff', '--unified=0', base, '--')
const sensitive = /-----BEGIN (?:[A-Z]+ )*PRIVATE KEY-----|\b(?:ghp_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{25,}|AIza[A-Za-z0-9_-]{35}|sk-(?:proj-)?[A-Za-z0-9_-]{28,})\b/
assert(!files.some(file => privateFile.test(file) && !file.endsWith('.env.example')), 'Review contains a private path')
assert(!reviewedChanges.split('\n').some(line => line.startsWith('+') && sensitive.test(line)), 'Review contains a possible credential. Inspect privately and rotate if needed.')
console.log('Reviewed diff passes milestone and credential pattern checks.')
