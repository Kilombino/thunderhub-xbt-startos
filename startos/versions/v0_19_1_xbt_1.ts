import { VersionInfo } from '@start9labs/start-sdk'

export const v0_19_1_xbt_1 = VersionInfo.of({
  version: '0.19.1-xbt.1:0',
  releaseNotes: {
    en_US: `ThunderHub 0.19.1 underneath: Node 24.22.1 (October 2026 security releases) and a fix for litd credentials given in hex or base64. Everything of ThunderHub XBT is as in 0.19.0-xbt.5.`,
    es_ES: `Por debajo, ThunderHub 0.19.1: Node 24.22.1 (parches de seguridad de octubre de 2026) y un arreglo para las credenciales de litd en hex o base64. Todo lo de ThunderHub XBT, como en 0.19.0-xbt.5.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: async ({ effects }) => {},
  },
})
