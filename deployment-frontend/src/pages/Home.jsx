import { useEffect, useState } from 'react'
import { getProducts } from '../api/servicesApi.js'
import ProductCard from '../components/ProductCard.jsx'

export default function Home() {
  const [favoriteProducts, setFavoriteProducts] = useState([])
  const [isLoadingFavorites, setIsLoadingFavorites] = useState(true)
  const [favoritesError, setFavoritesError] = useState('')

  useEffect(() => {
    async function loadFavoriteProducts() {
      try {
        const products = await getProducts()

        const topThree = [...products]
          .sort(
            (a, b) =>
              (Number(b.rating?.rate) || 0) -
              (Number(a.rating?.rate) || 0),
          )
          .slice(0, 3)

        setFavoriteProducts(topThree)
      } catch (err) {
        setFavoritesError(
          err instanceof Error
            ? err.message
            : 'Gagal memuat produk favorit.',
        )
      } finally {
        setIsLoadingFavorites(false)
      }
    }

    loadFavoriteProducts()
  }, [])

  return (
    <div className="space-y-12">
      <section className="grid items-center gap-10 overflow-hidden rounded-3xl bg-linear-to-br from-slate-950 via-cyan-950 to-slate-900 px-6 py-10 text-white shadow-xl shadow-cyan-950/10 sm:px-10 sm:py-14 lg:grid-cols-2 lg:px-14">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm font-medium text-cyan-100">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Pilihan menarik, belanja lebih mudah
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Temukan produk yang <br />
            <span className="text-cyan-300">tepat untukmu.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
            Jelajahi berbagai pilihan produk, lihat detail dan harganya, lalu
            temukan favoritmu di Toko Silent Majority.
          </p>
        </div>
      </section>

      <section aria-labelledby="favorite-products-heading">
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-800">
          Pilihan pelanggan
        </p>
        <h2
          id="favorite-products-heading"
          className="mt-2 text-3xl font-bold text-slate-900"
        >
          Produk Favorit
        </h2>
        <p className="mt-2 text-slate-600">
          Tiga produk dengan rating tertinggi.
        </p>

        {isLoadingFavorites ? (
          <p role="status" className="py-8 text-center text-slate-600">
            Memuat produk favorit...
          </p>
        ) : favoritesError ? (
          <p
            role="alert"
            className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700"
          >
            Gagal memuat produk favorit: {favoritesError}
          </p>
        ) : favoriteProducts.length === 0 ? (
          <p className="mt-6 text-slate-600">
            Belum ada produk untuk ditampilkan.
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {favoriteProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}