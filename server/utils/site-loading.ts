import type { Langs } from '../../shared/types/i18n'
import { startSiteLoading } from '../../app/utils/site-loading-bootstrap.js'
import { isLocalizedHome } from '../../shared/utils/seo.ts'

export function deferPageStyles (markup: string) {
  // Protect opaque text blocks; only actual external stylesheet tags change.
  return markup.replace(/<(script|style|noscript)\b[^>]*>[\s\S]*?<\/\1\s*>|<link\b(?:[^"'<>]|"[^"]*"|'[^']*')*>/gi, (tag) => {
    if (!/^<link\b/i.test(tag) || /\sdata-site-loading-media\s*=/i.test(tag)) { return tag }
    const rel = tag.match(/\srel\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i)
    if ((rel?.[1] ?? rel?.[2] ?? rel?.[3])?.toLowerCase() !== 'stylesheet' || !/\shref\s*=/i.test(tag)) { return tag }
    // Nuxt leaves a disabled link for CSS already inlined into the response.
    // It will never dispatch load/error. Ignore words inside quoted values.
    if (/\sdisabled(?=[\s=/>])/i.test(tag.replace(/"[^"]*"|'[^']*'/g, ''))) { return tag }
    const mediaAttribute = /\smedia\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i
    const match = tag.match(mediaAttribute)
    const media = (match?.[1] ?? match?.[2] ?? match?.[3] ?? 'all').replace(/"/g, '&quot;')
    const deferred = tag.replace(mediaAttribute, '').replace(/\s*\/?>$/, ` media="print" data-site-loading-media="${media}">`)
    return `${deferred}<noscript>${tag}</noscript>`
  })
}

const styles = `
.site-loading,.site-loading *{-webkit-user-select:none;user-select:none}
.site-loading{position:fixed;inset:0;z-index:10000;width:100%;height:100%;max-width:none;max-height:none;box-sizing:border-box;margin:0;padding:32px;border:0;color:#fff;background:#000;font:14px/1.5 Georgia,'Songti SC',SimSun,serif;transition:opacity 300ms ease;overscroll-behavior:none;overflow:hidden}
.site-loading[open]{display:grid;place-items:center}.site-loading::backdrop{background:#000;transition:opacity 300ms ease}
.site-loading.is-leaving,.site-loading.is-leaving::backdrop{opacity:0}
.site-loading__content{width:min(100%,340px);text-align:center}
.site-loading__progress{text-align:left}
.site-loading__readout{display:flex;align-items:baseline;justify-content:space-between;gap:12px;font-size:11px;letter-spacing:.1em}
.site-loading__value{font:24px/1 Georgia,serif;font-variant-numeric:tabular-nums;letter-spacing:0;white-space:nowrap}
.site-loading__value small{margin-left:5px;font-size:11px}
.site-loading__track{box-sizing:border-box;height:6px;margin-top:14px;padding:1px;border:1px solid #fff;background:#000}
.site-loading__track span{display:block;width:100%;height:100%;background:#fff;transform:scaleX(0);transform-origin:left}
@media(max-width:480px){.site-loading__content{width:min(100%,280px)}}
@media(prefers-reduced-motion:reduce){.site-loading,.site-loading::backdrop{transition:none}}
`

// The dialog is sent before the client loads the locale dictionary.
const loadingCopy = {
  'zh-cn': { lang: 'zh-Hans', label: '页面加载进度', loading: '正在载入' },
  'zh-hk': { lang: 'zh-Hant', label: '頁面載入進度', loading: '正在載入' },
  'en-us': { lang: 'en', label: 'Page loading progress', loading: 'Loading' },
  'ja-jp': { lang: 'ja', label: 'ページの読み込み状況', loading: '読み込み中' },
  'ko-kr': { lang: 'ko', label: '페이지 로딩 진행률', loading: '불러오는 중' },
  'ru-ru': { lang: 'ru', label: 'Ход загрузки страницы', loading: 'Загрузка' },
} satisfies Record<Langs, { lang: string, label: string, loading: string }>

export function renderSiteLoading (path: string) {
  const prefix = path.split('/')[1] as Langs
  const { lang, label, loading } = Object.hasOwn(loadingCopy, prefix) ? loadingCopy[prefix] : loadingCopy['zh-cn']
  const home = isLocalizedHome(path)
  return {
    head: `<style id="site-loading-style">${styles}</style><script id="site-loading-bootstrap">(${startSiteLoading.toString()})()</script><noscript><style>#site-loading{display:none!important}</style></noscript>`,
    bodyPrepend: `<dialog id="site-loading" class="site-loading" lang="${lang}" open tabindex="-1" aria-label="${label}" data-home-scene="${home}">
      <div class="site-loading__content">
        <div class="site-loading__progress">
          <div class="site-loading__readout" aria-hidden="true"><span>${loading}</span><span class="site-loading__value"><span data-loading-number>00</span><small>%</small></span></div>
          <div class="site-loading__track" role="progressbar" aria-label="${label}" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"><span data-loading-fill></span></div>
        </div>
      </div>
    </dialog>`,
    bodyAppend: '<script>window.__everglowLoading?.documentReady()</script>',
  }
}
