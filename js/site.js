/* opening hours: say whether the office is open now (Israel time) */
(() => {
  const now = document.querySelector("[data-now]");
  if (!now) return;
  const hours = { 0: [8.5, 20], 1: [8.5, 20], 2: [8.5, 19.5], 3: [8.5, 20], 4: [8.5, 20] };
  const names = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
  const fmt = (x) => `${Math.floor(x)}:${x % 1 ? "30" : "00"}`;
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Jerusalem", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t)?.value;
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const h = +get("hour") + +get("minute") / 60;
  const today = hours[day];
  if (today && h >= today[0] && h < today[1]) {
    now.innerHTML = `<i class="dot dot--open"></i>המשרד פתוח עכשיו, עד ${fmt(today[1])}`;
  } else {
    let d = day, guard = 0;
    do { d = (d + 1) % 7; guard++; } while (!hours[d] && guard < 7);
    const opensToday = today && h < today[0];
    now.innerHTML = `<i class="dot"></i>המשרד סגור עכשיו. ${opensToday ? "נפתח היום" : `נפתח ביום ${names[d]}`} ב-8:30`;
  }
})();
