import { PhotoModesDemo } from './demo/PhotoModesDemo'
import { GardenScene } from './scene/GardenScene'
import { SummerLoveSheet } from './sheet/SummerLoveSheet'
import './App.css'

export default function App() {
  const isPhotoDemo =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('demo') === 'photos'

  if (isPhotoDemo) {
    return <PhotoModesDemo />
  }

  return (
    <main lang="zh-CN">
      <GardenScene>
        <SummerLoveSheet />
      </GardenScene>
    </main>
  )
}
