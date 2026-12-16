// The initial language is set in index.html, before any modules initialize.
export const zh = globalThis.document?.documentElement?.lang === 'zh-CN'

export const languageButton = `<button type="button" class="sky-orb sky-language" data-action="language"
  lang="${zh ? 'en' : 'zh-CN'}" title="${zh ? 'Switch to English' : '切换到简体中文'}">
  <svg viewBox="0 0 24 24" width="19" height="19" stroke="currentColor" fill="none" stroke-width="1.6" aria-hidden="true">
    <circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><path d="M2.5 12h19"/>
  </svg>${zh ? 'English' : '简体中文'}
</button>`

export function switchLanguage(hasMatch) {
  // The match lives only in memory. Never discard it with a single click.
  if (hasMatch && !confirm(zh
    ? '切换语言会结束当前对局。确定要切换到英语吗？'
    : 'Switching to Simplified Chinese will end your current match. Continue?')) return
  const url = new URL(location.href)
  const next = zh ? 'en' : 'zh-CN'
  try { localStorage.setItem('starglade.language', next) } catch {}
  // A URL works even when persistent browser storage has been disabled.
  url.searchParams.set('lang', next)
  location.replace(url)
}
