const localImages = import.meta.glob('../assets/gallery-full/{bridal,Traditional,Portrait,Engagement,Festival,Guest,Custom}/*.jpeg', { eager: true, import: 'default' })

const categoryFolders = [
  { category: 'Bridal', folder: 'bridal' },
  { category: 'Portrait', folder: 'Portrait' },
  { category: 'Engagement', folder: 'Engagement' },
  { category: 'Traditional', folder: 'Traditional' },
  { category: 'Festival', folder: 'Festival' },
  { category: 'Guest', folder: 'Guest' },
  { category: 'Custom', folder: 'Custom' },
]

export const galleryCategories = ['All Designs', ...categoryFolders.map(({ category }) => category)]

export const galleryImages = categoryFolders.flatMap(({ category, folder }) => Object.entries(localImages)
  .filter(([path]) => path.startsWith(`../assets/gallery-full/${folder}/`))
  .sort(([left], [right]) => left.localeCompare(right))
  .map(([path, src], index) => {
    const filename = path.split('/').pop()?.replace(/\.[^.]+$/, '') || ''
    const filenameId = filename.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase()
    return {
      id: `gallery-${category.toLowerCase()}-${filenameId}`,
      title: `${category} Design ${index + 1}`,
      src,
      thumbnail: src,
      alt: `${category} mehndi design, image ${index + 1}`,
      category,
    }
  }))

export default galleryImages
