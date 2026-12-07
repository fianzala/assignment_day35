import { useEffect, useState } from 'react'
import {
  createService,
  deleteService,
  getCategories,
  getProducts,
  updateService,
} from '../api/servicesApi.js'

const emptyForm = {
  title: '',
  price: '',
  description: '',
  image: '',
  category: '',
}

const inputClass =
  'mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 outline-none focus:border-cyan-700 focus:ring-2 focus:ring-cyan-700/20'

export default function ManageProducts() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    const loadData = async () => {
      setError('')
      setNotice('')
      try {
          setIsLoading(true);
          const [productData, categoryData] = await Promise.all([
          getProducts(),
          getCategories(),
        ])
        setProducts(productData)
        setCategories(categoryData)
      } catch (error) {
          setError(error.message);
      } finally {
          setIsLoading(false);
      }
    }

    loadData()
  }, [])

  function resetForm() {
    setForm(emptyForm)
    setEditingId(null)
  }

  function handleChange(event) {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (isSaving) return

    const price = Number(form.price)
    if (!Number.isFinite(price) || price <= 0) {
      setError('Harga harus berupa angka lebih besar dari 0.')
      return
    }

    setError('')
    setNotice('')
    setIsSaving(true)

    const payload = {
      ...form,
      title: form.title.trim(),
      price: Number(form.price),
      description: form.description.trim(),
      image: form.image.trim(),
    }

    try {
      if (editingId !== null) {
        const updatedProduct = await updateService(editingId, payload)

        setProducts((currentProducts) =>
          currentProducts.map((product) =>
            product.id === editingId
              ? {
                  ...product,
                  ...(updatedProduct ?? {}),
                  ...payload,
                  id: product.id,
                }
              : product,
          ),
        )
        setNotice('Produk berhasil diperbarui.')
      } else {
        const createdProduct = await createService(payload)

        setProducts((currentProducts) => {
          const returnedId = createdProduct.id
          const idExists = currentProducts.some(
            (product) => product.id === returnedId,
          )
          const nextId =
            !returnedId || idExists
              ? Math.max(0, ...currentProducts.map((product) => Number(product.id) || 0)) + 1
              : returnedId

          return [{ ...payload, ...createdProduct, id: nextId }, ...currentProducts]
        })
        setNotice('Produk berhasil ditambahkan.')
      }

      resetForm()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menyimpan produk.')
    } finally {
      setIsSaving(false)
    }
  }

  function handleEdit(product) {
    setEditingId(product.id)
    setForm({
      title: product.title ?? '',
      price: String(product.price ?? ''),
      description: product.description ?? '',
      image: product.image ?? '',
      category: product.category ?? '',
    })
    setError('')
    setNotice('')
  }

  async function handleDelete(product) {
    if (!window.confirm(`Hapus produk "${product.title}"?`)) return

    setError('')
    setNotice('')
    setDeletingId(product.id)

    try {
      await deleteService(product.id)
      setProducts((currentProducts) =>
        currentProducts.filter((item) => item.id !== product.id),
      )

      if (editingId === product.id) resetForm()
      setNotice('Produk berhasil dihapus.')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menghapus produk.')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <section className="space-y-6">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-800">
          Panel Admin
        </p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">Kelola Produk</h1>
        <p className="mt-2 text-slate-600">
          Tambahkan, ubah, atau hapus produk dari daftar.
        </p>
      </header>

      {error && (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700"
        >
          {error}
        </p>
      )}

      {notice && (
        <p
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-emerald-800"
        >
          {notice}
        </p>
      )}

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(18rem,0.8fr)_minmax(0,1.2fr)]">
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <h2 className="text-lg font-semibold text-slate-900">
            {editingId !== null ? 'Ubah Produk' : 'Tambah Produk'}
          </h2>

          <label className="block text-sm font-medium text-slate-700">
            Nama produk
            <input
              className={inputClass}
              name="title"
              value={form.title}
              onChange={handleChange}
              required
            />
          </label>

          <label className="block text-sm font-medium text-slate-700">
            Harga (USD)
            <input
              className={inputClass}
              name="price"
              type="number"
              min="0.01"
              step="0.01"
              value={form.price}
              onChange={handleChange}
              required
            />
          </label>

          <label className="block text-sm font-medium text-slate-700">
            Kategori
            <select
              className={inputClass}
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            >
              <option value="">Pilih kategori</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm font-medium text-slate-700">
            URL gambar
            <input
              className={inputClass}
              name="image"
              type="url"
              value={form.image}
              onChange={handleChange}
              required
            />
          </label>

          <label className="block text-sm font-medium text-slate-700">
            Deskripsi
            <textarea
              className={inputClass}
              name="description"
              rows="4"
              value={form.description}
              onChange={handleChange}
              required
            />
          </label>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={isSaving}
              className="rounded-lg bg-cyan-800 px-4 py-2 font-semibold text-white cursor-pointer transition hover:bg-cyan-900 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving
                ? 'Menyimpan...'
                : editingId !== null
                  ? 'Simpan Perubahan'
                  : 'Tambah Produk'}
            </button>

            {editingId !== null && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg border border-slate-300 px-4 py-2 font-medium cursor-pointer text-slate-700 hover:bg-slate-100"
              >
                Batal
              </button>
            )}
          </div>
        </form>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="font-semibold text-slate-900">
              Daftar Produk
              <span className="ml-2 text-sm font-normal text-slate-500">
                ({products.length})
              </span>
            </h2>
          </div>

          {isLoading ? (
            <p role="status" className="p-5 text-slate-600">
              Memuat produk...
            </p>
          ) : products.length === 0 ? (
            <p className="p-5 text-slate-600">Belum ada produk.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <th className="px-4 py-3 font-medium">Produk</th>
                    <th className="px-4 py-3 font-medium">Harga</th>
                    <th className="px-4 py-3 font-medium">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td className="max-w-64 px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.image}
                            alt=""
                            onError={(event) => {
                              event.currentTarget.onerror = null
                              event.currentTarget.src = '/image-placeholder.png'
                            }}
                            className="h-12 w-12 rounded-lg bg-slate-50 object-contain p-1"
                          />
                          <div className="min-w-0">
                            <p className="truncate font-medium text-slate-900">
                              {product.title}
                            </p>
                            <p className="mt-1 capitalize text-slate-500">
                              {product.category}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-slate-700">
                        ${Number(product.price).toFixed(2)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleEdit(product)}
                            className="rounded-md border border-slate-300 px-3 py-1.5 font-medium cursor-pointer text-slate-700 hover:bg-slate-100"
                          >
                            Ubah
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(product)}
                            disabled={deletingId === product.id}
                            className="rounded-md border border-red-200 px-3 py-1.5 font-medium cursor-pointer text-red-700 hover:bg-red-50 disabled:opacity-50"
                          >
                            {deletingId === product.id ? 'Menghapus...' : 'Hapus'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}