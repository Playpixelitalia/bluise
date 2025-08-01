<template>
  <div class="product-card bg-white rounded-lg shadow-md overflow-hidden">
    <div class="product-image">
      <img 
        :src="product.image" 
        :alt="product.title"
        class="w-full h-48 object-cover"
      />
    </div>
    
    <div class="p-4">
      <h3 class="product-title text-lg font-medium text-gray-900 mb-2">
        {{ product.title }}
      </h3>
      
      <p class="product-variant text-sm text-gray-600 mb-2">
        {{ product.variant }}
      </p>
      
      <!-- SKU Display -->
      <p v-if="product.sku" class="product-sku text-xs text-gray-500 mb-3">
        SKU: {{ product.sku }}
      </p>
      
      <div class="product-price text-xl font-bold text-gray-900 mb-4">
        {{ formatPrice(product.price) }}
      </div>
      
      <button 
        @click="addToCart"
        :disabled="isAddingToCart"
        class="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span v-if="isAddingToCart">Aggiungendo...</span>
        <span v-else>Aggiungi al carrello</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useCart } from '~/composables/useCart'

interface Product {
  id: string
  title: string
  variant: string
  sku: string
  price: number
  image: string
}

interface Props {
  product: Product
}

const props = defineProps<Props>()
const { addToCart: addToCartComposable, formatPrice } = useCart()

const isAddingToCart = ref(false)

const addToCart = async () => {
  isAddingToCart.value = true
  
  try {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500))
    
    addToCartComposable({
      id: props.product.id,
      title: props.product.title,
      variant: props.product.variant,
      sku: props.product.sku,
      price: props.product.price,
      image: props.product.image
    })
    
    // Show success message (you could use a toast notification here)
    console.log('Prodotto aggiunto al carrello:', props.product.title)
  } catch (error) {
    console.error('Errore nell\'aggiunta al carrello:', error)
  } finally {
    isAddingToCart.value = false
  }
}
</script>

<style scoped>
.product-card {
  @apply transition-transform duration-200 hover:scale-105;
}

.product-sku {
  @apply font-mono;
}
</style>