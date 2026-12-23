import { VersionInfo } from '@start9labs/start-sdk'

export const v0_19_1_xbt_5 = VersionInfo.of({
  version: '0.19.1-xbt.5:0',
  releaseNotes: {
    en_US: `Rebalancing backoff, exact taproot sizes.
- Automatic rebalancing: a target whose attempts keep failing now waits longer after each failed round in a row (the usual wait, then 1 h, 2, 4, 8, up to 12 h); one success resets it. Before, a target with no route was retried every few minutes all day.
- Coin control channel opens and CPFP now count the sighash byte of taproot signatures (65 bytes on BLAKE2b Bitcoin). A 1 sat/vB open funded by many taproot coins could end just below 1 sat/vB, and nodes relaying from 1 sat/vB dropped it.`,
    es_ES: `Espera progresiva en el rebalanceo y tamaño taproot exacto.
- Rebalanceo automático: un destino que sigue fallando espera más tras cada ronda fallida seguida (la espera normal, luego 1 h, 2, 4, 8, hasta 12 h); un éxito lo reinicia. Antes, un destino sin ruta se reintentaba cada pocos minutos todo el día.
- Las aperturas de canal con control de monedas y el CPFP cuentan ahora el byte de sighash de las firmas taproot (65 bytes en Bitcoin BLAKE2b). Una apertura a 1 sat/vB con muchas monedas taproot podía quedar justo por debajo de 1 sat/vB y los nodos que retransmiten desde 1 sat/vB la descartaban.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: async ({ effects }) => {},
  },
})
