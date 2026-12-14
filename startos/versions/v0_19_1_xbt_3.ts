import { VersionInfo } from '@start9labs/start-sdk'

export const v0_19_1_xbt_3 = VersionInfo.of({
  version: '0.19.1-xbt.3:0',
  releaseNotes: {
    en_US: `Automation, splice coin control.
- New "Automation" page, in the spirit of CLBOSS, charge-lnd and LNDg. Everything is off by default and starts in simulation mode, which only logs what it would do.
- Automatic fees: proportional to the local balance (charge-lnd's formula, 1-500 ppm by default, only when it moved at least 50 ppm) or by bands, with per-channel exclusions and fixed values.
- Automatic rebalancing: chosen target channels with their own inbound target and max cost, as LNDg's auto-rebalancer (sources above 75 % outbound, 3 % of capacity per attempt, at most 200 ppm, wait after a failure), or any channel outside a band; within a daily budget.
- Channel suggestions from your graph (automatic openings only with an extra confirmation and limits), idle channels, on-chain reserve, income vs rebalancing spend, and a log of every action.
- Import from charge-lnd and LNDg.
- Telegram alerts gain an "Automation" event.
- Splice-in: choose exactly which coins to spend ("All marked").
- A channel with a splice in progress can't start another one: the dialog says who started it, what it moves and how many confirmations it has left.`,
    es_ES: `Automatización y control de monedas en splices.
- Página nueva "Automatización", al estilo de CLBOSS, charge-lnd y LNDg. Todo viene apagado y en modo simulación, que solo anota lo que haría.
- Comisiones automáticas: proporcionales al saldo local (la fórmula de charge-lnd, 1-500 ppm por defecto, solo si cambia al menos 50 ppm) o por tramos, con exclusiones y valores fijos por canal.
- Rebalanceo automático: canales destino elegidos con su objetivo de entrada y coste máximo, como el auto-rebalancer de LNDg (orígenes con más del 75 % de salida, 3 % de la capacidad por intento, como mucho 200 ppm, espera tras un fallo), o cualquier canal fuera de una banda; con presupuesto diario.
- Sugerencias de canales de tu grafo (aperturas automáticas solo con una confirmación aparte y límites), canales flojos, reserva on-chain, ingresos frente a gasto en rebalanceos y un registro de cada acción.
- Importar de charge-lnd y LNDg.
- Los avisos por Telegram ganan el evento "Automatización".
- Splice-in: elige exactamente qué monedas gastar ("Todo lo marcado").
- Un canal con un splice en curso no puede empezar otro: el diálogo dice quién lo inició, qué mueve y cuántas confirmaciones le faltan.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: async ({ effects }) => {},
  },
})
