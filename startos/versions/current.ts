import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.19.0-xbt.5:0',
  releaseNotes: {
    en_US: `NonKYC renamed the market: on 1 Dec 2026 BTCB2/USDT became XBT/USDT and the old name stopped answering, so the USD price went blank. The price is read from XBT_USDT again, with BTCB2_USDT only as a last resort and Neoxa after it. Everything else is as in 0.19.0-xbt.4.`,
    es_ES: `NonKYC renombró el mercado: el 1 dic 2026 BTCB2/USDT pasó a llamarse XBT/USDT y el nombre viejo dejó de contestar, así que el precio en USD se quedaba en blanco. El precio vuelve a leerse de XBT_USDT, con BTCB2_USDT solo como último recurso y Neoxa detrás. Todo lo demás, como en 0.19.0-xbt.4.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: async ({ effects }) => {},
  },
})
