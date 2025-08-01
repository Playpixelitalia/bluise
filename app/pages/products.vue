<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-4">I nostri prodotti</h1>
        <p class="text-gray-600">Scopri la nostra collezione di prodotti di qualità</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Mock products data - in a real app this would come from an API
const products = ref([
  {
    id: '1',
    title: 'Maglietta Basic',
    variant: 'Rosso - M',
    sku: 'TSH-001-RED-M',
    price: 29.99,
    image: 'https://via.placeholder.com/300x400/ff6b6b/ffffff?text=Maglietta+Ross'
  },
  {
    id: '2',
    title: 'Maglietta Basic',
    variant: 'Blu - L',
    sku: 'TSH-001-BLU-L',
    price: 29.99,
    image: 'https://via.placeholder.com/300x400/4ecdc4/ffffff?text=Maglietta+Blu'
  },
  {
    id: '3',
    title: 'Jeans Slim Fit',
    variant: 'Blu - 32',
    sku: 'JNS-002-BLU-32',
    price: 89.99,
    image: 'https://via.placeholder.com/300x400/45b7d1/ffffff?text=Jeans+Blu'
  },
  {
    id: '4',
    title: 'Jeans Slim Fit',
    variant: 'Nero - 34',
    sku: 'JNS-002-BLK-34',
    price: 89.99,
    image: 'https://via.placeholder.com/300x400/96ceb4/ffffff?text=Jeans+Nero'
  },
  {
    id: '5',
    title: 'Scarpe Sneakers',
    variant: 'Bianco - 42',
    sku: 'SNK-003-WHT-42',
    price: 129.99,
    image: 'https://via.placeholder.com/300x400/feca57/ffffff?text=Sneakers'
  },
  {
    id: '6',
    title: 'Cappello Baseball',
    variant: 'Nero - One Size',
    sku: 'CAP-004-BLK-OS',
    price: 24.99,
    image: 'https://via.placeholder.com/300x400/ff9ff3/ffffff?text=Cappello'
  }
])
</script>