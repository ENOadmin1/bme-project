import QRCode from "qrcode";

export async function createQrCodeDataUrl(value: string, width: number) {
  const svg = await QRCode.toString(value, {
    type: "svg",
    errorCorrectionLevel: "H",
    margin: 1,
    width,
  });

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
