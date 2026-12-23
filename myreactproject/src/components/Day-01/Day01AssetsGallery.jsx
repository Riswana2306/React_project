function Day01AssetsGallery() {
  const images = [
    { src: '/assets/Day-01/1.png', label: 'Asset 1 (Day1/assetes/1.png)' },
    { src: '/assets/Day-01/2.png', label: 'Asset 2 (Day1/assetes/2.png)' },
  ]

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {images.map((item) => (
        <div
          key={item.src}
          className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
        >
          <img
            src={item.src}
            alt={item.label}
            className="h-auto w-full object-contain bg-slate-50"
          />
          <div className="border-t border-slate-200 px-4 py-3 text-sm font-medium text-slate-700">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  )
}

export default Day01AssetsGallery
