import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.19.1-xbt.9:0',
  releaseNotes: {
    en_US: `Peer implementation column, reserved coins stay visible, receive to bc1q or bc1p.
- Channels: a new column "Implementation" says whether each peer runs LND or Core Lightning, from its feature bits (init message while connected, else node announcement): LND sets 2023 (script-enforced lease) or 31 (AMP); CLN sets 43 (peer storage), 47 and 51 without LND's bits. When the bits don't say, it shows "?".
- Coins reserved (leased) by a review that was not completed, or by LND itself, no longer disappear: the UTXO list, the coin pickers (send, coin control open, splice-in) and the on-chain balance keep them, marked "Reserved" with the time left. ThunderHub's own reservations can be released early ("Release"), which also drops that review; LND's own are never touched. Send and CPFP reviews now reserve their coins for exactly 5 minutes.
- The review now says "These coins have been reserved for 5 minutes."
- Receive on-chain: bc1q (P2WPKH) or bc1p (P2TR). It opens on the first unused address of the on-chain change type in Settings (bc1q by default), the arrows browse the other unused ones, and opening it again suggests the first unused one again. Only addresses ThunderHub handed out are offered again, and at most 10 unused per type are kept, so the gap limit does not grow.`,
    es_ES: `Columna de implementación del par, las monedas reservadas siguen a la vista, recibir en bc1q o bc1p.
- Canales: una columna nueva "Implementación" dice si cada par usa LND o Core Lightning, por sus bits de función (mensaje init si está conectado; si no, su anuncio de nodo): LND pone 2023 (arrendamiento por script) o 31 (AMP); CLN pone 43 (almacenamiento para pares), 47 y 51 sin los de LND. Cuando los bits no lo dejan claro, muestra "?".
- Las monedas reservadas por una revisión que no se completó, o por el propio LND, ya no desaparecen: la lista de UTXOs, los selectores de monedas (envío, apertura con control de monedas, splice-in) y el saldo on-chain las siguen mostrando, marcadas como "Reservada" con el tiempo que queda. Las reservas de ThunderHub se pueden liberar antes ("Liberar"), lo que descarta esa revisión; las de LND nunca se tocan. Las revisiones de envío y de CPFP reservan sus monedas exactamente 5 minutos.
- La revisión dice ahora "Se han reservado estas monedas durante 5 minutos."
- Recibir on-chain: bc1q (P2WPKH) o bc1p (P2TR). Se abre en la primera dirección sin usar del tipo de cambio on-chain de Ajustes (bc1q por defecto), las flechas recorren las demás sin usar y al volver a abrir se sugiere otra vez la primera sin usar. Solo se vuelven a ofrecer direcciones que dio ThunderHub, y como mucho 10 sin usar por tipo, para no agrandar el gap limit.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: async ({ effects }) => {},
  },
})
