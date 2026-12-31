export const styles = `
.fx-repair-page,.fx-repair-side,.fx-repair-modal { color:var(--fx-ink); font-size:14px; line-height:1.5 }
.fx-repair-page { height:100%; min-height:0; display:flex; flex-direction:column; background:var(--fx-bg); overflow:auto; container-type:inline-size }
.fx-repair-page *, .fx-repair-side *, .fx-repair-modal * { box-sizing:border-box; min-width:0 }
.fx-repair-side { display:grid; gap:14px; align-content:start; padding:12px 8px; max-height:100%; overflow:auto }
.fx-repair-side label,.fx-repair-modal label { display:grid; gap:6px; font-weight:550; font-size:13px }
.fx-repair-page :is(input,select),.fx-repair-side :is(input,select),.fx-repair-modal :is(input,textarea,select) {
  color:var(--fx-ink); background:var(--fx-input); border:1px solid var(--fx-border-strong);
  border-radius:8px; padding:8px 10px; font:inherit; max-width:100%
}
.fx-repair-page input[type=checkbox],.fx-repair-modal input[type=checkbox] { accent-color:var(--fx-accent); cursor:pointer; width:16px; height:16px; flex:none; margin:0 }
.fx-repair-side small,.fx-repair-page small,.fx-repair-modal small { font-size:12px; color:var(--fx-muted); line-height:1.6; overflow-wrap:anywhere }
.fx-repair-head { display:grid; gap:14px; padding:22px 24px 14px; border-bottom:1px solid var(--fx-border) }
.fx-repair-row { display:flex; align-items:center; flex-wrap:wrap; gap:10px }
.fx-repair-grow { flex:1; min-width:100px; overflow-wrap:anywhere }
.fx-repair-head h1 { margin:0; font-size:24px; font-weight:650; letter-spacing:-.03em }
.fx-repair-head .fx-repair-grow { display:grid; gap:3px }
.fx-repair-tools input[type=search] { flex:1; min-width:145px }
.fx-repair-tools select { max-width:190px }
.fx-repair-switch { display:flex; border-radius:9px; background:var(--fx-panel-2); padding:3px }
.fx-repair-switch button { border:0; border-radius:7px; background:transparent; color:var(--fx-muted); padding:6px 12px; font:inherit; cursor:pointer }
.fx-repair-switch button[aria-pressed=true] { background:var(--fx-panel); color:var(--fx-ink); box-shadow:0 1px 4px var(--fx-shadow) }
.fx-repair-board { flex:1; min-height:260px; display:flex; align-items:stretch; overflow:auto; gap:12px; padding:16px 22px 22px }
.fx-repair-column { display:flex; flex:1 0 252px; flex-direction:column; gap:10px; background:var(--fx-panel-2); border:1px solid var(--fx-border); border-radius:14px; padding:12px; overflow:auto }
.fx-repair-column h2 { display:flex; gap:9px; align-items:center; font-size:14px; margin:2px 1px 5px; color:var(--fx-ink) }
.fx-repair-column h2:before { content:""; width:9px; height:9px; background:var(--stage); border-radius:50% }
.fx-repair-column h2 small { margin-left:auto; font-variant-numeric:tabular-nums }
.fx-repair-card { flex:none; display:grid; gap:9px; padding:13px; border:1px solid var(--fx-border); border-radius:10px; background:var(--fx-panel); overflow-wrap:anywhere }
.fx-repair-card:has(input:checked) { border-color:var(--fx-accent); box-shadow:0 0 0 1px var(--fx-accent) }
.fx-repair-card:hover { border-color:var(--fx-focus) }
.fx-repair-ticket { display:block; text-align:left; font:inherit; font-weight:580; line-height:1.55; padding:0; border:none; background:none; cursor:pointer; color:var(--fx-ink); overflow-wrap:anywhere }
.fx-repair-ticket:hover { color:var(--fx-blue) }
.fx-repair-card .fx-repair-row { gap:6px }
.fx-repair-check { display:flex; gap:7px; align-items:center; cursor:pointer; padding:4px 0 }
.fx-repair-badge { color:var(--fx-label); font-size:12px; background:var(--fx-panel-2); border-radius:5px; padding:3px 7px; max-width:100% }
.fx-repair-card .fx-btn { font-size:12px; padding:5px 9px }
.fx-repair-summary { display:flex; gap:10px; flex-wrap:wrap; align-items:center; color:var(--fx-muted); font-size:13px }
.fx-repair-message { color:var(--fx-amber); overflow-wrap:anywhere }
.fx-repair-error { color:var(--fx-red); overflow-wrap:anywhere }
.fx-repair-ok { color:var(--fx-green) }
.fx-repair-empty { text-align:center; padding:38px 12px; color:var(--fx-muted); flex:1 }
.fx-repair-column .fx-repair-empty { padding:22px 6px; border:1px dashed var(--fx-border-strong); border-radius:10px; flex:none; font-size:13px }
.fx-repair-list { display:flex; flex-direction:column; gap:8px; padding:16px 22px; overflow:auto; min-height:200px }
.fx-repair-list .fx-repair-card { grid-template-columns:minmax(160px,1fr) minmax(200px,2fr) minmax(145px,1fr) auto; align-items:center }
.fx-repair-modal { background:var(--fx-panel); color:var(--fx-ink); width:min(660px,94vw); max-height:88vh; padding:0; border:1px solid var(--fx-border); border-radius:16px; box-shadow:0 12px 44px var(--fx-shadow-deep); overflow:auto; overflow-wrap:anywhere }
.fx-repair-modal::backdrop { background:color-mix(in srgb,var(--fx-ink) 22%,transparent) }
.fx-repair-modal > form,.fx-repair-form { display:grid; gap:14px }
.fx-repair-modal > form { padding:20px }
.fx-repair-modal [hidden] { display:none }
.fx-repair-modal :is(input,textarea,select):disabled { opacity:.7 }
:root[data-fx-keyboard] .fx-repair-page :is(button,summary):focus-visible { outline:2px solid var(--fx-focus); outline-offset:-2px }
.fx-repair-head [role=status]:empty { display:none }
.fx-repair-form code,.fx-repair-card .fx-repair-note { overflow-wrap:anywhere; color:var(--fx-blue); font-size:12px }
.fx-repair-modal h2 { font-size:18px; margin:0 }
.fx-repair-modal h3 { font-size:14px; margin:0 }
.fx-repair-modal textarea { resize:vertical; min-height:88px }
.fx-repair-modal label.fx-repair-check { display:flex; align-items:center }
.fx-repair-modal .fx-repair-dispatch { max-height:33vh; overflow:auto; gap:4px; padding:6px; border:1px solid var(--fx-border); border-radius:8px }
.fx-repair-dispatch .fx-repair-check { padding:6px; overflow-wrap:anywhere }
.fx-repair-dispatch .fx-repair-check:has(input:checked) { background:var(--fx-tint) }
.fx-repair-confirmed { gap:3px }
.fx-repair-confirmed:empty { display:none }
.fx-repair-modal footer { display:flex; gap:10px; flex-wrap:wrap; justify-content:flex-end }
.fx-repair-modal article { border-top:1px solid var(--fx-border); padding-top:12px; display:grid; gap:5px; white-space:pre-wrap }
.fx-repair-modal .fx-repair-note { white-space:pre-wrap; background:var(--fx-panel-2); padding:10px 12px; border-radius:8px; line-height:1.65; max-height:220px; overflow:auto }
.fx-repair-modal [role=alert]:empty,.fx-repair-page [hidden],.fx-repair-side [hidden] { display:none }
@container (max-width:820px) {
  .fx-repair-head { padding:14px }
  .fx-repair-list .fx-repair-card { grid-template-columns:1fr }
  .fx-repair-list,.fx-repair-board { padding:12px }
}

/* 状态计数始终作用于当前项目。筛选和视图控件与远端写入操作分行。 */
.fx-repair-head { gap:11px; padding:17px 22px 12px; background:var(--fx-panel) }
.fx-repair-head > .fx-repair-row:first-child { gap:12px }
.fx-repair-head h1 { font-size:21px }
.fx-repair-head button,.fx-repair-ticket,.fx-repair-modal button,.fx-repair-head input { -webkit-app-region:no-drag }
.fx-repair-metrics { display:grid; grid-template-columns:repeat(5,minmax(92px,1fr)); gap:8px; overflow-x:auto }
.fx-repair-metric { display:flex; gap:8px; align-items:center; background:var(--fx-panel-2); color:var(--fx-muted); border:1px solid var(--fx-border);
  border-radius:9px; padding:8px 12px; font:inherit; font-size:13px; white-space:nowrap; text-align:left; cursor:pointer }
.fx-repair-metric:hover,.fx-repair-metric:focus-visible { border-color:var(--marker) }
.fx-repair-metric::before { content:""; display:block; width:7px; height:7px; border-radius:50%; background:var(--marker); flex:none }
.fx-repair-metric strong { font-weight:650; color:var(--fx-ink); font-size:18px; font-variant-numeric:tabular-nums; margin-left:auto }
.fx-repair-side { gap:10px }
.fx-repair-head .fx-repair-inline { display:flex; flex-wrap:wrap; align-items:center; padding:0; overflow:visible }
.fx-repair-inline label { display:flex; align-items:center; flex:1 1 240px; white-space:nowrap }
.fx-repair-inline select { flex:1; min-width:0 }
.fx-repair-inline small { overflow-wrap:anywhere }
.fx-repair-inline .fx-repair-agent-summary { border:0; margin:0; padding:0 }
.fx-repair-side select { width:100% }
.fx-repair-agent-summary { color:var(--fx-muted); font-size:12px; border-top:1px solid var(--fx-border); margin-top:8px; padding-top:10px }
.fx-repair-more { flex:none }
.fx-repair-more summary { cursor:pointer; color:var(--fx-label); font-size:13px; padding:7px 0 }
.fx-repair-more[open] { flex:1 0 100% }
.fx-repair-facets { padding:6px 0 0 }
.fx-repair-facets select { flex:1; max-width:none; min-width:118px }
.fx-repair-board { gap:10px; padding:14px 18px 18px; min-height:340px; background:var(--fx-canvas) }
.fx-repair-column { flex:1 0 clamp(250px,21cqw,350px); padding:0 10px 12px; gap:9px; border-radius:12px; scroll-padding-top:52px }
.fx-repair-column > h2 { position:sticky; top:0; z-index:1; margin:0; padding:9px 2px; background:var(--fx-panel-2); border-bottom:1px solid var(--fx-border); flex:none }
.fx-repair-column > h2 > button:first-child { cursor:pointer; border:none; color:inherit; background:none; padding:4px; font:inherit; font-weight:650; text-align:left }
.fx-repair-column > h2 > small { margin:0 auto 0 0 }
.fx-repair-column > h2 .fx-btn-ghost { font-size:12px; padding:4px 6px }
.fx-repair-column.fx-repair-folded { flex:0 0 52px; padding:0; overflow:hidden }
.fx-repair-folded h2 { writing-mode:vertical-rl; width:100%; border:none; padding:15px 0; min-height:126px }
.fx-repair-column[data-drop=allowed] { border-color:var(--fx-blue); background:color-mix(in srgb,var(--fx-blue) 8%,var(--fx-panel-2)) }
.fx-repair-card { border-radius:10px; position:relative; padding:12px; box-shadow:0 1px 2px var(--fx-shadow) }
.fx-repair-card[draggable=true] { cursor:grab }
.fx-repair-card[data-agent] { border-inline-start:3px solid var(--fx-muted) }
.fx-repair-card[data-agent=active] { border-inline-start-color:var(--fx-blue) }
.fx-repair-card[data-agent=waiting] { border-inline-start-color:var(--fx-amber) }
.fx-repair-card[data-agent=failed] { border-inline-start-color:var(--fx-red) }
.fx-repair-card[data-agent=settled] { border-inline-start-color:var(--fx-green) }
.fx-repair-card .fx-repair-date { font-variant-numeric:tabular-nums; font-size:11px }
.fx-repair-card .fx-repair-ticket { display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:3; overflow:hidden; width:100% }
.fx-repair-card .fx-repair-grow { display:grid; gap:5px }
.fx-repair-card > .fx-repair-row:first-child .fx-repair-grow { display:block }
.fx-repair-card > .fx-repair-row:last-child { gap:4px }
.fx-repair-card > .fx-repair-row:last-child .fx-btn { flex:none; max-width:100%; white-space:normal }
.fx-repair-card > .fx-repair-row:last-child .fx-btn-ghost { color:var(--fx-muted) }
.fx-repair-tight { gap:6px; padding:9px 11px }
.fx-repair-tight .fx-repair-ticket { -webkit-line-clamp:1 }
.fx-repair-tight .fx-repair-date,.fx-repair-tight .fx-repair-note,.fx-repair-tight .fx-repair-grow > small { display:none }
.fx-repair-tight .fx-repair-grow > .fx-repair-message { display:block }
.fx-repair-list .fx-repair-card { grid-template-columns:minmax(135px,.9fr) minmax(180px,2fr) minmax(120px,1fr) minmax(140px,1.3fr) }
.fx-repair-list .fx-repair-card .fx-repair-date { display:block }
.fx-repair-group { flex:none; display:flex; align-items:center; gap:8px; font-weight:600; font-size:13px; padding:9px 3px 0; color:var(--fx-muted); overflow-wrap:anywhere }
.fx-repair-group small { margin-left:auto }
.fx-repair-tags { align-items:center; gap:5px; font-size:12px; overflow-wrap:anywhere }
.fx-repair-tags:empty { display:none }
.fx-repair-tag,.fx-repair-hot { color:var(--fx-blue); border:1px solid var(--fx-border); border-radius:6px; padding:2px 6px }
.fx-repair-hot { background:var(--fx-red-bg); color:var(--fx-red) }
.fx-repair-tags progress,.fx-repair-modal progress { width:100%; height:6px; accent-color:var(--fx-green) }
.fx-repair-page .fx-repair-excerpt { display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden }
.fx-repair-modal.fx-repair-inspector { width:min(835px,94vw) }
.fx-repair-inspector h2 { font-size:17px; line-height:1.5 }
.fx-repair-inspector footer { position:sticky; bottom:0; background:var(--fx-panel); padding:12px 0; border-top:1px solid var(--fx-border) }
.fx-repair-inspector footer:empty { display:none }
.fx-repair-tabs { display:flex; flex-wrap:wrap; gap:6px; padding-bottom:9px; border-bottom:1px solid var(--fx-border) }
.fx-repair-tabs button[aria-pressed=true] { background:var(--fx-tint); color:var(--fx-ink); font-weight:650 }
.fx-repair-agent { max-height:61vh; overflow:auto }
.fx-repair-steps,.fx-repair-planned { display:grid; gap:8px }
.fx-repair-steps .fx-repair-row > input { flex:1 }
.fx-repair-steps .fx-repair-row:has(input:checked) > input { text-decoration:line-through; color:var(--fx-muted) }
.fx-repair-form summary,.fx-repair-link { cursor:pointer; color:var(--fx-blue) }
.fx-repair-form small,.fx-repair-form span { overflow-wrap:anywhere }
.fx-repair-modal footer [hidden],.fx-repair-modal .fx-repair-form[hidden],.fx-repair-page .fx-repair-summary[hidden] { display:none }
@container (max-width:850px) {
  .fx-repair-list .fx-repair-card { grid-template-columns:1fr }
  .fx-repair-metrics { grid-template-columns:repeat(5,minmax(120px,1fr)) }
  .fx-repair-head { padding:12px }
  .fx-repair-head .fx-btn { padding:6px 8px; font-size:13px }
}
`
