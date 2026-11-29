import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.19.0-xbt.4:0',
  releaseNotes: {
    en_US: `Fiat prices from NonKYC: Neoxa is shutting down, so the USD price of BTCB2 now comes from NonKYC's BTCB2/USDT market, with Neoxa only as a fallback while it still answers. Everything else is as in 0.19.0-xbt.3 (Lightning Addresses, BOLT 12 receipts).`,
    es_ES: `Precios en fiat de NonKYC: Neoxa cierra, así que el precio en USD de BTCB2 sale ahora del mercado BTCB2/USDT de NonKYC, con Neoxa solo de reserva mientras siga contestando. Todo lo demás, como en 0.19.0-xbt.3 (Lightning Addresses, recibos BOLT 12).`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: async ({ effects }) => {},
  },
})
