import Link from "next/link"
import "./Module1.css"

export default function HomePage() {
  return (
    <div className="m1-hero-section">
      <div className="m1-hero-overlay">
        <div className="m1-hero-content">
          <p className="m1-subheading">Unique, Personal and Stylish</p>
          <h1 className="m1-main-heading">
            CUSTOMIZED <br />
            CLOTHING FOR YOU
          </h1>
          <p className="m1-description">
            Tailor, we excel in providing high-quality customized clothing tailored to your unique style and preference
          </p>
          <Link href="/collections">
            <button className="m1-cta-button">Explore Collection</button>
          </Link>
        </div>
      </div>
    </div>
  )
}
