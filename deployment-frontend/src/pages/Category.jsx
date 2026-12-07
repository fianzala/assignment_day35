export default function Category({
  categories,
  selectedCategory,
  onSelectCategory,
}) {
  const categoryOptions = ['all', ...categories]

  return (
    <section aria-labelledby="category-heading">
      <p className="text-sm font-semibold uppercase tracking-wider text-cyan-800">
        Jelajahi koleksi
      </p>
      <h2
        id="category-heading"
        className="mt-2 text-2xl font-bold text-slate-900"
      >
        Kategori Produk
      </h2>
      <p className="mt-2 text-slate-600">
        Pilih kategori untuk memfilter produk di bawah.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categoryOptions.map((category, index) => {
          const isAll = category === 'all'
          const isSelected = selectedCategory === category

          return (
            <button
              key={category}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectCategory(category)}
              className={`rounded-2xl border p-6 text-left shadow-sm transition cursor-pointer hover:-translate-y-1 hover:shadow-lg ${
                isSelected
                  ? 'border-cyan-700 bg-cyan-50 ring-2 ring-cyan-700/20'
                  : 'border-slate-200 bg-white hover:border-cyan-200'
              }`}
            >
                <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-800 text-sm font-bold text-white">
                        {isAll ? '★' : String(index).padStart(2, '0')}
                    </span>

                    <span className="text-lg font-semibold capitalize text-slate-900">
                        {isAll ? 'Semua kategori' : category}
                    </span>
                </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}