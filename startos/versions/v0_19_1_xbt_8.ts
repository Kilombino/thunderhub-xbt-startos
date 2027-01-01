import { VersionInfo } from '@start9labs/start-sdk'

export const v0_19_1_xbt_8 = VersionInfo.of({
  version: '0.19.1-xbt.8:0',
  releaseNotes: {
    en_US: `Coin control in on-chain sends, change type per operation.
- On-chain Send: "Choose coins (coin control)" lists the wallet's coins with their amount, address, type (bc1q/bc1p) and confirmations; only the ticked ones are spent (with "Send all", all of them minus the fee). Coins leased or spent by unconfirmed transactions are not offered. The fee estimate and the review follow the ticked coins, and the review lists every coin spent and the change address.
- The send form, the coin control channel open and CPFP let you choose for that operation whether the change goes to bc1q or bc1p, starting from the Settings value.
- The fee shown in the send form is what the send will pay, and the header fits one line from 1600 px wide.`,
    es_ES: `Control de monedas en los envíos on-chain y tipo de cambio por operación.
- Enviar on-chain: "Elegir monedas (control de monedas)" lista las monedas de la cartera con su importe, dirección, tipo (bc1q/bc1p) y confirmaciones; solo se gastan las marcadas (con "Enviar todo", todas ellas menos la comisión). No se ofrecen las reservadas ni las gastadas por transacciones sin confirmar. La comisión estimada y la revisión siguen a las monedas marcadas, y la revisión enseña cada moneda que se gasta y la dirección del cambio.
- El formulario de envío, la apertura de canal con control de monedas y el CPFP dejan elegir para esa operación si el cambio va a bc1q o a bc1p, empezando por lo que diga Ajustes.
- La comisión que enseña el formulario de envío es la que pagará, y la cabecera cabe en una línea desde 1600 px de ancho.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: async ({ effects }) => {},
  },
})
