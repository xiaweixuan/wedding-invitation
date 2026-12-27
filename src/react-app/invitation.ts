import sea from './assets/cover/sea.jpg'
import bouquet from './assets/cover/bouquet.webp'
import snowWalk from './assets/cover/snow-walk.webp'
import avatarGroom from './assets/sheet/avatar-groom.jpg'
import avatarBride from './assets/sheet/avatar-bride.jpg'
import redPortrait from './assets/sheet/red-portrait.jpg'
import redPortrait2 from './assets/sheet/red-portrait-2.jpg'
import redPortrait3 from './assets/sheet/red-portrait-3.jpg'
import redPortrait4 from './assets/sheet/red-portrait-4.jpg'

function loadGalleryRow(modules: Record<string, string>) {
  return Object.entries(modules)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, url]) => url)
}

const galleryRow1 = loadGalleryRow(
  import.meta.glob<string>('./assets/sheet/gallery/row1/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}', {
    eager: true,
    import: 'default',
  }),
)
const galleryRow2 = loadGalleryRow(
  import.meta.glob<string>('./assets/sheet/gallery/row2/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}', {
    eager: true,
    import: 'default',
  }),
)
const galleryRow3 = loadGalleryRow(
  import.meta.glob<string>('./assets/sheet/gallery/row3/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}', {
    eager: true,
    import: 'default',
  }),
)

export const invitation = {
  title: 'Wedding Invitation',
  couple: '夏炜轩 & 张瑶',
  groom: '夏炜轩',
  bride: '张瑶',
  bgm: '/audio/bgm.m4a',
  // 婚礼日期配置（倒计时与日历会自动按此日期联动）
  weddingDateISO: '2027-03-27T12:00:00+08:00',
  dateLabel: '2027年3月27日 星期六',
  lunarLabel: '农历二月二十 12:00',
  venue: {
    name: '金都花园酒店',
    address: '河北省沧州市黄骅市金都花园酒店',
    mapUrl: 'https://surl.amap.com/UaZ58jAL75P',
  },
  milestones: [
    {
      date: '2018.1.9',
      stage: '相识',
      note: '让平凡的日子溢满馨香，让绵长的时光留住初见',
    },
    {
      date: '2025.2.4',
      stage: '相恋',
      note: '夜色很美，人间也是。此时此刻，爱与被爱同时发生了',
    },
    {
      date: '2026.9.28',
      stage: '订婚',
      note: '每个清晨你眼里有光的样子，是微风，是恬梦，是繁花',
    },
  ],
  // 模版各处占位照片（后续直接替换为您自己的婚纱照/童年照即可）
  sheetPhotos: {
    envelopeCutout: bouquet,
    groomChildhood: avatarGroom,
    brideChildhood: avatarBride,
    feature1: bouquet,
    featureDeck: [redPortrait, redPortrait2, redPortrait3, redPortrait4],
    milestoneWide: sea,
    collageLeft: snowWalk,
    collageRight: bouquet,
    collageRows: [galleryRow1, galleryRow2, galleryRow3] as const,
    collageStrip: [...galleryRow1, ...galleryRow2, ...galleryRow3],
    feature4: sea,
    polaroid: snowWalk,
    staggeredTop: bouquet,
    staggeredBottom: sea,
    dateWide: snowWalk,
    venueWide: bouquet,
    closingCutout: sea,
  },
}

// Set x and y between 0 and 100 to adjust the crop.
export const photos = [
  { src: sea, x: 52, y: 50 },
  { src: bouquet, x: 26, y: 26 },
  { src: snowWalk, x: 33, y: 40 },
]
