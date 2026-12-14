import { useRef } from 'react'
import { AttendanceForm } from './AttendanceForm'
import { Cover } from './cover/Cover'
import './App.css'

export default function App() {
  const details = useRef<HTMLElement>(null)

  return (
    <main>
      <Cover details={details} />
      <article ref={details} tabIndex={-1} lang="zh-CN" className="details">
        <section className="attendance">
          <h1>婚礼出席登记</h1>
          <p className="intro">请填写您的姓名和出席人数，期待与您相见。</p>
          <AttendanceForm />
        </section>
      </article>
    </main>
  )
}
