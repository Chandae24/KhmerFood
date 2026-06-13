import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import LayoutClient from '@/components/layout-client'
import HomeClient from '@/components/home-client'
import { getProducts, getCategories } from '@/app/actions'

// Sample data for development/preview
const SAMPLE_PRODUCTS = [
  { id: 1, name: 'Nom Banh Chok', description: 'Traditional Khmer breakfast noodle soup', price: '3.50', category: 'Noodles', available: true },
  { id: 2, name: 'Amok Trey', description: 'Fish curry cooked in coconut milk', price: '6.50', category: 'Curries', available: true },
  { id: 3, name: 'Lok Lak', description: 'Stir-fried marinated beef with lime juice', price: '7.00', category: 'Meat', available: true },
  { id: 4, name: 'Saraman', description: 'Khmer fruit curry with beef and pineapple', price: '6.00', category: 'Curries', available: true },
  { id: 5, name: 'Khao Saroy', description: 'Fried rice with shrimp and vegetables', price: '4.50', category: 'Rice', available: true },
  { id: 6, name: 'Num Pang', description: 'Khmer-style sandwich with grilled meats', price: '3.50', category: 'Sandwiches', available: true },
]

export default async function HomePage() {
  let session = null
  let products = SAMPLE_PRODUCTS
  let categories = ['Noodles', 'Curries', 'Meat', 'Rice', 'Sandwiches']

  try {
    session = await auth.api.getSession({ headers: await headers() })
    const [fetchedProducts, fetchedCategories] = await Promise.all([
      getProducts(),
      getCategories(),
    ])
    products = fetchedProducts
    categories = fetchedCategories
  } catch (error) {
    // Use sample data if database is unavailable
    console.log('Database unavailable, using sample data')
  }

  return (
    <LayoutClient user={session?.user}>
      <HomeClient
        products={products}
        categories={categories}
        isAuthenticated={!!session?.user}
      />
    </LayoutClient>
  )
}
