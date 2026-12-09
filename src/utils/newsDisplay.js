export function newsPath(item) {
  if (item.article) return `/news/${item.id}`
  if (item.publicationId) return `/publications/${item.publicationId}`
  return ''
}
