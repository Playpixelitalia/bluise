<template>
  <div class="cart-item">
    <div class="cart-item-image">
      <img 
        :src="item.image" 
        :alt="item.title"
        class="w-16 h-16 object-cover rounded"
      />
    </div>
    
    <div class="cart-item-details">
      <h3 class="cart-item-title font-medium text-gray-900">
        {{ item.title }}
      </h3>
      
      <div class="cart-item-variant text-sm text-gray-600">
        {{ item.variant }}
      </div>
      
      <!-- SKU Display -->
      <div v-if="item.sku" class="cart-item-sku text-xs text-gray-500 mt-1">
        SKU: {{ item.sku }}
      </div>
      
      <div class="cart-item-price text-sm font-medium text-gray-900">
        {{ formatPrice(item.price) }}
      </div>
    </div>
    
    <div class="cart-item-quantity">
      <div class="flex items-center space-x-2">
        <button 
          @click="$emit('decrease-quantity', item.id)"
          class="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
        >
          -
        </button>
        <span class="w-8 text-center">{{ item.quantity }}</span>
        <button 
          @click="$emit('increase-quantity', item.id)"
          class="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
        >
          +
        </button>
      </div>
    </div>
    
    <div class="cart-item-total">
      <span class="font-medium text-gray-900">
        {{ formatPrice(item.price * item.quantity) }}
      </span>
    </div>
    
    <button 
      @click="$emit('remove-item', item.id)"
      class="cart-item-remove text-red-500 hover:text-red-700"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>
  </div>
</template>

<script setup lang="ts">
interface CartItem {
  id: string
  title: string
  variant: string
  sku: string
  price: number
  quantity: number
  image: string
}

interface Props {
  item: CartItem
}

defineProps<Props>()

const emit = defineEmits<{
  'increase-quantity': [id: string]
  'decrease-quantity': [id: string]
  'remove-item': [id: string]
}>()

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR'
  }).format(price)
}
</script>

<style scoped>
.cart-item {
  @apply flex items-center space-x-4 p-4 border-b border-gray-200;
}

.cart-item-details {
  @apply flex-1;
}

.cart-item-sku {
  @apply text-gray-500 text-xs;
}

.cart-item-quantity {
  @apply flex items-center;
}

.cart-item-total {
  @apply text-right;
}

.cart-item-remove {
  @apply p-2 hover:bg-gray-100 rounded-full;
}
</style>