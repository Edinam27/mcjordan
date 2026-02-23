export function generateProductJsonLd(product: any) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images.map((img: any) => img.url),
    description: `Buy ${product.name} in Ghana. Available in ${product.color} with ${product.storage} storage. Condition: ${product.condition}.`,
    sku: product.id,
    brand: {
      '@type': 'Brand',
      name: 'Apple',
    },
    offers: {
      '@type': 'Offer',
      url: `https://mcjordanishop.com/product/${product.id}`,
      priceCurrency: 'GHS',
      price: product.priceFull,
      priceValidUntil: '2025-12-31',
      itemCondition: product.condition === 'New' ? 'https://schema.org/NewCondition' : 'https://schema.org/UsedCondition',
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: 'Mc Jordan iShop',
      },
    },
  };
}

export function generateBreadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `https://mcjordanishop.com${item.url}`,
    })),
  };
}

