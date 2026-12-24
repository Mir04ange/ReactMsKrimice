import { useWindowVirtualizer } from '@tanstack/react-virtual'
import { useEffect, useState, type ReactNode } from 'react'

type VirtualGridProps<T> = {
  items: readonly T[]
  className: string
  rowHeight: number
  renderItem: (item: T, index: number) => ReactNode
}

export default function VirtualGrid<T>({
  items,
  className,
  rowHeight,
  renderItem,
}: VirtualGridProps<T>) {
  const [columns, setColumns] = useState(() => window.innerWidth > 1024 ? 3 : window.innerWidth > 800 ? 2 : 1)

  useEffect(() => {
    const updateColumns = () => {
      setColumns(window.innerWidth > 1024 ? 3 : window.innerWidth > 800 ? 2 : 1)
    }
    window.addEventListener('resize', updateColumns)
    return () => window.removeEventListener('resize', updateColumns)
  }, [])

  const rowCount = Math.ceil(items.length / columns)
  const virtualizer = useWindowVirtualizer({
    count: rowCount,
    estimateSize: () => rowHeight,
    overscan: 2,
  })

  return (
    <div
      className={className}
      style={{ height: `${virtualizer.getTotalSize()}px`, position: 'relative' }}
    >
      {virtualizer.getVirtualItems().map((virtualRow) => {
        const startIndex = virtualRow.index * columns
        const rowItems = items.slice(startIndex, startIndex + columns)
        return (
          <div
            key={virtualRow.key}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: `${virtualRow.size}px`,
              transform: `translateY(${virtualRow.start}px)`,
              display: 'grid',
              gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
              gap: 'var(--gap)',
            }}
          >
            {rowItems.map((item, offset) => renderItem(item, startIndex + offset))}
          </div>
        )
      })}
    </div>
  )
}
