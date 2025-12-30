import { type NextRequest, NextResponse } from "next/server"

const mockProducts = [
  {
    _id: "1",
    name: "Premium Suit",
    description: "Hand-tailored luxury suit",
    price: 15000,
    discount: 0,
    image: "/premium-suit.jpg",
    category: "Male",
  },
  {
    _id: "2",
    name: "Elegant Dress",
    description: "Designer evening dress",
    price: 12000,
    discount: 2000,
    image: "/elegant-dress.png",
    category: "Female",
  },
  {
    _id: "3",
    name: "Kids Formal Wear",
    description: "Comfortable formal attire",
    price: 5000,
    discount: 500,
    image: "/kids-formal.jpg",
    category: "Kids",
  },
]

export async function GET(request: NextRequest, { params }: { params: { category: string } }) {
  const { category } = params

  // Filter products by category
  const filteredProducts = mockProducts.filter((product) => product.category.toLowerCase() === category.toLowerCase())

  return NextResponse.json(filteredProducts)
}
