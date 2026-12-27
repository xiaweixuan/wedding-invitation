import sea from './assets/cover/sea.jpg'
import bouquet from './assets/cover/bouquet.webp'
import snowWalk from './assets/cover/snow-walk.webp'
import avatarGroom from './assets/sheet/avatar-groom.jpg'
import avatarBride from './assets/sheet/avatar-bride.jpg'
import redPortrait from './assets/sheet/red-portrait.jpg'
import redPortrait2 from './assets/sheet/red-portrait-2.jpg'
import redPortrait3 from './assets/sheet/red-portrait-3.jpg'
import redPortrait4 from './assets/sheet/red-portrait-4.jpg'
import gallery01 from './assets/sheet/gallery/gallery-01.jpg'
import gallery02 from './assets/sheet/gallery/gallery-02.jpg'
import gallery03 from './assets/sheet/gallery/gallery-03.jpg'
import gallery04 from './assets/sheet/gallery/gallery-04.jpg'
import gallery05 from './assets/sheet/gallery/gallery-05.jpg'
import gallery06 from './assets/sheet/gallery/gallery-06.jpg'
import gallery07 from './assets/sheet/gallery/gallery-07.jpg'
import gallery08 from './assets/sheet/gallery/gallery-08.jpg'
import gallery09 from './assets/sheet/gallery/gallery-09.jpg'
import gallery10 from './assets/sheet/gallery/gallery-10.jpg'
import gallery11 from './assets/sheet/gallery/gallery-11.jpg'
import gallery12 from './assets/sheet/gallery/gallery-12.jpg'
import gallery13 from './assets/sheet/gallery/gallery-13.jpg'
import gallery14 from './assets/sheet/gallery/gallery-14.jpg'
import gallery15 from './assets/sheet/gallery/gallery-15.jpg'
import gallery16 from './assets/sheet/gallery/gallery-16.jpg'
import gallery17 from './assets/sheet/gallery/gallery-17.jpg'
import gallery18 from './assets/sheet/gallery/gallery-18.jpg'
import gallery19 from './assets/sheet/gallery/gallery-19.jpg'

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
    collageStrip: [
      gallery01,
      gallery02,
      gallery03,
      gallery04,
      gallery05,
      gallery06,
      gallery07,
      gallery08,
      gallery09,
      gallery10,
      gallery11,
      gallery12,
      gallery13,
      gallery14,
      gallery15,
      gallery16,
      gallery17,
      gallery18,
      gallery19,
    ],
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
