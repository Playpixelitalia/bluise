<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-white rounded-lg shadow">
        <div class="px-4 py-5 sm:p-6">
          <h1 class="text-2xl font-bold text-gray-900 mb-6">Carrello</h1>
          
          <div v-if="cartItems.length === 0" class="text-center py-12">
            <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <h3 class="mt-2 text-sm font-medium text-gray-900">Il carrello è vuoto</h3>
            <p class="mt-1 text-sm text-gray-500">Inizia ad aggiungere prodotti al tuo carrello.</p>
            <div class="mt-6">
              <NuxtLink to="/" class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                Continua lo shopping
              </NuxtLink>
            </div>
          </div>
          
          <div v-else class="space-y-6">
            <!-- Cart Items -->
            <div class="border-t border-gray-200">
              <CartItem
                v-for="item in cartItems"
                :key="item.id"
                :item="item"
                @increase-quantity="increaseQuantity"
                @decrease-quantity="decreaseQuantity"
                @remove-item="removeFromCart"
              />
            </div>
            
            <!-- Cart Summary -->
            <div class="border-t border-gray-200 pt-6">
              <div class="flex justify-between text-base font-medium text-gray-900">
                <p>Subtotale</p>
                <p>{{ formatPrice(subtotal) }}</p>
              </div>
              <div class="flex justify-between text-sm text-gray-600 mt-2">
                <p>Spese di spedizione</p>
                <p>{{ formatPrice(shipping) }}</p>
              </div>
              <div class="flex justify-between text-lg font-medium text-gray-900 mt-4 pt-4 border-t border-gray-200">
                <p>Totale</p>
                <p>{{ formatPrice(total) }}</p>
              </div>
              
              <div class="mt-6">
                <button 
                  @click="proceedToCheckout"
                  class="w-full bg-indigo-600 border border-transparent rounded-md py-3 px-8 flex items-center justify-center text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Procedi all'acquisto
                </button>
              </div>
              
              <div class="mt-6 flex justify-center text-sm text-center text-gray-500">
                <p>
                  oppure
                  <NuxtLink to="/" class="text-indigo-600 font-medium hover:text-indigo-500">
                    continua lo shopping
                  </NuxtLink>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCart } from '~/composables/useCart'

const { 
  cartItems, 
  subtotal, 
  total, 
  shipping, 
  formatPrice, 
  increaseQuantity, 
  decreaseQuantity, 
  removeFromCart 
} = useCart()

const proceedToCheckout = () => {
  // Navigate to checkout page
  navigateTo('/checkout')
}
</script>