export const getMonday = function () {
  const currentAnchorDate = new Date();
  const day = currentAnchorDate.getDay();
  const diff = currentAnchorDate.getDate() - day + (day === 0 ? -6 : 1);
  return new Date(currentAnchorDate.setDate(diff));
};

export const getWeekDays = function (anchorMonday) {
  const days = [];
  for (let i = 0; i < 7; i++) {
    const nextDay = new Date(anchorMonday);
    nextDay.setDate(anchorMonday.getDate() + i);
    days.push(nextDay);
  }
  return days;
};

export const isSameMonthAndYear = function (appDateStr, referenceDate) {
  if (!appDateStr) return false;

  const [year, month] = appDateStr.split("-").map(Number);
  const ref = new Date(referenceDate);

  return month - 1 === ref.getMonth() && year === ref.getFullYear();
};
