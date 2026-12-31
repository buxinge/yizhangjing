import test from "node:test";
import assert from "node:assert";
import { calculateYizhangjingChart } from "../dist/index.js";
// 合成命例（虚构）
const input = { calendar:"solar", year:1990, month:6, day:15, sex:"male", time:"10:30", timeMode:"beijing", dayBoundary:"zi23" };
test("四宫落星与七年大运", () => {
  const c = calculateYizhangjingChart(input);
  assert.equal(c.palaces.length, 4);
  assert.ok(c.decades.length >= 10);
  for (const p of c.palaces) assert.ok(p.star && p.realm);
});
test("无时辰只排前三宫", () => {
  const c = calculateYizhangjingChart({ ...input, time: undefined, unknownHour: true });
  assert.equal(c.palaces.length, 3);
});
test("确定性：同输入同输出", () => {
  assert.deepEqual(calculateYizhangjingChart(input), calculateYizhangjingChart(input));
});
