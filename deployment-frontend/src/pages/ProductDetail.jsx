import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { getProductById } from '../api/servicesApi.js'

export default function ProductDetail() {
    const { id } = useParams()
    const [product, setProduct] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        async function fetchProduct() {
            setIsLoading(true)
            setError('')
            setProduct(null)

            try {
            const result = await getProductById(id)

            const isEmpty =
                !result ||
                (typeof result === 'object' && Object.keys(result).length === 0)

            setProduct(isEmpty ? null : result)
            } catch (error) {
                setError(error.message);
            } finally {
                setIsLoading(false)
            }
        }

        fetchProduct()
    }, [id])

    if (isLoading) {
        return <p role="status">Loading product...</p>
    }

    if (error) {
        return <p role="alert">Could not load product: {error}</p>
    }

    if (!product) {
        return <Navigate to="/not-found" replace />
    }

    const price = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(product.price)

    return (
    <section className="mx-auto w-full max-w-6xl">
        <article className="mt-5 grid gap-8 overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-2 lg:gap-12">
            <div className="flex min-h-80 items-center justify-center rounded-2xl bg-slate-50 p-8 sm:min-h-112">
                <img
                    src={product.image}
                    alt={product.title}
                    className="max-h-96 w-full object-contain"
                />
            </div>

            <div className="flex flex-col justify-center py-2">
                <span className="self-start rounded-full bg-cyan-50 px-3 py-1.5 text-sm font-medium capitalize text-cyan-800">
                    {product.category}
                </span>

                <h1 className="mt-5 text-2xl font-bold text-slate-900 sm:text-3xl">
                    {product.title}
                </h1>

                {product.rating?.rate != null && (
                <div className="mt-4 flex items-center gap-2 text-sm text-slate-600">
                    <svg
                        viewBox="0 0 20 20"
                        className="h-5 w-5 fill-amber-400"
                    >
                        <path d="m10 1.8 2.5 5.1 5.6.8-4.1 4-.97 5.6L10 14.65l-5.03 2.65.96-5.6-4.06-4 5.61-.8L10 1.8Z" />
                    </svg>
                    <span className="font-semibold text-slate-800">
                        {product.rating.rate}
                    </span>
                    {product.rating.count != null && (
                        <span>({product.rating.count} ulasan)</span>
                    )}
                </div>
                )}

                <p className="mt-6 text-sm leading-7 text-slate-600 sm:text-base">
                    {product.description}
                </p>

                <div className="mt-8 border-t border-slate-200 pt-6">
                    <p className="text-sm text-slate-500">Harga</p>
                    <p className="mt-1 text-3xl font-bold text-cyan-900">{price}</p>
                </div>

                <Link
                    to="/products"
                    className="mt-7 inline-flex w-full items-center justify-center rounded-xl bg-cyan-800 px-5 py-3 font-semibold text-white transition hover:bg-cyan-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-800 sm:w-auto"
                >
                    Lihat produk lainnya
                </Link>
            </div>
        </article>
    </section>
    )
}