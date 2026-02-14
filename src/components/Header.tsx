'use client';

import Link from "next/link"
import { LogOut, ShoppingCart, Menu, LogIn, MessageCircle } from "lucide-react"
import { Button } from "./ui/button"
import { ThemeToggle } from "./ui/theme-toggle"
import { useAuth } from "@/contexts/AuthContext"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { useTranslation } from "react-i18next"
import { LanguageSwitcher } from "./LanguageSwitcher"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "./ui/sheet"
import { getCart } from "@/api/cart"

export function Header() {
  const { logout, isAuthenticated } = useAuth()
  const router = useRouter()
  const { t } = useTranslation()
  const [cartCount, setCartCount] = useState(getCart().length)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  const handleWhatsApp = () => {
    const message = encodeURIComponent("Hello! I'm interested in heavy equipment spare parts.")
    window.open(`https://wa.me/966570196677?text=${message}`, '_blank')
  }

  const navItems = [
    { label: t('nav.home'), path: "/" },
    { label: t('nav.spare_parts'), path: "/products" },
    { label: t('nav.brands'), path: "/about" },
    { label: t('nav.contact'), path: "/contact" },
  ]

  return (
    <header
      className={`
        fixed top-0 z-50 w-full transition-all duration-300
        ${isScrolled
          ? 'bg-navy/95 backdrop-blur-md shadow-lg border-b border-white/10'
          : 'bg-navy/90 backdrop-blur-sm'}
      `}
    >
      <div className="flex h-16 items-center justify-between px-6">
        <Link
          href="/"
          className="text-[1.375rem] font-bold text-white hover:text-yellow transition-all duration-200 hover:scale-105 tracking-tight"
        >
          Saudi Horizon
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item, index) => (
            <Button
              key={index}
              variant="ghost"
              size="sm"
              onClick={() => router.push(item.path)}
              className="text-[13px] font-medium text-white/80 hover:text-yellow hover:bg-yellow/10 transition-all duration-200"
            >
              {item.label}
            </Button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* WhatsApp Button in Header */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleWhatsApp}
            aria-label="Contact via WhatsApp"
            className="text-green-400 hover:text-green-300 hover:bg-green-400/10 transition-all duration-200"
            title="WhatsApp"
          >
            <MessageCircle className="h-5 w-5" />
          </Button>

          <Button
            size="sm"
            onClick={() => router.push("/contact")}
            className="bg-yellow hover:bg-yellow/90 text-navy font-bold text-[13px] transition-all duration-200 hover:shadow-lg hover:shadow-yellow/25 hover:-translate-y-0.5 tracking-wide"
          >
            Request a Quote
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push("/cart")}
            className="relative text-white/80 hover:text-yellow hover:bg-yellow/10 transition-all duration-200"
            aria-label="Shopping cart"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-yellow text-navy text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </Button>
          <LanguageSwitcher />
          <ThemeToggle />
          {isAuthenticated ? (
            <Button
              variant="ghost"
              size="icon"
              onClick={handleLogout}
              aria-label="Logout"
              className="text-white/80 hover:text-yellow hover:bg-yellow/10 transition-all duration-200"
            >
              <LogOut className="h-5 w-5" />
            </Button>
          ) : (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push("/login")}
              aria-label="Login"
              className="text-white/80 hover:text-yellow hover:bg-yellow/10 transition-all duration-200"
            >
              <LogIn className="h-5 w-5" />
            </Button>
          )}

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open navigation menu"
                aria-expanded={false}
                className="text-white/80 hover:text-yellow hover:bg-yellow/10 transition-all duration-200"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-64 bg-surface border-white/10" aria-label="Navigation menu">
              <nav className="flex flex-col gap-2 mt-8">
                {navItems.map((item, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    className="justify-start text-white/80 hover:text-yellow hover:bg-yellow/10 transition-all duration-200"
                    onClick={() => router.push(item.path)}
                  >
                    {item.label}
                  </Button>
                ))}
                <Button
                  variant="ghost"
                  className="justify-start bg-yellow text-navy hover:bg-yellow/90 transition-all duration-200 hover:shadow-lg font-bold"
                  onClick={() => router.push("/contact")}
                >
                  Request a Quote
                </Button>
                <Button
                  variant="ghost"
                  className="justify-start text-green-400 hover:text-green-300 hover:bg-green-400/10 transition-all duration-200"
                  onClick={handleWhatsApp}
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  WhatsApp
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
