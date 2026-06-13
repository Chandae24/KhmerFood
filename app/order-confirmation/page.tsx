import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { CheckCircle, Clock, Truck } from 'lucide-react'

export default function OrderConfirmationPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header user={null} />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-card rounded-lg p-12 text-center space-y-6">
            <div className="flex justify-center">
              <CheckCircle className="w-20 h-20 text-secondary" />
            </div>

            <h1 className="text-4xl font-bold text-foreground">
              Order Confirmed!
            </h1>

            <p className="text-lg text-muted-foreground">
              Thank you for your order. We&apos;re preparing your delicious Khmer dishes with care.
            </p>

            {/* Order Status Timeline */}
            <div className="space-y-4 my-8">
              <div className="flex items-center gap-4">
                <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0" />
                <div className="text-left">
                  <p className="font-semibold text-foreground">Order Confirmed</p>
                  <p className="text-sm text-muted-foreground">Your order has been received</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Clock className="w-6 h-6 text-muted flex-shrink-0" />
                <div className="text-left">
                  <p className="font-semibold text-foreground">Preparing</p>
                  <p className="text-sm text-muted-foreground">We&apos;re preparing your food</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Truck className="w-6 h-6 text-muted flex-shrink-0" />
                <div className="text-left">
                  <p className="font-semibold text-foreground">On the Way</p>
                  <p className="text-sm text-muted-foreground">Delivery to your address</p>
                </div>
              </div>
            </div>

            <div className="bg-primary/10 rounded-lg p-6 text-left">
              <h3 className="font-semibold text-foreground mb-3">What&apos;s Next?</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Your order will be prepared in 20-30 minutes</li>
                <li>• We will send you a delivery notification shortly</li>
                <li>• You can track your order in your profile</li>
                <li>• Estimated delivery time: 45-60 minutes</li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-base"
              >
                <Link href="/profile">View Order</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="text-base"
              >
                <Link href="/">Continue Shopping</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
