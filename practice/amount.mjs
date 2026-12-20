// Deliberately incomplete training code. No real money.
// The UI supplies a decimal string. The local mock token has six decimals.
export function units(text) {
  return BigInt(Math.round(Number(text) * 1_000_000))
}
