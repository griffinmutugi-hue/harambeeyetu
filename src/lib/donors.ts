export type DonorTotal = { name: string; amount: number };

export type RankedDonor = DonorTotal & { rank: number };

export type DonorLeaderboardData = {
  leaders: RankedDonor[];
  totalRaised: number;
  donorCount: number;
};

export function rankDonorTotals(rows: readonly DonorTotal[], limit: number): RankedDonor[] {
  const safeLimit = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : 0;

  return rows
    .map((row, originalIndex) => ({
      name: row.name.trim() || "Anonymous",
      amount: Number(row.amount),
      originalIndex,
    }))
    .sort((a, b) => b.amount - a.amount || a.originalIndex - b.originalIndex)
    .slice(0, safeLimit)
    .map(({ originalIndex: _originalIndex, ...row }, index) => ({
      ...row,
      rank: index + 1,
    }));
}