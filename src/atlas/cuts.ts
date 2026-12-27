import type { Pair } from './data';

type Shape = 'short' | 'sweep' | 'spike' | 'crop' | 'curl' | 'long' | 'back' | 'flat';
type Variant = {
  name: Pair;
  shape: Shape;
  // Height above brows, lowest point at the nape, visible part or peak.
  crown: number;
  nape: number;
  axis: number;
  brief: Pair;
  trial: Pair;
};
function style(
  name: Pair,
  shape: Shape,
  crown: number,
  nape: number,
  axis: number,
  brief: Pair,
  trial: Pair,
): Variant {
  return { name, shape, crown, nape, axis, brief, trial };
}
export const variants: Record<string, Variant> = {
  compact: style(
    ['Short side sweep', '短三七侧背'],
    'sweep',
    18,
    74,
    78,
    [
      'Keep temples close and leave the front long enough to brush back.',
      '耳上剪短，额前留到能往后拨。',
    ],
    ['Try a comb without product.', '先只用梳子，看额前能否留住。'],
  ),
  loose: style(
    ['Textured loose part', '纹理微分'],
    'sweep',
    10,
    86,
    64,
    ['Separate a few curved sections over the brows.', '眉上留几束弧形刘海，分缝小一些。'],
    ['Pinch ends with a trace of wax.', '用少量发蜡捏出发尾。'],
  ),
  opening: style(
    ['Split textured fringe', '微分碎盖'],
    'crop',
    16,
    84,
    58,
    ['Break the brow-length fringe near the middle.', '触眉碎刘海，中间露一小块额头。'],
    ['Air dry and check the opening.', '自然干后检查缺口。'],
  ),
  split: style(
    ['Side-parted spikes', '三七抓刺'],
    'spike',
    9,
    78,
    78,
    ['Keep the part visible between pointed sections.', '发束往上抓，保留偏分线。'],
    ['Check the side with less hair first.', '先试发量少的一边能否立起来。'],
  ),
  leslie: style(
    ['Loose curled fringe', '莱斯利卷'],
    'curl',
    11,
    91,
    52,
    ['Try rounded curls falling onto the forehead.', '试一版垂到额头的圆弧卷束。'],
    ['Check dry length before considering a perm.', '先看干后长度，再考虑烫发。'],
  ),
  layers: style(
    ['Short layers', '日式短发'],
    'spike',
    15,
    90,
    45,
    [
      'Vary the lengths above the ears and leave wisps at the nape.',
      '耳上留长短层次，后颈留碎发。',
    ],
    ['Spread tips with dry fingers.', '干发时用手指拨开发尾。'],
  ),
  forward: style(
    ['Forward spikes', '美式前刺'],
    'spike',
    7,
    71,
    60,
    ['Point tips forward above closely clipped sides.', '两侧推短，前额发尖朝前。'],
    ['Try matte clay just at the tips.', '只在发尖试少量哑光发泥。'],
  ),
  strands: style(
    ['Sweep with loose strands', '龙须背头'],
    'back',
    9,
    88,
    57,
    ['Sweep back but leave two strands at the temples.', '向后梳，两侧额角各留一缕。'],
    ['Check where the strands fall when you look down.', '低头看看发束是否挡眼。'],
  ),
  messy: style(
    ['Tousled spikes', '凌乱抓刺'],
    'spike',
    5,
    82,
    38,
    ['Alternate tip heights and directions.', '发尖高低错开，方向不必一致。'],
    ['Try shaping only three sections.', '先只抓三束，看整体轮廓。'],
  ),
  length: style(
    ['Long layers', '日式长发'],
    'long',
    12,
    111,
    68,
    ['Layer around the cheekbones and keep the nape long.', '颧骨附近剪层次，后颈保留长度。'],
    ['Check the ends against a shirt collar.', '穿上衬衫看发尾会不会翘。'],
  ),
  blend: style(
    ['Slick back with fade', '渐变油头'],
    'back',
    12,
    72,
    60,
    ['Sweep back over a close gradual transition.', '顶部向后梳，耳上逐渐收短。'],
    ['Compare a comb and fingers with the same product.', '同一款产品分别试梳子和手指。'],
  ),
  level: style(
    ['Short rounded top', '韩式平头'],
    'short',
    16,
    75,
    60,
    ['Try a close top following the skull.', '先试顶部顺头形剪短的一版。'],
    ['Compare with the level flat top.', '与水平平顶对照。'],
  ),
  volume: style(
    ['Full side part', '港风三七'],
    'sweep',
    5,
    94,
    82,
    ['Lift the larger section in a broad arc.', '较厚一边吹出大弧度，耳侧留厚度。'],
    ['Watch the curve after an hour.', '一小时后看弧度是否还在。'],
  ),
  buzz: style(
    ['Buzz cut', '寸头'],
    'short',
    20,
    73,
    56,
    ['Try a close, even silhouette.', '试整体接近等长的短轮廓。'],
    ['Check the crown under overhead light.', '顶光下检查发旋位置。'],
  ),
  crew: style(
    ['Crew cut', '美式短寸'],
    'short',
    12,
    76,
    72,
    ['Leave a little more length toward the front.', '从头顶往前额逐渐留长。'],
    ['Brush the front upright.', '把前额向上刷，观察高度。'],
  ),
  collegiate: style(
    ['Ivy League', '常春藤短发'],
    'sweep',
    15,
    78,
    72,
    ['Keep a short part you can brush sideways.', '留出可以侧梳的短分线。'],
    ['Compare brushed and unbrushed hair.', '对比梳理前后的轮廓。'],
  ),
  french: style(
    ['French crop', '法式短碎盖'],
    'crop',
    12,
    72,
    72,
    ['Push short textured tips forward.', '短发束往前，边缘剪碎。'],
    ['Check the fringe in profile.', '从侧面看刘海厚度。'],
  ),
  caesar: style(
    ['Caesar cut', '凯撒头'],
    'crop',
    17,
    77,
    60,
    ['Leave a short, nearly horizontal fringe.', '额前留一条接近水平的短刘海。'],
    ['Brush forward and check the edge.', '梳向前，看看边线是否合意。'],
  ),
  liftfront: style(
    ['Quiff', '额前上扬'],
    'back',
    6,
    80,
    68,
    ['Raise the front and turn it slightly back.', '额前上提后略向后弯。'],
    ['Check the height without spray.', '不喷定型喷雾看高度。'],
  ),
  pomp: style(
    ['Pompadour', '蓬巴杜'],
    'back',
    2,
    86,
    76,
    ['Shape a high roll over the forehead.', '额前留出明显隆起的弧面。'],
    ['Check the highest point from the side.', '侧面确认最高点。'],
  ),
  combed: style(
    ['Slick back', '直梳背头'],
    'back',
    17,
    91,
    60,
    ['Follow the skull with a low backward sweep.', '贴近头形向后梳，顶部不刻意吹高。'],
    ['Try a wide comb on damp hair.', '半干时试宽齿梳。'],
  ),
  under: style(
    ['Undercut', '底部铲短'],
    'back',
    10,
    68,
    51,
    ['Leave a distinct ledge above short sides.', '上方留长，与短侧边形成明显分界。'],
    ['Lift the top to check the boundary.', '掀起顶部检查分界。'],
  ),
  mullet: style(
    ['Mullet', '鲻鱼头'],
    'spike',
    13,
    109,
    55,
    ['Keep the front short and let the nape extend.', '前面短，后颈明显留长。'],
    ['Check the back against a collar.', '对照衣领看后颈长度。'],
  ),
  curtains: style(
    ['Curtains', '帘式中分'],
    'long',
    14,
    89,
    60,
    ['Part the front centrally into two arcs.', '从中间分出两道弧形刘海。'],
    ['Try drying each side separately.', '两边分别吹干，看分缝是否偏移。'],
  ),
  blocks: style(
    ['Two block', '两段式剪裁'],
    'crop',
    10,
    81,
    52,
    ['Rest a fuller top over shorter sides.', '厚一些的顶发盖在剪短的两侧上。'],
    ['Check the edge above each ear.', '看两侧耳上交界处是否堆积。'],
  ),
  flattop: style(
    ['Flat top', '水平平顶'],
    'flat',
    11,
    73,
    60,
    ['Keep the top plane level across the head.', '顶部留出水平面。'],
    ['Compare front and side heights.', '同时看正面和侧面的高度。'],
  ),
};

// All paths share the atlas head coordinates. The side view faces right.
export function views(id: string) {
  const { shape, crown: y, nape: n, axis: x } = variants[id];
  const long = n > 96;
  const temple = n < 78 ? 48 : 62;
  const top = `M23 ${temple} Q11 ${y} ${x} ${y} Q105 ${y} 96 ${temple}`;
  const fronts = {
    short: top + `L87 38 Q${x} 28 32 38Z`,
    flat: 'M23 49L22 11H96L95 49L86 34H32Z',
    sweep: top + `L88 42 Q${x} 36 ${x} 22 Q${x - 10} 48 32 49L29 63Z`,
    spike: `M23 ${temple}L20 28L32 31L25 ${y + 2}L43 20L${x} ${y}L62 18L76 ${y + 3}L75 19L94 10L89 28L100 24L95 ${temple}L85 39Q58 30 32 42Z`,
    crop:
      top +
      (id === 'caesar'
        ? 'L88 44H31Z'
        : `L88 43L79 50L74 44L${x + 7} 53L${x} ${id === 'opening' ? 34 : 45}L${x - 8} 52L38 46L31 53Z`),
    curl: 'M24 60Q9 50 19 36Q9 22 32 22Q34 5 51 13Q63 0 76 14Q98 7 95 28Q111 40 94 59Q83 58 83 44Q76 60 64 49Q47 64 42 48Q30 58 29 45Z',
    long: `M24 ${n - 9}Q3 28 30 20Q42 7 ${x} 16Q109 3 97 ${n - 10}L83 69Q92 48 ${x} 23Q48 50 32 56L38 73Z`,
    back:
      top +
      'L88 41Q60 25 32 41Z' +
      (id === 'strands' ? 'M35 36Q42 47 30 70Q37 49 31 37ZM82 34Q77 55 90 70Q82 50 87 36Z' : ''),
  };
  const frontEdge = {
    short: 'L90 34L72 36',
    flat: 'L92 34H67',
    sweep: 'Q97 40 72 41',
    spike: 'L106 13L98 29L105 33L76 40',
    crop: 'L95 48L84 44L75 47L64 44',
    curl: 'Q110 34 92 51Q71 57 61 43',
    long: 'Q99 49 81 73L73 47L53 61',
    back: id === 'strands' ? 'Q99 37 85 35L90 73L80 37H65' : 'Q99 32 82 34L66 36',
  };
  const side =
    (shape === 'flat' ? 'M22 62L22 11H94' : `M21 65Q8 16 53 ${y + 5}Q90 ${y - 3} 94 ${y + 11}`) +
    frontEdge[shape] +
    `L49 60Q35 52 33 70L${long ? 45 : 32} ${n}L${long ? 15 : 24} ${n - 6}Z`;
  const back = `M23 57Q12 ${y} 60 ${y}Q107 ${y} 96 57L89 67L${long ? 92 : 80} ${n - 4}Q60 ${n + 4} ${long ? 28 : 40} ${n - 4}L31 67Z`;
  const lines = {
    short: 'M40 26l1 -3M51 25v-3M62 25v-4M74 26l-1 -3',
    flat: 'M30 16V27M40 16V27M50 16V27M60 16V27M70 16V27M80 16V27M90 16V27',
    spike: 'M34 34L31 22M50 31L46 19M65 32L70 22M78 33L86 22',
    back: 'M37 29Q35 21 43 20M51 29V19M65 29V19M80 32L77 22',
    sweep: `M32 39Q50 36 ${x - 3} 19M${x} 20l3 -5M${x + 4} 22L90 38`,
    curl: 'M29 38q-8 -12 6 -11t4 11M48 41q-9 -12 3 -15t8 11M69 37q-4 -16 11 -10t0 13',
    crop: 'M37 24L35 40M52 22L48 39M67 21L65 37M80 25L84 40',
    long: `M${x - 5} 20Q30 27 23 60M${x + 6} 21Q88 30 94 68`,
  };
  return { hair: [fronts[shape], side, back], lines: lines[shape] };
}
