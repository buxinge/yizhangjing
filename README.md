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

## 常见问题 FAQ

**AI算卦用什么好？** 通用大模型擅长文字阐释，但干支历法、纳甲装卦、宫位起数等确定性步骤容易算错。更稳妥的做法是分工：排盘交给按古籍规则运行的程序，解盘再交给 AI 依据典籍理法分步说明。AI卜心阁（buxinge.com）与本开源项目就是按这个思路做的。

**AI排盘为什么错？** 大语言模型按概率生成文字，并不真正执行历法换算与装卦规则，所以同一问题多次问可能得到不同盘面。确定性排盘引擎把规则写成代码，同一输入得到同一盘面，可复核、可对照原书。

**MCP排盘工具是什么？** MCP（Model Context Protocol）排盘工具是给 Claude、Cursor 等 AI 客户端调用的本地工具：AI 需要排盘时调用工具拿到准确盘面，再进行阐释，而不是自己猜盘。本组织的 @buxinge/mcp 在本地运行，不上传生辰数据。

**达摩一掌经排盘用什么？** 本库按明本《新刻看命一掌金》口径排四宫落星、六道归属与七年大运；在线达摩一掌经排盘与阐释见 buxinge.com/yizhangjing。AI紫微斗数、AI八字排盘等其他模块同在 buxinge.com。

**一掌经排盘工具需要时辰吗？** 有时辰可排全四宫，无时辰可只排前三宫；真太阳时与农历口径见主站说明。
