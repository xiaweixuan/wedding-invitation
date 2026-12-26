import { AttendanceForm } from './AttendanceForm'
import { GardenScene } from './scene/GardenScene'
import './App.css'

export default function App() {
  return (
    <main lang="zh-CN">
      <GardenScene>
        {/* 预留的内容区域，后续可在此处补充婚礼详情、照片或日程 */}
        <div className="sheet-spacer" aria-hidden="true" />
        <section className="attendance">
          <h1>婚礼出席登记</h1>
          <p className="intro">请填写您的姓名和出席人数，期待与您相见。</p>
          <AttendanceForm />
        </section>
      </GardenScene>
    </main>
  )
}
