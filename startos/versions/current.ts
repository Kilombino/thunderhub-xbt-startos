import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.19.0-xbt.3:0',
  releaseNotes: {
    en_US: `Pay Lightning Addresses and keep BOLT 12 receipts.
- Lightning → Send: paste a Lightning Address (user@domain, e.g. zap@kilombino.com) in the invoice box, choose the amount (and a comment if the service allows it) and the max fee, then pay. Same flow as BOLT 12 offers.
- Safer LNURL-pay: the invoice must be for exactly the amount you chose, or nothing is paid; comments with spaces or accents now work.
- BOLT 12 payment receipts: offer, payee-signed invoice and preimage are kept, shown after paying and from the history with the signature and preimage checked; copy or download as .txt/.json.`,
    es_ES: `Paga a Lightning Addresses y guarda recibos de BOLT 12.
- Lightning → Enviar: pega una Lightning Address (usuario@dominio, p. ej. zap@kilombino.com) en el campo de la factura, elige el importe (y un comentario si el servicio lo permite) y la comisión máxima, y paga. Igual que con las ofertas BOLT 12.
- LNURL-pay más seguro: la factura tiene que ser por el importe exacto que elegiste o no se paga; los comentarios con espacios o acentos ya funcionan.
- Recibos de pagos BOLT 12: oferta, factura firmada por quien cobra y preimagen se guardan, se muestran al pagar y desde el historial con la firma y la preimagen comprobadas; copiar o descargar en .txt/.json.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: async ({ effects }) => {},
  },
})
