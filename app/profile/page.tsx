'use client'

import { useEffect, useState } from 'react'
import { redirect } from 'next/navigation'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { MapPin, Plus, Edit, Trash2, Package, Clock } from 'lucide-react'
import AddressModal from '@/components/address-modal'

interface Address {
  id: number
  name: string
  street: string
  city: string
  postalCode: string
  phone: string
  isDefault: boolean
}

interface Order {
  id: number
  status: string
  totalPrice: string
  createdAt: string
}

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null)
  const [addresses, setAddresses] = useState<Address[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddressModal, setShowAddressModal] = useState(false)
  const [editingAddress, setEditingAddress] = useState<Address | null>(null)

  useEffect(() => {
    // Check if user is authenticated
    fetch('/api/auth/session')
      .then((res) => res.json())
      .then((data) => {
        if (!data.user) {
          redirect('/sign-in')
        }
        setUser(data.user)

        // Fetch addresses and orders in parallel
        return Promise.all([
          fetch('/api/addresses').then((r) => r.json()),
          fetch('/api/orders').then((r) => r.json()),
        ])
      })
      .then(([addressesData, ordersData]) => {
        setAddresses(addressesData)
        setOrders(ordersData)
        setLoading(false)
      })
      .catch((error) => {
        console.error('Error loading profile:', error)
        setLoading(false)
      })
  }, [])

  const handleDeleteAddress = async (id: number) => {
    if (!confirm('Are you sure you want to delete this address?')) return

    try {
      const response = await fetch(`/api/addresses/${id}`, { method: 'DELETE' })
      if (response.ok) {
        setAddresses(addresses.filter((a) => a.id !== id))
      }
    } catch (error) {
      console.error('Error deleting address:', error)
    }
  }

  const handleAddressAdded = async () => {
    const data = await fetch('/api/addresses').then((r) => r.json())
    setAddresses(data)
    setShowAddressModal(false)
    setEditingAddress(null)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-blue-100 text-blue-800'
      case 'preparing':
        return 'bg-yellow-100 text-yellow-800'
      case 'on_delivery':
        return 'bg-purple-100 text-purple-800'
      case 'delivered':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header user={user} />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Loading...</p>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header user={user} />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-foreground mb-2">My Profile</h1>
          <p className="text-muted-foreground mb-8">Manage your addresses and track your orders</p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* User Info */}
            <div className="bg-card rounded-lg p-6">
              <h2 className="text-xl font-bold text-card-foreground mb-4">Account Info</h2>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Name</p>
                  <p className="font-semibold text-card-foreground">{user?.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-semibold text-card-foreground">{user?.email}</p>
                </div>
              </div>
            </div>

            {/* Addresses Section */}
            <div className="lg:col-span-2 space-y-6">
              {/* Add Address */}
              <div className="bg-card rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-card-foreground flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Delivery Addresses
                  </h2>
                  <Button
                    onClick={() => {
                      setEditingAddress(null)
                      setShowAddressModal(true)
                    }}
                    className="bg-secondary text-secondary-foreground hover:bg-secondary/90 gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add Address
                  </Button>
                </div>

                {addresses.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    No addresses saved yet
                  </p>
                ) : (
                  <div className="space-y-3">
                    {addresses.map((address) => (
                      <div
                        key={address.id}
                        className="border border-border rounded-lg p-4 flex items-start justify-between"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold text-card-foreground">
                              {address.name}
                            </h3>
                            {address.isDefault && (
                              <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                                Default
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {address.street}, {address.city}
                          </p>
                          <p className="text-sm text-muted-foreground">{address.phone}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setEditingAddress(address)
                              setShowAddressModal(true)
                            }}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteAddress(address.id)}
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Orders Section */}
              <div className="bg-card rounded-lg p-6">
                <h2 className="text-xl font-bold text-card-foreground mb-4 flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  Recent Orders
                </h2>

                {orders.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    No orders yet
                  </p>
                ) : (
                  <div className="space-y-3">
                    {orders.slice(0, 5).map((order) => (
                      <div
                        key={order.id}
                        className="border border-border rounded-lg p-4 flex items-center justify-between"
                      >
                        <div className="flex-1">
                          <p className="font-semibold text-card-foreground">
                            Order #{order.id}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`px-3 py-1 rounded text-xs font-semibold ${getStatusColor(order.status)}`}>
                            {order.status.replace('_', ' ').toUpperCase()}
                          </span>
                          <p className="font-semibold text-secondary">
                            ${parseFloat(order.totalPrice).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Address Modal */}
      {showAddressModal && (
        <AddressModal
          address={editingAddress}
          onClose={() => {
            setShowAddressModal(false)
            setEditingAddress(null)
          }}
          onSave={handleAddressAdded}
        />
      )}

      <Footer />
    </div>
  )
}
