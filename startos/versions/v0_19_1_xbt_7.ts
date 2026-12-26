import { VersionInfo } from '@start9labs/start-sdk'

export const v0_19_1_xbt_7 = VersionInfo.of({
  version: '0.19.1-xbt.7:0',
  releaseNotes: {
    en_US: `HTLCs in flight, inbound liquidity, on-chain change type.
- New page "HTLCs in flight" in the menu: every pending HTLC of every channel, with its direction, amount, expiry height and blocks left, payment hash, and whether it is a forward (with the channel and peer on the other side), a payment of this node or one paid to it. The header shows how many HTLCs are in flight and their sats, and the Lightning balance shows outbound and inbound liquidity.
- Channels: the channel id column can be hidden like the others, and a new column "Announces 517" says whether the peer sets the splice in-flight cap feature bit (516/517); it starts hidden, in the In-flight cap group.
- New setting, On-chain change: the address type of the change of every transaction ThunderHub builds, P2WPKH (bc1q, the default) or P2TR (bc1p). On-chain sends are now built by ThunderHub (any fee rate with decimals) and, like coin control channel opens, CPFP and splices, show the full change address and its type before anything is signed. A splice out with no address goes to a new wallet address of that type.
- Coin lists leave out coins spent by unconfirmed transactions or leased.
- The database gets a new table (wallet_settings).`,
    es_ES: `HTLCs en vuelo, liquidez entrante y tipo de cambio on-chain.
- Nueva página "HTLCs en vuelo" en el menú: todos los HTLC pendientes de todos los canales, con su sentido, importe, altura de caducidad y bloques que quedan, hash del pago, y si es un reenvío (con el canal y el par del otro lado), un pago de este nodo o un cobro. La cabecera muestra cuántos HTLC hay en vuelo y sus sats, y el saldo Lightning enseña la liquidez saliente y la entrante.
- Canales: la columna del id de canal se puede ocultar como las demás, y una columna nueva "Anuncia 517" dice si el par pone el bit de función del límite en vuelo tras un splice (516/517); empieza oculta, en el grupo Límite en vuelo.
- Ajuste nuevo, Cambio on-chain: el tipo de dirección del cambio de todas las transacciones que monta ThunderHub, P2WPKH (bc1q, por defecto) o P2TR (bc1p). Los envíos on-chain los monta ahora ThunderHub (cualquier comisión con decimales) y, como las aperturas con control de monedas, el CPFP y los splices, enseñan la dirección completa del cambio y su tipo antes de firmar nada. Un splice de salida sin dirección va a una dirección nueva de la cartera de ese tipo.
- Las listas de monedas dejan fuera las gastadas por transacciones sin confirmar o reservadas.
- La base de datos gana una tabla (wallet_settings).`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: async ({ effects }) => {},
  },
})
