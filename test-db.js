try {
  const D = require('better-sqlite3')
  const d = new D(':memory:')
  console.log('OK, function is', typeof d.function)
} catch (e) {
  console.log('ERR:', e.message)
}
console.log('Node', process.version)