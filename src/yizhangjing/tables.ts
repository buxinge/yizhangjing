import type {
  YizhangjingBranch,
  YizhangjingRealm,
  YizhangjingStarMeta,
  YizhangjingStarShort,
} from "./types";

export const BRANCHES: readonly YizhangjingBranch[] = [
  "子", "丑", "寅", "卯", "辰", "巳",
  "午", "未", "申", "酉", "戌", "亥",
];

export const LUNAR_MONTH_LABELS = [
  "正月", "二月", "三月", "四月", "五月", "六月",
  "七月", "八月", "九月", "十月", "十一月", "十二月",
] as const;

export const LUNAR_DAY_LABELS = [
  "", "初一", "初二", "初三", "初四", "初五", "初六", "初七", "初八", "初九", "初十",
  "十一", "十二", "十三", "十四", "十五", "十六", "十七", "十八", "十九", "二十",
  "廿一", "廿二", "廿三", "廿四", "廿五", "廿六", "廿七", "廿八", "廿九", "三十",
] as const;

export const STAR_TABLE: Record<YizhangjingBranch, YizhangjingStarMeta> = {
  子: {
    index: 0,
    branch: "子",
    zodiac: "鼠",
    star: "天贵星",
    short: "天贵",
    realm: "佛道",
    grade: "上品",
    isRescue: true,
    isSocial: true,
    isDetailOrEdge: false,
    knuckle: "无名指根",
    timeRange: "23:00–01:00",
    rolePool: "战略与品牌池",
    keywords: ["清贵", "持守", "重体面", "贵人托底"],
    strengths: "全局观强、做事讲分寸与原则，自带清贵气与长辈/高层贵人缘，遇难常能大事化小。",
    blindspot: "容易偏清高、爱惜羽毛，若缺细节星或执行星辅佐，易不接地气或下不了狠手。",
    roles: "战略统筹、品牌公关、核心管理、高信任度顾问",
    poem: "时辰落在天贵宫，一生清贵事和同，志气不凡人出类，安然自在性明通。",
    classicNote: "主人清高有德，大事成小；得权、福、驿助则荣昌；男命犯重贵而不贵、悲泣翻悔；逢孤厄破刃主朝堂折挫。",
  },
  丑: {
    index: 1,
    branch: "丑",
    zodiac: "牛",
    star: "天厄星",
    short: "天厄",
    realm: "鬼道",
    grade: "下品",
    isRescue: false,
    isSocial: false,
    isDetailOrEdge: true,
    knuckle: "中指根",
    timeRange: "01:00–03:00",
    rolePool: "风控与运营池",
    keywords: ["风控敏锐", "底线思维", "隐忍劳碌", "易内耗"],
    strengths: "危机感极强，未胜先虑败，对风险漏洞与细节隐患极其敏感，韧性与耐力出众。",
    blindspot: "容易思虑过重、犹豫内耗，遇事习惯自己扛而透支精力，须注意身心作息。",
    roles: "财务风控、内控审计、合规法务、精密质量把关",
    poem: "时在厄中人混沌，惺惺作事又痴呆，此人带疾方延寿，还须劳碌作生涯。",
    classicNote: "主人带疾劳碌；逢权、贵星化重为轻，转中上命；逢破、刃相冲灾疾重；逢孤、驿、奸主迟疑蹭蹬。",
  },
  寅: {
    index: 2,
    branch: "寅",
    zodiac: "虎",
    star: "天权星",
    short: "天权",
    realm: "人道",
    grade: "上品",
    isRescue: true,
    isSocial: true,
    isDetailOrEdge: false,
    knuckle: "食指根",
    timeRange: "03:00–05:00",
    rolePool: "攻坚与执行池",
    keywords: ["掌局担当", "决断拍板", "有主张", "带队攻坚"],
    strengths: "有主见、敢扛事、拍板果断，天然具备带队气质与号召力，关键时刻能定方向。",
    blindspot: "控制欲偏强、容易操心过细或嫌别人慢，若孤星同见易与亲近之人或下属产生硬摩擦。",
    roles: "业务一号位、项目总控、团队管理者、前线带队攻坚",
    poem: "时辰落在天权宫，性格操持志气雄，作事差迟人也喜，一呼百喏有威风。",
    classicNote: "聪明俊秀、有权有势；逢贵、福、文、寿人人拱听；女命得天权助夫旺子；两重反权而无权；逢厄破孤驿主劳力不聚财。",
  },
  卯: {
    index: 3,
    branch: "卯",
    zodiac: "兔",
    star: "天破星",
    short: "天破",
    realm: "畜道",
    grade: "下品",
    isRescue: false,
    isSocial: false,
    isDetailOrEdge: true,
    knuckle: "食指下节",
    timeRange: "05:00–07:00",
    rolePool: "风控与运营池",
    keywords: ["死抠细节", "拆解重整", "控成本", "防漏财"],
    strengths: "对账目、流程与成本极度敏感，擅长把混乱摊子拆解重构、堵住微细漏洞。",
    blindspot: "早年或大笔资金易折腾破耗、虎头蛇尾，不宜在无风控约束下冲动投资或盲目扩摊。",
    roles: "精益运营、供应链降本、成本核算、财务稽核、流程重整",
    poem: "时辰落在天破宫，推金积玉也成空，夜眠算计图家富，钞袋谁知有蛀虫。",
    classicNote: "主财帛空虚、祖业耗散；得权、贵、福相助转中命；二破衣禄反稳，三破大败；破若逢文防突发折损。",
  },
  辰: {
    index: 4,
    branch: "辰",
    zodiac: "龙",
    star: "天奸星",
    short: "天奸",
    realm: "修罗道",
    grade: "下品",
    isRescue: false,
    isSocial: true,
    isDetailOrEdge: false,
    knuckle: "食指中节",
    timeRange: "07:00–09:00",
    rolePool: "资源与破局池",
    keywords: ["机变权衡", "洞悉人心", "擅博弈", "策略破局"],
    strengths: "思维极快、看人极准，擅长在复杂利益格局中权衡利弊、找到己方最优解。",
    blindspot: "防备心偏重、想法多变，若缺贵福定力易因算计过深或急功近利反噬长期信任。",
    roles: "高难度商务谈判、竞争策略、危机公关、投融资撮合",
    poem: "大如沧海细如毛，佛口蟠心两面刀，奸狡机谋藏毒性，意多翻覆最难调。",
    classicNote: "机变难测、劳碌奔波；得天贵、天福相助化奸为财，财帛丰盈为上命；逢权刃防过激失控；艺逢奸主刑伤破败。",
  },
  巳: {
    index: 5,
    branch: "巳",
    zodiac: "蛇",
    star: "天文星",
    short: "天文",
    realm: "仙道",
    grade: "中品",
    isRescue: false,
    isSocial: true,
    isDetailOrEdge: false,
    knuckle: "食指顶节",
    timeRange: "09:00–11:00",
    rolePool: "战略与品牌池",
    keywords: ["学识文才", "逻辑清晰", "善策划", "重表达"],
    strengths: "聪慧敏悟、条理分明，擅长把复杂想法整理成体系化方案、文章或方法论。",
    blindspot: "容易偏重纸面推演或理想化，遇破厄孤驿或重见时须防多学少成、落地转化偏弱。",
    roles: "研发策划、咨询智囊、内容与个人IP、专业研究与培训",
    poem: "命遇天文秀气清，聪明智慧意惺惺，男才女秀身清吉，满腹文章锦绣成。",
    classicNote: "学识过人、作事和美；逢贵、福、艺主鳌头独占、名利变现；逢权刃文武多才；遇破厄孤驿或犯重多学少成。",
  },
  午: {
    index: 6,
    branch: "午",
    zodiac: "马",
    star: "天福星",
    short: "天福",
    realm: "佛道",
    grade: "上品",
    isRescue: true,
    isSocial: true,
    isDetailOrEdge: false,
    knuckle: "中指顶节",
    timeRange: "11:00–13:00",
    rolePool: "资源与破局池",
    keywords: ["宽厚安稳", "亲和力强", "福厚守成", "长线信任"],
    strengths: "气度从容、待人宽和体面，极易赢得长期信任与福荫托底，抗风险底盘扎实。",
    blindspot: "容易安逸惯性、心肠偏软，面对残酷竞争或需要唱黑脸的硬仗时，缺乏狼性推力。",
    roles: "大客户维护(KA)、组织政委、品牌信任型业务、长线守成",
    poem: "命逢天福是生时，定然仓库有余盈，宽洪大量根基稳，财帛光华有福齐。",
    classicNote: "受福清闲、根基稳实；得权、刃相扶则衣帛充足、实干聚财；逢驿孤奸破消耗福力；二福衣禄自然而防伴侣摩擦。",
  },
  未: {
    index: 7,
    branch: "未",
    zodiac: "羊",
    star: "天驿星",
    short: "天驿",
    realm: "鬼道",
    grade: "中品",
    isRescue: false,
    isSocial: false,
    isDetailOrEdge: false,
    knuckle: "无名指顶节",
    timeRange: "13:00–15:00",
    rolePool: "资源与破局池",
    keywords: ["奔走开拓", "自立自成", "适应变化", "外静内动"],
    strengths: "适应力极强、靠自己开路，擅在变动、异地或跨界场景中捕捉机会（内向盘则表现为心神常动、对资源流转极敏感）。",
    blindspot: "身心难得片刻安宁，易频繁换轨或操心过度，须结合全盘社交星有无判断是跑外勤还是内向操盘。",
    roles: "异地/海外开拓、渠道破局、跨界项目（无社交星盘则为资金流转与独立专业岗）",
    poem: "人道若逢天驿星，搬移离祖不曾停，身心不得片时静，走遍天涯足未宁。",
    classicNote: "离乡自立、劳碌身心；逢福、权、贵、刃、寿、文主官禄供给、车马荣显；逢孤破厄主奔波空耗；二驿反生安闲。",
  },
  申: {
    index: 8,
    branch: "申",
    zodiac: "猴",
    star: "天孤星",
    short: "天孤",
    realm: "人道",
    grade: "下品",
    isRescue: false,
    isSocial: false,
    isDetailOrEdge: false,
    knuckle: "小指顶节",
    timeRange: "15:00–17:00",
    rolePool: "攻坚与执行池",
    keywords: ["独立清高", "精神边界", "单点极客", "宁缺毋滥"],
    strengths: "精神独立、不随波逐流，擅长安静深度钻研、独当一面与客观铁面把关，抗干扰能力强。",
    blindspot: "排斥无效社交与大锅饭协作，对亲密关系与合伙人边界要求极高，易显得清冷疏离。",
    roles: "核心单点研发、独立操盘手、专业顾问、财务/内审独立把关",
    poem: "时辰若逢此天孤，六亲兄弟有如无，定作空门清净客，总有妻儿情分疏。",
    classicNote: "主独立清高、六亲少倚；得权、福、贵、寿助乃上命；二孤反不为孤且半僧半俗有子孙；三孤主中年结构大洗牌。",
  },
  酉: {
    index: 9,
    branch: "酉",
    zodiac: "鸡",
    star: "天刃星",
    short: "天刃",
    realm: "畜道",
    grade: "中品",
    isRescue: false,
    isSocial: false,
    isDetailOrEdge: true,
    knuckle: "小指中节",
    timeRange: "17:00–19:00",
    rolePool: "攻坚与执行池",
    keywords: ["刚直锋芒", "雷厉风行", "执行极猛", "敢唱黑脸"],
    strengths: "原则鲜明、执行力极强、绝不拖泥带水，敢啃硬骨头、敢砍冗余，风火性过事过翻篇。",
    blindspot: "脾气偏急、说话直接，分歧时容易硬碰硬伤和气，行运遇厄/刃重须防身心透支与外伤。",
    roles: "攻坚突破、法务纪检、质检把关、变革整顿与前线冲锋",
    poem: "天刃为人性太刚，是非终日要争强，持刀弄斧刑心重，好似将军入战场。",
    classicNote: "刚直争强、执行猛烈；得权、贵、福则礼义足以化强暴，乃上命；逢孤破奸厄防冲动与伤病；二刃心转慈善而防外伤。",
  },
  戌: {
    index: 10,
    branch: "戌",
    zodiac: "狗",
    star: "天艺星",
    short: "天艺",
    realm: "修罗道",
    grade: "中品",
    isRescue: false,
    isSocial: true,
    isDetailOrEdge: false,
    knuckle: "小指下节",
    timeRange: "19:00–21:00",
    rolePool: "战略与品牌池",
    keywords: ["机巧多能", "上手极快", "创意灵动", "实务多面手"],
    strengths: "脑子活、点子多、动手能力与学习迁移极快，擅长产品设计、技术创新与复杂实务变通。",
    blindspot: "容易兴趣太广、摊子铺得太散（博而不精），重见或遇奸时须防精力透支与合作反噬。",
    roles: "产品设计、技术创新、创意企划、复合型跨界操盘手",
    poem: "天艺生人性最灵，将南作北逞多能，所为方便机关巧，到处和同作事勤。",
    classicNote: "多智多能、机巧近贵；得权贵福文寿俱全则技艺成立；逢孤可成独立专家；逢破厄无成；艺若逢奸主刑伤破败；犯重多学少成。",
  },
  亥: {
    index: 11,
    branch: "亥",
    zodiac: "猪",
    star: "天寿星",
    short: "天寿",
    realm: "仙道",
    grade: "上品",
    isRescue: true,
    isSocial: false,
    isDetailOrEdge: false,
    knuckle: "小指根",
    timeRange: "21:00–23:00",
    rolePool: "风控与运营池",
    keywords: ["温良持久", "情绪极稳", "靠谱守信", "有始有终"],
    strengths: "性情温和、情绪稳定性极佳、做事踏实有始有终，是最值得托付的长期主义压舱石。",
    blindspot: "爆发冲劲与狼性相对克制，容易因心善好说话而「恩中招怨」，或偏保守错失快节奏窗口。",
    roles: "大后台保障、客户成功、长期主义运营、内控顾问与压舱石",
    poem: "天寿生人命最长，上恭下敬性温良，一闻千悟心慈善，喜怒中间有主张。",
    classicNote: "温良康健、平生安稳；得权、福、贵、刃相助则福寿绵绵；犯孤破厄降中命；犯重有寿无福、防固执保守；二孤克寿防招非。",
  },
};

export const REALM_META: Record<
  YizhangjingRealm,
  { name: YizhangjingRealm; stars: [YizhangjingStarShort, YizhangjingStarShort]; tone: string; desc: string }
> = {
  佛道: { name: "佛道", stars: ["天贵", "天福"], tone: "慈悲体面", desc: "重名声、讲和气、长线利他、自带贵人福荫，须防心软求安逸。" },
  仙道: { name: "仙道", stars: ["天文", "天寿"], tone: "清高稳健", desc: "重逻辑慧根、情绪稳、持久靠谱，适研究、文化与长期稳态运营。" },
  人道: { name: "人道", stars: ["天权", "天孤"], tone: "独立担当", desc: "主见极强、亲力亲为、重边界与自我成就，天生适合独当一面。" },
  修罗道: { name: "修罗道", stars: ["天奸", "天艺"], tone: "好胜机谋", desc: "多才巧变、博弈心强、遇强则强，是策略与创新引擎，须防贪多内耗。" },
  畜道: { name: "畜道", stars: ["天破", "天刃"], tone: "刚直实干", desc: "抠细节、执行猛、不玩虚的，前线狠人底色，须防折腾破耗与过刚。" },
  鬼道: { name: "鬼道", stars: ["天厄", "天驿"], tone: "负重自救", desc: "危机感强、白手起家、隐忍突破，擅风控与跨界应变，忌思虑过重。" },
};

/** 十二星原典喜配 / 忌配矩阵（源自 X59n1043 单星断语） */
export const STAR_COMBO_MATRIX: Record<
  YizhangjingBranch,
  {
    favorable: YizhangjingBranch[];
    favorableNote: string;
    unfavorable: YizhangjingBranch[];
    unfavorableNote: string;
  }
> = {
  子: {
    favorable: ["寅", "午", "未"],
    favorableNote: "天贵逢权、福、驿：荣昌富贵，得实权与贵人助力。",
    unfavorable: ["申", "丑", "卯", "酉"],
    unfavorableNote: "天贵逢孤、厄、破、刃：朝堂折挫，见贵未为全吉，防名位受阻。",
  },
  丑: {
    favorable: ["寅", "子"],
    favorableNote: "天厄逢权、贵：化重为轻、有靠山托底，压力可控。",
    unfavorable: ["卯", "酉", "申", "未", "辰"],
    unfavorableNote: "天厄逢破刃相冲灾疾重；逢孤驿奸主作事迟疑、奔波耗神。",
  },
  寅: {
    favorable: ["子", "午", "巳", "亥"],
    favorableNote: "天权逢贵、福、文、寿：人人拱听、威权稳固顺畅。",
    unfavorable: ["丑", "卯", "申", "未"],
    unfavorableNote: "天权逢厄、破、孤、驿：劳力不聚财；权见孤多刑克摩擦。",
  },
  卯: {
    favorable: ["寅", "子", "午"],
    favorableNote: "天破得权、贵、福：稳住财帛底盘，破而有补。",
    unfavorable: ["未", "酉", "申", "丑", "巳"],
    unfavorableNote: "天破逢驿刃孤厄主重重破败；破逢文防文书毁约或突发折损。",
  },
  辰: {
    favorable: ["子", "午"],
    favorableNote: "天奸得贵、福：化奸为财，机变转为商业嗅觉，财帛丰盈。",
    unfavorable: ["寅", "酉", "申", "丑", "卯", "未", "戌"],
    unfavorableNote: "天奸逢权刃防过激失控；逢孤厄破驿主猜忌内耗；艺逢奸主刑伤破败。",
  },
  巳: {
    favorable: ["子", "午", "戌", "寅", "酉"],
    favorableNote: "天文逢贵福艺主名望变现；逢权刃主文武多才。",
    unfavorable: ["卯", "丑", "申", "未"],
    unfavorableNote: "天文遇破厄孤驿主多学少成；破逢文须防重大失误。",
  },
  午: {
    favorable: ["寅", "酉"],
    favorableNote: "天福得权、刃：宽厚配锋芒，衣帛充足、实干聚财。",
    unfavorable: ["未", "申", "辰", "卯"],
    unfavorableNote: "天福逢驿孤奸破：福气被奔波、算计与漏财消耗。",
  },
  未: {
    favorable: ["午", "寅", "子", "酉", "亥", "巳"],
    favorableNote: "天驿逢福权贵刃寿文：官禄供给、车马相随，动中出成果。",
    unfavorable: ["申", "卯", "丑"],
    unfavorableNote: "天驿逢孤破厄：如风吹树叶、水上浮萍，奔波空耗难安定。",
  },
  申: {
    favorable: ["寅", "午", "子", "亥"],
    favorableNote: "天孤得权福贵寿：化孤独为高层定力与独立格局，乃上命。",
    unfavorable: ["卯", "未", "辰", "丑", "酉"],
    unfavorableNote: "天孤逢破驿奸厄刃：外围断援、孤军奋战消耗大。",
  },
  酉: {
    favorable: ["寅", "子", "午"],
    favorableNote: "天刃得权贵福：礼义足以化强暴，刚猛化为顶级执行力。",
    unfavorable: ["申", "卯", "辰", "丑"],
    unfavorableNote: "天刃逢孤破奸厄：防硬碰硬伤人伤己；刃见厄防伤病卡壳。",
  },
  戌: {
    favorable: ["寅", "子", "午", "巳", "亥", "申"],
    favorableNote: "天艺逢权贵福文寿则技艺成立；逢孤可成独立专家。",
    unfavorable: ["卯", "丑", "辰"],
    unfavorableNote: "天艺逢破厄艺业无成；艺逢奸主刑伤破败与合作反噬。",
  },
  亥: {
    favorable: ["寅", "午", "子", "酉"],
    favorableNote: "天寿得权福贵刃：宽洪大量、安稳落袋、福寿绵绵。",
    unfavorable: ["申", "卯", "丑"],
    unfavorableNote: "天寿犯孤破厄降为中命；二孤克寿主招非损老本。",
  },
};

/** 严格依 X59n1043《十二星总论》与单星注的重星精确判词（区分男女与重数） */
export function getRepeatStarRule(
  branch: YizhangjingBranch,
  count: number,
  sex: "male" | "female",
): string {
  if (count <= 1) return "";
  switch (branch) {
    case "子":
      if (count === 2) {
        return sex === "male"
          ? "男命重天贵：原典称「贵而不贵、主悲泣翻悔」，防虚名落差与承诺生变。"
          : "女命重天贵：原典称「终许见贵」，反为清贵显达之格。";
      }
      return count >= 4 ? "四重天贵：衣禄丰盈而须多顾家庭子息。" : "三重天贵：清高自守，须防名实落差与曲高和寡。";
    case "丑":
      if (count === 2) return "二重天厄：厄在时日重者反不为厄（化压力为稳），但生时叠厄须严防早岁与身心透支。";
      if (count === 3) return "三重天厄：原典称「不唯无厄，衣禄有余」，久经磨砺反成厚积。";
      return "四重天厄：衣禄有余而劳心不减。";
    case "寅":
      if (count === 2) return "二重天权：总论「壮重正大」，单星注「权而无权」，有格局但防管得太细、操劳反失控。";
      return "三重天权：必主威权，气场与拍板力极强。";
    case "卯":
      if (count === 2) return "二重天破：原典称「衣禄反稳」，破而后立、重整后反能守住财库。";
      if (count === 3) return "三重天破：破败下命，须严控现金流与高风险杠杆。";
      return "四重天破：衣禄损耗重，务求极简稳守。";
    case "辰":
      if (count === 2) return "二重天奸：总论「反不奸而正大」（转为阳谋大局），但须防少年急功近利，有贵福救应方佳。";
      return "三重及以上天奸：思虑过繁、易生猜忌反复，须靠强制度契约定锚。";
    case "巳":
      if (count === 2) return "二重天文：总论「主富贵」，单星注「多学少成、防感情是非」，须聚焦核心专业变现。";
      return "三重及以上天文：重文轻利，宜深耕研究、文化与专业IP。";
    case "午":
      if (count === 2) return "二重天福：总论「衣禄自然，二福克妻而见贵」，福厚但防安逸惯性与亲密关系摩擦。";
      if (count === 3) return "三重天福：原典称「有寿而无福」，偏佛系安稳而欠冲劲。";
      return "四重天福：衣禄充裕，宜守成享清福。";
    case "未":
      if (count === 2) return "二重天驿：原典称「反生安闲」，动极思静、由奔波转为掌控全局。";
      if (count === 3) return "三重天驿：极度奔波消耗，须防身心过劳。";
      return "四重天驿：得团队与下属助力。";
    case "申":
      if (count === 2) return "二重天孤：原典称「反不为孤，半僧半俗，二孤有子孙」，宜幕后独立操盘、沉淀清净。";
      if (count === 3) return "三重天孤：原典警「四柱有三孤中年破败、感情家庭易生断层」，属极重要结构转折预警。";
      return "四重天孤：精神边界极高，须主动经营现实依托。";
    case "酉":
      if (count === 2) return "二重天刃：总论「多慈善」，单星注「犯重防伤病」，心态转柔但仍须防外伤、手术与冲动。";
      if (count === 3) return "三重天刃：贵人有权之命，锋芒毕露须重规则。";
      return "四重天刃：权势极猛而防过刚伤身。";
    case "戌":
      if (count === 2) return "二重天艺：单星注「多学少成、匠作用力」，总论警「二艺刑妻克子」，戒贪多分散、多顾家人。";
      return "三重及以上天艺：精力易散、博而不精，务必做减法聚焦单点绝活。";
    case "亥":
      if (count === 2) return "二重天寿：单星注「有寿无福」，总论「性愚鲁」，须防固执保守错失窗口。";
      if (count === 3) return "三重天寿：原典称「出家而高寿」，现代多表现为极度佛系安稳。";
      return "四重天寿：离祖守静，宜靠长线积累立足。";
  }
}

/** 十识（选僧图）：按出生年支查农历月份（X59n1043 卷首） */
const SHISHI_MAP: Record<string, Record<YizhangjingBranch, number[]>> = {
  通天识: { 子: [3, 6, 10], 丑: [1, 7, 10], 寅: [6, 10, 11], 卯: [3, 9, 12], 辰: [1, 7, 10], 巳: [3, 10], 午: [1, 7, 10], 未: [1, 4, 6], 申: [1, 7, 10], 酉: [3, 6, 12], 戌: [2, 7, 10], 亥: [1, 8, 10] },
  三合识: { 子: [2, 5, 8], 丑: [2, 4, 5], 寅: [5, 8, 10], 卯: [6, 8, 10], 辰: [1, 7, 10], 巳: [2, 8, 11], 午: [1, 4, 7], 未: [1, 7, 10], 申: [2, 7, 11], 酉: [2, 6, 12], 戌: [1, 7, 10], 亥: [2, 5, 8] },
  善知识: { 子: [2, 8, 12], 丑: [6, 9, 11], 寅: [1, 7, 10], 卯: [6, 8, 10], 辰: [2, 7, 10], 巳: [2, 6, 10], 午: [1, 4, 10], 未: [2, 5, 8], 申: [1, 4, 10], 酉: [7, 10, 11], 戌: [2, 7, 9], 亥: [3, 6, 10] },
  方丈识: { 子: [2, 7, 12], 丑: [2, 8, 10], 寅: [2, 9, 10], 卯: [6, 8, 10], 辰: [2, 3, 11], 巳: [2, 6, 10], 午: [1, 4, 10], 未: [2, 5, 8], 申: [2, 4, 10], 酉: [5, 7, 11], 戌: [2, 5, 9], 亥: [2, 6, 7, 10] },
  菩提识: { 子: [2, 5, 12], 丑: [2, 6, 10], 寅: [1, 7, 10], 卯: [3, 7, 9], 辰: [2, 6, 9], 巳: [4, 7, 10], 午: [2, 6, 7], 未: [6, 9, 12], 申: [1, 7, 10], 酉: [1, 8, 12], 戌: [2, 9, 12], 亥: [2, 9, 12] },
  福禄识: { 子: [2, 8, 11], 丑: [2, 9, 12], 寅: [4, 7, 12], 卯: [2, 5, 11], 辰: [2, 7, 12], 巳: [2, 7, 10], 午: [2, 5, 8], 未: [3, 5, 11], 申: [4, 7, 10], 酉: [2, 5, 12], 戌: [2, 6, 11], 亥: [4, 7, 10] },
  起家识: { 子: [1, 7, 11], 丑: [2, 5, 11], 寅: [2, 6, 10], 卯: [1, 4, 7], 辰: [2, 5, 8], 巳: [2, 6, 9], 午: [2, 6, 9], 未: [4, 7, 10], 申: [5, 8, 11], 酉: [2, 9, 12], 戌: [5, 7, 10], 亥: [2, 9, 12] },
  消灾识: { 子: [2, 6, 10], 丑: [1, 10], 寅: [6, 8, 11], 卯: [1, 4, 7], 辰: [1, 4, 7], 巳: [3, 4, 11], 午: [9, 10, 11], 未: [6, 8, 11], 申: [1, 4, 7], 酉: [2, 5, 8], 戌: [3, 6, 9], 亥: [9, 10, 12] },
  成就识: { 子: [2, 5, 9], 丑: [5, 6, 9], 寅: [4, 7, 10], 卯: [5, 10], 辰: [3, 9, 10], 巳: [3, 7, 9], 午: [9, 10, 11], 未: [6, 8, 11], 申: [1, 4, 7], 酉: [2, 5, 8], 戌: [3, 6, 9], 亥: [9, 10, 12] },
  佛法识: { 子: [5, 8, 10], 丑: [6, 9, 12], 寅: [5, 7, 10], 卯: [3, 5, 8], 辰: [3, 9, 11], 巳: [3, 7, 9], 午: [9, 10, 11], 未: [6, 8, 11], 申: [1, 4, 7], 酉: [2, 5, 8], 戌: [2, 6, 9], 亥: [9, 10, 12] },
};

export function lookupShishi(yearBranch: YizhangjingBranch, lunarMonth: number): string[] {
  const hits: string[] = [];
  for (const [name, table] of Object.entries(SHISHI_MAP)) {
    if (table[yearBranch]?.includes(lunarMonth)) hits.push(name);
  }
  return hits;
}
