// Shared by the static build and the Worker. Never use the visitor's clock.
export function priceDisplay(now: number, stage?: string, preview?: string) {
  if (preview) {
    if (stage !== "preview") throw new Error("USI_PRICE_PREVIEW requires USI_STAGE=preview");
    switch (preview) {
      case "current":
      case "new":
        return preview;
      default:
        throw new Error("Unknown USI_PRICE_PREVIEW");
    }
  }

  if (now < Date.parse("2027-02-01T00:00:00+09:00")) return "current";
  return "new";
}
