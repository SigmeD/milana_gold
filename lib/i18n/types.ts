export type Locale = 'ru' | 'en' | 'tr'

// All locales the architecture supports. Used by getTranslations and plurals.
export const ALL_LOCALES: Locale[] = ['ru', 'en', 'tr']

// Locales currently shipped — only these appear in LanguageSwitch and have
// app/<locale>/* routes wired up. To ship TR:
//   1) replace strings in lib/i18n/tr.ts with native-reviewed translations
//   2) duplicate app/en/* → app/tr/* (mechanical find-replace)
//   3) add 'tr' to this array
export const SHIPPED_LOCALES: Locale[] = ['ru', 'en']

export const LOCALE_LABELS: Record<Locale, string> = {
  ru: 'RU',
  en: 'EN',
  tr: 'TR',
}

export type Translations = {
  nav: {
    catalog: string
    saray: string
    gift: string
    about: string
    account: string
    cart: string
    search: string
  }
  hero: { title: string; subtitle: string; ctaAR: string; ctaCatalog: string }
  categories: { rings: string; earrings: string; chains: string; necklaces: string; viewAll: string }
  saray: {
    teaserTitle: string
    teaserSubtitle: string
    teaserCTA: string
    pageSubtitle: string
    storyHeadline: string
    ctaCatalog: string
  }
  arPromo: { title: string; subtitle: string; mockNote: string }
  editorialStory: {
    madeIn: { title: string; body: string }
    crafted: { title: string; body: string }
    delivered: { title: string; body: string }
  }
  product: {
    addToBag: string
    tryAR: string
    sizeGuide: string
    inStock: string
    outOfStock: string
    sku: string
    description: string
    specifications: string
    madeInIstanbul: string
    deliveryReturns: string
    youMightLike: string
    arBadge: string
  }
  catalog: {
    title: string
    filterTitle: string
    sortBy: string
    sortCurated: string
    sortNew: string
    sortPriceAsc: string
    sortPriceDesc: string
    arOnly: string
    metal: string
    weight: string
    size: string
    price: string
    collection: string
    clearAll: string
  }
  ar: { title: string; statusNote: string; takePhoto: string; addToCart: string }
  cart: {
    title: string
    empty: string
    emptyCTA: string
    subtotal: string
    shipping: string
    shippingFree: string
    total: string
    checkout: string
    remove: string
  }
  checkout: {
    title: string
    address: string
    delivery: string
    payment: string
    placeOrder: string
    orderSuccessHeading: string
    continueShopping: string
  }
  account: {
    title: string
    orders: string
    addresses: string
    wishlist: string
    settings: string
    orderId: string
    orderDate: string
    orderStatus: string
    statusProcessing: string
    statusShipped: string
    statusDelivered: string
    viewDetails: string
    loginAsMaria: string
  }
  gift: {
    title: string
    step1: string
    step2: string
    step3: string
    for: { wife: string; mother: string; daughter: string; friend: string; self: string }
    budget: string
    occasion: { anniversary: string; birthday: string; wedding: string; justBecause: string }
    seeSuggestions: string
    next: string
    back: string
  }
  about: { title: string; lead: string; visitUs: string; address: string }
  footer: { rights: string; lang: string; theme: string }
  common: { close: string; loading: string; error: string }
}
