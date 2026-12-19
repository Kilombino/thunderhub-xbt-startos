import { VersionInfo } from '@start9labs/start-sdk'

export const v0_19_1_xbt_4 = VersionInfo.of({
  version: '0.19.1-xbt.4:0',
  releaseNotes: {
    en_US: `Automatic closes.
- Automation gains "Automatic closes", opt-in per channel: only the channels you tick ("Allow automatic close" in the idle channels list) can ever be closed, and none is ticked by default.
- Criteria, each optional and combinable: no forwards in N days, local balance one-sided for N days, peer offline for N days, low earnings over N days.
- Cooperative closes only, at a maximum fee. An offline peer is never force-closed, and the last channel to a rebalance target is never closed: both only get an alert.
- Never closes channels that are too new, have payments in flight or a splice in progress, nor beyond a weekly limit.
- Off by default, follows simulation mode, and real closes need their own confirmation switch; Telegram alerts before and after, and the log keeps the reason and the fee.`,
    es_ES: `Cierres automáticos.
- Automatización gana "Cierres automáticos", canal a canal: solo se pueden cerrar los canales que marques ("Permitir cierre automático" en la lista de canales flojos), y ninguno viene marcado.
- Criterios, opcionales y combinables: sin reenvíos en N días, saldo de un solo lado durante N días, otro nodo desconectado durante N días, ganancias bajas en N días.
- Solo cierres cooperativos, con comisión máxima. Nunca se fuerza el cierre de un nodo desconectado, ni se cierra el último canal con un destino de rebalanceo: solo se avisa.
- Nunca cierra canales demasiado nuevos, con pagos en vuelo o un splice en curso, ni pasa del límite semanal.
- Apagado por defecto, respeta el modo simulación y los cierres reales necesitan su propio interruptor de confirmación; avisos por Telegram antes y después, y el registro guarda el motivo y la comisión.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: async ({ effects }) => {},
  },
})
