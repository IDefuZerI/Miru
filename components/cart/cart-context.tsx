'use client'

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useTransition,
} from 'react'
import {
  createCart,
  addCartLines,
  updateCartLines,
  removeCartLines,
  getCart,
} from '@/lib/shopify'
import type { ShopifyCart, Product, ProductVariant } from '@/lib/shopify/types'

const CART_ID_KEY = 'shopify_cart_id'

type CartContextType = {
  cart: ShopifyCart | null
  isLoading: boolean
  addItem: (variant: ProductVariant, product: Product) => Promise<void>
  updateItem: (lineId: string, quantity: number) => Promise<void>
  removeItem: (lineId: string) => Promise<void>
  cartCount: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<ShopifyCart | null>(null)
  const [isLoading, startTransition] = useTransition()

  useEffect(() => {
    const initCart = async () => {
      const storedCartId = localStorage.getItem(CART_ID_KEY)
      if (storedCartId) {
        try {
          const existingCart = await getCart(storedCartId)
          if (existingCart) {
            setCart(existingCart)
            return
          }
        } catch (error) {
          console.error('Failed to fetch existing cart:', error)
        }
      }
      try {
        const newCart = await createCart()
        localStorage.setItem(CART_ID_KEY, newCart.id)
        setCart(newCart)
      } catch (error) {
        console.error('Failed to create cart:', error)
      }
    }
    initCart()
  }, [])

  const addItem = useCallback(
    async (variant: ProductVariant, _product: Product) => {
      if (!cart) return
      startTransition(async () => {
        try {
          const updatedCart = await addCartLines(cart.id, [
            { merchandiseId: variant.id, quantity: 1 },
          ])
          setCart(updatedCart)
        } catch (error) {
          console.error('Failed to add item:', error)
        }
      })
    },
    [cart],
  )

  const updateItem = useCallback(
    async (lineId: string, quantity: number) => {
      if (!cart) return
      startTransition(async () => {
        try {
          const updatedCart = await updateCartLines(cart.id, [
            { id: lineId, quantity },
          ])
          setCart(updatedCart)
        } catch (error) {
          console.error('Failed to update item:', error)
        }
      })
    },
    [cart],
  )

  const removeItem = useCallback(
    async (lineId: string) => {
      if (!cart) return
      startTransition(async () => {
        try {
          const updatedCart = await removeCartLines(cart.id, [lineId])
          setCart(updatedCart)
        } catch (error) {
          console.error('Failed to remove item:', error)
        }
      })
    },
    [cart],
  )

  const cartCount =
    cart?.lines.edges.reduce((sum, edge) => sum + edge.node.quantity, 0) ?? 0

  return (
    <CartContext.Provider
      value={{
        cart,
        isLoading,
        addItem,
        updateItem,
        removeItem,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
