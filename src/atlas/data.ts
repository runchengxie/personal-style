import { variants } from './cuts.ts';
import type { Locale } from '../i18n';
export const labels = {
  looks: ['Outfits', '穿搭'],
  cuts: ['Haircuts', '发型'],
  products: ['Products', '造型产品'],
  season: ['Season', '季节'],
  occasion: ['Occasion', '场合'],
  texture: ['Hair', '发质'],
  time: ['Time budget', '试做预算'],
  care: ['Upkeep', '打理难度'],
  finish: ['Finish', '效果'],
  spring: ['Spring', '春季'],
  summer: ['Summer', '夏季'],
  autumn: ['Autumn', '秋季'],
  winter: ['Winter', '冬季'],
  office: ['Office', '通勤'],
  weekend: ['Weekend', '休闲'],
  travel: ['Travel', '旅行'],
  date: ['Date', '约会'],
  ceremony: ['Celebration', '宴会'],
  easy: ['Low', '低'],
  regular: ['Moderate', '中'],
  precise: ['More involved', '较高'],
  soft: ['Fine', '细软'],
  straight: ['Straight', '直发'],
  wave: ['Wavy', '微卷'],
  thick: ['Thick', '粗硬'],
  five: ['5 min', '5 分钟'],
  ten: ['10 min', '10 分钟'],
  fifteen: ['15 min', '15 分钟'],
  matte: ['Matte', '哑光'],
  lift: ['Lift', '支撑'],
  shine: ['Shine', '光泽'],
  hold: ['Hold', '定型'],
  caution: [
    'Original sketches. Timing and upkeep are estimates. Product effects reflect label claims.',
    '原创示意图。时间和难度为试做估计，产品效果来自厂商说明。',
  ],
  all: ['All', '不限'],
  only: ['Saved only', '只看收藏'],
  reset: ['Reset', '重置'],
  compare: ['Compare', '对比'],
  selected: ['Selected', '已选'],
  clear: ['Clear pair', '清空对比'],
  empty: ['No matches. Try removing a filter.', '暂无匹配项，可以减少筛选条件。'],
  hint: [
    'Select two cards in a category to see them side by side.',
    '在同一类别选两项，即可并排对比。',
  ],
  save: ['Save', '收藏'],
  saved: ['Saved', '已收藏'],
  read: ['Related note', '延伸阅读'],
  atlas: ['Visual guide', '图鉴'],
  leftCut: ['Cut A', '发型 A'],
  rightCut: ['Cut B', '发型 B'],
  angle: ['View', '角度'],
  front: ['Front', '正面'],
  side: ['Side', '侧面'],
  rear: ['Back', '背面'],
  names: ['Haircut glossary', '发型词典'],
  profile: ['Front · Side · Back', '正面 · 侧面 · 背面'],
  try: ['Try this', '试一试'],
  items: ['Pieces', '单品'],
  cut: ['Cut brief', '剪裁沟通'],
  claim: ['Label claim', '厂商说明'],
  shelf: ['Reading list', '我的阅读'],
  resume: ['Resume', '继续阅读'],
  done: ['Read', '已读'],
  mark: ['Mark as read', '标为已读'],
  local: ['Saved on this browser only.', '只保存在此浏览器中。'],
  none: [
    'Save an article or mark it as read to see it here.',
    '收藏文章或标为已读后，会在这里显示。',
  ],
  offline: ['Offline copy ready', '离线副本已就绪'],
  unavailable: ['Offline copy unavailable', '离线副本暂不可用'],
  temporary: [
    'Storage unavailable. Changes last only on this page.',
    '浏览器存储不可用，更改仅在当前页面有效。',
  ],
} as const;
export type Key = keyof typeof labels;
export type Pair = readonly [string, string];
export const localize = (pair: Pair, lang: Locale) => pair[lang === 'zh' ? 1 : 0];
export const groups = {
  looks: ['season', 'occasion', 'care'],
  cuts: ['texture', 'time', 'care'],
  products: ['finish'],
} as const;
export type Group = keyof typeof groups;
export const kinds = Object.keys(groups) as Group[];
type Card = {
  id: string;
  group: Group;
  title: Pair;
  tags: Partial<Record<Key, Key[]>>;
  detail: Pair;
  test: Pair;
  note: string;
  palette?: string[];
};
function outfit(
  id: string,
  title: Pair,
  season: Key[],
  occasion: Key[],
  care: Key,
  detail: Pair,
  test: Pair,
  palette: string[],
  note = 'fashion/style-cases',
): Card {
  return {
    id,
    title,
    group: 'looks',
    tags: { season, occasion, care: [care] },
    detail,
    test,
    palette,
    note,
  };
}
function cut(
  id: string,
  title: Pair,
  texture: Key[],
  time: Key,
  care: Key,
  detail: Pair,
  test: Pair,
): Card {
  return {
    id,
    title,
    group: 'cuts',
    tags: { texture, time: [time], care: [care] },
    detail,
    test,
    note: 'hair/barber-brief',
  };
}
function product(
  id: string,
  title: Pair,
  finish: Key[],
  detail: Pair,
  test: Pair,
  source: number,
): Card {
  return {
    id,
    title,
    group: 'products',
    tags: { finish },
    detail,
    test,
    note: 'references/products/#m-00' + source,
  };
}
function variantCards() {
  return Object.entries(variants).map(([id, v]) => {
    const simple = ['short', 'crop'].includes(v.shape);
    const high = v.crown < 8 || v.shape === 'curl' || v.shape === 'flat';
    return cut(
      id,
      v.name,
      v.shape === 'curl' || v.shape === 'long'
        ? ['wave', 'straight']
        : ['straight', 'thick', 'soft'],
      simple ? 'five' : high ? 'fifteen' : 'ten',
      simple ? 'easy' : high ? 'precise' : 'regular',
      v.brief,
      v.trial,
    );
  });
}

export const cards: Card[] = [
  outfit(
    'city',
    ['City layers', '宽衬衫与直筒裤'],
    ['spring', 'autumn'],
    ['weekend', 'travel'],
    'easy',
    [
      'Blue overshirt, white tee, olive cotton trousers, canvas sneakers.',
      '蓝色宽衬衫敞穿，白短袖、军绿直筒棉裤和帆布鞋。',
    ],
    [
      'Fasten two buttons. Does the narrower white strip change the silhouette?',
      '只扣中间两粒扣子，看白色区域变窄后，轮廓有没有变化。',
    ],
    ['#829fac', '#707656', '#faf3db'],
  ),
  outfit(
    'ivy',
    ['Campus blazer', '学院风单西'],
    ['autumn', 'spring'],
    ['office', 'date'],
    'regular',
    [
      'Navy blazer, button-down shirt, khaki chinos and loafers.',
      '藏青单西、扣领衬衫、卡其斜纹裤和乐福鞋。',
    ],
    ['Swap the jacket for a cardigan and compare shoulder lines.', '换成同色开衫，比较肩部线条。'],
    ['#33465a', '#c5ab7a', '#724b37'],
    'fashion/style-lineage',
  ),
  outfit(
    'work',
    ['Denim and twill', '牛仔与斜纹布'],
    ['autumn', 'winter'],
    ['travel', 'weekend'],
    'easy',
    [
      'Boxy denim jacket, cream knit, straight twill trousers and boots.',
      '短牛仔夹克、米色针织衫、直筒斜纹裤和短靴。',
    ],
    [
      'Try a single turn-up. Check the hem against the boot when seated.',
      '只卷一折裤脚，坐下后看裤脚和靴筒的距离。',
    ],
    ['#405d73', '#9d8769', '#724129'],
  ),
  outfit(
    'minimal',
    ['Tonal knit', '低对比针织搭配'],
    ['winter', 'autumn'],
    ['date', 'office'],
    'easy',
    [
      'Stone crewneck, wide graphite trousers and low sneakers.',
      '灰米色圆领针织衫、炭灰宽裤和低帮运动鞋。',
    ],
    ['Tuck just the front edge and compare the visible rise.', '只收进前摆，比较腰线露出的高度。'],
    ['#b2aa9c', '#505456', '#f0ebdd'],
  ),
  outfit(
    'tailored',
    ['Soft tailoring', '柔肩与长裤'],
    ['spring', 'autumn'],
    ['office', 'ceremony'],
    'precise',
    [
      'Olive soft jacket, pale shirt, creased wool trousers and brown lace-ups.',
      '橄榄色柔肩单西、浅色衬衫、带裤线的羊毛长裤和棕色系带鞋。',
    ],
    [
      'Check the invitation first. Sit down and see if the lapel lifts.',
      '先核对邀请函的着装要求。坐下后看驳领是否翘起。',
    ],
    ['#707657', '#807b72', '#613f31'],
    'fashion/occasions',
  ),
  outfit(
    'linen',
    ['Summer linen', '夏日亚麻衬衫'],
    ['summer'],
    ['travel', 'date', 'weekend'],
    'regular',
    [
      'Open-neck linen shirt, cream cotton trousers and dark loafers.',
      '开领亚麻短袖、米白棉长裤和深色乐福鞋。',
    ],
    [
      'Check the shirt in daylight and after a long train ride for transparency and creases.',
      '在日光下检查透光程度，坐一程车后再看折痕。',
    ],
    ['#b66e51', '#dfd1ae', '#443632'],
    'fashion/colors-and-fabrics',
  ),
  cut(
    'part',
    ['Loose side part', '四六微分'],
    ['straight', 'wave'],
    'ten',
    'regular',
    [
      'Leave a brow-length fringe, light temples and a soft low taper.',
      '刘海干后到眉，太阳穴留薄层，后颈低位自然收短。',
    ],
    [
      'Blow along the part and see if the opening holds without a perm.',
      '顺分缝吹干，不烫发时观察中间的空隙能留多久。',
    ],
  ),
  cut(
    'crop',
    ['Short crop', '短碎盖'],
    ['soft', 'straight'],
    'five',
    'easy',
    [
      'Short broken fringe above brows, close sides and a short rounded nape.',
      '眉上留短碎刘海，耳周收紧，后颈收成短圆弧。',
    ],
    [
      'Air dry once and check for gaps under overhead light.',
      '自然干一次，在顶光下看刘海有没有意外的空缺。',
    ],
  ),
  cut(
    'quiff',
    ['Lifted front', '微分前刺'],
    ['straight', 'thick'],
    'ten',
    'regular',
    [
      'Keep extra length at the front, taper above the ears and blend the crown.',
      '前额留出能向上弯的长度，耳上收短，顶部接顺后脑勺。',
    ],
    [
      'Try lifting the roots without a perm and check after wearing a hat.',
      '不烫发，先吹起发根。摘帽后看高度能否恢复。',
    ],
  ),
  cut(
    'sweep',
    ['Side part swept back', '三七侧背'],
    ['straight', 'wave'],
    'ten',
    'regular',
    [
      'Sweep the fuller side back from an offset part. Keep some weight above the ears.',
      '从三七分缝把较厚的一边拨向侧后方，耳上留一点厚度。',
    ],
    [
      'Blow dry without clay. Check whether the front falls over the brow.',
      '先不用发泥，吹干后看看前面的头发会不会垂到眉毛上。',
    ],
  ),
  cut(
    'slick',
    ['Classic slick back', '复古油头'],
    ['straight', 'thick'],
    'ten',
    'regular',
    [
      'Comb straight back without a part. Keep the front low and the nape neat.',
      '顶部不分缝，向正后方梳。前额少垫高，后颈收整齐。',
    ],
    [
      'Try a dry comb first. Decide how much shine you want after checking the profile.',
      '先干梳，看过侧面轮廓再决定要多少光泽。',
    ],
  ),
  cut(
    'wave',
    ['Long waves', '中长微卷'],
    ['wave', 'thick'],
    'fifteen',
    'precise',
    [
      'Allow for dry shrinkage. Keep waves over the ear and a longer nape.',
      '预留干后收缩量，耳上保留波纹，后颈留长。',
    ],
    [
      'Follow the existing curl and check where it sits once dry.',
      '顺原有卷向整理，等完全干后再看卷发落点。',
    ],
  ),
  ...variantCards(),
  product(
    'clay',
    ['Matte clay', '发泥'],
    ['matte'],
    [
      'Matte Clay · separation. The label varies on hold.',
      'Matte Clay 主打分束，页面对定型力的说法有出入。',
    ],
    ['Check reflection at a window.', '窗边看发束反光。'],
    1,
  ),
  product(
    'wax',
    ['Styling wax', '发蜡'],
    ['lift', 'hold'],
    ['Spiky Edge · lift at the front.', 'Spiky Edge 强调前额向上塑形。'],
    ['Check height after lunch.', '午饭后比较高度。'],
    2,
  ),
  product(
    'pomade',
    ['Pomade', '造型发油'],
    ['shine', 'hold'],
    ['Pomade · water-based, high shine.', 'Pomade 为水基，标注高光泽。'],
    ['Compare shine under the same light.', '同一盏灯下比较光泽。'],
    3,
  ),
  product(
    'powder',
    ['Volume powder', '蓬松粉'],
    ['lift'],
    ['Boost Powder · support at dry roots.', 'Boost Powder 强调干发发根支撑。'],
    ['Look for residue at the part.', '查看分缝有没有粉末残留。'],
    4,
  ),
  product(
    'spray',
    ['Finishing spray', '定型喷雾'],
    ['hold'],
    ['Grooming Spray · finish on dry hair.', 'Grooming Spray 可用于干发收尾。'],
    ['Note time to first touch-up and stiffness.', '记录首次整理时间和僵硬感。'],
    5,
  ),
];
