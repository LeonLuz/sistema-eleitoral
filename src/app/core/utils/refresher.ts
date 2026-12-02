export function completarRefresher(evento?: Event): void {
  const alvo = evento?.target as { complete?: () => void } | null | undefined;
  alvo?.complete?.();
}
