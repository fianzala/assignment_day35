import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  const price = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(product.price)

  return (
    <article className="group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl">
      <Link
        to={`/products/${product.id}`}
        className="flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
      >
        <div className="flex h-48 items-center justify-center bg-slate-50 p-5">
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-contain transition duration-200 group-hover:scale-105"
          />
        </div>

        <div className="flex flex-1 flex-col p-4">
          <span className="self-start rounded-full bg-cyan-50 px-3 py-1 text-xs font-medium capitalize text-cyan-800">
            {product.category}
          </span>

          {product.rating?.rate != null && (
            <p className="mt-3 flex items-center gap-1 text-sm font-medium text-slate-700">
              <span aria-hidden="true" className="text-amber-500">
                ★
              </span>
              {Number(product.rating.rate).toFixed(1)}
              {product.rating.count != null && (
                <span className="font-normal text-slate-500">
                  ({product.rating.count} ulasan)
                </span>
              )}
            </p>
          )}

          <h2 className="mt-3 line-clamp-2 text-base font-semibold leading-6 text-slate-900">
            {product.title}
          </h2>

          <p className="mt-2 line-clamp-3 text-sm leading-5 text-slate-600">
            {product.description}
          </p>

          <span className="mt-auto pt-4 text-lg font-bold text-cyan-800">
            {price}
          </span>
        </div>
      </Link>
    </article>
  )
}