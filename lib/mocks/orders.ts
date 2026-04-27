export type OrderStatus = 'processing' | 'shipped' | 'delivered'
export type DeliveryService = 'CDEK' | 'DHL' | 'Boxberry'

export type Order = {
  id: string
  date: string
  status: OrderStatus
  items: { sku: string; qty: number; size?: number }[]
  totalUSD: number
  trackingNumber?: string
  deliveryService?: DeliveryService
}

export const orders: Order[] = [
  {
    id: 'MG-00041',
    date: '2026-04-12',
    status: 'delivered',
    items: [{ sku: 'MG-R-001', qty: 1, size: 17 }, { sku: 'MG-E-001', qty: 1 }],
    totalUSD: 600,
    trackingNumber: '1234567890',
    deliveryService: 'CDEK',
  },
  {
    id: 'MG-00040',
    date: '2026-04-22',
    status: 'shipped',
    items: [{ sku: 'MG-N-002', qty: 1 }],
    totalUSD: 440,
    trackingNumber: 'DHL5559876',
    deliveryService: 'DHL',
  },
  {
    id: 'MG-00039',
    date: '2026-04-26',
    status: 'processing',
    items: [{ sku: 'MG-R-005', qty: 1, size: 16 }, { sku: 'MG-C-002', qty: 1 }],
    totalUSD: 1800,
  },
]
