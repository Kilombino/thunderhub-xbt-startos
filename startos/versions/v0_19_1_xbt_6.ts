import { VersionInfo } from '@start9labs/start-sdk'

export const v0_19_1_xbt_6 = VersionInfo.of({
  version: '0.19.1-xbt.6:0',
  releaseNotes: {
    en_US: `In-flight cap in the channel list.
- New column group "In-flight cap" in Channels, hidden by default (turn it on in Columns): "Ours" is the most we can have in payments in flight on the channel at once (the peer's limit on us), "Peer's" the most the peer can send to us.
- After a splice the cap can stay at the old opening value until a reconnection raises it, and a payment over it finds no route. A cap below the channel size is marked with a warning and a tooltip; the normal 99 % cap and caps above the channel size (after a splice-out) are not marked. Peers that set no cap show "No limit".
- Sortable like the other columns. Saved column choices are kept: the new columns start hidden for everyone.`,
    es_ES: `Límite en vuelo en la lista de canales.
- Nuevo grupo de columnas "Límite en vuelo" en Canales, oculto por defecto (se activa en Columns): "Nuestro" es lo máximo que podemos tener en pagos en vuelo por el canal a la vez (el límite que nos pone el par), "Del par" lo máximo que el par puede enviarnos.
- Tras un splice el límite puede quedarse en el valor de la apertura hasta que una reconexión lo sube, y un pago que lo supere no encuentra ruta. Un límite menor que el tamaño del canal se marca con un aviso y una explicación; el límite normal del 99 % y los mayores que el canal (tras un splice-out) no se marcan. Los pares que no ponen límite muestran "Sin límite".
- Se puede ordenar como las demás columnas. Se respeta la elección de columnas guardada: las nuevas empiezan ocultas para todos.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: async ({ effects }) => {},
  },
})
