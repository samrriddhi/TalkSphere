export function match(target, transcript) {
  const words = (s) =>
    s
      .normalize("NFC")
      .toLowerCase()
      .match(/[\p{L}\p{N}]+/gu) || [];
  const a = words(target),
    b = words(transcript);
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (const [i, w] of a.entries()) {
    const row = [i + 1];
    b.forEach((v, j) =>
      row.push(
        Math.min(row[j] + 1, prev[j + 1] + 1, prev[j] + Number(w !== v)),
      ),
    );
    prev = row;
  }
  return Math.round(
    100 * (1 - prev[b.length] / Math.max(a.length, b.length, 1)),
  );
}
