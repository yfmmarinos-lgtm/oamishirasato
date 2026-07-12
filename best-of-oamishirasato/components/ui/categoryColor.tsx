export const categoryColorClasses: Record<string, { bg: string; text: string; solid: string }> = {
  sea: { bg: 'bg-category-sea/10', text: 'text-category-sea', solid: 'bg-category-sea' },
  sun: { bg: 'bg-category-sun/10', text: 'text-category-sun', solid: 'bg-category-sun' },
  nature: { bg: 'bg-category-nature/10', text: 'text-category-nature', solid: 'bg-category-nature' },
  flower: { bg: 'bg-category-flower/10', text: 'text-category-flower', solid: 'bg-category-flower' },
  shrine: { bg: 'bg-category-shrine/10', text: 'text-category-shrine', solid: 'bg-category-shrine' },
  park: { bg: 'bg-category-park/10', text: 'text-category-park', solid: 'bg-category-park' },
  gourmet: { bg: 'bg-category-gourmet/10', text: 'text-category-gourmet', solid: 'bg-category-gourmet' },
  event: { bg: 'bg-category-event/10', text: 'text-category-event', solid: 'bg-category-event' },
  spot: { bg: 'bg-category-spot/10', text: 'text-category-spot', solid: 'bg-category-spot' },
};

export function getCategoryColorClasses(color: string) {
  return categoryColorClasses[color] ?? categoryColorClasses.spot;
}
