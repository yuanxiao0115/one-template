/**
 * 文案中心（单语言）
 *
 * 由于项目不再需要多语言切换，这里仅提供中文文案查找能力，
 * 同时保留 `$t`、`useI18n` 等常用接口，避免大量业务代码改动。
 *
 * @module locales
 */
import type { App } from 'vue'
import zhMessages from './langs/zh.json'

type MessageTree = Record<string, any>

const messages: MessageTree = zhMessages as MessageTree

/**
 * 将 `menus.xxx[0].title` 之类的 key 转换为可遍历的路径数组
 */
function normalizeKey(key: string): string[] {
  return key
    .replace(/\[(\w+)\]/g, '.$1') // x[0] -> x.0
    .split('.')
    .map((part) => part.trim())
    .filter(Boolean)
}

/**
 * 根据 key 深度查找消息
 */
function getMessageValue(key: string): any {
  const segments = normalizeKey(key)
  let current: any = messages

  for (const segment of segments) {
    if (current == null) {
      return undefined
    }
    current = current[segment]
  }

  return current
}

/**
 * 获取兜底文本
 */
function getFallback(key: string): string {
  const segments = normalizeKey(key)
  return segments[segments.length - 1] || key
}

/**
 * 翻译函数
 */
function translate(key: string): string {
  const value = getMessageValue(key)

  if (value === undefined || value === null) {
    return getFallback(key)
  }

  if (typeof value === 'string') {
    return value
  }

  return String(value)
}

/**
 * 检查是否存在对应文案
 */
function hasMessage(key: string): boolean {
  return getMessageValue(key) !== undefined
}

/**
 * 供业务代码直接调用的翻译函数
 */
export const $t = (key: string): string => translate(key)

/**
 * 组合式 API 兼容层
 */
export function useI18n() {
  return {
    t: $t
  }
}

/**
 * 插件：用于注册全局 $t，兼容模板直接调用
 */
const localePlugin = {
  install(app: App) {
    app.config.globalProperties.$t = $t
  },
  global: {
    te: hasMessage
  }
}

export default localePlugin
