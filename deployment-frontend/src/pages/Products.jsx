import { useEffect, useState } from 'react'
import { getCategories, getProducts } from '../api/servicesApi.js'
import ProductCard from '../components/ProductCard.jsx'
import Category from './Category.jsx'

const PRODUCTS_PER_PAGE = 6

export default function Products() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadData() {
      setIsLoading(true)
      setError('')

      try {
        const [productData, categoryData] = await Promise.all([
          getProducts(),
          getCategories(),
        ])

        setProducts(productData)
        setCategories(categoryData)
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Gagal memuat data produk.',
        )
      } finally {
        setIsLoading(false)
      }
    }

    loadData()
  }, [])

  function handleCategoryChange(category) {
    setSelectedCategory(category)
    setCurrentPage(1)
  }

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((product) => product.category === selectedCategory)

  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE)
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE
  const visibleProducts = filteredProducts.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE,
  )

  return (
    <div className="space-y-10">
      <Category
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={handleCategoryChange}
      />

      <section>
        <h1 className="mb-6 text-2xl font-bold text-slate-900">Produk</h1>

        {isLoading ? (
          <p role="status" className="py-8 text-center text-slate-600">
            Memuat produk...
          </p>
        ) : error ? (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700"
          >
            Gagal memuat produk: {error}
          </p>
        ) : filteredProducts.length === 0 ? (
          <p className="text-slate-600">
            Tidak ada produk dalam kategori ini.
          </p>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {totalPages > 1 && (
              <nav
                aria-label="Navigasi halaman produk"
                className="mt-8 flex flex-wrap items-center justify-center gap-2"
              >
                <button
                  type="button"
                  onClick={() => setCurrentPage((page) => page - 1)}
                  disabled={currentPage === 1}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium cursor-pointer text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Sebelumnya
                </button>

                {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                  (page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => setCurrentPage(page)}
                      aria-current={currentPage === page ? 'page' : undefined}
                      className={`h-10 min-w-10 rounded-lg px-3 text-sm cursor-pointer font-semibold ${
                        currentPage === page
                          ? 'bg-cyan-800 text-white'
                          : 'border border-slate-300 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {page}
                    </button>
                  ),
                )}

                <button
                  type="button"
                  onClick={() => setCurrentPage((page) => page + 1)}
                  disabled={currentPage === totalPages}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium cursor-pointer text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Selanjutnya
                </button>
              </nav>
            )}
          </>
        )}
      </section>
    </div>
  )
}