# Mostrare SKU in Shopify - Carrello e Conferma Ordine

Questa guida ti mostra come implementare la visualizzazione dello SKU del prodotto sia nel carrello che nella pagina di conferma d'ordine in Shopify.

## 📋 Contenuti

1. [SKU nel Carrello](#sku-nel-carrello)
2. [SKU nella Conferma Ordine (Shopify Plus)](#sku-nella-conferma-ordine-shopify-plus)
3. [SKU nelle Email di Conferma (Non-Plus)](#sku-nelle-email-di-conferma-non-plus)
4. [Personalizzazione CSS](#personalizzazione-css)
5. [Troubleshooting](#troubleshooting)

## 🛒 SKU nel Carrello

### File: `cart-items.liquid`

Il file `cart-items.liquid` è stato modificato per includere la visualizzazione dello SKU. La parte chiave è:

```liquid
<!-- SKU Display -->
{%- if item.sku != blank -%}
  <div class="cart-item__sku">
    <small class="text-muted">SKU: {{ item.sku }}</small>
  </div>
{%- endif -%}
```

### Implementazione:

1. **Trova il tuo template del carrello** nel tuo tema Shopify
2. **Cerca il ciclo `{% for item in cart.items %}`**
3. **Aggiungi il codice SKU** dopo le informazioni del prodotto e prima della quantità

### Posizione tipica nel tema:
- `sections/cart-items.liquid`
- `snippets/cart-item.liquid`
- `templates/cart.liquid`

## 📧 SKU nella Conferma Ordine (Shopify Plus)

### File: `checkout.liquid`

Se hai Shopify Plus, puoi personalizzare la pagina di checkout. Il file include:

- Template completo per la pagina di conferma
- Tabella con colonna SKU dedicata
- Stili CSS integrati per una presentazione professionale

### Implementazione:

1. **Vai su Shopify Admin > Temi**
2. **Modifica il tema attivo**
3. **Cerca il file `checkout.liquid`**
4. **Sostituisci il contenuto** con quello fornito

### Note importanti:
- Disponibile solo con Shopify Plus
- Il file `checkout.liquid` è globale per tutti i temi
- Le modifiche si applicano immediatamente

## 📬 SKU nelle Email di Conferma (Non-Plus)

### File: `order-confirmation-email.liquid`

Per utenti senza Shopify Plus, puoi modificare le email di conferma ordine.

### Implementazione:

1. **Vai su Shopify Admin > Impostazioni > Notifiche**
2. **Clicca su "Conferma ordine"**
3. **Modifica il template email**
4. **Aggiungi la colonna SKU** nella tabella prodotti

### Codice da aggiungere nell'email:

```liquid
{% for line in line_items %}
  <tr>
    <td>{{ line.title }}</td>
    <td>
      {% if line.sku != blank %}
        <span class="sku">{{ line.sku }}</span>
      {% else %}
        <span class="sku-empty">-</span>
      {% endif %}
    </td>
    <td>{{ line.quantity }}</td>
    <td>{{ line.final_line_price | money }}</td>
  </tr>
{% endfor %}
```

## 🎨 Personalizzazione CSS

### File: `cart-items.css`

Il file CSS include stili per:
- Visualizzazione SKU con font monospace
- Design responsive
- Colori e spaziature ottimizzate

### Personalizzazione:

```css
.cart-item__sku small {
  font-family: 'Courier New', monospace;
  background-color: #f8f9fa;
  padding: 0.25rem 0.5rem;
  border-radius: 3px;
  font-size: 0.8rem;
  color: #666;
  border: 1px solid #e9ecef;
}
```

### Modifiche consigliate:
- Cambia `background-color` per il colore di sfondo
- Modifica `color` per il colore del testo
- Aggiusta `font-size` per la dimensione del font

## 🔧 Troubleshooting

### Problema: SKU non appare
**Soluzione:**
1. Verifica che i prodotti abbiano SKU impostati
2. Controlla la sintassi Liquid: `{% if item.sku != blank %}`
3. Assicurati che il file sia salvato correttamente

### Problema: Layout rotto
**Soluzione:**
1. Verifica che il CSS sia caricato correttamente
2. Controlla la compatibilità con il tema esistente
3. Testa su dispositivi mobili

### Problema: SKU appare vuoto
**Soluzione:**
1. Controlla che `item.sku` sia la variabile corretta
2. Verifica che i prodotti abbiano SKU nelle varianti
3. Usa `{{ item.variant.sku }}` se necessario

## 📱 Responsive Design

Tutti i template sono ottimizzati per dispositivi mobili:

- **Desktop:** Layout completo con tutte le colonne
- **Tablet:** Layout adattato con colonne ridotte
- **Mobile:** Layout verticale con informazioni impilate

## 🎯 Best Practices

1. **Non invasivo:** Lo SKU è mostrato in modo discreto
2. **Consistente:** Stesso stile in tutto il sito
3. **Accessibile:** Contrasto e dimensioni appropriate
4. **Responsive:** Funziona su tutti i dispositivi

## 🔄 Variabili Liquid Utili

### Per il Carrello:
- `{{ item.sku }}` - SKU della variante
- `{{ item.variant.sku }}` - SKU alternativo
- `{{ item.product.title }}` - Nome del prodotto

### Per la Conferma Ordine:
- `{{ line_item.sku }}` - SKU del prodotto
- `{{ checkout.line_items }}` - Tutti i prodotti ordinati
- `{{ order.line_items }}` - Prodotti dell'ordine (email)

## 📞 Supporto

Se hai problemi con l'implementazione:

1. **Verifica la sintassi** del codice Liquid
2. **Controlla i log** del tema per errori
3. **Testa in modalità preview** prima di pubblicare
4. **Contatta il supporto** Shopify se necessario

---

**Nota:** Questi template sono compatibili con Shopify 2.0 e temi Dawn. Per temi più vecchi, potrebbe essere necessario adattare il codice.