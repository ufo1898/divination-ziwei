// 64 I Ching Hexagrams — simplified core data for divination
// Full 卦辞/爻辞 omitted for MVP; key metadata supports engine output and AI interpretation.

export interface Hexagram {
  id: number;
  name: string;
  nameCn: string;
  upperTrigram: string;
  lowerTrigram: string;
  judgment: string;
  keywords: string[];
}

// Trigram names
const TRIGRAMS = ["乾", "兑", "离", "震", "巽", "坎", "艮", "坤"];

export const HEXAGRAMS: Hexagram[] = [
  { id: 1, name: "Qian", nameCn: "乾为天", upperTrigram: "乾", lowerTrigram: "乾", judgment: "元亨利贞", keywords: ["创造", "刚健", "自强不息", "创始"] },
  { id: 2, name: "Kun", nameCn: "坤为地", upperTrigram: "坤", lowerTrigram: "坤", judgment: "元亨，利牝马之贞", keywords: ["柔顺", "包容", "厚德载物", "承载"] },
  { id: 3, name: "Zhun", nameCn: "水雷屯", upperTrigram: "坎", lowerTrigram: "震", judgment: "元亨利贞，勿用有攸往", keywords: ["初始艰难", "萌芽", "忍耐", "等待"] },
  { id: 4, name: "Meng", nameCn: "山水蒙", upperTrigram: "艮", lowerTrigram: "坎", judgment: "亨，匪我求童蒙，童蒙求我", keywords: ["启蒙", "教育", "蒙昧", "求知"] },
  { id: 5, name: "Xu", nameCn: "水天需", upperTrigram: "坎", lowerTrigram: "乾", judgment: "有孚，光亨，贞吉", keywords: ["等待时机", "耐心", "准备", "信心"] },
  { id: 6, name: "Song", nameCn: "天水讼", upperTrigram: "乾", lowerTrigram: "坎", judgment: "有孚窒惕，中吉，终凶", keywords: ["争讼", "冲突", "谨慎", "化解"] },
  { id: 7, name: "Shi", nameCn: "地水师", upperTrigram: "坤", lowerTrigram: "坎", judgment: "贞，丈人吉，无咎", keywords: ["军队", "组织", "领导", "纪律"] },
  { id: 8, name: "Bi", nameCn: "水地比", upperTrigram: "坎", lowerTrigram: "坤", judgment: "吉，原筮元永贞，无咎", keywords: ["亲和", "团结", "辅佐", "依附"] },
  { id: 9, name: "Xiao Xu", nameCn: "风天小畜", upperTrigram: "巽", lowerTrigram: "乾", judgment: "亨，密云不雨，自我西郊", keywords: ["小积蓄", "酝酿", "等待成熟", "积累"] },
  { id: 10, name: "Lü", nameCn: "天泽履", upperTrigram: "乾", lowerTrigram: "兑", judgment: "履虎尾，不咥人，亨", keywords: ["实践", "谨慎行事", "礼仪", "履行"] },
  { id: 11, name: "Tai", nameCn: "地天泰", upperTrigram: "坤", lowerTrigram: "乾", judgment: "小往大来，吉亨", keywords: ["通泰", "和谐", "顺利", "交流"] },
  { id: 12, name: "Pi", nameCn: "天地否", upperTrigram: "乾", lowerTrigram: "坤", judgment: "否之匪人，不利君子贞", keywords: ["闭塞", "阻滞", "退守", "忍耐"] },
  { id: 13, name: "Tong Ren", nameCn: "天火同人", upperTrigram: "乾", lowerTrigram: "离", judgment: "同人于野，亨", keywords: ["志同道合", "合作", "大同", "共识"] },
  { id: 14, name: "Da You", nameCn: "火天大有", upperTrigram: "离", lowerTrigram: "乾", judgment: "元亨", keywords: ["富有", "丰收", "拥有", "盛大"] },
  { id: 15, name: "Qian", nameCn: "地山谦", upperTrigram: "坤", lowerTrigram: "艮", judgment: "亨，君子有终", keywords: ["谦虚", "谦逊", "受益", "低调"] },
  { id: 16, name: "Yu", nameCn: "雷地豫", upperTrigram: "震", lowerTrigram: "坤", judgment: "利建侯行师", keywords: ["豫乐", "愉悦", "准备", "乐观"] },
  { id: 17, name: "Sui", nameCn: "泽雷随", upperTrigram: "兑", lowerTrigram: "震", judgment: "元亨利贞，无咎", keywords: ["跟随", "顺应", "随机应变", "随和"] },
  { id: 18, name: "Gu", nameCn: "山风蛊", upperTrigram: "艮", lowerTrigram: "巽", judgment: "元亨，利涉大川", keywords: ["整顿", "除弊", "革新", "治理"] },
  { id: 19, name: "Lin", nameCn: "地泽临", upperTrigram: "坤", lowerTrigram: "兑", judgment: "元亨利贞，至于八月有凶", keywords: ["临近", "监察", "亲临", "关注"] },
  { id: 20, name: "Guan", nameCn: "风地观", upperTrigram: "巽", lowerTrigram: "坤", judgment: "盥而不荐，有孚颙若", keywords: ["观察", "省视", "洞察", "示范"] },
  { id: 21, name: "Shi He", nameCn: "火雷噬嗑", upperTrigram: "离", lowerTrigram: "震", judgment: "亨，利用狱", keywords: ["咬合", "刑罚", "决断", "清除障碍"] },
  { id: 22, name: "Bi", nameCn: "山火贲", upperTrigram: "艮", lowerTrigram: "离", judgment: "亨，小利有攸往", keywords: ["文饰", "美化", "表象", "装饰"] },
  { id: 23, name: "Bo", nameCn: "山地剥", upperTrigram: "艮", lowerTrigram: "坤", judgment: "不利有攸往", keywords: ["剥落", "衰落", "退守", "以退为进"] },
  { id: 24, name: "Fu", nameCn: "地雷复", upperTrigram: "坤", lowerTrigram: "震", judgment: "亨，出入无疾，朋来无咎", keywords: ["回复", "复兴", "回归", "重新开始"] },
  { id: 25, name: "Wu Wang", nameCn: "天雷无妄", upperTrigram: "乾", lowerTrigram: "震", judgment: "元亨利贞，其匪正有眚", keywords: ["不妄为", "真诚", "自然", "意外"] },
  { id: 26, name: "Da Xu", nameCn: "山天大畜", upperTrigram: "艮", lowerTrigram: "乾", judgment: "利贞，不家食吉", keywords: ["大积蓄", "储备", "蓄力", "厚积薄发"] },
  { id: 27, name: "Yi", nameCn: "山雷颐", upperTrigram: "艮", lowerTrigram: "震", judgment: "贞吉，观颐，自求口实", keywords: ["颐养", "养生", "言语谨慎", "滋养"] },
  { id: 28, name: "Da Guo", nameCn: "泽风大过", upperTrigram: "兑", lowerTrigram: "巽", judgment: "栋桡，利有攸往，亨", keywords: ["过度", "非常", "超负荷", "独立不惧"] },
  { id: 29, name: "Kan", nameCn: "坎为水", upperTrigram: "坎", lowerTrigram: "坎", judgment: "有孚维心，亨，行有尚", keywords: ["险陷", "困难", "信念", "水流"] },
  { id: 30, name: "Li", nameCn: "离为火", upperTrigram: "离", lowerTrigram: "离", judgment: "利贞，亨，畜牝牛吉", keywords: ["依附", "光明", "文明", "热情"] },
  { id: 31, name: "Xian", nameCn: "泽山咸", upperTrigram: "兑", lowerTrigram: "艮", judgment: "亨，利贞，取女吉", keywords: ["感应", "感情", "互动", "心灵相通"] },
  { id: 32, name: "Heng", nameCn: "雷风恒", upperTrigram: "震", lowerTrigram: "巽", judgment: "亨，无咎，利贞，利有攸往", keywords: ["恒久", "持久", "稳定", "坚持"] },
  { id: 33, name: "Dun", nameCn: "天山遁", upperTrigram: "乾", lowerTrigram: "艮", judgment: "亨，小利贞", keywords: ["退避", "隐退", "韬光养晦", "远离"] },
  { id: 34, name: "Da Zhuang", nameCn: "雷天大壮", upperTrigram: "震", lowerTrigram: "乾", judgment: "利贞", keywords: ["壮大", "强盛", "力量", "克制"] },
  { id: 35, name: "Jin", nameCn: "火地晋", upperTrigram: "离", lowerTrigram: "坤", judgment: "康侯用锡马蕃庶，昼日三接", keywords: ["前进", "晋升", "光明", "进步"] },
  { id: 36, name: "Ming Yi", nameCn: "地火明夷", upperTrigram: "坤", lowerTrigram: "离", judgment: "利艰贞", keywords: ["光明受伤", "韬光养晦", "忍耐", "黑暗时刻"] },
  { id: 37, name: "Jia Ren", nameCn: "风火家人", upperTrigram: "巽", lowerTrigram: "离", judgment: "利女贞", keywords: ["家庭", "家人", "各司其职", "和睦"] },
  { id: 38, name: "Kui", nameCn: "火泽睽", upperTrigram: "离", lowerTrigram: "兑", judgment: "小事吉", keywords: ["乖离", "分歧", "求同存异", "包容"] },
  { id: 39, name: "Jian", nameCn: "水山蹇", upperTrigram: "坎", lowerTrigram: "艮", judgment: "利西南，不利东北", keywords: ["艰难", "险阻", "知难而退", "寻求帮助"] },
  { id: 40, name: "Xie", nameCn: "雷水解", upperTrigram: "震", lowerTrigram: "坎", judgment: "利西南，无所往，其来复吉", keywords: ["解脱", "化解", "释放", "转折"] },
  { id: 41, name: "Sun", nameCn: "山泽损", upperTrigram: "艮", lowerTrigram: "兑", judgment: "有孚，元吉，无咎", keywords: ["减损", "舍弃", "以损为益", "节制"] },
  { id: 42, name: "Yi", nameCn: "风雷益", upperTrigram: "巽", lowerTrigram: "震", judgment: "利有攸往，利涉大川", keywords: ["增益", "受益", "助人", "进步"] },
  { id: 43, name: "Guai", nameCn: "泽天夬", upperTrigram: "兑", lowerTrigram: "乾", judgment: "扬于王庭，孚号有厉", keywords: ["决断", "果决", "告别", "决裂"] },
  { id: 44, name: "Gou", nameCn: "天风姤", upperTrigram: "乾", lowerTrigram: "巽", judgment: "女壮，勿用取女", keywords: ["邂逅", "相遇", "偶然", "机遇"] },
  { id: 45, name: "Cui", nameCn: "泽地萃", upperTrigram: "兑", lowerTrigram: "坤", judgment: "亨，王假有庙", keywords: ["聚集", "精英", "汇集", "团结"] },
  { id: 46, name: "Sheng", nameCn: "地风升", upperTrigram: "坤", lowerTrigram: "巽", judgment: "元亨，利见大人", keywords: ["上升", "晋升", "成长", "积累"] },
  { id: 47, name: "Kun", nameCn: "泽水困", upperTrigram: "兑", lowerTrigram: "坎", judgment: "亨，贞，大人吉", keywords: ["困境", "被困", "坚守", "等待转机"] },
  { id: 48, name: "Jing", nameCn: "水风井", upperTrigram: "坎", lowerTrigram: "巽", judgment: "改邑不改井，无丧无得", keywords: ["井", "根源", "不变", "滋养众生"] },
  { id: 49, name: "Ge", nameCn: "泽火革", upperTrigram: "兑", lowerTrigram: "离", judgment: "巳日乃孚，元亨利贞，悔亡", keywords: ["变革", "革新", "蜕变", "改革"] },
  { id: 50, name: "Ding", nameCn: "火风鼎", upperTrigram: "离", lowerTrigram: "巽", judgment: "元吉，亨", keywords: ["鼎立", "建立", "稳固", "革新"] },
  { id: 51, name: "Zhen", nameCn: "震为雷", upperTrigram: "震", lowerTrigram: "震", judgment: "亨，震来虩虩，笑言哑哑", keywords: ["震动", "惊雷", "警觉", "临危不乱"] },
  { id: 52, name: "Gen", nameCn: "艮为山", upperTrigram: "艮", lowerTrigram: "艮", judgment: "艮其背，不获其身", keywords: ["停止", "静止", "知止", "适可而止"] },
  { id: 53, name: "Jian", nameCn: "风山渐", upperTrigram: "巽", lowerTrigram: "艮", judgment: "女归吉，利贞", keywords: ["渐进", "循序渐进", "逐步", "耐心"] },
  { id: 54, name: "Gui Mei", nameCn: "雷泽归妹", upperTrigram: "震", lowerTrigram: "兑", judgment: "征凶，无攸利", keywords: ["婚嫁", "归属", "结合", "顺应"] },
  { id: 55, name: "Feng", nameCn: "雷火丰", upperTrigram: "震", lowerTrigram: "离", judgment: "亨，王假之，勿忧", keywords: ["丰盛", "盛大", "盈满", "珍惜"] },
  { id: 56, name: "Lü", nameCn: "火山旅", upperTrigram: "离", lowerTrigram: "艮", judgment: "小亨，旅贞吉", keywords: ["旅行", "漂泊", "过客", "适应"] },
  { id: 57, name: "Xun", nameCn: "巽为风", upperTrigram: "巽", lowerTrigram: "巽", judgment: "小亨，利有攸往", keywords: ["顺从", "渗透", "谦逊", "柔顺"] },
  { id: 58, name: "Dui", nameCn: "兑为泽", upperTrigram: "兑", lowerTrigram: "兑", judgment: "亨，利贞", keywords: ["喜悦", "沟通", "和谐", "口才"] },
  { id: 59, name: "Huan", nameCn: "风水涣", upperTrigram: "巽", lowerTrigram: "坎", judgment: "亨，王假有庙", keywords: ["涣散", "离散", "重新凝聚", "化解"] },
  { id: 60, name: "Jie", nameCn: "水泽节", upperTrigram: "坎", lowerTrigram: "兑", judgment: "亨，苦节不可贞", keywords: ["节制", "限度", "自律", "适度"] },
  { id: 61, name: "Zhong Fu", nameCn: "风泽中孚", upperTrigram: "巽", lowerTrigram: "兑", judgment: "豚鱼吉，利涉大川", keywords: ["诚信", "信任", "内在真实", "感化"] },
  { id: 62, name: "Xiao Guo", nameCn: "雷山小过", upperTrigram: "震", lowerTrigram: "艮", judgment: "亨，利贞，可小事不可大事", keywords: ["小过失", "过度", "宜小不宜大", "调整"] },
  { id: 63, name: "Ji Ji", nameCn: "水火既济", upperTrigram: "坎", lowerTrigram: "离", judgment: "亨小，利贞，初吉终乱", keywords: ["完成", "成功", "守成", "居安思危"] },
  { id: 64, name: "Wei Ji", nameCn: "火水未济", upperTrigram: "离", lowerTrigram: "坎", judgment: "亨，小狐汔济，濡其尾", keywords: ["未完成", "继续努力", "希望", "过渡"] },
];

export { TRIGRAMS };
