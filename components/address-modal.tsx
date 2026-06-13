'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { X, Navigation } from 'lucide-react'

interface Address {
  id: number
  name: string
  street: string
  city: string
  postalCode: string
  phone: string
  isDefault: boolean
}

export default function AddressModal({
  address,
  onClose,
  onSave,
}: {
  address: Address | null
  onClose: () => void
  onSave: () => void
}) {
  const [formData, setFormData] = useState<Partial<Address>>({
    name: '',
    street: '',
    city: '',
    postalCode: '',
    phone: '',
    isDefault: false,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (address) {
      setFormData(address)
    }
  }, [address])

  const handleGetLocation = async () => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported')
      return
    }

    setLoading(true)
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords
          // Reverse geocoding (simplified - would need a real API in production)
          setFormData((prev) => ({
            ...prev,
            latitude,
            longitude,
          }))
          setError('')
        } catch (err) {
          setError('Failed to get location')
        } finally {
          setLoading(false)
        }
      },
      () => {
        setError('Failed to get location')
        setLoading(false)
      }
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const method = address ? 'PUT' : 'POST'
      const url = address ? `/api/addresses/${address.id}` : '/api/addresses'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        onSave()
      } else {
        setError('Failed to save address')
      }
    } catch (err) {
      setError('Error saving address')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-lg max-w-md w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-card-foreground">
            {address ? 'Edit Address' : 'Add Address'}
          </h2>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="bg-red-100 text-red-800 text-sm p-3 rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-card-foreground mb-1">
              Address Name *
            </label>
            <input
              type="text"
              value={formData.name || ''}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, name: e.target.value }))
              }
              placeholder="e.g., Home, Work"
              required
              className="w-full px-3 py-2 border border-border rounded bg-background text-foreground"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-card-foreground mb-1">
              Street Address *
            </label>
            <input
              type="text"
              value={formData.street || ''}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, street: e.target.value }))
              }
              placeholder="123 Main St"
              required
              className="w-full px-3 py-2 border border-border rounded bg-background text-foreground"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-card-foreground mb-1">
                City *
              </label>
              <input
                type="text"
                value={formData.city || ''}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, city: e.target.value }))
                }
                placeholder="New York"
                required
                className="w-full px-3 py-2 border border-border rounded bg-background text-foreground"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-card-foreground mb-1">
                Postal Code
              </label>
              <input
                type="text"
                value={formData.postalCode || ''}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    postalCode: e.target.value,
                  }))
                }
                placeholder="10001"
                className="w-full px-3 py-2 border border-border rounded bg-background text-foreground"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-card-foreground mb-1">
              Phone Number *
            </label>
            <input
              type="tel"
              value={formData.phone || ''}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, phone: e.target.value }))
              }
              placeholder="+1 (555) 123-4567"
              required
              className="w-full px-3 py-2 border border-border rounded bg-background text-foreground"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="default"
              checked={formData.isDefault || false}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  isDefault: e.target.checked,
                }))
              }
              className="w-4 h-4"
            />
            <label
              htmlFor="default"
              className="text-sm text-card-foreground cursor-pointer"
            >
              Set as default delivery address
            </label>
          </div>

          <Button
            type="button"
            onClick={handleGetLocation}
            variant="outline"
            className="w-full gap-2"
            disabled={loading}
          >
            <Navigation className="w-4 h-4" />
            Use Current Location
          </Button>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              onClick={onClose}
              variant="outline"
              className="flex-1"
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/90"
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save Address'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
