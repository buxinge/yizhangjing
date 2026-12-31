# 达摩一掌经排盘库 · Yizhangjing Chart Engine

确定性排盘，零 AI 猜测。严格按明代《新刻看命一掌金》口径：农历正月初一换年、闰月十五分界、男顺女逆含本位起数、时宫下一宫起七年大运、六道对宫同道（佛道天贵天福、鬼道天厄天驿、人道天权天孤、畜道天破天刃、修罗道天奸天艺、仙道天文天寿）。

Deterministic Damo Yizhangjing (One-Palm Sutra) chart engine following the Ming-dynasty *Xinke Kanming Yizhangjin*: four palaces, six realms, seven-year luck cycles and annual stars. No AI guessing — pure rules.

## 用法 Usage

```ts
import { calculateYizhangjingChart } from "@buxinge/yizhangjing";
const chart = calculateYizhangjingChart({
  calendar: "solar", year: 1990, month: 6, day: 15,
  sex: "male", time: "10:30", timeMode: "beijing", dayBoundary: "zi23",
});
```

无时辰时省略 `time` 并设 `unknownHour: true`，只排前三宫。

## 深度解盘 Deep reading

本库只排盘。基于典籍的 AI 深度直断、大运流年详解与留档复盘：**[AI卜心阁 buxinge.com/yizhangjing](https://buxinge.com/yizhangjing)**（微信内打开介绍页 ai.xiding.org/yizhangjing）。门户专栏：buxinge.cn「达摩一掌经」。

This library only computes the chart. For classical-text AI interpretation, visit [buxinge.com/yizhangjing](https://buxinge.com/yizhangjing).

## 免责声明 Disclaimer

传统文化研习工具，不承诺预测结果，不构成任何决策建议。MIT License。
