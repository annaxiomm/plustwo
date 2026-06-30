export function format_time(ms: number): string {
  var date = new Date(ms);
  let formatted = "";

  let milli = format_ms(date.getUTCMilliseconds());
  let sec = date.getUTCSeconds().toString();
  let min = date.getUTCMinutes().toString();

  if (min != "0") {
    formatted += `${min}:`;
  }
  formatted += `${sec}.${milli}`;
  return formatted;
}

function format_ms(ms: number): string {
  if (ms >= 100) {
    // 756 -> 76 (Keep first two digits)
    return String(ms).slice(0, 2);
  } else {
    // 34 -> 34, 1 -> 01 (Pad left with zero)
    return String(ms).padStart(2, "0");
  }
}
