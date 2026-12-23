<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover"/>
<meta name="apple-mobile-web-app-capable" content="yes"/>
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"/>
<meta name="apple-mobile-web-app-title" content="Inversiones Bestcol"/>
<meta name="theme-color" content="#0A0F1E"/>
<title>Inversiones Bestcol — WMS Cloud</title>
<link rel="manifest" href="manifest.json"/>
<script src="https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"/>
<style>
*{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#FAFAFA;--sur:#FFFFFF;--sur2:#F4F4F5;
  --bor:#E4E4E7;
  --ac:#18181B;--ac2:#27272A;
  --gr:#16A34A;--gr2:rgba(22,163,74,0.10);
  --rd:#DC2626;--rd2:rgba(220,38,38,0.10);
  --yw:#D97706;--yw2:rgba(217,119,6,0.10);
  --tx:#09090B;--txm:#71717A;
  --st:env(safe-area-inset-top);--sb:env(safe-area-inset-bottom);
  --sh:0 1px 2px rgba(0,0,0,0.05);
  --ring:0 0 0 2px rgba(24,24,27,0.08)
}
html,body{height:100%;background:var(--bg);color:var(--tx);font-family:'Inter',-apple-system,BlinkMacSystemFont,sans-serif;overflow:hidden;-webkit-tap-highlight-color:transparent;-webkit-font-smoothing:antialiased;-webkit-text-size-adjust:100%}
/* Franja oscura tras la barra de estado de iOS (su texto es blanco) */
body::before{content:'';position:fixed;top:0;left:0;right:0;height:env(safe-area-inset-top);background:#09090B;z-index:2000}
button,input,textarea{font-family:inherit;-webkit-appearance:none;appearance:none}
input[type=checkbox]{-webkit-appearance:auto;appearance:auto}
button{-webkit-user-select:none;user-select:none}
button:focus-visible{outline:2px solid var(--ac);outline-offset:2px}
.chip .n,#ppct,.tcode,.gnum,.edit-stock-inp,.gtime{font-variant-numeric:tabular-nums}
#app{display:flex;flex-direction:column;height:100dvh;padding-top:var(--st)}

/* LOGIN */
#loginApp{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;padding:20px;background:var(--bg);z-index:999}
.log-box{background:var(--sur);border:1px solid var(--bor);border-radius:12px;padding:24px;width:100%;max-width:340px;text-align:center;box-shadow:var(--sh)}
.log-inp{width:100%;height:44px;background:var(--sur);border:1px solid var(--bor);border-radius:8px;padding:0 12px;font-size:16px;color:var(--tx);margin-bottom:10px;outline:none}
.log-btn{width:100%;height:44px;background:var(--ac);color:#FAFAFA;border:1px solid var(--ac);border-radius:8px;font-size:14px;font-weight:600;cursor:pointer;margin-top:6px}

/* CABECERA */
#mainApp{display:none;flex-direction:column;height:100%;width:100%}
header{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 16px;background:var(--sur);border-bottom:1px solid var(--bor);flex-shrink:0}
.logo{display:flex;align-items:center;gap:10px;min-width:0}
.logo-ic{width:32px;height:32px;background:var(--sur);border:1px solid var(--bor);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0;box-shadow:var(--sh)}
.logo-tx{font-size:16px;font-weight:700;letter-spacing:-.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.logo-tx span{color:var(--txm);font-weight:500}
.logo-by{font-size:11px;color:var(--txm)}
.stats{display:flex;gap:6px;flex-shrink:0}
.chip{display:flex;align-items:center;gap:5px;background:var(--sur);border:1px solid var(--bor);border-radius:999px;padding:4px 9px;font-size:11px;font-weight:500;color:var(--txm)}
.chip .dot{width:6px;height:6px;border-radius:50%}
.chip.rev .dot{background:var(--gr)}
.chip.pen .dot{background:var(--yw)}
.chip .n{color:var(--tx);font-weight:600}

/* TABS (TabsList / TabsTrigger) */
.tabs{display:flex;gap:2px;margin:10px 12px 0;padding:4px;background:var(--sur2);border-radius:10px;flex-shrink:0}
.tab{flex:1;min-width:0;min-height:36px;padding:6px 2px;font-size:11px;font-weight:500;color:var(--txm);border:none;border-radius:7px;background:transparent;cursor:pointer;white-space:nowrap;touch-action:manipulation;transition:background .15s,color .15s}
.tab.active{background:var(--sur);color:var(--tx);font-weight:600;box-shadow:var(--sh)}
.view{display:none;flex:1;overflow:hidden;flex-direction:column}
.view.active{display:flex}

/* ESCÁNER */
#vs{align-items:center;padding:12px 16px 0;gap:12px;overflow-y:auto;-webkit-overflow-scrolling:touch}
.qrbox{width:100%;max-width:360px;border-radius:12px;overflow:hidden;background:#09090B;border:1px solid var(--bor);flex-shrink:0;position:relative;min-height:280px;-webkit-transform:translateZ(0)}
#qrr{width:100%!important;border:none!important;background:transparent!important}
#qrr video{width:100%!important;display:block;object-fit:cover}
#qrr img{display:none!important}
#qrr__scan_region{background:transparent!important;border:none!important}
#qrr__dashboard{display:none!important}
.corners{position:absolute;inset:0;pointer-events:none;z-index:10;display:none}
.sline{position:absolute;left:12%;width:76%;height:1px;background:rgba(250,250,250,.7);animation:sm 2s ease-in-out infinite}
@keyframes sm{0%{top:10%;opacity:0}10%{opacity:1}90%{opacity:1}100%{top:90%;opacity:0}}
.cr{position:absolute;width:22px;height:22px;border-color:rgba(250,250,250,.8);border-style:solid}
.cr.tl{top:14px;left:14px;border-width:2px 0 0 2px;border-radius:6px 0 0 0}
.cr.tr{top:14px;right:14px;border-width:2px 2px 0 0;border-radius:0 6px 0 0}
.cr.bl{bottom:14px;left:14px;border-width:0 0 2px 2px;border-radius:0 0 0 6px}
.cr.br{bottom:14px;right:14px;border-width:0 2px 2px 0;border-radius:0 0 6px 0}
.camph{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:#A1A1AA;font-size:13px;background:#09090B;z-index:5}
.camph .phi{font-size:36px;opacity:.4;-webkit-filter:grayscale(1);filter:grayscale(1)}
.camst{position:absolute;bottom:10px;left:50%;transform:translateX(-50%);background:#18181B;border:1px solid #3F3F46;border-radius:999px;padding:4px 12px;font-size:12px;color:#D4D4D8;white-space:nowrap;z-index:20}
.btnsc{width:100%;max-width:360px;height:48px;background:var(--ac);color:#FAFAFA;border:1px solid var(--ac);border-radius:8px;font-size:14px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:var(--sh);flex-shrink:0;touch-action:manipulation}
.btnsc.on{background:var(--rd);border-color:var(--rd);color:#FAFAFA}

.toast{width:100%;max-width:360px;border-radius:10px;padding:12px 14px;display:none;align-items:center;gap:12px;flex-shrink:0;background:var(--sur);border:1px solid var(--bor);box-shadow:var(--sh);animation:ti .2s ease-out}
@keyframes ti{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
.toast.show{display:flex}
.toast.ok{border-color:rgba(22,163,74,.4)}
.toast.no{border-color:rgba(220,38,38,.4)}
.toast.dup{border-color:rgba(217,119,6,.4)}
.tic{width:36px;height:36px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0}
.ok .tic{background:var(--gr2)}.no .tic{background:var(--rd2)}.dup .tic{background:var(--yw2)}
.tbody{flex:1;min-width:0}
.tlbl{font-size:11px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;margin-bottom:2px}
.ok .tlbl{color:#15803D}.no .tlbl{color:var(--rd)}.dup .tlbl{color:#B45309}
.tcode{font-size:17px;font-weight:600;color:var(--tx);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tsub{font-size:12px;color:var(--txm);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tprod{font-size:13px;color:var(--tx);margin-top:4px;font-weight:500;line-height:1.4;word-break:break-word}

.mansec{width:100%;max-width:360px;padding-bottom:calc(20px + var(--sb));flex-shrink:0}
.slbl{font-size:13px;font-weight:500;color:var(--tx);margin-bottom:8px}
.row{display:flex;gap:8px}
.inp{flex:1;min-width:0;min-height:40px;background:var(--sur);border:1px solid var(--bor);border-radius:8px;padding:8px 12px;font-size:16px;color:var(--tx);outline:none}
.log-inp:focus,.inp:focus,.sinp:focus,.ta:focus{border-color:var(--ac);box-shadow:var(--ring)}
.inp::placeholder,.log-inp::placeholder,.sinp::placeholder,.ta::placeholder{color:var(--txm)}
.btnsm{min-height:40px;background:var(--sur);border:1px solid var(--bor);border-radius:8px;padding:8px 14px;color:var(--tx);font-size:13px;font-weight:500;cursor:pointer;white-space:nowrap;box-shadow:var(--sh);touch-action:manipulation}

/* SUB-TABS */
.sub-tabs{display:flex;gap:16px;background:var(--bg);border-bottom:1px solid var(--bor);padding:6px 16px 0;margin-top:4px;flex-shrink:0}
.sub-tab{min-height:40px;padding:8px 2px;font-size:13px;font-weight:500;border:none;border-bottom:2px solid transparent;background:transparent;color:var(--txm);cursor:pointer;margin-bottom:-1px}
.sub-tab.active{color:var(--tx);font-weight:600;border-bottom-color:var(--ac)}
.sub-view{display:none;flex:1;flex-direction:column;overflow:hidden}
.sub-view.active{display:flex}
#subEntrada>*{flex-shrink:0}

/* GUÍAS E INVENTARIO */
#vg,#vi{flex-direction:column}
.toolbar{display:flex;gap:8px;padding:12px 16px 8px;flex-shrink:0}
.sbox{flex:1;min-width:0;position:relative}
.sic{position:absolute;left:11px;top:50%;transform:translateY(-50%);color:var(--txm);font-size:12px;-webkit-filter:grayscale(1);filter:grayscale(1);opacity:.6}
.sinp{width:100%;height:40px;background:var(--sur);border:1px solid var(--bor);border-radius:8px;padding:0 10px 0 32px;font-size:16px;color:var(--tx);outline:none}
.filters{display:flex;gap:6px;overflow-x:auto;flex-shrink:0;max-width:100%;padding:1px;-webkit-overflow-scrolling:touch}
.filters::-webkit-scrollbar{height:0;display:none}
.fb{min-height:36px;padding:6px 12px;border-radius:8px;border:1px solid var(--bor);background:var(--sur);color:var(--txm);font-size:12px;font-weight:500;cursor:pointer;white-space:nowrap;touch-action:manipulation}
.fb.active{background:var(--ac);border-color:var(--ac);color:#FAFAFA}
.fb.alert-btn{background:var(--sur);border-color:rgba(220,38,38,.35);color:var(--rd)}
.fb.alert-btn.active{background:var(--rd);border-color:var(--rd);color:#FFFFFF}
.glist{flex:1;overflow-y:auto;padding:8px 12px calc(16px + var(--sb));-webkit-overflow-scrolling:touch}
.gi{display:flex;align-items:center;gap:10px;background:var(--sur);border:1px solid var(--bor);border-radius:10px;padding:12px;box-shadow:var(--sh)}
.glist>.gi{margin-bottom:8px}
.gi.rev{border-left:3px solid var(--gr)}
.gi.pen{border-left:3px solid var(--yw)}
.gi.low-stock{border-left:3px solid var(--rd)}
.gico{width:32px;height:32px;border-radius:8px;background:var(--sur2);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0}
.rev .gico{background:var(--gr2)}.pen .gico{background:var(--yw2)}.low-stock .gico{background:var(--rd2)}
.ginf{flex:1;min-width:0}
.gnum{font-size:14px;font-weight:600;color:var(--tx);line-height:1.35;word-break:break-word}
.gdest{font-size:12px;color:var(--txm);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.gprod{font-size:12px;color:#52525B;margin-top:2px;line-height:1.4;word-break:break-word}
.gbadge{font-size:10px;font-weight:600;text-transform:uppercase;padding:2px 7px;border-radius:999px;flex-shrink:0}
.gbadge.rev{background:var(--gr2);color:#15803D}.gbadge.pen{background:var(--yw2);color:#B45309}
.gtime{font-size:11px;color:var(--txm);flex-shrink:0}
.gdel{background:none;border:none;border-radius:8px;color:var(--txm);cursor:pointer;font-size:15px;min-width:36px;min-height:40px;display:flex;align-items:center;justify-content:center;touch-action:manipulation}
.gdel:active{background:var(--rd2);color:var(--rd)}
.low-stock .gdest{white-space:normal}
/* En pantallas angostas la etiqueta y la hora no caben junto al código */
@media (max-width:420px){.gbadge{display:none}}
.empty{display:flex;flex-direction:column;align-items:center;justify-content:center;height:200px;color:var(--txm);gap:10px;font-size:14px;text-align:center}
.stock-controls{display:flex;align-items:center;gap:4px;margin-left:auto;flex-shrink:0}
.s-btn{width:32px;height:32px;background:var(--sur);border:1px solid var(--bor);border-radius:8px;color:var(--tx);font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center}

/* MODALES */
.modal-overlay{display:none;position:fixed;inset:0;background:rgba(9,9,11,0.45);-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);z-index:1000;align-items:center;justify-content:center;padding:16px}
.modal-box{background:var(--sur);border:1px solid var(--bor);border-radius:12px;padding:20px;width:100%;max-width:440px;max-height:90vh;display:flex;flex-direction:column;overflow-y:auto;box-shadow:0 8px 24px rgba(0,0,0,0.10)}

/* CONFIG */
#vc{flex-direction:column;overflow-y:auto;padding:16px;gap:12px;-webkit-overflow-scrolling:touch}
#vc>*{flex-shrink:0}
.stitle{font-size:14px;font-weight:600;letter-spacing:-.01em;color:var(--tx);margin-top:4px}
.card{background:var(--sur);border:1px solid var(--bor);border-radius:12px;overflow:hidden;box-shadow:var(--sh)}
.crow{display:flex;align-items:center;gap:12px;padding:14px 16px;border-bottom:1px solid var(--bor);cursor:pointer;touch-action:manipulation}
.crow:last-child{border-bottom:none}
.cric{width:36px;height:36px;border-radius:8px;background:var(--sur2);display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0}
.crtx{flex:1}.crlbl{font-size:14px;font-weight:500;color:var(--tx)}.crsub{font-size:12px;color:var(--txm);margin-top:1px}
.tgl{position:relative;width:44px;height:24px;flex-shrink:0}
.tgl input{display:none}
.ttr{position:absolute;inset:0;background:var(--bor);border-radius:999px;cursor:pointer;transition:background .2s}
.tth{position:absolute;top:2px;left:2px;width:20px;height:20px;background:#FFFFFF;border-radius:50%;box-shadow:var(--sh);transition:transform .2s;pointer-events:none}
.tgl input:checked~.ttr{background:var(--ac)}
.tgl input:checked~.tth{transform:translateX(20px)}
.pbox{background:var(--sur);border:1px solid var(--bor);border-radius:12px;padding:16px;box-shadow:var(--sh)}
.phd{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.plbl{font-size:14px;font-weight:500;color:var(--tx)}
.ppct{font-size:20px;font-weight:700;color:var(--tx)}
.pbar{height:8px;background:var(--sur2);border-radius:999px;overflow:hidden}
.pfill{height:100%;background:var(--ac);border-radius:999px;transition:width .5s}
.psub{font-size:12px;color:var(--txm);margin-top:8px;text-align:center}
.drop{border:1px dashed #D4D4D8;background:var(--sur);border-radius:12px;padding:22px 16px;text-align:center;cursor:pointer;touch-action:manipulation}
.dropic{font-size:28px;margin-bottom:8px}
.droptx{color:var(--tx);font-weight:600;font-size:14px;margin-bottom:4px}
.dropsub{color:var(--txm);font-size:12px}
.dropprog{display:none;margin-top:10px;font-size:12px;color:var(--tx);line-height:1.6}
.ta{width:100%;background:var(--sur);border:1px solid var(--bor);border-radius:8px;padding:10px 12px;font-size:16px;color:var(--tx);resize:none;height:90px;outline:none}
.btnp,.btns,.btnd{width:100%;min-height:42px;padding:10px 12px;border-radius:8px;font-size:14px;font-weight:500;cursor:pointer;touch-action:manipulation}
.btnp{background:var(--ac);border:1px solid var(--ac);color:#FAFAFA;font-weight:600}
.btns{background:var(--sur);border:1px solid var(--bor);color:var(--tx);box-shadow:var(--sh)}
.btnd{background:var(--rd2);border:1px solid rgba(220,38,38,.25);color:var(--rd)}

#notif{position:fixed;top:calc(var(--st) + 76px);left:50%;transform:translateX(-50%) translateY(-16px);background:var(--sur);border:1px solid var(--bor);border-radius:10px;padding:10px 16px;font-size:13px;font-weight:500;color:var(--tx);box-shadow:0 4px 12px rgba(0,0,0,0.08);z-index:1100;opacity:0;transition:opacity .25s,transform .25s;pointer-events:none;max-width:88vw;width:max-content;text-align:center}
#notif.show{opacity:1;transform:translateX(-50%) translateY(0)}
@keyframes pg{0%{box-shadow:0 0 0 0 rgba(22,163,74,.6)}100%{box-shadow:0 0 0 6px rgba(22,163,74,0)}}
@keyframes pr{0%{box-shadow:0 0 0 0 rgba(220,38,38,.6)}100%{box-shadow:0 0 0 6px rgba(220,38,38,0)}}
.qrbox.ok{animation:pg .55s ease-out}.qrbox.err{animation:pr .55s ease-out}
input[type=file]{display:none}
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:#D4D4D8;border-radius:2px}

/* ACORDEONES Y EDICIÓN DE STOCK */
.cat-group{background:var(--sur);border:1px solid var(--bor);border-radius:12px;margin-bottom:10px;overflow:hidden;box-shadow:var(--sh)}
.cat-group summary{min-height:48px;padding:12px 14px;font-size:14px;font-weight:600;color:var(--tx);cursor:pointer;display:flex;justify-content:space-between;align-items:center;list-style:none;background:var(--sur);touch-action:manipulation}
.cat-group summary::-webkit-details-marker{display:none}
.cat-group[open] summary{border-bottom:1px solid var(--bor)}
.cat-content{padding:8px;display:flex;flex-direction:column;gap:8px;background:var(--bg)}
.edit-stock-inp{width:64px;height:40px;background:var(--sur);border:1px solid var(--bor);border-radius:8px;padding:0;font-size:16px;font-weight:600;text-align:center;outline:none;flex-shrink:0;-moz-appearance:textfield}
.edit-stock-inp:focus{border-color:var(--ac);box-shadow:var(--ring)}
.edit-stock-inp::-webkit-outer-spin-button,.edit-stock-inp::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}

@media (max-width:360px){.chip>span:last-child:not(.n){display:none}.logo-by{display:none}}
</style>
</head>
<body>
<div id="app">

<!-- LOGIN -->
<div id="loginApp">
  <div class="logo" style="margin-bottom:24px; justify-content:center; flex-direction:column; gap:8px">
    <div class="logo-ic" style="width:56px; height:56px; font-size:28px;">📦</div>
    <div style="text-align:center">
      <div class="logo-tx" style="font-size:26px;">Inversiones<br><span>Bestcol</span></div>
      <div class="logo-by" style="font-size:11px;">WMS CLOUD EDITION</div>
    </div>
  </div>
  <div class="log-box">
    <div class="slbl" style="margin-bottom:16px; text-align:left;">Inicio de sesión</div>
    <input type="text" id="lUser" class="log-inp" placeholder="Usuario" />
    <input type="password" id="lPass" class="log-inp" placeholder="Contraseña" />
    <button class="log-btn" onclick="doLogin()">INGRESAR AL SISTEMA</button>
  </div>
</div>

<!-- MAIN APP -->
<div id="mainApp">
  <header>
    <div class="logo">
      <div class="logo-ic">📦</div>
      <div>
        <div class="logo-tx">Inversiones<span>Bestcol</span></div>
        <div class="logo-by">WMS Cloud Edition</div>
      </div>
    </div>
    <div class="stats">
      <div class="chip rev"><span class="dot"></span><span class="n" id="cRev">0</span><span>Rev</span></div>
      <div class="chip pen"><span class="dot"></span><span class="n" id="cPen">0</span><span>Pen</span></div>
    </div>
  </header>

  <nav class="tabs">
    <button class="tab active" onclick="goTab('vs')">📷 ESCANEAR</button>
    <button class="tab" onclick="goTab('vg')">📋 GUIAS</button>
    <button class="tab" onclick="goTab('vi'); loadInventario()">📦 INVENTARIO</button>
    <button class="tab" onclick="goTab('vc')">⚙️ CONFIG</button>
  </nav>

  <!-- SCANNER -->
  <div id="vs" class="view active">
    <div class="qrbox" id="qrbox">
      <div class="camph" id="camph"><div class="phi">📷</div><div>Toca INICIAR ESCANEO</div></div>
      <div id="qrr"></div>
      <div class="corners" id="corners">
        <div class="sline"></div>
        <div class="cr tl"></div><div class="cr tr"></div>
        <div class="cr bl"></div><div class="cr br"></div>
      </div>
      <div class="camst" id="camst">Listo</div>
    </div>

    <div class="toast" id="toast">
      <div class="tic" id="tic"></div>
      <div class="tbody">
        <div class="tlbl" id="tlbl"></div>
        <div class="tcode" id="tcode"></div>
        <div class="tsub" id="tsub"></div>
        <div class="tprod" id="tprod"></div>
      </div>
    </div>

    <button class="btnsc" id="btnsc" onclick="toggleScan()">📷 INICIAR ESCANEO</button>

    <div class="mansec">
      <div class="slbl">Ingresar número manualmente</div>
      <div class="row">
        <input class="inp" id="manInp" type="text" placeholder="Ej: 36395575137.1" autocomplete="off" autocorrect="off" spellcheck="false"/>
        <button class="btnsm" onclick="doManual()">Verificar</button>
      </div>
    </div>
  </div>

  <!-- GUIAS -->
  <div id="vg" class="view">
    <div class="toolbar">
      <div class="sbox">
        <span class="sic">🔍</span>
        <input class="sinp" id="sinp" type="text" placeholder="Buscar guía..." oninput="renderList()"/>
      </div>
      <div class="filters">
        <button class="fb active" data-f="all" onclick="setFilter('all')">Todas</button>
        <button class="fb" data-f="pen" onclick="setFilter('pen')">⏳</button>
        <button class="fb" data-f="rev" onclick="setFilter('rev')">✅</button>
      </div>
    </div>
    <div class="glist" id="glist"></div>
  </div>

  <!-- INVENTARIO -->
  <div id="vi" class="view">
    <div class="sub-tabs">
      <button class="sub-tab active" onclick="switchInvSub('stock')">📦 Stock Actual</button>
      <button class="sub-tab" onclick="switchInvSub('entrada')">📥 Registrar Entrada (Factura)</button>
    </div>

    <!-- SUB-VISTA 1: STOCK ACTUAL -->
    <div id="subStock" class="sub-view active">
      <div class="toolbar" style="flex-direction:column; gap:8px;">
        <div style="display:flex; justify-content:space-between; align-items:center; width:100%;">
          <div style="font-size:13px;font-weight:bold;color:var(--ac);">Filtrar por Categoría</div>
          <button class="btnsm" onclick="openModalProd()">➕ Nuevo</button>
        </div>
        <div class="filters" id="invFilters">
          <button class="fb active" onclick="filterInv('TODOS')">Todos</button>
          <button class="fb alert-btn" onclick="filterInv('BAJO_STOCK')">⚠️ Alertas / Stock Bajo</button>
          <button class="fb" onclick="filterInv('PVC')">PVC</button>
          <button class="fb" onclick="filterInv('Abrigos')">Abrigos</button>
          <button class="fb" onclick="filterInv('Mantos')">Mantos</button>
          <button class="fb" onclick="filterInv('Borregos')">Borregos</button>
          <button class="fb" onclick="filterInv('Manteles')">Manteles</button>
          <button class="fb" onclick="filterInv('Insumos')">Insumos</button>
          <button class="fb" onclick="filterInv('Empaques')">Empaques</button>
          <button class="fb" onclick="filterInv('Polar')">Polar</button>
          <button class="fb" onclick="filterInv('Braham')">Braham</button>
        </div>
      </div>
      <div class="glist" id="invList">
        <div class="empty">Cargando inventario...</div>
      </div>
    </div>

    <!-- SUB-VISTA 2: ENTRADA DE MERCANCÍA (FACTURA PDF o MANUAL) -->
    <div id="subEntrada" class="sub-view" style="padding:16px; gap:14px; overflow-y:auto;">
      <div class="stitle">📄 Importar Factura PDF</div>
      <div class="drop" onclick="document.getElementById('facturaPdfFile').click()">
        <div class="dropic">📄</div>
        <div class="droptx">Seleccionar PDF de Factura</div>
        <div class="dropsub">Lee automáticamente los productos y cantidades</div>
      </div>
      <input type="file" id="facturaPdfFile" accept="application/pdf" onchange="importarFacturaPDF(event)"/>

      <div style="border-top:1px solid var(--bor); margin:10px 0;"></div>

      <div class="stitle">✍️ O Registrar Manual</div>
      <div style="display:flex; flex-direction:column; gap:10px; max-width:360px;">
        <div>
          <label style="font-size:11px; text-transform:uppercase; color:var(--txm); font-weight:600;">Nombre del Producto</label>
          <input id="facNom" class="inp" placeholder="Ej: Ruana 3 botón polar" style="width:100%; margin-top:4px;" />
        </div>
        <div>
          <label style="font-size:11px; text-transform:uppercase; color:var(--txm); font-weight:600;">Categoría</label>
          <input id="facCat" class="inp" placeholder="Ej: Ruanas" style="width:100%; margin-top:4px;" />
        </div>
        <div>
          <label style="font-size:11px; text-transform:uppercase; color:var(--txm); font-weight:600;">Cantidad</label>
          <input id="facCant" type="number" class="inp" placeholder="Ej: 15" style="width:100%; margin-top:4px;" />
        </div>
        <button class="btnp" onclick="prepararEntradaManual()" style="margin-top:6px;">Revisar y Confirmar</button>
      </div>
    </div>
  </div>

  <!-- CONFIG -->
  <div id="vc" class="view">

    <div class="pbox">
      <div class="phd"><div class="plbl">Progreso</div><div class="ppct" id="ppct">0%</div></div>
      <div class="pbar"><div class="pfill" id="pfill" style="width:0%"></div></div>
      <div class="psub" id="psub">0 de 0 guías revisadas</div>
    </div>

    <div class="stitle">📄 Importar PDF</div>
    <div class="drop" onclick="document.getElementById('pdfFile').click()">
      <div class="dropic">📄</div>
      <div class="droptx">Seleccionar PDF de guías</div>
      <div class="dropsub">Interrapidísimo y Coordinadora</div>
      <div class="dropprog" id="pdfprog"></div>
    </div>
    <input type="file" id="pdfFile" accept="application/pdf" onchange="importPDF(event)"/>

    <div class="stitle">📋 Agregar guías</div>
    <div class="card">
      <div class="crow" onclick="document.getElementById('csvFile').click()">
        <div class="cric">📂</div>
        <div class="crtx"><div class="crlbl">Importar CSV / TXT</div><div class="crsub">Una guía por línea</div></div>
      </div>
    </div>
    <input type="file" id="csvFile" accept=".csv,.txt" onchange="importCSV(event)"/>

    <div style="display:flex;flex-direction:column;gap:8px">
      <div class="slbl">O pega los números aquí</div>
      <textarea class="ta" id="pasteArea" placeholder="36395575137.1&#10;240050922464&#10;..."></textarea>
      <button class="btnp" onclick="importPaste()">AGREGAR GUIAS</button>
    </div>

    <div class="stitle">⚙️ Opciones</div>
    <div class="card">
      <div class="crow" style="cursor:default">
        <div class="cric">🔔</div>
        <div class="crtx"><div class="crlbl">Sonido</div></div>
        <label class="tgl"><input type="checkbox" id="tSound" checked onchange="savePrefs()"><div class="ttr"></div><div class="tth"></div></label>
      </div>
      <div class="crow" style="cursor:default">
        <div class="cric">📳</div>
        <div class="crtx"><div class="crlbl">Vibración</div></div>
        <label class="tgl"><input type="checkbox" id="tVibe" checked onchange="savePrefs()"><div class="ttr"></div><div class="tth"></div></label>
      </div>
    </div>

    <div class="stitle">💾 Datos</div>
    <div style="display:flex;flex-direction:column;gap:8px">
      <button class="btns" onclick="exportCSV()">📤 Exportar CSV</button>
      <button class="btns" onclick="resetScanned()">🔄 Reiniciar escaneos</button>
      <button class="btnd" onclick="doLogout()">🚪 CERRAR SESIÓN</button>
      <button class="btns" onclick="clearAll()">🗑️ Borrar todo</button>
    </div>

    <div style="text-align:center;font-size:11px;color:var(--txm);padding:8px 0 24px">
      Inversiones Bestcol — WMS Cloud Edition<br>© 2026 Felipe Ensuncho. Todos los derechos reservados.
    </div>
  </div>
</div>
</div>

<!-- MODAL NUEVO PRODUCTO -->
<div id="modalProd" class="modal-overlay">
  <div class="modal-box">
    <div style="font-size:16px;font-weight:bold;color:var(--ac);margin-bottom:14px">Agregar Nuevo Producto</div>
    <input id="nSku" class="inp" placeholder="SKU" style="margin-bottom:8px; width:100%;"/>
    <input id="nNom" class="inp" placeholder="Nombre Oficial" style="margin-bottom:8px; width:100%;"/>
    <input id="nCat" class="inp" placeholder="Categoría" style="margin-bottom:8px; width:100%;"/>
    <input id="nCant" class="inp" type="number" placeholder="Cantidad Inicial" style="margin-bottom:14px; width:100%;"/>
    <div style="display:flex;gap:8px">
      <button class="btnp" onclick="guardarNuevoProducto()">Guardar</button>
      <button class="btns" onclick="closeModalProd()">Cancelar</button>
    </div>
  </div>
</div>

<!-- MODAL DE CONFIRMACIÓN EDITABLE DE FACTURA -->
<div id="modalEntrada" class="modal-overlay">
  <div class="modal-box" style="max-width:485px;">
    <div style="font-size:16px;font-weight:bold;color:var(--ac);margin-bottom:4px">📥 Confirmar Entrada de Factura</div>
    <div style="font-size:12px;color:var(--txm);margin-bottom:12px">Revisa, edita nombres o ajusta cantidades antes de ingresarlo a la nube:</div>
    <div id="tablaEdicionFactura" style="flex:1; overflow-y:auto; max-height:280px; display:flex; flex-direction:column; gap:8px; margin-bottom:14px; border:1px solid var(--bor); padding:8px; border-radius:10px;"></div>
    <div style="display:flex;gap:8px">
      <button class="btnp" onclick="enviarLoteNube()">✅ Confirmar e Ingresar a Nube</button>
      <button class="btns" onclick="document.getElementById('modalEntrada').style.display='none'">Cancelar</button>
    </div>
  </div>
</div>

<div id="notif"></div>

<script>
// ═══ STATE ═══
var guias = {};
var globalInventario = [];
var currentInvCat = 'TODOS';
var productosFacturaPendientes = [];
var prefs = {sound:true, vibe:true};
var filter = 'all';
var scanner = null;
var scanning = false;
var lastCode = '';
var lastTime = 0;
var DEBOUNCE = 3000;
const API_URL = "https://inversiones-bestcol-oficial.onrender.com";

// --- DICCIONARIO INTELIGENTE (SOPORTA COMBOS) ---
const diccionarioNombres = {
    "GUADALUPE": "Abrigo Virgen Guadalupe",
    "MILAGROSA": "Abrigo Virgen de la Milagrosa",
    "DIVINO NIÑO": "Abrigo Divino Niño",
    "ROSA MISTICA": "Abrigo Rosa Mistica",
    "SAN JOSE": "Abrigo San Jose",
    "EDN": "Manto Edn",
    "BRAHMAN": "Abrigo Brahmán Único",
    "CARMEN": "Abrigo Virgen del Carmen Nuevo",
    "MADRE CELESTIAL": "Manto Madre Celestial",
    "CABALLISTA": "Abrigo 100% Caballista",
    "NAVIDAD EN FAMILIA": "Pie de Arbol Navidad en Familia"
};

// --- FUNCIÓN RESTAURADA Y MEJORADA ---
function extraerProductosDeGuia(textoGuia) {
    let texto = (textoGuia || "").toUpperCase();
    let productosADescontar = [];
    
    // 1. Busca múltiples productos en la misma frase (Ideal para COMBOS)
    for (let palabraClave in diccionarioNombres) {
        if (texto.includes(palabraClave)) {
            let cantidad = 1; // Por defecto
            
            let regexCantidad = new RegExp(palabraClave + "[^\\w]*?(?:X|CANT)[^\\d]*?(\\d+)", "i");
            let match = texto.match(regexCantidad);

            if (!match) {
                let regexGeneral = /\bX\s*(\d+)\b/i;
                match = texto.match(regexGeneral);
            }

            if (match && match[1]) {
                let parsed = parseInt(match[1]);
                if (parsed > 0 && parsed < 100) {
                    cantidad = parsed;
                }
            }

            productosADescontar.push({
                nombre_oficial: diccionarioNombres[palabraClave], 
                cantidad: cantidad 
            });
        }
    }
    
    // 2. PLAN B (Automático): Si no encontró nada en el diccionario, intenta mandarlo crudo
    if (productosADescontar.length === 0 && texto.trim() !== "") {
        let partes = texto.split(" | ");
        for (let parte of partes) {
            let cantidad = 1;
            let regexCantidad = /(?:X|CANT)\s*(\d+)/i;
            let match = parte.match(regexCantidad);
            if (match && match[1]) cantidad = parseInt(match[1]);
            
            let nombreLimpio = parte.replace(/(?:X|CANT)\s*\d+/i, '').trim();
            if (nombreLimpio) {
                productosADescontar.push({ nombre_oficial: nombreLimpio, cantidad: cantidad });
            }
        }
    }

    return productosADescontar; 
}

// ═══ INIT & LOGIN ═══
function init() {
  if (localStorage.getItem('gs_token')) {
    document.getElementById('loginApp').style.display = 'none';
    document.getElementById('mainApp').style.display = 'flex';
  } else {
    document.getElementById('loginApp').style.display = 'flex';
    document.getElementById('mainApp').style.display = 'none';
  }

  if (typeof pdfjsLib !== 'undefined') {
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  }
  loadData(); loadPrefs();
  renderList(); updateStats(); updateProgress();
  const manInp = document.getElementById('manInp');
  if(manInp) manInp.addEventListener('keydown', function(e){ if(e.key==='Enter') doManual(); });
}

async function doLogin() {
  const u = document.getElementById('lUser').value.trim();
  const p = document.getElementById('lPass').value.trim();
  try {
    const res = await fetch(`${API_URL}/api/login`, {
      method: 'POST', headers: {'Content-Type':'application/json'},
      body: JSON.stringify({usuario:u, password:p})
    });
    const data = await res.json();
    if(res.ok && data.ok) {
      localStorage.setItem('gs_token', data.token);
      localStorage.setItem('gs_user', u);
      window.location.reload();
    } else { alert("Credenciales incorrectas"); }
  } catch(e) { alert("Error conectando con Python"); }
}

function doLogout() { localStorage.clear(); window.location.reload(); }

// ═══ TABS ═══
function goTab(id) {
  document.querySelectorAll('.tab').forEach(function(t,i){
    t.classList.toggle('active', ['vs','vg','vi','vc'][i]===id);
  });
  document.querySelectorAll('.view').forEach(function(v){ v.classList.remove('active'); });
  document.getElementById(id).classList.add('active');
  if (id !== 'vs') stopScan();
  if (id === 'vg') renderList();
  if (id === 'vi') loadInventario();
  if (id === 'vc') updateProgress();
}

function switchInvSub(sub) {
  document.querySelectorAll('.sub-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.sub-view').forEach(v => v.classList.remove('active'));
  if(sub === 'stock') {
    document.querySelectorAll('.sub-tab')[0].classList.add('active');
    document.getElementById('subStock').classList.add('active');
  } else {
    document.querySelectorAll('.sub-tab')[1].classList.add('active');
    document.getElementById('subEntrada').classList.add('active');
  }
}

// ═══ INVENTARIO Y NUBE ═══
async function loadInventario() {
  const el = document.getElementById('invList');
  el.innerHTML = '<div class="empty">Cargando inventario...</div>';
  try {
    const res = await fetch(`${API_URL}/api/inventario`);
    const data = await res.json();
    if(data.ok && data.inventario.length > 0) {
      globalInventario = data.inventario;
      renderInventarioFiltered();
    } else {
      el.innerHTML = '<div class="empty">No hay productos en la nube.</div>';
    }
  } catch(e) { el.innerHTML = '<div class="empty">Error conectando con el servidor.</div>'; }
}

function esBajoStock(p) {
  const cat = (p.categoria || '').toLowerCase();
  const cant = p.cantidad || 0;
  if (cat.includes('insumo') || cat.includes('empaque')) return cant < 3;
  return cant < 15;
}

function filterInv(cat) {
  currentInvCat = cat;
  document.querySelectorAll('#invFilters .fb').forEach(b => {
    if (cat === 'BAJO_STOCK') {
      b.classList.toggle('active', b.classList.contains('alert-btn'));
    } else {
      b.classList.toggle('active', b.textContent.toLowerCase() === cat.toLowerCase() || (cat === 'TODOS' && b.textContent === 'Todos'));
    }
  });
  renderInventarioFiltered();
}
function renderInventarioFiltered() {
  const el = document.getElementById('invList');
  let filtrados = globalInventario;

  if (currentInvCat === 'BAJO_STOCK') {
    filtrados = globalInventario.filter(p => esBajoStock(p));
  } else if (currentInvCat !== 'TODOS') {
    filtrados = globalInventario.filter(p => (p.categoria || '').toLowerCase() === currentInvCat.toLowerCase());
  }

  if (!filtrados.length) {
    el.innerHTML = '<div class="empty">No hay productos que coincidan con este filtro.</div>';
    return;
  }

  // NUEVO: Guardar en la memoria qué acordeones están abiertos antes de redibujar
  const categoriasAbiertas = new Set();
  document.querySelectorAll('#invList .cat-group[open]').forEach(det => {
    const catText = det.querySelector('summary span').textContent.replace('📂 ', '').trim();
    categoriasAbiertas.add(catText);
  });

  // 1. Agrupar productos por categoría
  const grupos = {};
  filtrados.forEach(p => {
    const c = p.categoria || 'General';
    if (!grupos[c]) grupos[c] = [];
    grupos[c].push(p);
  });

  // 2. Renderizar acordeones
  let html = '';
  for (let cat in grupos) {
    // NUEVO: Abre la carpeta si hay un filtro aplicado, O si estaba abierta antes de actualizar
    const debeEstarAbierto = (currentInvCat !== 'TODOS' || categoriasAbiertas.has(cat)) ? 'open' : '';
    
    html += `
      <details class="cat-group" ${debeEstarAbierto}>
        <summary>
          <span>📂 ${cat}</span>
          <span style="font-size:12px; color:var(--txm)">${grupos[cat].length} ítems ▾</span>
        </summary>
        <div class="cat-content">
    `;
    
    html += grupos[cat].map(p => {
      let low = esBajoStock(p);
      let colorCantidad = p.cantidad > 0 ? (low ? 'var(--yw)' : 'var(--gr)') : 'var(--rd)';
      
      return `
        <div class="gi ${low ? 'low-stock' : 'rev'}">
          <div class="gico">${low ? '⚠️' : '📦'}</div>
          <div class="ginf">
            <div class="gnum">${p.nombre_oficial}</div>
            <div class="gdest">SKU: ${p.sku} ${low ? '• <b style="color:var(--rd)">¡Stock Crítico!</b>' : ''}</div>
          </div>
          <div class="stock-controls">
            <!-- INPUT DIRECTO DE CANTIDAD -->
            <input type="number" class="edit-stock-inp" style="color: ${colorCantidad}" value="${p.cantidad}" onchange="fijarStockExacto('${p.sku}', this.value)" />
            <button class="gdel" onclick="eliminarProducto('${p.sku}')">🗑️</button>
          </div>
        </div>
      `;
    }).join('');
    
    html += `</div></details>`;
  }
  
  el.innerHTML = html;
}
// NUEVA FUNCIÓN: Guarda silenciosamente y hace brillar el recuadro en verde
async function fijarStockExacto(sku, valor, inputElement) {
  const nuevaCantidad = parseInt(valor);
  if (isNaN(nuevaCantidad) || nuevaCantidad < 0) {
    alert('Por favor ingresa un número válido.');
    loadInventario(); 
    return;
  }
  
  try {
    const res = await fetch(`${API_URL}/api/inventario/fijar`, {
      method: 'POST', 
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ sku: sku, cantidad: nuevaCantidad })
    });
    
    if (res.ok) {
      // 1. Actualizamos la memoria local para no tener que descargar todo y evitar el parpadeo
      let prod = globalInventario.find(p => p.sku === sku);
      if (prod) prod.cantidad = nuevaCantidad;
      
      // 2. Efecto visual premium: el borde alumbra verde confirmando que guardó en la nube
      if(inputElement) {
          inputElement.style.borderColor = 'var(--gr)';
          inputElement.style.boxShadow = '0 0 12px rgba(0,214,143,0.5), inset 0 2px 4px rgba(0,0,0,0.2)';
          
          // Regresa a la normalidad después de 1 segundo
          setTimeout(() => {
              inputElement.style.borderColor = '';
              inputElement.style.boxShadow = 'inset 0 2px 4px rgba(0,0,0,0.2)';
          }, 1000);
      }
    } else {
      alert('Hubo un error al actualizar el stock.');
      loadInventario();
    }
  } catch(e) {
    alert('Error de conexión con el servidor.');
  }
}


// NUEVA FUNCIÓN: Guarda el número exacto digitado en el input
async function fijarStockExacto(sku, valor) {
  const nuevaCantidad = parseInt(valor);
  if (isNaN(nuevaCantidad) || nuevaCantidad < 0) {
    alert('Por favor ingresa un número válido.');
    loadInventario(); // Recarga la vista para restaurar el número original
    return;
  }
  
  try {
    const res = await fetch(`${API_URL}/api/inventario/fijar`, {
      method: 'POST', 
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ sku: sku, cantidad: nuevaCantidad })
    });
    
    if (res.ok) {
      // Recarga silenciosamente los datos para mantener todo sincronizado
      loadInventario();
    } else {
      alert('Hubo un error al actualizar el stock.');
    }
  } catch(e) {
    alert('Error de conexión con el servidor.');
  }
}

function openModalProd() { document.getElementById('modalProd').style.display = 'flex'; }
function closeModalProd() { document.getElementById('modalProd').style.display = 'none'; }

async function guardarNuevoProducto() {
  const sku = document.getElementById('nSku').value.trim();
  const nombre_oficial = document.getElementById('nNom').value.trim();
  const categoria = document.getElementById('nCat').value.trim();
  const cantidad = parseInt(document.getElementById('nCant').value);

  if(!sku || !nombre_oficial || isNaN(cantidad)) return alert('Llena todos los campos correctamente');

  try {
    const res = await fetch(`${API_URL}/api/inventario/crear`, {
      method: 'POST', headers: {'Content-Type':'application/json'},
      body: JSON.stringify({sku, nombre_oficial, categoria, cantidad})
    });
    const data = await res.json();
    if(res.ok) {
      closeModalProd();
      loadInventario();
      showNotif('✅ Producto agregado');
    } else { alert(data.detail); }
  } catch(e) { alert('Error de conexión'); }
}

async function cambiarStock(sku, cambio) {
  try {
    const res = await fetch(`${API_URL}/api/inventario/actualizar`, {
      method: 'POST', headers: {'Content-Type':'application/json'},
      body: JSON.stringify({sku, cambio})
    });
    if(res.ok) loadInventario();
  } catch(e) { alert('Error actualizando stock'); }
}

async function eliminarProducto(sku) {
  if(!confirm('¿Eliminar este producto de la nube?')) return;
  try {
    const res = await fetch(`${API_URL}/api/inventario/eliminar`, {
      method: 'POST', headers: {'Content-Type':'application/json'},
      body: JSON.stringify({sku})
    });
    if(res.ok) loadInventario();
  } catch(e) { alert('Error eliminando producto'); }
}

// ═══ SCANNER ═══
function toggleScan() {
  if (scanning) stopScan(); else startScan();
}

function startScan() {
  setStatus('Iniciando...');
  try {
    scanner = new Html5Qrcode('qrr');
    var config = {
      fps: 10,
      qrbox: {width:240, height:240},
      aspectRatio: 1.0,
      formatsToSupport: [
        Html5QrcodeSupportedFormats.QR_CODE,
        Html5QrcodeSupportedFormats.CODE_128,
        Html5QrcodeSupportedFormats.CODE_39,
        Html5QrcodeSupportedFormats.EAN_13,
        Html5QrcodeSupportedFormats.EAN_8,
        Html5QrcodeSupportedFormats.PDF_417,
        Html5QrcodeSupportedFormats.DATA_MATRIX
      ]
    };
    scanner.start({facingMode:'environment'}, config, onScanOk, function(){})
    .then(function(){
      scanning = true;
      document.getElementById('camph').style.display = 'none';
      document.getElementById('corners').style.display = 'block';
      var b = document.getElementById('btnsc');
      b.textContent = '⏹ DETENER ESCANEO';
      b.classList.add('on');
      setStatus('Apunta al código de barras o QR');
    })
    .catch(function(err){
      handleCamError(err);
    });
  } catch(e) {
    handleCamError(e);
  }
}

function handleCamError(err) {
  scanning = false;
  scanner = null;
  var msg = '❌ No se pudo iniciar la cámara';
  var s = String(err);
  if (s.indexOf('NotAllowed') > -1 || s.indexOf('Permission') > -1)
    msg = '❌ Permiso denegado — Ajustes → Safari → Cámara → Permitir';
  else if (s.indexOf('NotFound') > -1)
    msg = '❌ No se encontró cámara';
  else if (s.indexOf('NotReadable') > -1)
    msg = '❌ Cámara ocupada por otra app';
  setStatus('Error');
  showNotif(msg, 6000);
}

function stopScan() {
  if (scanner) {
    try { if(scanning) scanner.stop(); } catch(e){}
    try { scanner.clear(); } catch(e){}
    scanner = null;
  }
  scanning = false;
  document.getElementById('camph').style.display = 'flex';
  document.getElementById('corners').style.display = 'none';
  document.getElementById('qrr').innerHTML = '';
  var b = document.getElementById('btnsc');
  b.textContent = '📷 INICIAR ESCANEO';
  b.classList.remove('on');
  setStatus('Listo');
}

function setStatus(t) { document.getElementById('camst').textContent = t; }

function onScanOk(raw) {
  var now = Date.now();
  if (raw === lastCode && now - lastTime < DEBOUNCE) return;
  lastCode = raw; lastTime = now;
  var code = extractCode(raw);
  processResult(code, raw);
}

function extractCode(raw) {
  var s = raw.trim();
  var m1 = s.match(/\b(\d{9,13}\.\d{1,2})\b/);
  if (m1) return m1[1];
  if (/^\d{12,}$/.test(s)) {
    for (var key in guias) {
      var base = key.indexOf('.') > -1 ? key.split('.')[0] : key;
      if (base.length >= 8 && s.indexOf(base) > -1) return key;
    }
    if (s.length === 15 && s[0] === '7') {
      return s.substring(1,12) + '.1';
    }
    if (s[0] === '7' && s.length >= 12) {
      return s.substring(1,12) + '.1';
    }
    if (/^\d{10,13}$/.test(s)) return s;
  }
  var m2 = s.match(/GUIA[:\s#]{0,5}(\d{8,13}(?:\.\d{1,2})?)/i);
  if (m2) return m2[1];
  var m3 = s.match(/(\d{6,}(?:\.\d{1,2})?)/);
  if (m3) return m3[1];
  return s;
}

async function processResult(code, raw) {
  var box = document.getElementById('qrbox');
  box.classList.remove('ok','err');
  void box.offsetWidth;

  if (guias[code]) {
    var g = guias[code];
    if (g.estado === 'rev') {
      showToast('dup','⚠️','YA REVISADA', code, 'Escaneada a las '+g.hora, g.contenido||'');
      box.classList.add('err'); feedback(false);
      return;
    } else {
      g.estado = 'rev';
      g.hora = timeNow();
      saveData(); updateStats(); updateProgress(); renderList();
    }
  } else {
    guias[code] = {destino:'', contenido:'Producto general', estado:'rev', hora:timeNow()};
    saveData(); updateStats(); updateProgress(); renderList();
  }

  // --- LÓGICA DE DESCUENTO MULTIPLICADO ---
  try {
    const usuario = localStorage.getItem('gs_user') || 'admin';
    const contenidoGuia = guias[code].contenido || "Producto general";

    let productosDetectados = extraerProductosDeGuia(contenidoGuia);

    if (productosDetectados.length === 0) {
        productosDetectados = [{ nombre_oficial: contenidoGuia, cantidad: 1 }];
    }

    let todoExito = true;
    let msjError = "";
    let totalDescontadoTexto = "";

    for (let i = 0; i < productosDetectados.length; i++) {
        let prod = productosDetectados[i];
        
        let codigoEnvio = (productosDetectados.length > 1 || prod.cantidad > 1) ? `${code}-${i+1}` : code;

        // Se envía un SOLO request con la cantidad total real
        const res = await fetch(`${API_URL}/api/escanear_salida`, {
          method: 'POST',
          headers: {'Content-Type':'application/json'},
          body: JSON.stringify({
            codigo_guia: codigoEnvio,
            nombre_producto: prod.nombre_oficial,
            cantidad_requerida: prod.cantidad, // Toma el número exacto, ej: 2
            usuario: usuario
          })
        });
        
        const data = await res.json();
        if (!res.ok || !data.ok) {
            todoExito = false;
            msjError = data.detail || 'No se pudo procesar la salida';
        }
        
        totalDescontadoTexto += `${prod.cantidad} de ${prod.nombre_oficial} `;
    }

    if (todoExito) {
      showToast('ok','✅','REVISADA Y DESCONTADA', code, `Se descontó: ${totalDescontadoTexto}`, contenidoGuia);
      box.classList.add('ok'); feedback(true);
    } else {
      showToast('no','❌','ERROR DE STOCK', code, msjError, contenidoGuia);
      box.classList.add('err'); feedback(false);
    }
  } catch(e) {
    showToast('ok','✅','REVISADA', code, guias[code].destino||guias[code].hora, guias[code].contenido||'');
    box.classList.add('ok'); feedback(true);
  }
}

function showToast(type, icon, lbl, code, sub, prod) {
  var t = document.getElementById('toast');
  t.className = 'toast show '+type;
  document.getElementById('tic').textContent = icon;
  document.getElementById('tlbl').textContent = lbl;
  document.getElementById('tcode').textContent = code;
  document.getElementById('tsub').textContent = sub;
  document.getElementById('tprod').textContent = prod;
  clearTimeout(t._t);
  t._t = setTimeout(function(){ t.classList.remove('show'); }, 10000);
}

function doManual() {
  var v = document.getElementById('manInp').value.trim();
  if (!v) return;
  processResult(v, v);
  document.getElementById('manInp').value = '';
}

function timeNow() {
  return new Date().toLocaleTimeString('es-CO',{hour:'2-digit',minute:'2-digit'});
}

function feedback(ok) {
  if (prefs.vibe && navigator.vibrate) navigator.vibrate(ok ? [30,15,30] : [80,25,80]);
  if (prefs.sound) beep(ok);
}

function beep(ok) {
  try {
    var ctx = new (window.AudioContext||window.webkitAudioContext)();
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.frequency.value = ok ? 880 : 300; o.type = 'sine';
    g.gain.setValueAtTime(0.3, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime+0.35);
    o.start(); o.stop(ctx.currentTime+0.35);
  } catch(e){}
}

// ═══ PDF IMPORT DE GUÍAS ═══
function importPDF(e) {
  var file = e.target.files[0]; if (!file) return;
  e.target.value = '';
  var prog = document.getElementById('pdfprog');
  prog.style.display = 'block';
  prog.textContent = '⏳ Leyendo PDF...';
  if (typeof pdfjsLib === 'undefined') { prog.textContent = '❌ PDF.js no disponible'; return; }
  file.arrayBuffer().then(function(ab){
    return pdfjsLib.getDocument({data:ab}).promise;
  }).then(function(pdf){
    var pages = [];
    for (var i=1; i<=pdf.numPages; i++) pages.push(i);
    var text = '';
    return pages.reduce(function(p, pgNum){
      return p.then(function(){
        prog.textContent = '⏳ Página '+pgNum+' / '+pdf.numPages+'...';
        return pdf.getPage(pgNum).then(function(pg){
          return pg.getTextContent().then(function(ct){
            text += ct.items.map(function(x){ return x.str; }).join(' ') + '\n';
          });
        });
      });
    }, Promise.resolve()).then(function(){ return text; });
  }).then(function(text){
    var codes = extractFromPDF(text);
    if (!codes.length) {
      prog.textContent = '⚠️ Sin guías detectadas';
      showNotif('⚠️ No se encontraron guías en el PDF', 5000);
      return;
    }
    var added = 0;
    codes.forEach(function(item){
      if (!guias[item.code]) {
        guias[item.code] = {destino:item.destino||'', contenido:item.contenido||'', estado:'pen', hora:null};
        added++;
      }
    });
    saveData(); renderList(); updateStats(); updateProgress();
    prog.textContent = '✅ '+codes.length+' guías — '+added+' nuevas agregadas';
    showNotif('✅ '+added+' guías importadas');
    goTab('vg');
  }).catch(function(err){
    console.error(err);
    prog.textContent = '❌ Error leyendo el PDF';
    showNotif('❌ No se pudo leer el PDF', 4000);
  });
}

function extractFromPDF(text) {
  var map = {};

  var re1 = /Nro:\s*\d+\s+Guia:\s*(\d{8,13}(?:\.\d{1,2})?)\s+Ciudad Destino:\s*([^\n\r]+?)\s+Valor/gi;
  var m;
  while ((m = re1.exec(text)) !== null) {
    var code = m[1], dest = m[2].trim();
    if (!map[code]) map[code] = {destino:dest, contenido:''};
  }
  var re1b = /Nro:\s*\d+\s+Guia:\s*(\d{8,13}(?:\.\d{1,2})?)/gi;
  while ((m = re1b.exec(text)) !== null) {
    if (!map[m[1]]) map[m[1]] = {destino:'', contenido:''};
  }

  var blocks = text.split(/(?=GUIA:)/gi);
  blocks.forEach(function(block){
    var gm = block.match(/GUIA:\s*[\r\n]*\s*(\d{8,13}(?:\.\d{1,2})?)/i);
    if (!gm) return;
    var code = gm[1];
    var products = [];

    var re2 = /\*\s*ID\(\d+\)([^\n\r*]+)/gi;
    while ((m = re2.exec(block)) !== null) {
      var raw = m[1].trim();
      var qtyMatch = raw.match(/\s+X\s+(\d+)\s*$/i);
      var qty = qtyMatch ? ' x'+qtyMatch[1] : '';
      var prod = raw
        .replace(/\s+X\s+\d+\s*$/i,'')
        .replace(/\$[\d.,]+/g,'')
        .trim();
      if (prod.length > 4 && prod.length < 100 &&
          !/envío\s*prioritario/i.test(prod) &&
          !/envio\s*prioritario/i.test(prod)) {
        products.push(prod + qty);
      }
    }

    if (products.length === 0) {
      var prodSection = block.match(/#\s*PRODUCTO\s+CANT\s*([\s\S]+?)(?:www\.|Notas:|Powered|$)/i);
      if (prodSection) {
        var plines = prodSection[1].split(/[\n\r]+/);
        plines.forEach(function(line){
          var l = line.trim();
          if (!l) return;
          if (/^\$/.test(l)) return;
          if (/^\d+(\s+\d+)?$/.test(l)) return;
          if (l.length < 6) return;
          l = l.replace(/\$[\d.,]+.*/g,'').trim();
          if (l.length > 6 && l.length < 120) products.push(l);
        });
      }
    }

    if (products.length === 0) {
      var re3 = /([A-Za-záéíóúñÁÉÍÓÚÑ][^$\n\r]{10,80}(?:Medidas\Vert{}Metros\Vert{}Talla\Vert{}Abrigo\Vert{}Tendedero\Vert{}Protector)[^$\n\r]{0,60})/gi;
      while ((m = re3.exec(block)) !== null) {
        var prod2 = m[1]
          .replace(/^(PRODUCTO\s+CANT\s*[\n\r]*)/i,'')
          .replace(/\$[\d.,]+.*/g,'')
          .trim();
        if (prod2.length > 8 && prod2.length < 100) products.push(prod2);
      }
    }

    var contenido = products.filter(function(v,i,a){ return a.indexOf(v)===i; }).slice(0,2).join(' | ');

    if (!map[code]) {
      map[code] = {destino:'', contenido:contenido};
    } else {
      if (!map[code].contenido && contenido) map[code].contenido = contenido;
    }
  });

  var result = {};
  Object.keys(map).forEach(function(code){
    var base = code.indexOf('.') > -1 ? code.split('.')[0] : code;
    var dot = base + '.1';
    var key = map[dot] ? dot : code;
    if (!result[key]) result[key] = map[code];
    else {
      if (!result[key].destino && map[code].destino) result[key].destino = map[code].destino;
      if (!result[key].contenido && map[code].contenido) result[key].contenido = map[code].contenido;
    }
  });

  return Object.keys(result).map(function(code){
    return {code:code, destino:result[code].destino, contenido:result[code].contenido};
  });
}

// ═══ CSV / PASTE ═══
function importCSV(e) {
  var file = e.target.files[0]; if (!file) return;
  var r = new FileReader();
  r.onload = function(ev){ parseLines(ev.target.result); e.target.value=''; };
  r.readAsText(file);
}
function importPaste() {
  var t = document.getElementById('pasteArea').value;
  if (!t.trim()) return;
  parseLines(t);
  document.getElementById('pasteArea').value = '';
}
function parseLines(text) {
  var lines = text.split(/[\n\r]+/).map(function(l){ return l.trim(); }).filter(Boolean);
  var added = 0;
  lines.forEach(function(line){
    var parts = line.split(/[,;\t]/);
    var code = parts[0].trim();
    var dest = parts[1] ? parts[1].trim() : '';
    var cont = parts[2] ? parts[2].trim() : '';
    if (code && !guias[code]) {
      guias[code] = {destino:dest, contenido:cont, estado:'pen', hora:null};
      added++;
    }
  });
  saveData(); renderList(); updateStats(); updateProgress();
  showNotif('✅ '+added+' guías agregadas');
  goTab('vg');
}

// ═══ FACTURA PDF (INVENTARIO) ═══
async function importarFacturaPDF(event) {
  const file = event.target.files[0];
  if (!file) return;
  try {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({data: arrayBuffer}).promise;
    let lineasTexto = [];
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      textContent.items.forEach(item => {
        let txt = item.str.trim();
        if (txt) lineasTexto.push(txt);
      });
    }

    let productosExtraidos = [];
    for (let i = 1; i < lineasTexto.length; i++) {
      let textoActual = lineasTexto[i].trim();
      let cantidad = parseInt(textoActual);

      if (!isNaN(cantidad) && cantidad > 0 && cantidad < 10000 && !textoActual.includes(".") && !textoActual.includes("$")) {
        let nombreProducto = "";
        for (let j = i - 1; j >= 0; j--) {
          let candidato = lineasTexto[j].trim();
          if (
            candidato && candidato !== "|" &&
            !candidato.includes("$") && !candidato.includes("Precio") &&
            !candidato.includes("Valor") && !candidato.includes("Cantidad") &&
            !candidato.includes("Productos") && !candidato.includes("Fact") &&
            !candidato.includes("Fecha") && !candidato.includes("Contacto") &&
            !candidato.includes("Vendedor") && !candidato.includes("Estado") &&
            !candidato.includes("Deuda") && candidato.length > 2
          ) {
            nombreProducto = candidato;
            break;
          }
        }
        if (nombreProducto) {
          if (!productosExtraidos.some(p => p.nombre_oficial === nombreProducto)) {
            productosExtraidos.push({ nombre_oficial: nombreProducto, categoria: "General", cantidad: cantidad });
          }
        }
      }
    }

    if (productosExtraidos.length === 0) {
      alert("No se pudieron detectar productos automáticamente. Por favor, regístralos usando el formulario manual.");
      return;
    }
    abrirModalLote(productosExtraidos);
  } catch(e) {
    alert("Error leyendo el PDF de la factura.");
  }
}

function prepararEntradaManual() {
  const nom = document.getElementById('facNom').value.trim();
  const cat = document.getElementById('facCat').value.trim();
  const cant = parseInt(document.getElementById('facCant').value);
  if(!nom || isNaN(cant) || cant <= 0) return alert('Escribe un nombre válido y cantidad mayor a 0.');
  abrirModalLote([{ nombre_oficial: nom, categoria: cat || 'General', cantidad: cant }]);
}

function abrirModalLote(lista) {
  productosFacturaPendientes = lista;
  const container = document.getElementById('tablaEdicionFactura');
  container.innerHTML = lista.map((p, index) => `
    <div style="background:var(--sur2); padding:10px; border-radius:8px; border:1px solid var(--bor); display:flex; flex-direction:column; gap:6px;">
      <div style="display:flex; justify-content:space-between; font-size:11px; color:var(--ac); font-weight:bold;">
        <span>Ítem #${index + 1}</span>
      </div>
      <input class="inp" id="editNom_${index}" value="${p.nombre_oficial}" placeholder="Nombre del producto" style="width:100%; font-weight:bold;" />
      <div style="display:flex; gap:6px;">
        <input class="inp" id="editCat_${index}" value="${p.categoria}" placeholder="Categoría" style="flex:1;" />
        <input class="inp" id="editCant_${index}" type="number" value="${p.cantidad}" placeholder="Cant" style="width:90px; font-weight:bold; color:var(--gr);" />
      </div>
    </div>
  `).join('');
  document.getElementById('modalEntrada').style.display = 'flex';
}

async function enviarLoteNube() {
  let productosFinales = [];
  for (let i = 0; i < productosFacturaPendientes.length; i++) {
    let nom = document.getElementById(`editNom_${i}`).value.trim();
    let cat = document.getElementById(`editCat_${i}`).value.trim();
    let cant = parseInt(document.getElementById(`editCant_${i}`).value);
    if (nom && !isNaN(cant) && cant > 0) {
      productosFinales.push({ nombre_oficial: nom, categoria: cat || 'General', cantidad: cant });
    }
  }
  if (productosFinales.length === 0) return alert("No hay productos válidos para registrar.");
  try {
    const res = await fetch(`${API_URL}/api/inventario/entrada_lote`, {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ productos: productosFinales })
    });
    const data = await res.json();
    if(res.ok) {
      document.getElementById('modalEntrada').style.display = 'none';
      document.getElementById('facNom').value = '';
      document.getElementById('facCat').value = '';
      document.getElementById('facCant').value = '';
      showNotif(`✅ ${data.mensaje}`);
      switchInvSub('stock');
      loadInventario();
    } else {
      alert(data.detail || 'Error al registrar entrada');
    }
  } catch(e) {
    alert('Error de conexión con el servidor.');
  }
}

// ═══ LIST ═══
function setFilter(f) {
  filter = f;
  document.querySelectorAll('.fb').forEach(function(b){ b.classList.toggle('active', b.dataset.f===f); });
  renderList();
}

function renderList() {
  var q = (document.getElementById('sinp') ? document.getElementById('sinp').value : '').toUpperCase();
  var el = document.getElementById('glist'); if (!el) return;
  var entries = Object.keys(guias).filter(function(code){
    var g = guias[code];
    if (filter==='rev' && g.estado!=='rev') return false;
    if (filter==='pen' && g.estado!=='pen') return false;
    if (q && code.toUpperCase().indexOf(q)<0 && (g.destino||'').toUpperCase().indexOf(q)<0) return false;
    return true;
  });
  if (!entries.length) {
    el.innerHTML = '<div class="empty"><div style="font-size:40px;opacity:.35">📦</div><div>Sin guías que mostrar</div></div>';
    return;
  }
  entries.sort(function(a,b){
    if (guias[a].estado===guias[b].estado) return a.localeCompare(b);
    return guias[a].estado==='pen' ? -1 : 1;
  });
  el.innerHTML = entries.map(function(code){
    var g = guias[code];
    var isRev = g.estado==='rev';
    return '<div class="gi '+(isRev?'rev':'pen')+'">' +
      '<div class="gico">'+(isRev?'✅':'⏳')+'</div>' +
      '<div class="ginf">' +
        '<div class="gnum">'+code+'</div>' +
        (g.destino ? '<div class="gdest">'+g.destino+'</div>' : '') +
        (g.contenido ? '<div class="gprod">'+g.contenido+'</div>' : '') +
      '</div>' +
      '<span class="gbadge '+(isRev?'rev':'pen')+'">'+(isRev?'REVISADO':'PENDIENTE')+'</span>' +
      (g.hora ? '<div class="gtime">'+g.hora+'</div>' : '') +
      '<button class="gdel" onclick="delGuia(\''+code.replace(/\\/g,'\\\\').replace(/'/g,'\\\'')+'\')" ontouchend="function(e){e.preventDefault();delGuia(\''+code.replace(/\\/g,'\\\\').replace(/'/g,'\\\'')+'\');}">✕</button>' +
    '</div>';
  }).join('');
}

function delGuia(code) {
  if (!guias[code]) return;
  delete guias[code];
  saveData(); renderList(); updateStats(); updateProgress();
}

// ═══ STATS ═══
function updateStats() {
  var all = Object.values(guias);
  var rev = all.filter(function(g){ return g.estado==='rev'; }).length;
  document.getElementById('cRev').textContent = rev;
  document.getElementById('cPen').textContent = all.length - rev;
}
function updateProgress() {
  var all = Object.values(guias), total = all.length;
  var rev = all.filter(function(g){ return g.estado==='rev'; }).length;
  var pct = total ? Math.round(rev/total*100) : 0;
  document.getElementById('ppct').textContent = pct+'%';
  document.getElementById('pfill').style.width = pct+'%';
  document.getElementById('psub').textContent = rev+' de '+total+' guías revisadas';
}

// ═══ EXPORT ═══
function exportCSV() {
  var rows = ['Guia,Destino,Contenido,Estado,Hora'];
  Object.keys(guias).forEach(function(c){
    var g = guias[c];
    rows.push([c, g.destino||'', g.contenido||'', g.estado==='rev'?'REVISADO':'PENDIENTE', g.hora||''].join(','));
  });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([rows.join('\n')],{type:'text/csv'}));
  a.download = 'guias_'+new Date().toISOString().slice(0,10)+'.csv';
  a.click();
  showNotif('📤 CSV exportado');
}
function resetScanned() {
  Object.keys(guias).forEach(function(c){ guias[c].estado='pen'; guias[c].hora=null; });
  saveData(); renderList(); updateStats(); updateProgress();
  showNotif('🔄 Escaneos reiniciados');
}
function clearAll() {
  if (!confirm('¿Borrar TODAS las guías?')) return;
  guias = {}; saveData(); renderList(); updateStats(); updateProgress();
  showNotif('🗑️ Borrado todo');
}

// ═══ PERSISTENCE ═══
function saveData() { 
  try { localStorage.setItem('gs6', JSON.stringify(guias)); } catch(e) {} 
  fetch(API_URL + "/api/guias", {
    method: 'POST', headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(guias)
  }).catch(e => {});
}

function loadData() { 
  try { var d = localStorage.getItem('gs6'); if (d) guias = JSON.parse(d); } catch(e) {} 
  fetch(API_URL + "/api/guias")
    .then(res => res.json())
    .then(data => {
      if (data.ok && Object.keys(data.guias).length > 0) {
        guias = data.guias;
        localStorage.setItem('gs6', JSON.stringify(guias));
        renderList(); updateStats(); updateProgress();
      }
    }).catch(e => {});
}
function savePrefs() {
  prefs.sound = document.getElementById('tSound').checked;
  prefs.vibe = document.getElementById('tVibe').checked;
  try{localStorage.setItem('gp6',JSON.stringify(prefs));}catch(e){}
}
function loadPrefs() {
  try{
    var p=localStorage.getItem('gp6'); if(p) prefs=JSON.parse(p);
    document.getElementById('tSound').checked = prefs.sound!==false;
    document.getElementById('tVibe').checked = prefs.vibe!==false;
  }catch(e){}
}

// ═══ NOTIFICATIONS ═══
var nT;
function showNotif(msg, ms) {
  ms = ms||2800;
  var el = document.getElementById('notif');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(nT); nT = setTimeout(function(){ el.classList.remove('show'); }, ms);
}

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function(){});
init();
</script>
<style id="ui-extra-css">
/* Navegación inferior (solo orden visual; el DOM no cambia) */
#mainApp>.tabs{order:3;margin:0;border-radius:0;background:var(--sur);border-top:1px solid var(--bor);padding:6px 8px calc(6px + var(--sb));gap:4px}
.tab{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:50px;font-size:11px}
.tab svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.tab.active{background:var(--sur2);box-shadow:none}
.mansec,.glist{padding-bottom:20px}
/* Inventario */
.inv-top{padding:12px 16px 0;display:flex;flex-direction:column;gap:8px;flex-shrink:0}
.inv-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.inv-stat{background:var(--sur);border:1px solid var(--bor);border-radius:10px;padding:8px 4px;text-align:center;box-shadow:var(--sh);font:inherit;color:var(--tx)}
.inv-stat b{display:block;font-size:19px;font-weight:700;font-variant-numeric:tabular-nums;letter-spacing:-.02em}
.inv-stat span{font-size:11px;color:var(--txm)}
button.inv-stat{cursor:pointer}
.inv-stat.warn b{color:#B45309}.inv-stat.out b{color:var(--rd)}
#subStock>.toolbar{padding-top:10px}
#invList .gico{display:none}
#invList .stock-controls{gap:3px}
#invList .gdel{min-width:30px;opacity:.55}
#invList .gi{gap:8px;padding:10px}
#invList .edit-stock-inp{width:52px;border-radius:0;border-left:none;border-right:none}
.step{width:32px;height:40px;background:var(--sur);border:1px solid var(--bor);color:var(--tx);font-size:18px;cursor:pointer;touch-action:manipulation}
.step.minus{border-radius:8px 0 0 8px}.step.plus{border-radius:0 8px 8px 0;margin-right:2px}
.step:active{background:var(--sur2)}
.stepper{display:flex}
.cat-group summary .cat-alert{margin-left:auto;margin-right:8px;font-size:11px;font-weight:600;color:var(--rd);background:var(--rd2);border-radius:999px;padding:2px 8px}
.x-hide{display:none!important}
.no-match{display:none}.no-match.show{display:flex}
</style>
<script id="ui-extra">
/* Capa visual adicional. No redefine ninguna función del script principal. */
(function(){
  var ico={vs:'<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"/>',
    vg:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
    vi:'<path d="M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8"/>',
    vc:'<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>'};
  var names=['Escanear','Guías','Inventario','Config'];
  document.querySelectorAll('.tabs .tab').forEach(function(t,i){
    t.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+ico[['vs','vg','vi','vc'][i]]+'</svg><span>'+names[i]+'</span>';
  });

  var sub=document.getElementById('subStock'), list=document.getElementById('invList');
  var top=document.createElement('div'); top.className='inv-top';
  top.innerHTML='<div class="inv-stats">'+
    '<div class="inv-stat"><b id="xProd">–</b><span>Productos</span></div>'+
    '<div class="inv-stat"><b id="xUni">–</b><span>Unidades</span></div>'+
    '<button type="button" class="inv-stat warn" id="xLowB"><b id="xLow">–</b><span>Stock bajo</span></button>'+
    '<div class="inv-stat out"><b id="xOut">–</b><span>Agotados</span></div></div>'+
    '<div class="sbox"><span class="sic">🔍</span><input class="sinp" id="xSearch" type="search" placeholder="Buscar producto o SKU..."/></div>';
  sub.insertBefore(top,sub.firstChild);
  var search=document.getElementById('xSearch');
  document.getElementById('xLowB').onclick=function(){ document.querySelector('#invFilters .alert-btn').click(); };
  var none=document.createElement('div'); none.className='empty no-match'; none.textContent='Ningún producto coincide con la búsqueda.';

  function norm(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
  function applySearch(){
    var q=norm(search.value.trim()), any=false;
    list.querySelectorAll('.cat-group').forEach(function(g){
      var n=0;
      g.querySelectorAll('.gi').forEach(function(it){
        var hit=!q||norm(it.querySelector('.ginf').textContent).indexOf(q)>-1;
        it.classList.toggle('x-hide',!hit); if(hit) n++;
      });
      g.classList.toggle('x-hide',!n); if(n) any=true; if(q&&n) g.open=true;
    });
    none.classList.toggle('show',!!q&&!any&&!!list.querySelector('.cat-group'));
  }
  search.addEventListener('input',applySearch);
  list.parentNode.insertBefore(none,list.nextSibling);

  var open=new Set(), pending={};
  list.addEventListener('toggle',function(e){
    var k=e.target.querySelector('summary span').textContent;
    if(e.target.open) open.add(k); else open.delete(k);
  },true);

  function stepBtn(label,d,cls,inp,sku){
    var b=document.createElement('button'); b.type='button'; b.className='step '+cls; b.textContent=label;
    b.setAttribute('aria-label',d>0?'Sumar uno':'Restar uno');
    b.onclick=function(){
      var v=Math.max(0,(parseInt(inp.value,10)||0)+d); inp.value=v;
      var p=pending[sku]||(pending[sku]={}); p.v=v; p.inp=inp; clearTimeout(p.t);
      p.t=setTimeout(function(){ var el=p.inp; delete pending[sku]; el.value=v; el.dispatchEvent(new Event('change')); },700);
    };
    return b;
  }

  function decorate(){
    if(globalInventario.length){
      document.getElementById('xProd').textContent=globalInventario.length;
      document.getElementById('xUni').textContent=globalInventario.reduce(function(a,p){return a+(p.cantidad||0);},0).toLocaleString('es-CO');
      document.getElementById('xLow').textContent=globalInventario.filter(function(p){return p.cantidad>0&&esBajoStock(p);}).length;
      document.getElementById('xOut').textContent=globalInventario.filter(function(p){return !(p.cantidad>0);}).length;
    }
    list.querySelectorAll('.cat-group').forEach(function(g){
      if(g.dataset.x) return; g.dataset.x=1;
      var title=g.querySelector('summary span');
      if(open.has(title.textContent)) g.open=true;
      var n=g.querySelectorAll('.gi.low-stock').length;
      if(n){ var a=document.createElement('b'); a.className='cat-alert'; a.textContent=n+(n>1?' alertas':' alerta'); title.after(a); }
      g.querySelectorAll('.gi').forEach(function(it){
        var inp=it.querySelector('.edit-stock-inp'), sku=inp.getAttribute('onchange').split("'")[1];
        var w=document.createElement('div'); w.className='stepper';
        inp.parentNode.insertBefore(w,inp);
        w.append(stepBtn('−',-1,'minus',inp,sku),inp,stepBtn('+',1,'plus',inp,sku));
        if(pending[sku]){ inp.value=pending[sku].v; pending[sku].inp=inp; }
      });
    });
    applySearch();
  }
  new MutationObserver(decorate).observe(list,{childList:true});
})();
</script>
</body>
</html>
