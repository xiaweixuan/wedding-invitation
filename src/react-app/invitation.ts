import sea from './assets/cover/sea.jpg'
import bouquet from './assets/cover/bouquet.webp'
import snowWalk from './assets/cover/snow-walk.webp'

export const invitation = {
  title: 'Wedding Invitation',
  couple: '夏炜轩 & 张瑶',
  bgm: '',
}

// 预留的四季长廊照片位（春、夏、秋、冬各 1 面主挂旗，后续补充照片时按季节填入即可）
export const galleryPhotos: Partial<Record<'spring' | 'summer' | 'autumn' | 'winter', string>> = {}

// Set x and y between 0 and 100 to adjust the crop.
export const photos = [
  { src: sea, x: 52, y: 50 },
  { src: bouquet, x: 26, y: 26 },
  { src: snowWalk, x: 33, y: 40 },
]
