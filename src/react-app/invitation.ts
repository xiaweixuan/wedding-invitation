import sea from './assets/cover/sea.jpg'
import bouquet from './assets/cover/bouquet.webp'
import snowWalk from './assets/cover/snow-walk.webp'
import avatarGroom from './assets/sheet/avatar-groom.jpg'
import avatarBride from './assets/sheet/avatar-bride.jpg'

export const invitation = {
  title: 'Wedding Invitation',
  couple: '夏炜轩 & 张瑶',
  groom: '夏炜轩',
  bride: '张瑶',
  bgm: '',
  // 婚礼日期配置（倒计时与日历会自动按此日期联动）
  weddingDateISO: '2027-03-27T12:00:00+08:00',
  dateLabel: '2027年3月27日 星期六',
  lunarLabel: '农历二月二十 12:00',
  venue: {
    name: '涵碧楼大酒店',
    address: '请替换为您的婚礼酒店详细地址',
    mapUrl: 'https://uri.amap.com/search?keyword=%E6%B6%B5%E7%A2%A7%E6%A5%BC%E5%A4%A7%E9%85%92%E5%BA%97',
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
    milestoneWide: sea,
    collageLeft: snowWalk,
    collageRight: bouquet,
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
