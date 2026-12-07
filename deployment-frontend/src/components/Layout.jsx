import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Layout() {
    const { user, logout } = useAuth()

    const navLinkClass = ({ isActive }) =>
        `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
        isActive
        ? 'bg-cyan-100 text-cyan-900'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`

    return (
    <div className="flex min-h-screen flex-col bg-slate-50 font-sans text-slate-800">
        <header className="border-b border-slate-200 bg-white">
            <nav
                aria-label="Navigasi utama"
                className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8"
            >
                <Link to="/" className="text-lg font-bold text-cyan-900">
                    Toko Silent Majority
                </Link>

                <div className="flex flex-wrap items-center gap-1">
                    <NavLink to="/" end className={navLinkClass}>
                        Beranda
                    </NavLink>
                    <NavLink to="/products" className={navLinkClass}>
                        Produk
                    </NavLink>

                    {user && (
                    <NavLink to="/manage-products" className={navLinkClass}>
                        Kelola Produk
                    </NavLink>
                    )}

                    {!user && (
                    <NavLink to="/login" className={navLinkClass}>
                        Login
                    </NavLink>
                    )}

                    {user && (
                    <>
                        <span className="px-3 py-2 text-sm text-slate-600">
                        Halo, {user.username}
                        </span>
                        <button type="button" onClick={logout} className="rounded-lg px-3 py-2 text-sm font-medium cursor-pointer text-slate-600 hover:text-slate-900 hover:bg-slate-100" >
                        Logout
                        </button>
                    </>
                    )}
                </div>
            </nav>
        </header>

        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-8 sm:px-6 lg:px-8">
            <div className="my-auto w-full">
                <Outlet />
            </div>
        </main>

        <footer className="border-t border-slate-200 bg-white">
            <div className="mx-auto w-full max-w-7xl px-4 py-4 text-center text-sm text-slate-500 sm:px-6 lg:px-8">
                ©2026 Toko Silent Majority. All rights reserved.
            </div>
        </footer>
    </div>
    )
}