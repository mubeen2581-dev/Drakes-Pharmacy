/**
 * True when `today` falls inside an item's optional seasonal window. `start` / `end` are "MM-DD" and
 * may wrap the new year (e.g. 09-01 → 03-31). Items without a window are always active.
 */
export function isActive(item, today = new Date()) {
  if (!item.start || !item.end) return true;
  const md = `${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  return item.start <= item.end ? md >= item.start && md <= item.end : md >= item.start || md <= item.end;
}
