"use client"

import Link from "next/link"
import { useState } from "react"
import { FiShoppingBag, FiMenu, FiX } from "react-icons/fi"
import "./navbar.css"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link href="/" className="navbar-logo">
          TAILOR
        </Link>

        <button className="navbar-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>

        <div className={`navbar-menu ${isOpen ? "active" : ""}`}>
          <Link href="/" className="navbar-link">
            Home
          </Link>
          <Link href="/collections" className="navbar-link">
            Collections
          </Link>
          <Link href="/collections/category/Male" className="navbar-link">
            Men
          </Link>
          <Link href="/collections/category/Female" className="navbar-link">
            Women
          </Link>
          <Link href="/collections/category/Kids" className="navbar-link">
            Kids
          </Link>
          <Link href="/cart" className="navbar-cart">
            <FiShoppingBag size={20} />
          </Link>
        </div>
      </div>
    </nav>
  )
}
