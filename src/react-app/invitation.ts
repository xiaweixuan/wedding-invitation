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
  weddingDateISO: '2027-01-26T12:00:00+08:00',
  dateLabel: '2027年1月26日 星期二',
  lunarLabel: '农历腊月十九 12:00',
  venue: {
    name: '涵碧楼大酒店',
    address: '请替换为您的婚礼酒店详细地址',
    mapUrl: 'https://uri.amap.com/search?keyword=%E6%B6%B5%E7%A2%A7%E6%A5%BC%E5%A4%A7%E9%85%92%E5%BA%97',
  },
  milestones: [
    { date: '2021.03.20', stage: '相识', note: '于万千人海，有幸遇见你' },
    { date: '2022.05.20', stage: '相恋', note: '和你在一起就是最好的日子' },
    { date: '2024.05.20', stage: '求婚', note: '予你期许，共赴将来' },
    { date: '2027.01.26', stage: '结婚', note: '特别鸣谢你制造更快乐的我' },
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
