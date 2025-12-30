"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { RiShoppingBagLine } from "react-icons/ri"
import "./Category.css"

interface Product {
  _id: string
  name: string
  description: string
  price: number
  discount: number
  image: string
  category: string
}

export default function CategoryPage() {
  const params = useParams()
  const category = params.category as string
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`/api/collections/category/${category}`)
        const data = await response.json()
        setProducts(data)
        setLoading(false)
      } catch (error) {
        console.error("Error fetching products:", error)
        setLoading(false)
      }
    }

    fetchProducts()
  }, [category])

  return (
    <div className="category-page">
      {/* Hero Section */}
      <section className="category-hero">
        <div className="hero-content">
          <h1>{category.charAt(0).toUpperCase() + category.slice(1)} Collection</h1>
          <p className="hero-subtitle">Premium quality for your lifestyle</p>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-container">
        <div className="section-header">
          <span className="section-tag">Featured Collection</span>
          <h2>Our {category} Selection</h2>
          <p className="section-description">Carefully curated items that combine style and comfort</p>
        </div>

        {loading ? (
          <div className="loading-spinner">Loading...</div>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
              <div className="product-card" key={product._id}>
                <Link href={`/products/${product._id}`} className="product-link">
                  <div className="product-image-container">
                    <img src={product.image || "/placeholder.svg"} alt={product.name} className="product-image" />
                    {product.discount > 0 && (
                      <div className="discount-badge">{Math.round((product.discount / product.price) * 100)}% OFF</div>
                    )}
                    <button className="quick-view-btn">
                      <RiShoppingBagLine /> Quick View
                    </button>
                  </div>

                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-description">{product.description}</p>

                    <div className="price-container">
                      {product.discount > 0 ? (
                        <>
                          <span className="original-price">Rs {product.price.toFixed(2)}</span>
                          <span className="discounted-price">Rs {(product.price - product.discount).toFixed(2)}</span>
                        </>
                      ) : (
                        <span className="normal-price">Rs {product.price.toFixed(2)}</span>
                      )}
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
