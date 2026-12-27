import { Hono } from "hono";
import { addAttendanceToFeishu, type FeishuEnv } from "./feishu";

const app = new Hono<{ Bindings: Env & FeishuEnv }>();
app.get("/api/", (c) => c.json({ name: "Cloudflare" }));
app.get("/api/hello", (c) => c.json({ message: "hello word" }));
app.post("/api/hello", async (c) => {
  let body: unknown
  try {
    body = await c.req.json()
  } catch {
    return c.json({ message: '请求内容必须是有效的 JSON。' }, 400)
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return c.json({ message: '请填写有效的出席信息。' }, 400)
  }

  const { name, attending, attendanceCount, note } = body as Record<string, unknown>
  if (typeof name !== 'string' || !name.trim() || name.trim().length > 100) {
    return c.json({ message: '请输入姓名，最多 100 个字符。' }, 400)
  }
  if (attending !== undefined && attending !== null && typeof attending !== 'boolean') {
    return c.json({ message: '是否出席参数无效。' }, 400)
  }

  const normalizedAttending = typeof attending === 'boolean' ? attending : null
  let normalizedCount: number | null = null
  if (normalizedAttending === true) {
    if (typeof attendanceCount !== 'number' || !Number.isInteger(attendanceCount) || attendanceCount < 1 || attendanceCount > 999) {
      return c.json({ message: '出席人数须为 1 到 999 之间的整数。' }, 400)
    }
    normalizedCount = attendanceCount
  }

  if (note !== undefined && note !== null && (typeof note !== 'string' || note.trim().length > 500)) {
    return c.json({ message: '留言最多 500 个字符。' }, 400)
  }

  const trimmedNote = typeof note === 'string' ? note.trim() : ''

  try {
    await addAttendanceToFeishu(c.env, {
      name: name.trim(),
      attending: normalizedAttending,
      attendanceCount: normalizedCount,
      note: trimmedNote,
    })
    console.log('婚礼出席信息已写入飞书：', {
      name: name.trim(),
      attending: normalizedAttending,
      attendanceCount: normalizedCount,
      note: trimmedNote,
    })
    return c.json({ message: '提交成功，感谢您的回复！' })
  } catch (error) {
    console.error('写入飞书多维表格失败：', error)
    return c.json({ message: '提交失败，请稍后重试。' }, 502)
  }
});
app.notFound((c) => c.json({ message: '接口不存在' }, 404));
export default app;
