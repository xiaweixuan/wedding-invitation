import { useId, useState, type FormEvent, type ReactNode } from 'react'

type RequestState = 'idle' | 'loading' | 'success' | 'error'

interface AttendanceFormProps {
  renderPeeking?: (happy: boolean) => ReactNode
}

export function AttendanceForm({ renderPeeking }: AttendanceFormProps = {}) {
  const nameId = useId()
  const attendingId = useId()
  const countId = useId()
  const noteId = useId()
  const [nameValue, setNameValue] = useState('')
  const [attending, setAttending] = useState<boolean | null>(null)
  const [isFocused, setIsFocused] = useState(false)
  const [message, setMessage] = useState('')
  const [requestState, setRequestState] = useState<RequestState>('idle')

  const isHappy = isFocused || nameValue.trim().length > 0 || requestState === 'success'

  async function submitAttendance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (requestState === 'loading') return

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const attendanceCount = attending === true ? Number(formData.get('attendanceCount')) : null
    const note = String(formData.get('note') ?? '').trim()
    if (!name) {
      setMessage('请输入姓名。')
      setRequestState('error')
      return
    }
    if (
      attending === true &&
      (attendanceCount === null || !Number.isInteger(attendanceCount) || attendanceCount < 1 || attendanceCount > 999)
    ) {
      setMessage('出席人数须为 1 到 999 之间的整数。')
      setRequestState('error')
      return
    }
    if (note.length > 500) {
      setMessage('留言最多 500 个字符。')
      setRequestState('error')
      return
    }

    setRequestState('loading')
    setMessage('')

    try {
      const response = await fetch('/api/hello', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, attending, attendanceCount, note }),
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
          <label id={attendingId} className="form-label-optional">是否出席</label>
          <div className="form-choice-group" role="radiogroup" aria-labelledby={attendingId}>
            <button
              type="button"
              role="radio"
              aria-checked={attending === true}
              className="form-choice-btn"
              data-selected={attending === true ? 'true' : 'false'}
              onClick={() => setAttending(prev => (prev === true ? null : true))}
            >
              是
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={attending === false}
              className="form-choice-btn"
              data-selected={attending === false ? 'true' : 'false'}
              onClick={() => setAttending(prev => (prev === false ? null : false))}
            >
              否
            </button>
          </div>
        </div>
        {attending === true && (
          <div>
            <label htmlFor={countId}>出席人数</label>
            <input
              id={countId}
              name="attendanceCount"
              type="number"
              min={1}
              max={999}
              step={1}
              defaultValue={1}
              required
              className={inputClassName}
            />
          </div>
        )}
        <div>
          <label htmlFor={noteId} className="form-label-optional">留言</label>
          <textarea
            id={noteId}
            name="note"
            rows={3}
            maxLength={500}
            placeholder="写下想对我们说的祝福吧"
            className={`${inputClassName} form-textarea`}
          />
        </div>
        <button type="submit" className="form-submit-btn" disabled={requestState === 'loading'}>
          {requestState === 'loading' ? '提交中...' : '提交'}
        </button>
        <div className={`form-status ${requestState}`} role="status" aria-live="polite">
          {message}
        </div>
      </form>
    </section>
  )
}
