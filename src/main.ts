import { Timer } from "./timer.ts";
import { format_time } from "./format.ts";

const t = new Timer();
let blocked = false;
let animationID: number;

const timer_display = document.getElementById("timer")!;

document.addEventListener("keyup", (e) => {
  if (e.key == " ") {
    if (!blocked) {
      t.reset();
      t.start();
      run_timer_display();
    }
  }

  if (blocked) {
    set_timer_block(false);
  }
});

document.addEventListener("keydown", (e) => {
  if (t.running) {
    t.stop();
    cancelAnimationFrame(animationID);
    set_timer_block(true);
    return;
  }
  switch (e.key) {
    case "Escape":
      e.preventDefault();
      t.reset();
      run_timer_display(true);
      break;
    default:
    // pass
  }
});

function run_timer_display(once = false) {
  console.log("check check 1 2 3");
  document.getElementById("timer")!.innerText = format_time(t.get_time());
  if (!once) {
    animationID = requestAnimationFrame(() => {
      run_timer_display();
    });
  }
}

function set_timer_block(state: boolean) {
  if (state) {
    blocked = true;
    timer_display.style.color = "red";
  } else {
    blocked = false;
    timer_display.style.color = "whitesmoke";
  }
}
