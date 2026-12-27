import { useId, useState, type FormEvent, type ReactNode } from 'react'

type RequestState = 'idle' | 'loading' | 'success' | 'error'

interface AttendanceFormProps {
  renderPeeking?: (happy: boolean) => ReactNode
}

export function AttendanceForm({ renderPeeking }: AttendanceFormProps = {}) {
  const nameId = useId()
  const countId = useId()
  const [nameValue, setNameValue] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const [message, setMessage] = useState('')
  const [requestState, setRequestState] = useState<RequestState>('idle')

  const isHappy = isFocused || nameValue.trim().length > 0 || requestState === 'success'

  async function submitAttendance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (requestState === 'loading') return

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const attendanceCount = Number(formData.get('attendanceCount'))
    if (!name) {
      setMessage('请输入姓名。')
      setRequestState('error')
      return
    }

    setRequestState('loading')
    setMessage('')

    try {
      const response = await fetch('/api/hello', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, attendanceCount }),
      })
      const data: { message?: string } = await response.json()
      if (!response.ok) throw new Error(data.message || '提交失败，请稍后重试。')
      setMessage(data.message || '提交成功，感谢您的回复！')
      setRequestState('success')
    } catch (error) {
      setMessage(error instanceof Error ? error.message : '提交失败，请稍后重试。')
      setRequestState('error')
    }
  }

  const inputClassName = 'form-input'

  return (
    <section className="attendance-card">
      <h2>填写出席信息</h2>
      <form
        className="attendance-form"
        onSubmit={submitAttendance}
        onFocus={() => setIsFocused(true)}
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setIsFocused(false)
          }
        }}
      >
        <div>
          <label htmlFor={nameId}>姓名</label>
          <div className="form-input-anchor">
            {renderPeeking?.(isHappy)}
            <input
              id={nameId}
              name="name"
              value={nameValue}
              onChange={event => setNameValue(event.target.value)}
              autoComplete="name"
              placeholder="请输入您的姓名"
              required
              maxLength={100}
              className={inputClassName}
            />
          </div>
        </div>
        <div>
          <label htmlFor={countId}>出席人数</label>
          <input id={countId} name="attendanceCount" type="number" min={1} max={999} step={1} defaultValue={1} required className={inputClassName} />
        </div>
        <button type="submit" disabled={requestState === 'loading'}>
            {requestState === 'loading' ? '提交中...' : '提交'}
        </button>
        <div className={`form-status ${requestState}`} role="status" aria-live="polite">
          {message}
        </div>
      </form>
    </section>
  )
}
