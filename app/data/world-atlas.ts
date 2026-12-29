/** Editorial copy based on the terrain plans; sources and naming decisions are recorded in docs/world-atlas.md. */
type Text = { 'zh-cn': string, 'zh-hk': string, 'en-us': string, 'ja-jp': string, 'ko-kr': string, 'ru-ru': string }
const words = (cn: string, hk: string, en: string, ja: string, ko: string, ru: string): Text => ({ 'zh-cn': cn, 'zh-hk': hk, 'en-us': en, 'ja-jp': ja, 'ko-kr': ko, 'ru-ru': ru })

export type AtlasDetail = {
  id: string
  name: Text
  description?: Text
  image?: string
  portrait?: boolean
  framed?: boolean
  sprite?: { width: number, height: number, frames: number, fps?: number }
  artwork?: {
    width: number
    height: number
    overflow?: boolean
    parts: {
      image: string
      sheetWidth: number
      sheetHeight: number
      x?: number
      y?: number
      crop?: { x: number, y: number, width: number, height: number }
    }[]
  }
}

export function atlasDetailImageSources (detail: AtlasDetail) {
  return [...new Set([...(detail.image ? [detail.image] : []), ...(detail.artwork?.parts.map(part => part.image) ?? [])])]
}

export const atlasCopy = {
  title: words('天穹树', '天穹樹', 'Yggdrasil', 'ユグドラシル', '위그드라실', 'Иггдрасиль'),
  enter: words('进入世界树手记', '進入世界樹手記', 'Enter the world atlas', '世界樹の手記を開く', '세계수 탐사 수첩 열기', 'Открыть атлас мирового дерева'),
  previous: words('上一则', '上一則', 'Previous', '前へ', '이전', 'Назад'),
  next: words('下一则', '下一則', 'Next', '次へ', '다음', 'Далее'),
  continue: words('继续旅程', '繼續旅程', 'Continue', '旅を続ける', '여정 계속하기', 'Продолжить путешествие'),
  skip: words('略过手记', '略過手記', 'Skip the atlas', '手記をスキップ', '수첩 건너뛰기', 'Пропустить атлас'),
  static: words('静态阅读', '靜態閱讀', 'Read without motion', '動きのない表示で読む', '정적 화면으로 읽기', 'Читать без анимации'),
  animated: words('返回地图', '返回地圖', 'Return to the map', '地図に戻る', '지도로 돌아가기', 'Вернуться к карте'),
  unknown: words('未至之境', '未至之境', 'Beyond the known', '未踏の地', '미지의 땅', 'За пределами известного'),
  continuation: words('↓继续浏览', '↓繼續瀏覽', '↓ Continue browsing', '↓ 続きを見る', '↓ 계속 둘러보기', '↓ Смотреть дальше'),
  download: words('开始旅程', '開始旅程', 'Begin your journey', '旅を始める', '여정 시작하기', 'Начать путешествие'),
}

export const atlasNodes = [
  { id: 'town', numeral: 'I', x: 500, y: 920 },
  { id: 'kelp', numeral: 'II', x: 500, y: 750 },
  { id: 'hive', numeral: 'III', x: 335, y: 635 },
  { id: 'maze', numeral: 'IV', x: 665, y: 635 },
  { id: 'core', numeral: 'V', x: 500, y: 525 },
  { id: 'forest', numeral: 'VI', x: 320, y: 410 },
  { id: 'flowers', numeral: 'VII', x: 680, y: 410 },
  { id: 'city', numeral: 'VIII', x: 350, y: 235 },
  { id: 'lake', numeral: 'IX', x: 650, y: 235 },
  { id: 'tip', numeral: 'X', x: 500, y: 115 },
]

export const atlasLayers = [
  {
    id: 'town',
    name: words('天穹镇', '天穹鎮', 'Yggdrasil Town', 'ユグドラシルの町', '위그드라실 마을', 'Город Иггдрасиля'),
    english: 'Yggdrasil Town',
    imageAlt: words('Everglow 流光无际：天穹镇的层叠建筑与巨型晶塔场景', 'Everglow 流光無際：天穹鎮的層疊建築與巨型晶塔場景', 'Everglow: terraced buildings and the giant crystal pylon in Yggdrasil Town', 'Everglow：ユグドラシルの町に段々と立ち並ぶ建物と巨大なクリスタルの塔', 'Everglow: 위그드라실 마을에 층층이 늘어선 건물과 거대한 수정 탑', 'Everglow: ярусы зданий и гигантский кристальный пилон в городе Иггдрасиля'),
    description: words('巨型晶塔悬在沼泽上方，石桥通往层层叠起的天穹镇。缆车环线连接高低街区，镇外分布着灯木森林。', '巨型晶塔懸在沼澤上方，石橋通往層層疊起的天穹鎮。纜車環線連接高低街區，鎮外分布著燈木森林。', 'A vast crystal pylon hangs above the swamp. A stone bridge leads to the terraced town, where a cable car loop connects the upper and lower streets. Lampwood forest grows beyond the town.', '巨大なクリスタルの塔が沼地の上に浮かぶ。石橋の先には、幾層にも重なるユグドラシルの町が広がる。高低差のある街区を環状のロープウェイが結び、町の外には灯木の森が茂る。', '거대한 수정 탑이 늪 위에 떠 있다. 돌다리를 건너면 층층이 들어선 위그드라실 마을이 펼쳐진다. 순환 케이블카가 마을의 위아래 구역을 잇고, 마을 밖에는 등불나무 숲이 우거져 있다.', 'Над болотом парит гигантский кристальный пилон. Каменный мост ведёт в многоярусный город Иггдрасиля. Кольцевая канатная дорога соединяет верхние и нижние кварталы, а за городом раскинулся лес фонарных деревьев.'),
    details: [
      {
        id: 'origin-pylon',
        name: words('原初晶塔', '原初晶塔', 'Origin Pylon', '始原のクリスタルの塔', '태초의 수정 탑', 'Изначальный пилон'),
        description: words('出入世界的门径，悬浮在黑沉沼泽的石桥上，闪烁着奇异的光芒。', '出入世界的門徑，懸浮在黑沉沼澤的石橋上，閃爍著奇異的光芒。', 'A gateway into and out of the world, hovering above the stone bridge in the dark swamp and shimmering with a strange light.', 'この世界への出入り口。暗い沼地に架かる石橋の上に浮かび、不思議な光を放っている。', '이 세계를 드나드는 관문. 어두운 늪을 가로지르는 돌다리 위에 떠서 신비로운 빛을 발한다.', 'Врата в этот мир и обратно. Пилон парит над каменным мостом посреди тёмного болота и мерцает таинственным светом.'),
        artwork: {
          // Scale against the crystal's visible bounds, with chains extending outside.
          width: 181.239, height: 276.723, overflow: true,
          parts: [{ image: '/images/atlas/origin-pylon-scene.png', sheetWidth: 660, sheetHeight: 660, x: -230.319, y: -162.959 }],
        },
      },
      {
        id: 'betty',
        name: words('餐厅女仆贝蒂', '餐廳女僕貝蒂', 'Canteen Maid Betty', '食堂のメイド・ベティ', '식당 메이드 베티', 'Бетти, официантка в столовой'),
        image: '/images/atlas/betty-portrait.png',
      },
      {
        id: 'squamous-shell',
        name: words('龙鳞古壳', '龍鱗古殼', 'Squamous Shell', 'Squamous Shell', 'Squamous Shell', 'Чешуйчатый панцирь'),
        framed: true,
        artwork: {
          width: 342, height: 152,
          parts: [
            { image: '/images/atlas/squamous-seal-back.png', sheetWidth: 342, sheetHeight: 1064, crop: { x: 0, y: 0, width: 342, height: 152 } },
            { image: '/images/atlas/squamous-shell-dormant.png', sheetWidth: 342, sheetHeight: 152 },
            { image: '/images/atlas/squamous-seal-front.png', sheetWidth: 342, sheetHeight: 2128, crop: { x: 0, y: 0, width: 342, height: 152 } },
          ],
        },
      },
    ] as AtlasDetail[],
    landscape: '/images/atlas/town.png', sky: '/images/atlas/town-sky.png', foreground: '',
  },
  {
    id: 'kelp',
    name: words('苍苔帘幕', '蒼苔簾幕', 'Kelp Curtain', '苔の帳', '이끼 장막', 'Моховой занавес'),
    english: 'Kelp Curtain',
    imageAlt: words('Everglow 流光无际：苍苔帘幕的垂苔与巨植洞穴场景', 'Everglow 流光無際：蒼苔簾幕的垂苔與巨植洞穴場景', 'Everglow: hanging moss and ancient plant caves in Kelp Curtain', 'Everglow：苔の帳に垂れ下がる苔と巨大な植物が生い茂る洞窟', 'Everglow: 이끼 장막에 드리운 이끼와 거대한 식물이 자라는 동굴', 'Everglow: свисающий мох и пещеры с гигантскими растениями в Моховом занавесе'),
    description: words('苔藓沿洞壁垂落，远古巨植的筛管形成向上的通道。亡碧湖之外，分布着碧绿苔原、朽木王庭与森雨幽谷，植被一直蔓延到洞穴深处。', '苔蘚沿洞壁垂落，遠古巨植的篩管形成向上的通道。亡碧湖之外，分布著碧綠苔原、朽木王庭與森雨幽谷，植被一直蔓延到洞穴深處。', 'Moss drapes the cave walls, and ancient plant vessels form passages upward. Beyond Death Jade Lake lie Green Tundra, Town of Decaying Wood and Valley of Lush and Moist. Vegetation reaches deep into the caves.', '洞窟の壁には苔が垂れ、太古の巨大な植物の篩管が上へと続く通路になっている。亡碧湖の先には、翠のツンドラ、朽木の王庭、森雨の幽谷が広がり、洞窟の奥深くまで草木が生い茂る。', '동굴 벽을 따라 이끼가 드리우고, 고대 거대 식물의 체관이 위로 향하는 통로를 이룬다. 망벽호 너머에는 푸른 툰드라와 고목의 왕정, 숲비가 내리는 골짜기가 펼쳐지고 동굴 깊은 곳까지 초목이 뻗어 있다.', 'Мох свисает со стен пещер, а ситовидные трубки древних гигантских растений образуют проходы наверх. За озером Мёртвого нефрита лежат Зелёная тундра, Город гниющей древесины и Долина пышной зелени и влаги. Растения проникают в самую глубь пещер.'),
    details: [
      {
        id: 'black-awning-boat',
        name: words('乌篷船', '烏篷船', 'Black Awning Boat', '黒い屋根の小舟', '검은 지붕이 달린 배', 'Лодка с чёрным навесом'),
        description: words('岸边陈旧的船只，也许可以乘坐它渡过可怕的湖面。', '岸邊陳舊的船隻，也許可以乘坐它渡過可怕的湖面。', 'An old boat rests by the shore. Perhaps it could carry you across the fearsome lake.', '岸辺に古びた小舟がある。この舟なら、不気味な湖を渡れるかもしれない。', '물가에 낡은 배 한 척이 있다. 이 배를 타면 저 무시무시한 호수를 건널 수 있을지도 모른다.', 'У берега стоит старая лодка. Быть может, на ней удастся пересечь это жуткое озеро.'),
        artwork: {
          width: 100, height: 50,
          parts: [{ image: '/images/atlas/black-awning-boat.png', sheetWidth: 200, sheetHeight: 100, crop: { x: 0, y: 0, width: 100, height: 50 } }],
        },
      },
      {
        id: 'isle-of-bloom',
        name: words('夭华洲', '夭華洲', 'Isle of Bloom', '花咲く島', '꽃피는 섬', 'Остров цветения'),
        description: words('亡碧湖中心的小洲，繁茂的竹林里似乎有一片桃园。', '亡碧湖中心的小洲，繁茂的竹林裡似乎有一片桃園。', 'A small isle at the center of Death Jade Lake. A peach grove seems to lie within its dense bamboo forest.', '亡碧湖の中央に浮かぶ小島。生い茂る竹林の中に、桃園があるようだ。', '망벽호 한가운데 떠 있는 작은 섬. 울창한 대숲 속에 복숭아밭이 있는 듯하다.', 'Небольшой остров посреди озера Мёртвого нефрита. Кажется, в густых зарослях бамбука скрывается персиковый сад.'),
        artwork: {
          width: 182, height: 142,
          parts: [{ image: '/images/atlas/isle-peach-tree.png', sheetWidth: 712, sheetHeight: 168, crop: { x: 0, y: 26, width: 182, height: 142 } }],
        },
      },
      {
        id: 'vampire-mat',
        name: words('吸血魔毯', '吸血魔毯', 'Vampire Mat', '吸血の魔法のじゅうたん', '흡혈 마법 양탄자', 'Ковёр-вампир'),
        description: words('水下洞穴中隐藏的杀手，对鲜血极度渴望。', '水下洞穴中隱藏的殺手，對鮮血極度渴望。', 'A killer lurking in underwater caves, with an insatiable thirst for blood.', '水中洞窟に潜む殺し屋。ひたすら血を渇望している。', '수중 동굴에 숨어 사는 암살자. 끝없이 피를 갈망한다.', 'В подводных пещерах таится убийца, одержимый неутолимой жаждой крови.'),
        image: '/images/atlas/vampire-mat.png',
        sprite: { width: 346, height: 106, frames: 11, fps: 24 },
      },
    ] as AtlasDetail[],
    landscape: '/images/atlas/kelp.png', sky: '/images/atlas/kelp-sky.png', foreground: '/images/atlas/kelp-close.png',
  },
].map((layer) => {
  const node = atlasNodes.find(node => node.id === layer.id)
  if (!node) { throw new Error(`Missing atlas node: ${layer.id}`) }
  return { ...layer, ...node }
})

// All ten levels retain their geographic positions, including uncharted ones.
export const unchartedLayers = atlasNodes.filter(node => !atlasLayers.some(layer => layer.id === node.id))

export function atlasText (text: Text, locale: string) {
  return text[locale as keyof Text] ?? text['en-us']
}
