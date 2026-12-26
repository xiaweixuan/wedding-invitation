import { useRef } from 'react'
import { AttendanceForm } from './AttendanceForm'
import { Cover } from './cover/Cover'
import { GardenScene } from './scene/GardenScene'
import './App.css'

export default function App() {
  const details = useRef<HTMLElement>(null)

  return (
    <main>
      <Cover details={details} />
      <article ref={details} tabIndex={-1} lang="zh-CN" className="details">
        <GardenScene>
          {/* 预留的内容区域，后续可在此处补充婚礼详情、照片或日程 */}
          <div className="sheet-spacer" aria-hidden="true" />
          <section className="attendance">
            <h1>婚礼出席登记</h1>
            <p className="intro">请填写您的姓名和出席人数，期待与您相见。</p>
            <AttendanceForm />
          </section>
        </GardenScene>
      </article>
    </main>
  )
}
