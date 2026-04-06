'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { useCart } from '@/components/cart/cart-context'
import { formatPrice } from '@/lib/shopify/utils'
import { Spinner } from '@/components/ui/spinner'

interface CartDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CartDrawer({ open, onOpenChange }: CartDrawerProps) {
  const { cart, isLoading, updateItem, removeItem } = useCart()

  const lines = cart?.lines.edges ?? []
  const totalAmount = cart?.cost.totalAmount

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex w-full flex-col sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2 text-lg font-bold uppercase tracking-wide">
            <ShoppingBag className="h-5 w-5" />
            Cart
            {lines.length > 0 && (
              <span className="text-muted-foreground">({lines.length})</span>
            )}
          </SheetTitle>
          <SheetDescription className="sr-only">
            Your shopping cart
          </SheetDescription>
        </SheetHeader>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
              <ShoppingBag className="h-10 w-10 text-muted-foreground" />
            </div>
            <p className="text-center text-muted-foreground">
              Your cart is empty
            </p>
            <Button asChild onClick={() => onOpenChange(false)}>
              <Link href="/products">Continue Shopping</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto py-4">
              <div className="flex flex-col gap-4">
                {lines.map(({ node: line }) => {
                  const imageUrl =
                    line.merchandise.product.images.edges[0]?.node.url
                  const productTitle = line.merchandise.product.title
                  const variantTitle = line.merchandise.title

                  return (
                    <div
                      key={line.id}
                      className="flex gap-4 rounded-lg border border-border bg-card p-3"
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md bg-muted">
                        {imageUrl ? (
                          <Image
                            src={imageUrl}
                            alt={productTitle}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center">
                            <ShoppingBag className="h-8 w-8 text-muted-foreground" />
                          </div>
                        )}
                      </div>
                      <div className="flex flex-1 flex-col">
                        <h4 className="line-clamp-1 text-sm font-semibold text-foreground">
                          {productTitle}
                        </h4>
                        {variantTitle !== 'Default Title' && (
                          <p className="text-xs text-muted-foreground">
                            {variantTitle}
                          </p>
                        )}
                        <p className="mt-1 text-sm font-bold text-primary">
                          {formatPrice(
                            line.merchandise.price.amount,
                            line.merchandise.price.currencyCode
                          )}
                        </p>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-7 w-7"
                              onClick={() =>
                                updateItem(line.id, line.quantity - 1)
                              }
                              disabled={line.quantity <= 1 || isLoading}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center text-sm font-medium">
                              {line.quantity}
                            </span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-7 w-7"
                              onClick={() =>
                                updateItem(line.id, line.quantity + 1)
                              }
                              disabled={isLoading}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-destructive hover:bg-destructive/10 hover:text-destructive"
                            onClick={() => removeItem(line.id)}
                            disabled={isLoading}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="border-t border-border pt-4">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">
                  Total:
                </span>
                <span className="text-xl font-bold text-foreground">
                  {totalAmount
                    ? formatPrice(totalAmount.amount, totalAmount.currencyCode)
                    : '$0.00'}
                </span>
              </div>
              <Button
                className="w-full"
                size="lg"
                asChild
                disabled={isLoading || !cart?.checkoutUrl}
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <Spinner size="sm" />
                    Loading...
                  </span>
                ) : (
                  <a
                    href={cart?.checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Proceed to Checkout
                  </a>
                )}
              </Button>
              <Button
                variant="outline"
                className="mt-2 w-full"
                onClick={() => onOpenChange(false)}
              >
                Continue Shopping
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
