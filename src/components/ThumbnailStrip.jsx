const thumbnails = [
  { id: 1, active: true, src: 'https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?w=200&q=60' },
  { id: 2, active: false, src: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=200&q=60' },
  { id: 3, active: false, src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=60' },
  { id: 4, active: false, src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&q=60' },
]

export default function ThumbnailStrip() {
  return (
    <div className="flex gap-2 shrink-0 px-[5%] pt-2 pb-2">
      {thumbnails.map((thumb) => (
        <button
          key={thumb.id}
          className={`flex-1 aspect-[1/0.9] rounded-xl overflow-hidden transition-all duration-200 hover:scale-[1.03] ${
            thumb.active
              ? 'ring-2 ring-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.4)]'
              : 'ring-1 ring-dark-border hover:ring-violet-500/40'
          }`}
        >
          <img
            src={thumb.src}
            alt={`Variation ${thumb.id}`}
            className="w-full h-full object-cover"
          />
        </button>
      ))}
    </div>
  )
}
