# Implementazione SKU nel Carrello e Conferma Ordine

Questo documento descrive l'implementazione della visualizzazione SKU nel carrello e nella pagina di conferma ordine, seguendo i pattern di Shopify ma adattati per Vue.js/Nuxt.js.

## 🎯 Funzionalità Implementate

### 1. Visualizzazione SKU nel Carrello
- **Componente**: `app/components/commons/CartItem.vue`
- **Funzionalità**: Mostra lo SKU di ogni prodotto nel carrello
- **Stile**: Testo grigio chiaro e più piccolo per non essere invasivo

```vue
<!-- SKU Display -->
<div v-if="item.sku" class="cart-item-sku text-xs text-gray-500 mt-1">
  SKU: {{ item.sku }}
</div>
```

### 2. Visualizzazione SKU nella Conferma Ordine
- **Pagina**: `app/pages/checkout/confirmation.vue`
- **Funzionalità**: Mostra lo SKU di ogni prodotto nella pagina di conferma
- **Layout**: Informazioni di dettaglio sotto al nome del prodotto

```vue
<!-- SKU Display -->
<p v-if="item.sku" class="text-xs text-gray-500 mt-1">
  SKU: {{ item.sku }}
</p>
```

### 3. Gestione Stato del Carrello
- **Composable**: `app/composables/useCart.ts`
- **Funzionalità**: Gestione completa del carrello con persistenza localStorage
- **Metodi**: Aggiunta, rimozione, modifica quantità, ricerca per SKU

```typescript
const getItemBySku = (sku: string) => {
  return cartItems.value.find(item => item.sku === sku)
}
```

## 📁 Struttura dei File

```
app/
├── components/
│   └── commons/
│       ├── CartItem.vue          # Componente singolo item carrello
│       └── ProductCard.vue       # Card prodotto con SKU
├── composables/
│   └── useCart.ts               # Gestione stato carrello
├── pages/
│   ├── cart.vue                 # Pagina carrello
│   ├── products.vue             # Pagina prodotti
│   └── checkout/
│       └── confirmation.vue     # Pagina conferma ordine
└── components/partials/
    └── header.vue               # Header con icona carrello
```

## 🎨 Design e UX

### Best Practices Implementate:
1. **SKU non invasivo**: Testo grigio chiaro e più piccolo
2. **Posizionamento**: Sotto al nome del prodotto, non nel titolo
3. **Condizionale**: Mostrato solo se presente
4. **Font monospace**: Per SKU per migliore leggibilità

### Stili CSS:
```css
.cart-item-sku {
  @apply text-gray-500 text-xs;
}

.product-sku {
  @apply font-mono;
}
```

## 🔧 Utilizzo

### Aggiungere un prodotto al carrello:
```typescript
const { addToCart } = useCart()

addToCart({
  id: '1',
  title: 'Maglietta Basic',
  variant: 'Rosso - M',
  sku: 'TSH-001-RED-M',
  price: 29.99,
  image: '/images/tshirt-red.jpg'
})
```

### Cercare un prodotto per SKU:
```typescript
const { getItemBySku } = useCart()
const item = getItemBySku('TSH-001-RED-M')
```

## 🚀 Pagine Disponibili

1. **`/products`** - Catalogo prodotti con SKU visibile
2. **`/cart`** - Carrello con SKU per ogni prodotto
3. **`/checkout/confirmation`** - Conferma ordine con SKU

## 📱 Responsive Design

Tutti i componenti sono completamente responsive e utilizzano Tailwind CSS per:
- Layout adattivo
- Spaziature consistenti
- Tipografia scalabile
- Icone SVG ottimizzate

## 🔄 Persistenza Dati

Il carrello viene salvato automaticamente in localStorage e ripristinato al caricamento della pagina.

## 🎯 Prossimi Sviluppi

1. **Integrazione API**: Collegamento con backend Shopify
2. **Notifiche**: Toast per conferma aggiunta al carrello
3. **Filtri**: Ricerca prodotti per SKU
4. **Export**: Generazione PDF con SKU
5. **Analytics**: Tracking interazioni con SKU

## 📋 Checklist Implementazione

- [x] Visualizzazione SKU nel carrello
- [x] Visualizzazione SKU nella conferma ordine
- [x] Gestione stato carrello con composable
- [x] Persistenza localStorage
- [x] Design responsive
- [x] Componenti riutilizzabili
- [x] TypeScript support
- [x] Tailwind CSS styling
- [x] Icona carrello con contatore
- [x] Pagina prodotti di esempio

## 🛠️ Tecnologie Utilizzate

- **Vue.js 3** - Framework frontend
- **Nuxt.js 3** - Framework full-stack
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Composition API** - Gestione stato
- **LocalStorage** - Persistenza dati