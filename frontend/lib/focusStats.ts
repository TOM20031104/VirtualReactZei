import { FocusLog } from "@/components/RoomContext";

export function calculateDailyStats(focusHistory: FocusLog[]) {
  const today = new Date().toISOString().slice(0, 10);

  const yesterdayDate = new Date(Date.now() - 86400000)
    .toISOString()
    .slice(0, 10);

  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - weekStart.getDay());
  const weekStartStr = weekStart.toISOString().slice(0, 10);

  const monthStart = new Date();
  monthStart.setDate(1);
  const monthStartStr = monthStart.toISOString().slice(0, 10);

  const todayTotal = focusHistory
    .filter((log) => log.date === today)
    .reduce((a, b) => a + b.seconds, 0);

  const yesterdayTotal = focusHistory
    .filter((log) => log.date === yesterdayDate)
    .reduce((a, b) => a + b.seconds, 0);

  const weekTotal = focusHistory
    .filter((log) => log.date >= weekStartStr)
    .reduce((a, b) => a + b.seconds, 0);

  const monthTotal = focusHistory
    .filter((log) => log.date >= monthStartStr)
    .reduce((a, b) => a + b.seconds, 0);

  return { todayTotal, yesterdayTotal, weekTotal, monthTotal };
}
