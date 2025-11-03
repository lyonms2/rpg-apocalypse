export function getMoveResult(roll: number, stat: number) {
  const total = roll + stat;
  if (total >= 10) return "Sucesso total";
  if (total >= 7) return "Sucesso parcial";
  return "Falha — o mestre complica sua vida";
}
