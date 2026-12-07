const BASE_URL = 'https://fakestoreapi.com/products'

async function request(url) {
  const response = await fetch(url)
  if (!response.ok) throw new Error('Request gagal: ' + response.status)
  return response.json()
}

const jsonBody = (method, data) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
})

export const getProducts = (limit) => {
  const url = limit
    ? `${BASE_URL}?limit=${limit}`
    : BASE_URL

  return request(url)
}

export async function getProductById(id) {
  const response = await fetch(`${BASE_URL}/${id}`)

  if (response.status === 404) {
    return null
  }

  if (!response.ok) {
    throw new Error(`Request gagal: ${response.status}`)
  }

  const result = await response.json().catch(() => null)

  if (
    !result ||
    (typeof result === 'object' && Object.keys(result).length === 0)
  ) {
    return null
  }

  return result
}

export const getCategories = () =>
  request(`${BASE_URL}/categories`)

export const getProductsByCategory = (category) =>
  request(
    `${BASE_URL}/category/${encodeURIComponent(category)}`,
  )

export const createService = (data) =>
  request(BASE_URL, jsonBody('POST', data))

export const updateService = (id, changes) =>
  request(`${BASE_URL}/${id}`, jsonBody('PATCH', changes))

export const deleteService = (id) =>
  request(`${BASE_URL}/${id}`, { method: 'DELETE' })

export async function loginUser(credentials) {
  const response = await fetch('https://fakestoreapi.com/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  })

  const data = await response.json().catch(() => null)

  if (!response.ok || !data?.token) {
    throw new Error(data?.message || 'Username atau password tidak valid.')
  }

  return data.token
}