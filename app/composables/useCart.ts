import { ref, computed, watch, readonly } from 'vue'

export interface CartItem {
  id: string
  title: string
  variant: string
  sku: string
  price: number
  quantity: number
  image: string
}

export const useCart = () => {
  const cartItems = ref<CartItem[]>([])
  const isLoading = ref(false)

  // Computed properties
  const itemCount = computed(() => {
    return cartItems.value.reduce((total, item) => total + item.quantity, 0)
  })

  const subtotal = computed(() => {
    return cartItems.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  })

  const total = computed(() => {
    return subtotal.value + shipping.value
  })

  const shipping = ref(5.99)

  // Methods
  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    const existingItem = cartItems.value.find(cartItem => 
      cartItem.id === item.id && cartItem.sku === item.sku
    )

    if (existingItem) {
      existingItem.quantity++
    } else {
      cartItems.value.push({ ...item, quantity: 1 })
    }
  }

  const removeFromCart = (id: string) => {
    cartItems.value = cartItems.value.filter(item => item.id !== id)
  }

  const updateQuantity = (id: string, quantity: number) => {
    const item = cartItems.value.find(item => item.id === id)
    if (item) {
      if (quantity <= 0) {
        removeFromCart(id)
      } else {
        item.quantity = quantity
      }
    }
  }

  const increaseQuantity = (id: string) => {
    const item = cartItems.value.find(item => item.id === id)
    if (item) {
      item.quantity++
    }
  }

  const decreaseQuantity = (id: string) => {
    const item = cartItems.value.find(item => item.id === id)
    if (item && item.quantity > 1) {
      item.quantity--
    } else if (item && item.quantity === 1) {
      removeFromCart(id)
    }
  }

  const clearCart = () => {
    cartItems.value = []
  }

  const getItemBySku = (sku: string) => {
    return cartItems.value.find(item => item.sku === sku)
  }

  const getItemById = (id: string) => {
    return cartItems.value.find(item => item.id === id)
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('it-IT', {
      style: 'currency',
      currency: 'EUR'
    }).format(price)
  }

  // Load cart from localStorage on initialization
  const loadCart = () => {
    if (process.client) {
      const savedCart = localStorage.getItem('cart')
      if (savedCart) {
        try {
          cartItems.value = JSON.parse(savedCart)
        } catch (error) {
          console.error('Error loading cart from localStorage:', error)
        }
      }
    }
  }

  // Save cart to localStorage whenever it changes
  const saveCart = () => {
    if (process.client) {
      localStorage.setItem('cart', JSON.stringify(cartItems.value))
    }
  }

  // Watch for changes and save to localStorage
  watch(cartItems, saveCart, { deep: true })

  // Initialize cart
  loadCart()

  return {
    // State
    cartItems: readonly(cartItems),
    isLoading: readonly(isLoading),
    shipping: readonly(shipping),
    
    // Computed
    itemCount,
    subtotal,
    total,
    
    // Methods
    addToCart,
    removeFromCart,
    updateQuantity,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    getItemBySku,
    getItemById,
    formatPrice,
    loadCart,
    saveCart
  }
}