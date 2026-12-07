import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProductsByCategory } from '../api/servicesApi.js'
import ProductCard from '../components/ProductCard.jsx'

export default function ProductByCategory() {
    const { category } = useParams()
    const [products, setProducts] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        setProducts([])
        setError('')
        setIsLoading(true)

        const loadProducts = async () => {
            if (!category) {
                setError('Kategori tidak valid.')
                setIsLoading(false)
                return
            }

            try {
                const result = await getProductsByCategory(category)

                setProducts(result)
            } catch (error) {
                setError(error.message);
            } finally {
                setIsLoading(false);
            }
        }

        loadProducts()
    }, [category])

    if (isLoading) {
        return (
        <p role="status" className="py-8 text-center text-slate-600">
            Memuat produk...
        </p>
        )
    }

    if (error) {
        return (
        <div>
            <Link
            to="/categories"
            className="text-sm font-medium text-cyan-800 hover:text-cyan-950"
            >
            ← Kembali ke kategori
            </Link>
            <p
            role="alert"
            className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700"
            >
            Gagal memuat produk: {error}
            </p>
        </div>
        )
    }

    const categoryTitle = category
        ? `${category.charAt(0).toUpperCase()}${category.slice(1)}`
        : ''

    return (
        <section>
        <Link
            to="/categories"
            className="text-sm font-medium text-cyan-800 hover:text-cyan-950"
        >
            ← Kembali ke kategori
        </Link>

        <h1 className="mb-6 mt-3 text-3xl font-bold text-slate-900">
            {categoryTitle}
        </h1>

        {products.length === 0 ? (
            <p className="rounded-xl border border-slate-200 bg-white p-6 text-slate-600">
            Tidak ada produk dalam kategori ini.
            </p>
        ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
            </div>
        )}
        </section>
    )
}