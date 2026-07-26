export function truncateWords(str, count) {
  if (!str) return ''
  const words = str.split(' ')
  return words.slice(0, count).join(' ') + (words.length > count ? '…' : '')
}

export default {
  truncateWords,
}
