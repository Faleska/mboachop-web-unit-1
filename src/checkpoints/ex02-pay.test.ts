import { payClicked } from "../lab/pay.ts";

test("sync code, caller, microtasks, then the timer", async () => {
  const lines: string[] = [];
  const log = (line: string) => {
    lines.push(line);
  };

  const done = payClicked(log);
  lines.push("caller: continues");

  await done;
  await new Promise((resolve) => setTimeout(resolve, 0));

  expect(lines).toEqual([
    "tap: pay",
    "caller: continues",
    "microtask: disable button",
    "after await: request sent",
    "handler: end",
    "then: receipt drafted",
    "timer: show spinner",
  ]);
});
