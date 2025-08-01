<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Success Message -->
      <div class="bg-white rounded-lg shadow mb-8">
        <div class="px-4 py-5 sm:p-6 text-center">
          <div class="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
            <svg class="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 class="mt-3 text-2xl font-bold text-gray-900">Ordine confermato!</h1>
          <p class="mt-2 text-sm text-gray-600">
            Grazie per il tuo acquisto. Ti abbiamo inviato una email di conferma con tutti i dettagli.
          </p>
          <div class="mt-4">
            <p class="text-sm text-gray-600">
              Numero ordine: <span class="font-medium text-gray-900">{{ orderNumber }}</span>
            </p>
          </div>
        </div>
      </div>

      <!-- Order Details -->
      <div class="bg-white rounded-lg shadow">
        <div class="px-4 py-5 sm:p-6">
          <h2 class="text-lg font-medium text-gray-900 mb-6">Dettagli ordine</h2>
          
          <!-- Order Items -->
          <div class="space-y-4">
            <div 
              v-for="item in orderItems" 
              :key="item.id"
              class="flex items-center space-x-4 py-4 border-b border-gray-200 last:border-b-0"
            >
              <div class="flex-shrink-0">
                <img 
                  :src="item.image" 
                  :alt="item.title"
                  class="w-16 h-16 object-cover rounded"
                />
              </div>
              
              <div class="flex-1 min-w-0">
                <h3 class="text-sm font-medium text-gray-900">
                  {{ item.title }}
                </h3>
                <p class="text-sm text-gray-600">
                  {{ item.variant }}
                </p>
                
                <!-- SKU Display -->
                <p v-if="item.sku" class="text-xs text-gray-500 mt-1">
                  SKU: {{ item.sku }}
                </p>
              </div>
              
              <div class="flex-shrink-0 text-right">
                <p class="text-sm font-medium text-gray-900">
                  {{ formatPrice(item.price) }}
                </p>
                <p class="text-sm text-gray-600">
                  Quantità: {{ item.quantity }}
                </p>
                <p class="text-sm font-medium text-gray-900">
                  {{ formatPrice(item.price * item.quantity) }}
                </p>
              </div>
            </div>
          </div>
          
          <!-- Order Summary -->
          <div class="mt-8 border-t border-gray-200 pt-6">
            <div class="space-y-3">
              <div class="flex justify-between text-sm">
                <span class="text-gray-600">Subtotale</span>
                <span class="text-gray-900">{{ formatPrice(subtotal) }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-gray-600">Spese di spedizione</span>
                <span class="text-gray-900">{{ formatPrice(shipping) }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-gray-600">IVA</span>
                <span class="text-gray-900">{{ formatPrice(tax) }}</span>
              </div>
              <div class="flex justify-between text-base font-medium">
                <span class="text-gray-900">Totale</span>
                <span class="text-gray-900">{{ formatPrice(total) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Shipping Information -->
      <div class="bg-white rounded-lg shadow mt-8">
        <div class="px-4 py-5 sm:p-6">
          <h2 class="text-lg font-medium text-gray-900 mb-6">Informazioni di spedizione</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 class="text-sm font-medium text-gray-900 mb-2">Indirizzo di fatturazione</h3>
              <div class="text-sm text-gray-600">
                <p>{{ billingAddress.name }}</p>
                <p>{{ billingAddress.street }}</p>
                <p>{{ billingAddress.city }}, {{ billingAddress.postalCode }}</p>
                <p>{{ billingAddress.country }}</p>
              </div>
            </div>
            <div>
              <h3 class="text-sm font-medium text-gray-900 mb-2">Indirizzo di spedizione</h3>
              <div class="text-sm text-gray-600">
                <p>{{ shippingAddress.name }}</p>
                <p>{{ shippingAddress.street }}</p>
                <p>{{ shippingAddress.city }}, {{ shippingAddress.postalCode }}</p>
                <p>{{ shippingAddress.country }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="mt-8 flex flex-col sm:flex-row gap-4">
        <NuxtLink 
          to="/"
          class="flex-1 bg-indigo-600 border border-transparent rounded-md py-3 px-8 flex items-center justify-center text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Continua lo shopping
        </NuxtLink>
        <button 
          @click="downloadInvoice"
          class="flex-1 bg-white border border-gray-300 rounded-md py-3 px-8 flex items-center justify-center text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Scarica fattura
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface OrderItem {
  id: string
  title: string
  variant: string
  sku: string
  price: number
  quantity: number
  image: string
}

interface Address {
  name: string
  street: string
  city: string
  postalCode: string
  country: string
}

// Mock order data - in a real app this would come from the order API
const orderNumber = ref('ORD-2024-001234')

const orderItems = ref<OrderItem[]>([
  {
    id: '1',
    title: 'Maglietta Basic',
    variant: 'Rosso - M',
    sku: 'TSH-001-RED-M',
    price: 29.99,
    quantity: 2,
    image: '/images/tshirt-red.jpg'
  },
  {
    id: '2',
    title: 'Jeans Slim Fit',
    variant: 'Blu - 32',
    sku: 'JNS-002-BLU-32',
    price: 89.99,
    quantity: 1,
    image: '/images/jeans-blue.jpg'
  }
])

const shipping = ref(5.99)
const tax = ref(12.50)

const billingAddress = ref<Address>({
  name: 'Mario Rossi',
  street: 'Via Roma 123',
  city: 'Milano',
  postalCode: '20100',
  country: 'Italia'
})

const shippingAddress = ref<Address>({
  name: 'Mario Rossi',
  street: 'Via Roma 123',
  city: 'Milano',
  postalCode: '20100',
  country: 'Italia'
})

const subtotal = computed(() => {
  return orderItems.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
})

const total = computed(() => {
  return subtotal.value + shipping.value + tax.value
})

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR'
  }).format(price)
}

const downloadInvoice = () => {
  // In a real app, this would generate and download a PDF invoice
  console.log('Downloading invoice for order:', orderNumber.value)
  alert('Funzionalità di download fattura non ancora implementata')
}
</script>