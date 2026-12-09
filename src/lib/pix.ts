/**
 * Gera payload BR Code (PIX Estático) compatível com o padrão EMVCo / Banco Central (DICT).
 */
function formatTLV(id: string, value: string): string {
  const len = String(value.length).padStart(2, "0");
  return `${id}${len}${value}`;
}

function normalizeAscii(text: string, maxLength: number): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toUpperCase()
    .slice(0, maxLength);
}

/**
 * Calcula CRC16-CCITT (polinômio 0x1021, inicial 0xFFFF) exigido no campo 63 do BR Code.
 */
export function computeCrc16Ccitt(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let bit = 0; bit < 8; bit++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

export interface PixPayloadOptions {
  pixKey: string;
  merchantName: string;
  merchantCity: string;
  txId?: string;
  amount?: number;
}

export function buildStaticPixPayload({
  pixKey,
  merchantName,
  merchantCity,
  txId = "RECANTOCRISTOVIVO",
  amount,
}: PixPayloadOptions): string {
  const cleanKey = pixKey.replace(/\s+/g, "");
  const cleanName = normalizeAscii(merchantName, 25) || "RECANTO CRISTO VIVO";
  const cleanCity = normalizeAscii(merchantCity, 15) || "VALPARAISO GO";
  const cleanTxId =
    txId
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9]/g, "")
      .slice(0, 25) || "***";

  const merchantAccountInfo =
    formatTLV("00", "BR.GOV.BCB.PIX") + formatTLV("01", cleanKey);

  const parts: string[] = [
    formatTLV("00", "01"),
    formatTLV("26", merchantAccountInfo),
    formatTLV("52", "0000"),
    formatTLV("53", "986"),
  ];

  if (typeof amount === "number" && Number.isFinite(amount) && amount > 0) {
    parts.push(formatTLV("54", amount.toFixed(2)));
  }

  parts.push(
    formatTLV("58", "BR"),
    formatTLV("59", cleanName),
    formatTLV("60", cleanCity),
    formatTLV("62", formatTLV("05", cleanTxId))
  );

  const payloadWithoutCrc = parts.join("") + "6304";
  const crc = computeCrc16Ccitt(payloadWithoutCrc);
  return payloadWithoutCrc + crc;
}
