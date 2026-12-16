module.exports = function streak(activity, now = new Date()) {
  const day = (d) => Math.floor(new Date(d).getTime() / 86400000);
  const days = new Set(activity.filter((a) => a.date).map((a) => day(a.date)));
  let cursor = day(now);
  if (!days.has(cursor)) cursor--;
  let count = 0;
  while (days.has(cursor--)) count++;
  return count;
};
