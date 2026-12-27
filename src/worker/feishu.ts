export interface FeishuEnv {
  FEISHU_APP_ID: string
  FEISHU_APP_SECRET: string
  FEISHU_WIKI_TOKEN?: string
  FEISHU_BASE_TOKEN?: string
  FEISHU_TABLE_ID: string
}

const API_ROOT = 'https://open.feishu.cn/open-apis'
let cachedToken: { value: string; expiresAt: number; appId: string; appSecret: string } | undefined

function requiredEnv(env: FeishuEnv, name: keyof FeishuEnv) {
  const value = env[name]
  if (!value) throw new Error(`缺少环境变量 ${name}`)
  return value
}

async function feishuRequest<T>(path: string, init: RequestInit = {}) {
  const response = await fetch(`${API_ROOT}${path}`, {
    ...init,
    cache: 'no-store',
    signal: AbortSignal.timeout(15000),
  })
  const result = await response.json() as T & { code: number; msg?: string }
  if (!response.ok || result.code !== 0) {
    throw new Error(`飞书接口调用失败 (${result.code ?? response.status}): ${result.msg ?? '未知错误'}`)
  }
  return result
}

async function getAccessToken(env: FeishuEnv): Promise<string> {
  if (cachedToken && cachedToken.expiresAt > Date.now() && cachedToken.appId === env.FEISHU_APP_ID && cachedToken.appSecret === env.FEISHU_APP_SECRET) return cachedToken.value
  const result = await feishuRequest<{ tenant_access_token: string; expire: number }>('/auth/v3/tenant_access_token/internal', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      app_id: requiredEnv(env, 'FEISHU_APP_ID'),
      app_secret: requiredEnv(env, 'FEISHU_APP_SECRET'),
    }),
  })
  if (typeof result.tenant_access_token !== 'string' || typeof result.expire !== 'number') {
    throw new Error('飞书访问凭证响应无效')
  }
  cachedToken = {
    value: result.tenant_access_token,
    appId: env.FEISHU_APP_ID,
    appSecret: env.FEISHU_APP_SECRET,
    expiresAt: Date.now() + Math.max(0, result.expire - 60) * 1000,
  }
  return cachedToken.value
}

export interface AttendancePayload {
  name: string
  attending?: boolean | null
  attendanceCount?: number | null
  note?: string
}

export async function addAttendanceToFeishu(env: FeishuEnv, payload: AttendancePayload) {
  const token = await getAccessToken(env)
  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }
  let baseToken = env.FEISHU_BASE_TOKEN
  if (!baseToken) {
    const result = await feishuRequest<{ data: { node: { obj_type: string; obj_token: string } } }>(
      `/wiki/v2/spaces/get_node?token=${encodeURIComponent(requiredEnv(env, 'FEISHU_WIKI_TOKEN'))}`,
      { headers },
    )
    if (result.data?.node?.obj_type !== 'bitable' || !result.data.node.obj_token) {
      throw new Error('知识库链接对应的文档不是多维表格')
    }
    baseToken = result.data.node.obj_token as string
  }

  const fields: Record<string, string> = {
    姓名: payload.name,
  }
  if (payload.attending === true) {
    fields.是否出席 = '是'
    if (typeof payload.attendanceCount === 'number') {
      fields.出席人数 = String(payload.attendanceCount)
    }
  } else if (payload.attending === false) {
    fields.是否出席 = '否'
  }
  if (payload.note) {
    fields.留言 = payload.note
  }

  const result = await feishuRequest<{ data: { record: { record_id: string } } }>(
    `/bitable/v1/apps/${encodeURIComponent(baseToken)}/tables/${encodeURIComponent(requiredEnv(env, 'FEISHU_TABLE_ID'))}/records`,
    {
      method: 'POST',
      headers,
      // 当前飞书表格的“是否出席”、“出席人数”和“留言”列均为文本类型，写入时传字符串。
      body: JSON.stringify({ fields }),
    },
  )
  return result.data.record
}
