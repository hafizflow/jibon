import { categories, type CategoryId } from '../content/projects'

export function Tag({ category }: { category: CategoryId }) {
  const { label, tint, ink } = categories[category]
  return (
    <span className="inline-block rounded-md px-2.5 py-0.5 text-base font-bold" style={{ background: tint, color: ink }}>
      {label}
    </span>
  )
}
