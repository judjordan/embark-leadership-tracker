:root{
  color-scheme: light dark;
  --bg:#FAF8F3; --surface:#FFFFFF; --surface-2:#F1ECE0;
  --ink:#211E1A; --muted:#746C5E; --border:#E3DCCB;
  --accent:#2B6E63; --accent-ink:#FFFFFF; --accent-soft:#DCEAE6;
  --warn:#B8863B; --warn-soft:#F2E6D1;
  --off:#9C9284; --off-soft:#EFECE6;
  --danger:#B4432F; --danger-soft:#F6E2DC;
  --stage-identify:#9C9284; --stage-investigate:#6E8AA6; --stage-integrate:#B8863B;
  --stage-install:#4E8F79; --stage-invest:#2B6E63;
  --shadow:0 1px 2px rgba(33,30,26,.05), 0 6px 16px rgba(33,30,26,.07);
}
@media (prefers-color-scheme: dark){
  :root{
    --bg:#15140F; --surface:#1E1C16; --surface-2:#262319;
    --ink:#ECE7D9; --muted:#A79E8C; --border:#3A3527;
    --accent:#5FB39D; --accent-ink:#0E1512; --accent-soft:#20362F;
    --warn:#D9A75B; --warn-soft:#3A2E18;
    --off:#A79E8C; --off-soft:#2B2820;
    --danger:#E08469; --danger-soft:#3B2019;
    --stage-identify:#8A8272; --stage-investigate:#7FA0C0; --stage-integrate:#D9A75B;
    --stage-install:#5FB39D; --stage-invest:#7FD4BC;
    --shadow:0 1px 2px rgba(0,0,0,.3), 0 6px 20px rgba(0,0,0,.35);
  }
}

*{box-sizing:border-box;}
html,body{margin:0; height:100%;}
body{
  background:var(--bg); color:var(--ink); font-family:"IBM Plex Sans",system-ui,-apple-system,sans-serif;
  -webkit-tap-highlight-color:transparent;
  padding-top:env(safe-area-inset-top); padding-bottom:env(safe-area-inset-bottom);
}
#app{width:100%; max-width:none; margin:0 auto; min-height:100vh; display:flex; flex-direction:column;}

h1,h2,h3,.display{font-family:"Fraunces",Georgia,serif; text-wrap:balance;}
.mono{font-family:"IBM Plex Mono",monospace; font-variant-numeric:tabular-nums;}
a{color:inherit;}
button{font-family:inherit;}
::selection{background:var(--accent-soft);}
:focus-visible{outline:2px solid var(--accent); outline-offset:2px;}

/* ---------- header ---------- */
header.topbar{
  position:sticky; top:0; z-index:20; background:var(--bg);
  border-bottom:1px solid color-mix(in srgb, var(--ink) 28%, transparent);
  padding:14px 18px 12px;
}
.topbar-row{display:flex; flex-direction:column; gap:10px;}
.topbar-row h1{font-size:20px; font-weight:600; margin:0; letter-spacing:.2px; text-align:center;}
.topbar-row h1 span{color:var(--accent);}
.switch-link{background:none; border:none; color:var(--accent); font-size:12.5px; font-weight:600; cursor:pointer; padding:2px 0; text-decoration:underline; text-underline-offset:2px;}
.nav-grid{display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:8px;}
.nav-btn{
  display:flex; align-items:center; justify-content:center; gap:5px; padding:9px 6px; border-radius:999px;
  border:1px solid var(--border); background:var(--surface); color:var(--ink); font-size:12.5px; font-weight:600; cursor:pointer;
  min-width:0; min-height:38px; text-align:center; line-height:1.15;
}
.nav-btn:active{background:var(--surface-2);}
.nav-btn.active{background:var(--accent); border-color:var(--accent); color:var(--accent-ink);}

/* ---------- dashboard ---------- */
.dash{padding:18px 18px 130px;}
.header-greeting{font-size:18px; font-weight:600; color:var(--ink); padding:14px 18px 0; text-align:center;}
.header-signout{background:none; border:none; padding:0; font:inherit; font-size:15px; font-weight:600; color:var(--accent); cursor:pointer; text-decoration:underline; text-underline-offset:2px;}
.dash-stats{display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:20px;}
.stat-tile{background:var(--surface-2); border-radius:14px; padding:14px 10px; text-align:center;}
.dash-rule{border:0; border-top:1px solid color-mix(in srgb, var(--ink) 28%, transparent); margin:0 0 14px;}
.dash-heading{text-align:center; font-size:16px; font-weight:600; color:var(--ink); margin:0 0 12px;}
.stat-num{font-family:"Fraunces",Georgia,serif; font-size:28px; font-weight:600; line-height:1;}
.stat-label{font-size:11px; color:var(--muted); margin-top:4px; line-height:1.3;}
.dash-actions{display:flex; flex-direction:column; gap:10px;}
.dash-action-btn{
  width:100%; display:flex; align-items:center; gap:10px; padding:14px 16px; border-radius:14px;
  border:1px solid var(--border); background:var(--surface); color:var(--ink); font-size:15px; font-weight:600; cursor:pointer; text-align:left;
}
.dash-action-btn:active{background:var(--surface-2);}
.dash-action-btn .icon{font-size:20px;}
.admin-tag{margin-left:auto; font-size:10px; font-weight:700; color:var(--accent); background:var(--accent-soft); padding:3px 8px; border-radius:999px; text-transform:uppercase; letter-spacing:.03em;}
.dash-expand{border:1px solid var(--border); border-radius:14px; padding:14px 16px; background:var(--surface);}
.dash-expand label{display:block; font-size:11.5px; font-weight:700; text-transform:uppercase; letter-spacing:.04em; color:var(--muted); margin-bottom:6px;}
.dash-expand input, .dash-expand select, .dash-expand textarea{
  width:100%; border:1px solid var(--border); background:var(--bg); color:var(--ink); border-radius:10px;
  padding:10px 12px; font:inherit; font-size:14.5px; margin-bottom:12px;
}
.dash-expand textarea{min-height:70px; resize:vertical;}
.dash-expand-actions{display:flex; gap:8px; justify-content:flex-end;}

/* ---------- generic buttons ---------- */
.btn{
  display:inline-flex; align-items:center; justify-content:center; gap:6px;
  padding:11px 18px; border-radius:999px; border:1px solid transparent;
  font-size:14.5px; font-weight:600; cursor:pointer; background:var(--accent); color:var(--accent-ink);
  transition:transform .08s ease, opacity .15s ease;
}
.btn:active{transform:scale(.97);}
.btn.secondary{background:var(--surface); color:var(--ink); border-color:var(--border);}
.btn.ghost{background:transparent; color:var(--muted); border-color:var(--border); padding:8px 14px; font-size:13px;}
.btn.block{width:100%;}
.btn:disabled{opacity:.5; cursor:default;}

.fab{
  position:fixed; right:20px; bottom:calc(24px + env(safe-area-inset-bottom)); z-index:30;
  width:56px; height:56px; border-radius:50%; border:none;
  background:var(--accent); color:var(--accent-ink); font-size:26px; line-height:1;
  box-shadow:var(--shadow); cursor:pointer; display:flex; align-items:center; justify-content:center;
}
.fab:active{transform:scale(.94);}
.fab-note{left:20px; right:auto;}
.fab-wrap{position:fixed; bottom:calc(24px + env(safe-area-inset-bottom)); z-index:30; display:flex; flex-direction:column; gap:6px;}
.fab-wrap-left{left:20px; align-items:flex-start;}
.fab-wrap-right{right:20px; align-items:flex-end;}
.fab-wrap .fab{position:static;}
.fab-label{max-width:150px; font-size:11.5px; font-weight:600; line-height:1.3; color:var(--ink); background:var(--surface); border:1px solid var(--border); border-radius:8px; padding:4px 8px; box-shadow:var(--shadow);}
.fab-wrap-right .fab-label{text-align:right;}
.notes-top-actions{margin-bottom:12px;}
.notes-top-actions .note-composer{margin-top:0;}
.app-version{font-size:11.5px; color:var(--muted); margin-top:10px;}
.dash-version{text-align:center; margin:18px 0 140px;}
.quick-note-overlay{position:fixed; inset:0; z-index:40; background:rgba(33,30,26,.45); display:flex; align-items:flex-end; justify-content:center; padding:16px;}
.quick-note-modal{width:100%; max-width:420px; background:var(--surface); border-radius:16px; padding:18px 18px calc(18px + env(safe-area-inset-bottom)); box-shadow:var(--shadow);}
.quick-note-modal .qn-label{display:block; font-size:11.5px; font-weight:700; text-transform:uppercase; letter-spacing:.04em; color:var(--muted); margin:12px 0 6px;}
.quick-note-modal .qn-label:first-of-type{margin-top:10px;}
.quick-note-modal select, .quick-note-modal textarea{
  width:100%; border:1px solid var(--border); background:var(--bg); color:var(--ink); border-radius:10px;
  padding:10px 12px; font:inherit; font-size:14.5px;
}
.quick-note-modal textarea{min-height:80px; resize:vertical;}


/* ---------- developers management ---------- */
.dev-list{display:flex; flex-direction:column; margin-top:6px;}
.devlist-row{display:flex; flex-direction:column; gap:4px; padding:13px 0; border-bottom:1px solid var(--border);}
.devlist-row:last-child{border-bottom:none;}
.devlist-row.is-new{background:var(--accent-soft); margin:0 -12px; padding:13px 12px; border-radius:10px; border-bottom-color:transparent;}
.devlist-row-top{display:flex; align-items:center; justify-content:space-between;}
.devlist-lastnoted{font-size:11.5px; color:var(--muted);}
.devlist-name-btn{background:none; border:none; padding:0; font:inherit; font-size:15.5px; font-weight:600; color:var(--ink); cursor:pointer; text-align:left;}
.new-badge{font-size:10.5px; font-weight:700; color:var(--accent); background:var(--surface); padding:2px 8px; border-radius:999px; text-transform:uppercase; letter-spacing:.03em;}
.devlist-you{color:var(--accent); font-weight:600; font-size:12px;}
.devlist-lock{font-size:11px; color:var(--muted); font-weight:500;}
.devlist-delete{background:none; border:none; color:var(--danger); font-size:13px; font-weight:600; cursor:pointer; padding:4px 6px;}
.devlist-add-row{display:flex; gap:8px; margin-top:16px;}
.devlist-add-row input{flex:1; padding:11px 13px; border-radius:11px; border:1px solid var(--border); background:var(--surface); color:var(--ink); font-size:14.5px;}

/* ---------- board ---------- */
.board-wrap{flex:1; overflow-x:auto; scroll-snap-type:x mandatory; display:flex; gap:14px; padding:16px; -webkit-overflow-scrolling:touch;}
.column{
  scroll-snap-align:start; flex:0 0 84%; max-width:340px;
  background:var(--surface-2); border-radius:16px; padding:12px 12px 16px; display:flex; flex-direction:column; gap:10px; min-height:200px;
}
.column-head{display:flex; align-items:center; justify-content:space-between; padding:2px 4px 0;}
.column-title{display:flex; align-items:center; gap:8px; font-weight:700; font-size:14.5px;}
.dot{width:9px; height:9px; border-radius:50%; flex:none;}
.count{font-size:12px; color:var(--muted); font-weight:600;}
.cards{display:flex; flex-direction:column; gap:8px;}
.card{
  background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:12px 13px;
  cursor:pointer; box-shadow:var(--shadow); display:flex; flex-direction:column; gap:5px;
}
.card:active{background:var(--surface-2);}
.card-name{font-family:"Fraunces",Georgia,serif; font-weight:600; font-size:16.5px;}
.card-meta{display:flex; align-items:center; gap:6px; flex-wrap:wrap;}
.pill{display:inline-flex; align-items:center; gap:5px; font-size:11px; font-weight:600; padding:3px 9px; border-radius:999px; border:1px solid var(--border); color:var(--muted); background:var(--surface);}
.card-dev{font-size:12px; color:var(--muted);}
.empty-col{color:var(--muted); font-size:13px; padding:18px 6px; text-align:center;}
.empty-state{padding:60px 24px; text-align:center; color:var(--muted);}
.empty-state h2{color:var(--ink); font-size:19px; margin:0 0 6px;}
.empty-state p{font-size:14px; line-height:1.5; margin:0 0 20px;}

/* ---------- detail ---------- */
.detail{padding:6px 18px 100px;}
.back-row{padding:12px 0 4px;}
.back-btn{background:none; border:none; color:var(--accent); font-weight:600; font-size:14px; cursor:pointer; padding:6px 0; display:flex; align-items:center; gap:4px;}
.detail-head{padding:6px 0 18px;}
.field-name input{
  font-family:"Fraunces",Georgia,serif; font-size:26px; font-weight:600; width:100%;
  border:1px solid transparent; background:transparent; color:var(--ink); padding:4px 0; border-radius:8px;
}
.field-name input:focus{border-color:var(--border); background:var(--surface); padding:4px 8px;}

.section{margin-top:22px;}
.section-label{font-size:11.5px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color:var(--muted); margin-bottom:10px;}

.field-row{
  display:flex; align-items:center; justify-content:space-between; gap:12px;
  padding:13px 0; border-bottom:1px solid var(--border);
}
.field-row:last-child{border-bottom:none;}
.field-label{font-size:14px; color:var(--muted); flex:1;}
.field-control{flex:none; max-width:56%;}

.chip-select-wrap{position:relative; display:inline-flex; align-items:center; gap:7px;}
.chip-select-wrap .dot{width:8px; height:8px;}
select.chip-select{
  appearance:none; -webkit-appearance:none; border:1px solid var(--border); background:var(--surface); color:var(--ink);
  font:inherit; font-weight:600; font-size:13.5px; padding:7px 28px 7px 12px; border-radius:999px; cursor:pointer;
}
.chip-select-wrap::after{
  content:"⌄"; position:absolute; right:11px; top:50%; transform:translateY(-52%); color:var(--muted); pointer-events:none; font-size:13px;
}

.free-input{
  border:1px solid transparent; background:transparent; color:var(--ink); text-align:right; font-size:14.5px;
  padding:6px 4px; border-radius:8px; width:100%; min-width:120px;
}
.free-input:focus{border-color:var(--border); background:var(--surface); text-align:left;}

.field-block{padding:13px 0; border-bottom:1px solid var(--border);}
.field-block:last-child{border-bottom:none;}
.field-block .field-label{margin-bottom:8px;}
.free-textarea{
  border:1px solid var(--border); background:var(--surface); color:var(--ink); font-size:14.5px;
  padding:10px 12px; border-radius:10px; width:100%; font:inherit; line-height:1.5; resize:vertical; min-height:52px;
}
.free-textarea:focus{border-color:var(--accent);}

.edu-grid{display:flex; flex-direction:column;}
.edu-row{display:flex; align-items:center; justify-content:space-between; padding:11px 0; border-bottom:1px solid var(--border);}
.edu-row:last-child{border-bottom:none;}
.edu-row label{font-size:14px; display:flex; align-items:center; gap:10px; cursor:pointer; width:100%; justify-content:space-between;}
.check{
  width:22px; height:22px; border-radius:7px; border:1.5px solid var(--border); background:var(--surface);
  display:flex; align-items:center; justify-content:center; flex:none; appearance:none; -webkit-appearance:none; cursor:pointer;
}
.check:checked{background:var(--accent); border-color:var(--accent);}
.check:checked::after{content:"✓"; color:var(--accent-ink); font-size:14px; font-weight:700;}

/* ---------- notes ---------- */
.notes-list{display:flex; flex-direction:column; gap:0;}
.note{position:relative; padding:0 0 16px 20px; border-left:2px solid var(--border); margin-left:5px;}
.note:last-child{padding-bottom:2px;}
.note::before{content:""; position:absolute; left:-6.5px; top:2px; width:11px; height:11px; border-radius:50%; background:var(--accent); border:2px solid var(--bg);}
.note.is-new::before{background:var(--warn);}
.note-meta{display:flex; align-items:center; justify-content:space-between; gap:8px; font-size:11.5px; color:var(--muted); font-weight:600; margin-bottom:4px;}
.note-meta .mono{font-weight:500;}
.note-delete{background:none; border:none; color:var(--muted); font-size:13px; cursor:pointer; padding:2px 4px; line-height:1;}
.note-delete:hover{color:var(--danger);}
.note-delete-confirm{margin-top:8px; padding:10px 12px; background:var(--danger-soft); border:1px solid var(--danger); border-radius:10px; font-size:13px; display:flex; align-items:center; gap:8px; flex-wrap:wrap;}
.note-text{font-size:14.5px; line-height:1.5; white-space:pre-wrap;}
.notes-empty{color:var(--muted); font-size:13.5px; padding:4px 0 8px;}

.add-note-btn{
  width:100%; margin-top:12px; padding:11px; border-radius:12px; border:1.5px dashed var(--border);
  background:transparent; color:var(--accent); font-weight:600; font-size:14px; cursor:pointer;
}
.note-composer{margin-top:12px; display:flex; flex-direction:column; gap:8px;}
.note-composer textarea{
  border:1px solid var(--border); background:var(--surface); color:var(--ink); border-radius:12px;
  padding:12px; font:inherit; font-size:14.5px; min-height:90px; resize:vertical;
}
.composer-actions{display:flex; gap:8px; justify-content:flex-end;}

/* ---------- delete person ---------- */
.danger-section{margin-top:36px; padding-top:18px; border-top:1px solid var(--border);}
.delete-btn{
  background:none; border:none; color:var(--danger); font-size:13.5px; font-weight:600; cursor:pointer; padding:6px 0;
}
.danger-confirm{background:var(--danger-soft); border:1px solid var(--danger); border-radius:12px; padding:14px 16px;}
.danger-confirm p{margin:0 0 12px; font-size:13.5px; line-height:1.5; color:var(--ink);}
.btn.danger{background:var(--danger); color:#fff;}

/* ---------- add person form ---------- */
.form-wrap{padding:6px 18px 60px;}
.form-field{margin-top:18px;}
.form-field label{display:block; font-size:12.5px; font-weight:700; letter-spacing:.03em; text-transform:uppercase; color:var(--muted); margin-bottom:7px;}
.form-field input[type=text], .form-field textarea, .form-field select{
  width:100%; border:1px solid var(--border); background:var(--surface); color:var(--ink); border-radius:11px;
  padding:12px 13px; font:inherit; font-size:15px;
}
.form-field select{appearance:none; -webkit-appearance:none; background-image:none;}
.select-wrap{position:relative;}
.select-wrap::after{content:"⌄"; position:absolute; right:14px; top:50%; transform:translateY(-50%); color:var(--muted); pointer-events:none;}
.form-field .hint{font-size:12px; color:var(--muted); margin-top:5px;}
.checkbox-grid{display:flex; flex-wrap:wrap; gap:8px;}
.check-pill{
  display:flex; align-items:center; gap:7px; border:1px solid var(--border); background:var(--surface);
  padding:9px 13px; border-radius:999px; font-size:13.5px; font-weight:600; cursor:pointer;
}
.check-pill input{width:16px; height:16px; accent-color:var(--accent);}
.error-text{color:var(--danger); font-size:12.5px; margin-top:6px;}
.form-actions{margin-top:28px; display:flex; gap:10px;}

.banner{margin:14px 18px 0; padding:12px 14px; border-radius:12px; background:var(--warn-soft); color:var(--ink); font-size:13px; line-height:1.5; border:1px solid var(--border);}

/* ---------- info / guide ---------- */
.info-page{padding-bottom:60px;}
.info-tabs{display:flex; flex-wrap:wrap; gap:8px 6px; padding:2px 0 18px;}
.info-tab{
  flex:none; padding:9px 14px; border-radius:999px; border:1px solid var(--border); background:var(--surface);
  color:var(--muted); font-size:13px; font-weight:600; cursor:pointer; white-space:nowrap;
}
.info-tab.active{background:var(--accent); border-color:var(--accent); color:var(--accent-ink);}
.info-section p{font-size:14.5px; line-height:1.6; margin:0 0 12px; color:var(--ink);}
.info-section ul, .info-section ol{margin:0 0 14px; padding-left:20px; font-size:14.5px; line-height:1.6; color:var(--ink);}
.info-section li{margin-bottom:6px;}
.info-section .objective{color:var(--muted);}

.quad-svg{width:100%; height:auto; margin:18px 0; overflow:visible;}
.quad-r-developing{fill:var(--accent-soft);}
.quad-r-both{fill:var(--accent);}
.quad-r-growing{fill:var(--off-soft);}
.quad-r-leading{fill:var(--warn-soft);}
.quad-r-label{fill:var(--ink); font-size:12px; font-weight:700;}
.quad-r-label-both tspan{fill:var(--accent-ink);}
.quad-axis-line{stroke:var(--muted); stroke-width:1.5;}
.quad-tick-label{fill:var(--muted); font-size:11px; font-weight:700;}
.quad-axis-title{fill:var(--muted); font-size:12px; font-weight:700; letter-spacing:.04em;}
.quad-axis-subtitle{fill:var(--muted); font-size:10.5px; font-weight:600; letter-spacing:.03em;}

.quad-legends{display:flex; flex-direction:column; gap:18px; margin-top:8px;}
.quad-legend-item{padding:8px 0; border-bottom:1px solid var(--border); font-size:13.5px; display:flex; flex-direction:column; gap:2px;}
.quad-legend-item:last-child{border-bottom:none;}
.quad-legend-item b{font-size:13.5px;}
.quad-legend-item span{color:var(--muted); line-height:1.45;}

.accordion{display:flex; flex-direction:column; gap:8px;}
.accordion-item{border:1px solid var(--border); border-radius:12px; background:var(--surface); overflow:hidden;}
.accordion-head{
  width:100%; display:flex; align-items:center; gap:8px; padding:14px 15px; background:none; border:none;
  font-size:15px; font-weight:600; color:var(--ink); cursor:pointer; text-align:left;
}
.accordion-head span:first-child{flex:1;}
.accordion-badge{font-size:11px; font-weight:700; color:var(--accent); background:var(--accent-soft); padding:2px 8px; border-radius:999px;}
.accordion-chevron{color:var(--muted); font-size:13px;}
.accordion-body{padding:0 15px 16px; border-top:1px solid var(--border); padding-top:12px;}

/* ---------- sign-in / sign-up gate ---------- */
.auth-wrap{max-width:400px; margin:0 auto; padding:56px 22px 40px; min-height:100vh; box-sizing:border-box;}
.auth-wrap h2.display{font-size:26px; margin:0 0 6px;}
.auth-wrap .sub{font-size:13.5px; color:var(--muted); margin:0 0 22px; line-height:1.5;}
.gate-options{display:flex; flex-direction:column; gap:10px;}
.gate-btn{
  width:100%; text-align:left; padding:14px 16px; border-radius:12px; border:1px solid var(--border);
  background:var(--surface); font-size:16px; font-weight:600; color:var(--ink); cursor:pointer;
}
.gate-btn:active{background:var(--surface-2);}
.gate-other{margin-top:14px; display:flex; gap:8px;}
.gate-other input{
  flex:1; padding:12px 14px; border-radius:12px; border:1px solid var(--border); background:var(--surface);
  color:var(--ink); font-size:15px; font:inherit;
}
.back-link{background:none; border:none; color:var(--accent); font-weight:600; font-size:13px; cursor:pointer; padding:0 0 16px; display:block;}
.pin-label{font-size:11.5px; font-weight:700; text-transform:uppercase; letter-spacing:.04em; color:var(--muted); margin:18px 0 8px;}
.pin-input{
  width:100%; text-align:center; font-size:28px; letter-spacing:8px; font-family:"IBM Plex Mono",monospace;
  padding:14px 10px 14px 18px; border-radius:14px; border:1.5px solid var(--border); background:var(--surface); color:var(--ink); font:inherit;
}
.pin-input:focus{border-color:var(--accent);}
.auth-wrap .btn.block{margin-top:22px;}

/* ---------- locked notes ---------- */
.notes-locked{border:1px dashed var(--border); border-radius:14px; padding:20px 16px; text-align:center; background:var(--surface-2);}
.notes-locked .icon{font-size:22px; margin-bottom:8px; display:block;}
.notes-locked p{font-size:13.5px; color:var(--muted); margin:0; line-height:1.5;}

@media (prefers-reduced-motion: reduce){ *{transition:none !important;} }

/* 5I board, stage dates, dropped / paused */
.board-info-row{display:flex; justify-content:center; padding:14px 18px 4px;}
.board-info-btn{display:inline-flex; align-items:center; gap:8px; padding:10px 16px; border-radius:12px; border:1px solid var(--border); background:var(--surface); color:var(--ink); font:inherit; font-size:14px; font-weight:600; cursor:pointer;}
.column-dropped{opacity:.85;}
.stage-since{font-size:12.5px; color:var(--accent); margin:-4px 0 8px; text-align:right;}
.drop-btn{display:inline-flex; align-items:center; gap:6px; padding:9px 14px; border-radius:10px; border:1px solid var(--border); background:var(--surface); color:var(--ink); font:inherit; font-size:13.5px; cursor:pointer; margin-bottom:12px;}
.dropped-banner{font-size:13px; color:var(--muted); background:var(--surface-2); border-radius:10px; padding:8px 10px; margin-bottom:10px;}

/* ---------- resources descriptions, open positions ---------- */
.info-defn{background:var(--accent-soft); border-radius:12px; padding:12px 14px; font-size:14px; line-height:1.5; margin-bottom:14px; color:var(--ink);}
.nav-center{grid-column:1 / -1; width:calc(50% - 4px); justify-self:center;}
.pos-intro{font-size:13.5px; color:var(--muted); margin:0 0 4px;}
.pos-section{font-size:12px; font-weight:700; letter-spacing:.5px; text-transform:uppercase; color:var(--muted); margin:18px 0 8px;}
.pos-card{background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:12px 14px; margin-bottom:8px; box-shadow:var(--shadow);}
.pos-top{display:flex; align-items:center; justify-content:space-between; gap:8px;}
.pos-name{font-family:"Fraunces",Georgia,serif; font-weight:600; font-size:16.5px;}
.pos-row{font-size:13px; margin-top:6px; color:var(--muted); line-height:1.45;}
.pos-row b{color:var(--ink); font-weight:600;}
.pill-temp{color:var(--warn); border-color:var(--warn); background:var(--warn-soft);}
.pos-source{font-size:12px; color:var(--muted); margin-top:14px; line-height:1.5;}

/* ---------- fit any screen (tablet, laptop, desktop) ---------- */
.pos-grid{display:grid; grid-template-columns:repeat(auto-fill,minmax(min(100%,320px),1fr)); gap:8px;}
.pos-grid .pos-card{margin-bottom:0;}
@media (min-width:700px){
  header.topbar{padding:14px 28px 12px;}
  .nav-grid{grid-template-columns:repeat(auto-fit,minmax(140px,1fr));}
  .nav-center{grid-column:auto; width:auto; justify-self:stretch;}
  .header-greeting{padding:14px 28px 0;}
  .dash{padding:22px 28px 130px;}
  .dash-stats{grid-template-columns:repeat(auto-fit,minmax(170px,1fr)); gap:14px;}
  .dash-actions{display:grid; grid-template-columns:repeat(auto-fit,minmax(280px,1fr)); gap:14px;}
  .detail{padding:6px 28px 100px;}
  .board-wrap{scroll-snap-type:none; padding:20px 28px; gap:16px;}
  .column{flex:1 1 0; min-width:165px; max-width:none;}
  .dev-list{display:grid; grid-template-columns:repeat(auto-fill,minmax(320px,1fr)); column-gap:32px;}
  .notes-list{display:grid; grid-template-columns:repeat(auto-fill,minmax(360px,1fr)); column-gap:32px;}
}

/* move rules under the 5I button */
.move-rules{margin:8px 18px 4px; padding:14px 16px; background:var(--accent-soft); border-radius:14px;}
.move-rules h3{margin:0 0 8px; font-size:14.5px; font-weight:700;}
.move-rules ol{margin:0; padding:0; list-style:none; display:flex; flex-direction:column; gap:8px;}
.move-rules li{display:flex; gap:10px; align-items:baseline; font-size:13.5px; line-height:1.45;}
.move-rules .mv{flex:0 0 auto; font-weight:700; white-space:nowrap;}
.move-rules .mv .arr{color:var(--muted); font-weight:400; padding:0 3px;}
@media (max-width:520px){ .move-rules li{flex-direction:column; gap:2px;} }
@media (min-width:700px){ .move-rules{margin:8px 28px 4px;} .move-rules .mv{min-width:190px;} }
