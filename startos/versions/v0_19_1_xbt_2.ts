import { VersionInfo } from '@start9labs/start-sdk'

export const v0_19_1_xbt_2 = VersionInfo.of({
  version: '0.19.1-xbt.2:0',
  releaseNotes: {
    en_US: `On-chain, splices, BOLT 12 offers and alerts.
- Chain → "Pending transactions": every unconfirmed wallet transaction with its fee and sat/vB, and "Speed up" at any rate with decimals: replace it (RBF) when it is a plain send, or child pays for parent (CPFP) otherwise. Channel opens, closes and splices are never replaced. Pending transactions and the coins they create share a number.
- Splice transactions show their real confirmations (LND leaves them at 0 when the wallet has no output in them), the peer, who started them and what each side added or took out.
- New "Splicings" page: every splice of every channel, with capacity before and after, fee and transaction.
- New "BOLT12 offers" page: create offers with or without an amount, with an expiry or none, optionally hiding your node behind blinded paths; QR, copy, enable and disable.
- Settings → Telegram alerts with your own bot: payments, on-chain, channel opens and closes, splices.
- Live updates no longer stop after LND restarts; balances refresh by themselves.
- Closed channels: put what came back into another channel (splice-in). Closing a channel is cooperative by default, force close is the second choice.
- The resize icon is crossed out when the peer does not support splicing.`,
    es_ES: `On-chain, splices, ofertas BOLT 12 y avisos.
- Cadena → "Transacciones pendientes": cada transacción sin confirmar de la cartera con su comisión y sat/vB, y "Acelerar" a cualquier tasa con decimales: reemplazarla (RBF) si es un envío normal, o que el hijo pague por el padre (CPFP) si no. Las aperturas, cierres y splices de canal nunca se reemplazan. Las pendientes y las monedas que crean comparten número.
- Las transacciones de splice muestran sus confirmaciones reales (LND las deja en 0 si la cartera no tiene salida en ellas), el otro nodo, quién lo inició y lo que puso o sacó cada lado.
- Página nueva "Splicings": todos los splices de cada canal, con capacidad antes y después, comisión y transacción.
- Página nueva "Ofertas BOLT12": crea ofertas con o sin importe, con caducidad o sin ella, ocultando si quieres tu nodo tras rutas ciegas; QR, copiar, activar y desactivar.
- Ajustes → avisos por Telegram con tu propio bot: pagos, on-chain, aperturas y cierres de canal, splices.
- Las actualizaciones en directo ya no se paran tras reiniciar LND; los saldos se refrescan solos.
- Canales cerrados: mete lo que volvió en otro canal (splice-in). Cerrar un canal es cooperativo por defecto; el forzado es la segunda opción.
- El icono de cambiar tamaño sale tachado si el otro nodo no admite splicing.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: async ({ effects }) => {},
  },
})
