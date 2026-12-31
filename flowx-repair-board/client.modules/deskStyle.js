// 与资源浏览器共用文档，看板类名统一使用 fx-repair-，避免相互覆盖。
// 仅在 Apps 正在挂载看板时扩展内容区，卸载后由宿主恢复设置页布局。
export const deskStyles = `
.fx-apps.fx-settings:has(> .fx-settings-inner > div > .fx-repair-mount) { padding:0; overflow:hidden; scrollbar-gutter:auto }
.fx-apps > .fx-settings-inner:has(> div > .fx-repair-mount) { display:flex; flex-direction:column; height:100%; max-width:none; margin:0 }
.fx-apps > .fx-settings-inner > div:has(> .fx-repair-mount) { flex:1; min-height:0 }
.fx-apps > .fx-settings-inner:has(> div > .fx-repair-mount) > .fx-apps-message:not(:empty) { margin:0; padding:8px 20px; max-height:20%; overflow:auto }
.fx-repair-mount { width:100%; height:100%; min-height:0 }
.fx-repair-page { --space:clamp(14px,2cqw,32px); overflow:hidden; background:var(--fx-panel); line-height:1.55 }
.fx-repair-demo .fx-repair-shell { flex:1; height:auto }
.fx-repair-demo-bar { padding:8px 14px; background:var(--fx-tint); border-bottom:1px solid var(--fx-border); max-height:32%; overflow:auto }
.fx-repair-demo-bar strong,.fx-repair-demo .fx-repair-modal h2::before { color:var(--fx-accent) }
.fx-repair-demo .fx-repair-modal h2::before { content:'演示 · ' }
.fx-repair-page [hidden] { display:none!important }
.fx-repair-shell { display:flex; flex-direction:column; height:100%; min-height:0 }
.fx-repair-shell :is(button,select,input,summary) { -webkit-app-region:no-drag }
.fx-repair-shell :is(h1,h2,h3,p) { margin:0; overflow-wrap:anywhere }
.fx-repair-shell h2,.fx-repair-shell .fx-repair-head h1 { font-size:18px; font-weight:620; line-height:1.45 }
.fx-repair-rail { flex:none; background:var(--fx-panel); border-bottom:1px solid var(--fx-border); max-height:40%; overflow:auto }
.fx-repair-bar { padding:14px var(--space) 4px; gap:16px }
.fx-repair-bar h1,.fx-repair-nav,.fx-repair-rail-end,.fx-repair-menu { display:flex; align-items:center }
.fx-repair-bar h1 { gap:9px; font-size:18px; white-space:nowrap }
.fx-repair-rail svg,.fx-repair-empty svg { flex:none; width:17px; height:17px; stroke:currentColor; fill:none; stroke-width:1.7; stroke-linejoin:round; stroke-linecap:round }
.fx-repair-bar h1 svg { width:29px; height:29px; padding:5px; border-radius:8px; color:var(--fx-accent); background:color-mix(in srgb,var(--fx-accent) 12%,transparent) }
.fx-repair-bar select { flex:0 1 300px; text-overflow:ellipsis }
.fx-repair-rail-end { margin-inline-start:auto; gap:8px; flex-wrap:wrap }
.fx-repair-rail-end .fx-repair-agent-summary { margin:0 8px 0 0; padding:0; border:0 }
.fx-repair-page .fx-repair-rail-end .fx-repair-demo-action { color:var(--fx-accent); background:var(--fx-tint); border-color:transparent; font-weight:600 }
.fx-repair-page .fx-repair-rail-end .fx-repair-demo-action:hover { border-color:currentColor }
.fx-repair-demo-action svg { width:15px; height:15px; fill:currentColor }
.fx-repair-menu { padding:0 var(--space); gap:clamp(12px,2cqw,30px); overflow-x:auto }
.fx-repair-nav,.fx-repair-entry { font:inherit; color:var(--fx-label); text-align:start; border:0; background:none; cursor:pointer }
.fx-repair-nav { flex:none; padding:12px 0; gap:7px; white-space:nowrap; border-bottom:2px solid transparent; font-size:14px }
.fx-repair-nav:last-child { margin-inline-start:auto }
.fx-repair-nav small { font-variant-numeric:tabular-nums; padding:0 6px; background:var(--fx-panel-2); border-radius:6px; font-size:12px }
.fx-repair-nav small:empty,.fx-repair-toolbar .fx-repair-row:empty { display:none }
.fx-repair-nav:hover { color:var(--fx-ink) }
.fx-repair-nav[aria-pressed=true] { font-weight:600; color:var(--fx-accent); border-color:currentColor }
.fx-repair-nav[aria-pressed=true] small { color:inherit; background:color-mix(in srgb,currentColor 10%,transparent) }
.fx-repair-main { flex:1 }
.fx-repair-toolbar { display:flex; flex-wrap:wrap; align-items:center; gap:10px 16px; padding:14px var(--space); border-bottom:1px solid var(--fx-border); max-height:42%; overflow:auto; flex:none }
.fx-repair-toolbar .fx-repair-grow { flex:1 1 230px }
.fx-repair-toolbar h2 { margin-bottom:2px }
.fx-repair-toolbar input[type=search] { flex:0 1 310px }
.fx-repair-toolbar .fx-repair-report { flex:1 0 100%; font-variant-numeric:tabular-nums }
.fx-repair-toolbar .fx-repair-row { gap:6px; margin-inline-start:auto }
.fx-repair-toolbar .fx-btn,.fx-repair-catalog-actions .fx-btn { flex:none }
.fx-repair-page .fx-repair-shell :is(select,input:not([type=checkbox],[type=radio])),.fx-repair-page .fx-btn { font-size:13px; line-height:1.5; padding:7px 12px; border-radius:8px }
/* 系统菜单仍由原生 select 打开。统一 WebKit 下选择框与相邻输入框的内边距和行高。 */
.fx-repair-page :is(.fx-repair-shell,.fx-repair-modal) select[aria-label] {
  appearance:none; padding-inline-end:32px; text-overflow:ellipsis;
  background-image:linear-gradient(45deg,transparent 50%,currentColor 50%),linear-gradient(135deg,currentColor 50%,transparent 50%);
  background-position:calc(100% - 17px) center,calc(100% - 12px) center; background-size:5px 5px; background-repeat:no-repeat
}
.fx-repair-page .fx-btn { max-width:100%; justify-content:center; white-space:normal; overflow-wrap:anywhere }
.fx-repair-page .fx-btn-ghost:not(.fx-btn-danger) { border-color:transparent; background:transparent; color:var(--fx-label) }
.fx-repair-page .fx-btn-ghost:enabled:hover { background:var(--fx-panel-2); color:var(--fx-ink) }
.fx-repair-page .fx-btn-primary { background:var(--fx-ink); color:var(--fx-inverse,var(--fx-panel)); border-color:transparent }
.fx-repair-page .fx-btn-primary:enabled:hover { background:var(--fx-primary-hover,var(--fx-label)) }
.fx-repair-page .fx-repair-rail-end button { white-space:nowrap }
.fx-repair-main,.fx-repair-catalog,.fx-repair-inbox,.fx-repair-reading { display:flex; flex-direction:column; min-height:0; overflow:hidden }
.fx-repair-alert { padding:8px 18px; background:var(--fx-panel-2); border-bottom:1px solid var(--fx-border); max-height:25%; overflow:auto; font-size:13px }
.fx-repair-alert:empty { display:none }
.fx-repair-split,.fx-repair-catalog { flex:1; min-height:0 }
.fx-repair-split { display:grid; grid-template-columns:clamp(302px,31cqw,480px) minmax(0,1fr); grid-template-rows:minmax(0,1fr) }
.fx-repair-inbox { border-inline-end:1px solid var(--fx-border); background:var(--fx-bg) }
.fx-repair-entries { flex:1; overflow:auto; padding:10px; scrollbar-gutter:stable; overscroll-behavior:contain }
.fx-repair-entry { display:grid; width:100%; gap:6px; padding:14px; border-radius:10px; margin-bottom:4px; overflow-wrap:anywhere; font-variant-numeric:tabular-nums }
.fx-repair-entry strong { font-weight:600; color:var(--fx-ink); display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden }
.fx-repair-entry:hover { background:var(--fx-panel-2) }
.fx-repair-entry[aria-pressed=true] { background:color-mix(in srgb,var(--fx-accent) 9%,var(--fx-panel)); box-shadow:inset 3px 0 var(--fx-accent) }
.fx-repair-split.fx-repair-blank { grid-template-columns:minmax(0,1fr) }
.fx-repair-blank .fx-repair-reading { display:none }
.fx-repair-blank .fx-repair-inbox { border:0; background:var(--fx-panel) }
.fx-repair-blank .fx-repair-entries { display:flex; flex-direction:column; scrollbar-gutter:auto }
.fx-repair-blank .fx-repair-empty,.fx-repair-list > .fx-repair-empty { margin:auto; flex:none; display:grid; justify-items:center; gap:8px; max-width:min(100%,420px); padding:24px 12px; font-size:14px; overflow-wrap:anywhere }
.fx-repair-empty svg { width:52px; height:52px; padding:13px; border-radius:16px; background:var(--fx-tint); color:var(--fx-accent); margin-bottom:6px }
.fx-repair-empty h2 { color:var(--fx-ink); font-size:18px }
.fx-repair-empty p { line-height:1.7 }
.fx-repair-empty .fx-btn { margin-top:8px }
.fx-repair-state { color:var(--fx-accent); font-size:12px; font-weight:600 }
.fx-repair-state.fx-repair-ok { color:var(--fx-green) }
.fx-repair-state.fx-repair-message { color:var(--fx-amber) }
.fx-repair-reading header,.fx-repair-reading footer { display:flex; gap:10px; align-items:center; flex-wrap:wrap; padding:12px var(--space); border-bottom:1px solid var(--fx-border); font-size:13px }
.fx-repair-reading article { flex:1; padding:24px max(var(--space), (100% - 940px)/2); overflow:auto; overflow-wrap:anywhere }
.fx-repair-reading article h2 { margin:6px 0; font-size:21px }
.fx-repair-reading footer { border-top:1px solid var(--fx-border); border-bottom:none; justify-content:flex-end; overflow:auto; max-height:42% }
.fx-repair-reading footer .fx-btn-ghost { margin-inline-end:auto }
.fx-repair-reading .fx-repair-tabs { margin:22px 0 18px; padding:0; gap:18px }
.fx-repair-prose h3,.fx-repair-options h3 { font-size:14px; margin:21px 0 5px }
.fx-repair-prose p,.fx-repair-options p { white-space:pre-wrap; line-height:1.85 }
.fx-repair-prose .fx-repair-row { margin-top:24px }
.fx-repair-compare { display:grid; gap:12px; grid-template-columns:repeat(auto-fit,minmax(min(100%,315px),1fr)) }
.fx-repair-patch { overflow:auto; max-height:39vh; font:13px/1.65 ui-monospace,monospace; background:var(--fx-panel-2); border-radius:8px; padding:10px }
.fx-repair-options { padding:28px var(--space); width:min(100%,880px); margin-inline:auto; overflow:auto }
.fx-repair-options .fx-repair-side { padding:22px 0; grid-template-columns:repeat(auto-fit,minmax(140px,1fr)); max-height:none; border-bottom:1px solid var(--fx-border) }
.fx-repair-options .fx-repair-side :is(small,.fx-repair-row) { grid-column:1/-1 }
.fx-repair-shell .fx-repair-back { display:none }
.fx-repair-catalog { overflow:auto; container-type:inline-size }
.fx-repair-catalog .fx-repair-head { padding:14px var(--space); gap:12px; max-height:54%; overflow:auto; flex:none }
.fx-repair-catalog .fx-repair-metric { border:none; border-radius:6px; padding:5px 9px }
.fx-repair-catalog .fx-repair-metric strong { font-size:14px }
.fx-repair-catalog .fx-repair-list { min-height:0; padding:0 var(--space) 18px; gap:0; flex:1 }
.fx-repair-catalog .fx-repair-card { border-radius:8px; box-shadow:none }
.fx-repair-catalog .fx-repair-list .fx-repair-card { border:0; border-bottom:1px solid var(--fx-border); border-radius:0; padding:13px 8px }
.fx-repair-catalog .fx-repair-list .fx-repair-card:is(:hover,:focus-within,:has(input:checked)) { background:var(--fx-panel-2) }
.fx-repair-catalog .fx-repair-column { border-radius:9px; border:none }
.fx-repair-catalog .fx-repair-column:not(.fx-repair-folded) { flex:1 0 240px }
.fx-repair-catalog .fx-repair-column > h2 .fx-btn-ghost { padding:4px 6px; font-size:12px }
.fx-repair-catalog .fx-repair-board { min-height:0; background:var(--fx-bg) }
.fx-repair-page dialog.fx-repair-modal { padding:0; border-radius:12px }
.fx-repair-page .fx-repair-modal > form { padding:22px; gap:18px }
.fx-repair-page .fx-repair-modal h2 { margin:0; font-size:18px }
.fx-repair-page .fx-btn { transition:background-color .12s, border-color .12s }
.fx-repair-page .fx-repair-modal label { margin:0 }
.fx-repair-page .fx-repair-modal label span { margin:0; color:inherit; font-size:inherit }
.fx-repair-page .fx-repair-modal :is(input,textarea,select) { margin:0; font-size:14px }
.fx-repair-page .fx-repair-modal input[type=checkbox] { width:16px; height:16px; padding:0 }
.fx-repair-page .fx-repair-modal a { margin:0 }
.fx-repair-page .fx-repair-modal footer { gap:8px }
.fx-repair-page .fx-repair-modal p { margin:0 }
.fx-repair-page .fx-repair-catalog .fx-repair-switch button { padding:5px 12px; border-radius:6px; background:transparent; border:none; color:var(--fx-muted) }
.fx-repair-page .fx-repair-catalog .fx-repair-switch button[aria-pressed=true] { background:var(--fx-panel); color:var(--fx-ink) }
.fx-repair-page .fx-repair-catalog .fx-repair-column h2 { margin:0; font-size:14px }
.fx-repair-catalog .fx-repair-tools,.fx-repair-catalog .fx-repair-summary { gap:8px }
.fx-repair-catalog .fx-repair-metric:hover { background:var(--fx-tint) }
.fx-repair-catalog .fx-repair-summary .fx-btn { padding-block:5px }
.fx-repair-catalog .fx-repair-list .fx-repair-card { gap:12px }
.fx-repair-page .fx-repair-shell .fx-repair-tabs button { color:var(--fx-muted); padding:8px 0; border-radius:0; background:none; border:0; border-bottom:2px solid transparent }
.fx-repair-page .fx-repair-shell .fx-repair-tabs button[aria-pressed=true] { border-color:currentColor; color:var(--fx-accent) }
.fx-repair-state { display:inline-flex; gap:6px; align-items:center }
.fx-repair-state::before { content:''; width:6px; height:6px; background:currentColor; border-radius:50% }
.fx-repair-reading article { scrollbar-gutter:stable }
.fx-repair-reading article h2 { margin-block:8px 4px }
.fx-repair-reading .fx-repair-tabs { flex-wrap:nowrap; overflow-x:auto; margin-top:16px }
.fx-repair-reading .fx-repair-tabs button { white-space:nowrap; flex:none }
.fx-repair-prose h3 { font-weight:600; margin:18px 0 4px }
.fx-repair-prose p { color:var(--fx-label); overflow-wrap:anywhere }
.fx-repair-prose code { font-size:12px; background:var(--fx-panel-2); padding:3px 6px; border-radius:5px }
.fx-repair-prose .fx-repair-row + .fx-repair-row { margin-top:10px }
.fx-repair-reading footer { background:var(--fx-panel-2) }
.fx-repair-modal .fx-repair-patch > div { min-width:max-content; padding-inline:6px }
.fx-repair-modal .fx-repair-patch .fx-repair-ok { background:color-mix(in srgb,var(--fx-green) 9%,transparent) }
.fx-repair-modal .fx-repair-patch .fx-repair-error { background:color-mix(in srgb,var(--fx-red) 9%,transparent) }
.fx-repair-page .fx-repair-modal:has(.fx-repair-preflight) { width:min(620px,94vw) }
.fx-repair-page .fx-repair-modal:has(.fx-repair-schedule) { width:min(660px,94vw); overscroll-behavior:contain }
.fx-repair-page .fx-repair-modal > form:has(.fx-repair-schedule,.fx-repair-preflight,.fx-repair-settings) { padding-block:0 }
.fx-repair-page .fx-repair-modal > form:has(.fx-repair-schedule,.fx-repair-preflight,.fx-repair-settings) > .fx-repair-row:first-child {
  position:sticky; top:0; z-index:1; background:var(--fx-panel); padding:14px 0; border-bottom:1px solid var(--fx-border)
}
.fx-repair-page .fx-repair-modal > form:has(.fx-repair-schedule,.fx-repair-preflight,.fx-repair-settings) > footer { padding-bottom:16px }
.fx-repair-page .fx-repair-modal:has(.fx-repair-schedule,.fx-repair-preflight,.fx-repair-settings) { background:var(--fx-panel); scroll-padding-top:74px }
/* 为预检跳转和校验定位预留保存栏的空间，矮窗口优先留出表单阅读区域。 */
@media (min-height:560px) {
  .fx-repair-page .fx-repair-modal:has(.fx-repair-schedule) { scroll-padding-bottom:76px }
  .fx-repair-page .fx-repair-modal > form:has(.fx-repair-schedule) > footer {
    position:sticky; bottom:0; background:var(--fx-panel); padding-block:12px; border-top:1px solid var(--fx-border)
  }
}
.fx-repair-page .fx-repair-preflight { gap:12px }
.fx-repair-page .fx-repair-preflight article { gap:5px; padding-top:12px; font-size:13px }
.fx-repair-preflight article > strong { display:flex; align-items:center; flex-wrap:wrap; gap:6px; font-size:14px }
.fx-repair-jump { margin-inline-start:auto; gap:5px }
.fx-repair-page .fx-repair-jump .fx-btn { padding:5px 10px; font-size:12px }
.fx-repair-page .fx-repair-schedule { gap:16px }
.fx-repair-schedule > section { display:grid; gap:10px; grid-template-columns:minmax(0,1fr) }
.fx-repair-schedule > section + section { padding-top:16px; border-top:1px solid var(--fx-border) }
.fx-repair-schedule > section > h3 { display:flex; align-items:center; justify-content:space-between; gap:6px 12px; flex-wrap:wrap; font-size:15px }
.fx-repair-schedule h3 small { font-weight:400 }
.fx-repair-scope { padding:10px 12px; border-radius:8px; background:var(--fx-tint); font-size:13px; font-variant-numeric:tabular-nums }
.fx-repair-tuning { border-block:1px solid var(--fx-border) }
.fx-repair-tuning summary { cursor:pointer; padding-block:12px; color:var(--fx-label); font-size:13px }
.fx-repair-tuning .fx-repair-form { padding-block:4px 16px; gap:12px }
.fx-repair-schedule .fx-repair-row:has(> label) { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr)); align-items:end; gap:12px 16px }
.fx-repair-schedule .fx-repair-row > :is(.fx-repair-guide,.fx-repair-error) { grid-column:1/-1 }
.fx-repair-schedule .fx-repair-row > .fx-repair-error { order:1 }
.fx-repair-schedule .fx-repair-error { color:var(--fx-red) }
.fx-repair-page .fx-repair-schedule label:not(.fx-repair-check) { display:grid; gap:6px }
.fx-repair-page .fx-repair-modal .fx-repair-schedule :is(input:not([type=checkbox]),select) { width:100%; padding-block:8px; padding-inline-start:11px; border-radius:8px; font-weight:400; line-height:1.5; text-overflow:ellipsis }
.fx-repair-page .fx-repair-modal .fx-repair-guide { display:grid; gap:4px; padding:10px 12px; background:var(--fx-panel-2); color:var(--fx-ink); border-radius:8px }
.fx-repair-guide strong { color:var(--fx-accent); font-size:14px }
.fx-repair-page .fx-repair-modal .fx-repair-guide + label { margin-top:-6px }
.fx-repair-page .fx-repair-schedule .fx-repair-check { align-items:flex-start; gap:9px; padding:1px 0; font-weight:400; line-height:1.6 }
.fx-repair-page .fx-repair-schedule .fx-repair-permission { background:var(--fx-panel-2); padding:12px; border-radius:8px }
.fx-repair-page .fx-repair-schedule .fx-repair-check input { margin-top:2px }
.fx-repair-binding { display:grid; gap:8px; font-size:13px; overflow-wrap:anywhere }
.fx-repair-page .fx-repair-binding label + small { margin-top:0 }
.fx-repair-binding > button { justify-self:start }
.fx-repair-binding .fx-repair-message { background:var(--fx-panel-2); padding:10px 12px; border-radius:8px }
.fx-repair-binding-help summary { color:var(--fx-blue); cursor:pointer; padding-block:3px }
.fx-repair-binding-help ol { padding:10px 12px 10px 30px; margin:6px 0 0; background:var(--fx-panel-2); border-radius:8px; color:var(--fx-label) }
.fx-repair-binding-help li + li { margin-top:6px }
.fx-repair-page .fx-repair-settings { gap:12px }
.fx-repair-page .fx-repair-settings label:not(.fx-repair-check) { display:grid; gap:6px }
.fx-repair-settings select,.fx-repair-settings input[type=search] { width:100%; min-width:0; text-overflow:ellipsis }
.fx-repair-settings label + small { margin-top:-7px }
.fx-repair-page .fx-repair-settings .fx-repair-reserve { display:flex; flex-direction:row-reverse; justify-content:space-between; align-items:center; cursor:pointer }
.fx-repair-page .fx-repair-settings .fx-repair-reserve input[type=checkbox] { appearance:none; width:34px; height:20px; border-radius:12px; padding:3px; border:0; background:var(--fx-muted); flex:none }
.fx-repair-reserve input::before { content:''; display:block; width:14px; height:14px; background:var(--fx-panel); border-radius:50% }
.fx-repair-page .fx-repair-settings .fx-repair-reserve input[type=checkbox]:checked { background:var(--fx-accent) }
.fx-repair-reserve input:checked::before { transform:translateX(14px) }
.fx-repair-page .fx-repair-reserve input[type=checkbox]:disabled { opacity:.4; cursor:default }
.fx-repair-settings > strong { border-top:1px solid var(--fx-border); padding-top:16px }
.fx-repair-advanced summary { cursor:pointer; font-size:13px; color:var(--fx-label); overflow-wrap:anywhere }
.fx-repair-advanced > :not(summary) { display:block; margin-top:10px; font-size:13px }
.fx-repair-picker { background:var(--fx-input); border:1px solid var(--fx-border-strong); border-radius:8px; padding:8px 10px }
.fx-repair-page .fx-repair-picker input[type=search] { margin-block:8px }
.fx-repair-results { max-height:min(25vh,210px); overflow:auto; overscroll-behavior:contain }
.fx-repair-result { display:flex; gap:10px; width:100%; text-align:start; padding:8px; border:none; background:none; color:var(--fx-ink); font:inherit; cursor:pointer; border-radius:6px; overflow-wrap:anywhere }
.fx-repair-result small { flex:none; margin-inline-start:auto; max-width:35% }
.fx-repair-result:hover,.fx-repair-result:focus-visible { background:var(--fx-tint) }
@media (forced-colors:active) {
  .fx-repair-page :is(.fx-repair-shell,.fx-repair-modal) select[aria-label] { appearance:auto; background-image:none }
  .fx-repair-page .fx-repair-settings .fx-repair-reserve input[type=checkbox] { appearance:auto }
  .fx-repair-reserve input::before { display:none }
}
.fx-repair-home { flex:1; overflow:auto; scrollbar-gutter:stable; background:var(--fx-bg); container-type:inline-size }
.fx-repair-overview { display:grid; gap:18px; max-width:1240px; margin-inline:auto; padding:clamp(22px,3cqw,40px) var(--space) 32px; overflow-wrap:anywhere }
.fx-repair-intro,.fx-repair-flow { display:flex; align-items:center; flex-wrap:wrap; gap:8px 20px }
.fx-repair-home .fx-repair-intro h2 { font-size:clamp(21px,2.1cqw,26px); letter-spacing:-.025em }
.fx-repair-flow { margin:0; padding:0; list-style:none; color:var(--fx-label); gap:5px 12px; font-size:13px }
.fx-repair-flow li { display:flex; align-items:center; gap:12px }
.fx-repair-flow li + li::before { content:''; border-block-start:1.5px solid; border-inline-end:1.5px solid; width:6px; height:6px; transform:rotate(45deg); color:var(--fx-muted) }
.fx-repair-home p { color:var(--fx-muted); font-size:14px; margin-top:5px }
.fx-repair-numbers,.fx-repair-home-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)) }
.fx-repair-home svg { width:18px; height:18px; stroke:currentColor; stroke-width:1.7; stroke-linecap:round; stroke-linejoin:round; fill:none; flex:none }
.fx-repair-numbers,.fx-repair-home-grid section,.fx-repair-next { background:var(--fx-panel); border:1px solid var(--fx-border); border-radius:12px }
.fx-repair-numbers { padding:6px }
.fx-repair-number { font:inherit; color:var(--fx-label); cursor:pointer; padding:10px 18px; display:flex; align-items:center; gap:10px; border:0; background:transparent; border-radius:8px; position:relative }
.fx-repair-number + .fx-repair-number::before { content:''; position:absolute; inset-inline-start:0; height:50%; border-inline-start:1px solid var(--fx-border) }
.fx-repair-number:hover { background:var(--fx-panel-2) }
.fx-repair-number svg { color:var(--fx-muted) }
.fx-repair-number:nth-child(2) svg { color:var(--fx-blue) }
.fx-repair-number:nth-child(3) svg { color:var(--fx-accent) }
.fx-repair-number:nth-child(4) svg { color:var(--fx-green) }
.fx-repair-number strong { margin-inline-start:auto; font-variant-numeric:tabular-nums; font-size:24px; color:var(--fx-ink); font-weight:620 }
.fx-repair-next,.fx-repair-home-row { display:flex; gap:14px; align-items:center; flex-wrap:wrap }
.fx-repair-next { padding:20px 24px; background:color-mix(in srgb,var(--fx-accent) 6%,var(--fx-panel)); border-color:color-mix(in srgb,var(--fx-accent) 26%,var(--fx-border)) }
.fx-repair-next h3 { font-size:18px; font-weight:600 }
.fx-repair-next .fx-repair-grow { flex-basis:65% }
.fx-repair-next p { color:var(--fx-label); display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:3; overflow:hidden }
.fx-repair-page .fx-repair-next button { padding:10px 19px; font-weight:600; font-size:14px }
.fx-repair-home-grid { grid-template-columns:repeat(2,minmax(0,1fr)); gap:18px }
.fx-repair-home-grid section { display:flex; flex-direction:column; padding:0 20px }
.fx-repair-home-grid h3 { display:flex; justify-content:space-between; align-items:center; gap:10px; font-weight:600; font-size:16px; padding:18px 0 6px }
.fx-repair-home-grid h3 small { font-weight:400; font-variant-numeric:tabular-nums }
.fx-repair-home-row { padding:14px 0; min-height:76px }
.fx-repair-home-grid .fx-repair-method-hint { margin:auto 0 16px; padding:10px 12px; background:var(--fx-panel-2); border-radius:8px; font-size:13px; color:var(--fx-label) }
.fx-repair-home-row + .fx-repair-home-row { border-top:1px solid var(--fx-border) }
.fx-repair-home-row strong { font-size:14px; font-weight:600 }
.fx-repair-home-row small { display:block; margin-top:3px; font-size:13px }
.fx-repair-home-row svg,.fx-repair-step { height:32px; width:32px; background:var(--fx-panel-2); color:var(--fx-label); border-radius:10px }
.fx-repair-home-row svg { padding:7px }
.fx-repair-step { display:grid; place-items:center; border-radius:50%; font-size:13px; font-weight:600 }
.fx-repair-step.fx-repair-done { background:color-mix(in srgb,var(--fx-green) 10%,transparent); color:var(--fx-green) }
.fx-repair-page .fx-repair-home-row .fx-btn-ghost { white-space:nowrap; color:var(--fx-blue); padding-inline:8px; font-weight:500 }
@media (max-height:850px) {
  .fx-repair-overview { padding-block:22px; gap:14px }
  .fx-repair-home-row { min-height:70px; padding-block:11px }
  .fx-repair-number { padding-block:6px }
  .fx-repair-next { padding-block:16px }
}
@container (max-width:940px) {
  .fx-repair-home-grid { grid-template-columns:1fr }
  .fx-repair-number { padding:12px; gap:6px }
  .fx-repair-number strong { font-size:20px }
  .fx-repair-home-row { min-height:0; padding-block:12px }
}
@container (max-width:740px) {
  .fx-repair-overview,.fx-repair-home-grid { gap:14px }
  .fx-repair-home-grid section { padding-inline:14px }
  .fx-repair-numbers { grid-template-columns:repeat(2,minmax(0,1fr)) }
  .fx-repair-number:nth-child(3)::before { display:none }
  .fx-repair-flow,.fx-repair-flow li { gap:7px; font-size:12px }
  .fx-repair-number { font-size:13px; padding:8px 12px }
  .fx-repair-next { padding:16px }
  .fx-repair-home-row { gap:9px }
  .fx-repair-home-row small { font-size:12px }
  .fx-repair-home .fx-repair-next .fx-repair-grow { flex-basis:100% }
}
@media (prefers-reduced-motion:reduce) { .fx-repair-page .fx-btn { transition:none } }
@container (max-width:1130px) {
  .fx-repair-menu { gap:16px }
  .fx-repair-nav { font-size:13px }
  .fx-repair-nav svg,.fx-repair-rail-end .fx-repair-agent-summary { display:none }
  .fx-repair-bar select { flex:1 }
  .fx-repair-toolbar input[type=search] { flex-basis:240px }
}
@container (max-width:880px) {
  .fx-repair-nav small { display:none }
}
@container (max-width:760px) {
  .fx-repair-split { grid-template-columns:minmax(0,1fr) }
  .fx-repair-split:not(.fx-repair-open) .fx-repair-reading,.fx-repair-open .fx-repair-inbox,.fx-repair-main:has(.fx-repair-open:not([hidden])) .fx-repair-toolbar { display:none }
  .fx-repair-inbox { border:0 }
  .fx-repair-bar { gap:8px; padding-block:8px 0 }
  .fx-repair-bar h1 { font-size:16px }
  .fx-repair-nav { gap:4px; padding-block:10px }
  .fx-repair-toolbar { gap:8px; padding-block:10px }
  .fx-repair-toolbar input[type=search] { order:1; flex:1 0 100% }
  .fx-repair-toolbar .fx-repair-grow { flex-basis:170px }
  .fx-repair-shell .fx-repair-back { display:inline-flex }
  .fx-repair-reading article { padding-block:16px }
  .fx-repair-reading article h2 { font-size:20px }
  .fx-repair-reading .fx-repair-tabs { gap:12px; font-size:13px }
  .fx-repair-reading header,.fx-repair-reading footer { gap:6px; padding:10px 12px }
  .fx-repair-reading footer .fx-btn { padding:6px 8px; font-size:13px }
  .fx-repair-demo-bar { padding:6px 10px; gap:6px; font-size:13px }
  .fx-repair-demo-bar .fx-btn { padding:5px 8px }
  .fx-repair-demo-bar small { display:none }
  .fx-repair-demo-bar { display:grid; grid-template-columns:repeat(3, minmax(0,1fr)) }
  .fx-repair-demo-bar strong { grid-column:span 2 }
  .fx-repair-demo-bar .fx-btn-primary { grid-row:1; grid-column:3 }
  .fx-repair-page .fx-repair-modal > form { padding:15px; gap:14px }
  .fx-repair-page .fx-btn { padding:6px 9px }
}
@container (max-width:700px) {
  .fx-repair-bar h1 span { display:none }
  .fx-repair-bar select { flex:1 1 130px }
  .fx-repair-bar .fx-repair-rail-end { gap:4px }
  .fx-repair-bar .fx-repair-rail-end button { padding-inline:5px }
  .fx-repair-menu { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:0 4px; padding-block:4px }
  .fx-repair-nav,.fx-repair-nav:last-child { margin:0; justify-content:center; padding:6px 0; font-size:12px }
  .fx-repair-toolbar .fx-repair-row { overflow-x:auto; flex-wrap:nowrap }
  .fx-repair-toolbar .fx-repair-row button { flex:none }
}
@container (max-width:450px) {
  .fx-repair-page .fx-repair-modal:has(.fx-repair-schedule,.fx-repair-preflight,.fx-repair-settings) { scroll-padding-top:112px }
  .fx-repair-bar { display:grid; grid-template-columns:auto minmax(0,1fr); gap:6px 10px }
  .fx-repair-bar .fx-repair-rail-end { grid-column:1/-1; justify-self:end }
  .fx-repair-intro { gap:5px }
  .fx-repair-flow { display:grid; grid-template-columns:repeat(2,auto) }
  .fx-repair-flow li:nth-child(3)::before { display:none }
  .fx-repair-number { padding-inline:7px; font-size:12px }
  .fx-repair-number strong { font-size:17px }
  .fx-repair-page .fx-repair-home-row .fx-btn-ghost { margin-inline-start:auto }
}
`
