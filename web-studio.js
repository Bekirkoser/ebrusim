'use strict';
// Web-only studio shell. The simulation, gestures, export and camera remain in script.js.
(() => {
    const root = document.documentElement;
    const body = document.body;
    const surface = document.querySelector('body > canvas');
    const palette = document.querySelector('.ebru-color-palette');
    const camera = document.querySelector('.ebru-camera-button');
    const eye = document.querySelector('.ebru-ui-toggle');
    const help = document.querySelector('.ebru-info-button');
    if (!surface || !palette || !camera || !eye || !help) return;
    const tr = () => EbruI18n.language === 'tr';
    const L = (en, turkish) => tr() ? turkish : en;
    const t = key => EbruI18n.t(key);
    const icons = {
        settings:'<path d="M4 6h16M4 12h16M4 18h16"/>',
        save:'<path d="M12 3v12m-4-4 4 4 4-4M5 17v4h14v-4"/>',
        record:'<rect x="3" y="6" width="12" height="12" rx="2"/><path d="m15 10 6-3v10l-6-3"/>',
        paint:'<path d="M12 2C9 7 5 10 5 15a7 7 0 0 0 14 0c0-5-4-8-7-13Z"/><path d="M8 15c0 2 1 3 3 3"/>',
        water:'<path d="M3 8c3-5 6 5 9 0s6 5 9 0M3 16c3-5 6 5 9 0s6 5 9 0"/>',
        camera:'<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="12" cy="12" r="3.5"/>',
        close:'<path d="m6 6 12 12M18 6 6 18"/>',
        pause:'<path d="M8 5v14M16 5v14"/>',
        play:'<path d="m8 5 11 7-11 7Z"/>',
        help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2m0 3h.01"/>',
        rotate:'<rect x="7" y="3" width="10" height="18" rx="2" transform="rotate(-35 12 12)"/><path d="M3 8a9 9 0 0 1 9-6M3 8V3m0 5h5"/>'
    };
    const svg = key => '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[key]+'</svg>';
    function button(label, icon, action, cls='ws-tool') {
        const b = document.createElement('button'); b.type='button'; b.className=cls;
        if(icon) b.innerHTML=svg(icon);
        describe(b,label); if(action)b.addEventListener('click',action); return b;
    }
    function describe(el,label){el.title=label;el.setAttribute('aria-label',label);}
    function element(tag,cls){const el=document.createElement(tag);if(cls)el.className=cls;return el;}
    const toolbar=element('header','ws-toolbar');
    const left=element('nav','ws-tools');const right=element('nav','ws-tools');
    left.setAttribute('aria-label','Actions');right.setAttribute('aria-label','Painting tools');
    const brand=element('span','ws-brand');brand.textContent='ebrusim.art';
    const panel=element('aside','ws-panel');panel.id='ws-settings';panel.hidden=true;
    const rail=element('aside','ws-rail');
    const toast=element('output','ws-size-toast');toast.hidden=true;toast.setAttribute('role','status');
    const orientation=element('aside','ws-orientation');orientation.hidden=true;
    const orientationText=element('span');const orientationClose=button('', 'close',()=>{rotationDismissed=true;syncOrientation();});
    orientation.innerHTML=svg('rotate');orientation.append(orientationText,orientationClose);
    let rotationDismissed=false,toastTimer=0, middleDrag=null,wheelRemainder=0;
    const fields=new Map();
    const settingNames={
        size:()=>L('Drop size','Damla boyutu'),radius:()=>L('Effect radius','Etki alanı'),
        paint:()=>L('Paint settings','Damla ayarları'),water:()=>L('Flow settings','Akış ayarları'),
        settings:()=>L('Actions','İşlemler'),colors:()=>L('Colors','Renkler')
    };
    const settings=button(settingNames.settings(),'settings',()=>openPanel('settings'));
    const save=button(t('screenshot'),'save',()=>{closeAll();captureScreenshot();});
    const record=button(t('videoStart'),'record',()=>{closeAll();if(videoRecorder.state==='recording')videoRecorder.stop();else if(videoRecorder.state==='idle')videoRecorder.start();});
    const cameraTool=button(camera.textContent,'camera',()=>{closeAll();camera.click();});
    const guide=button(t('openHelp'),'help',()=>{closeAll();help.click();});
    const paint=button(settingNames.paint(),'paint',()=>openPanel('paint'));
    const water=button(settingNames.water(),'water',()=>openPanel('water'));
    const color=button(settingNames.colors(),null,()=>{const open=body.classList.contains('ws-colors-open');closeAll();if(!open){body.classList.add('ws-colors-open');color.setAttribute('aria-expanded','true');}},'ws-color ws-tool');
    const pause=button(t('paused'),'pause',()=>{config.PAUSED=!config.PAUSED;syncPause();},'ws-pause');
    const modeButtons={settings,paint,water};
    Object.values(modeButtons).forEach(b=>{b.setAttribute('aria-controls',panel.id);b.setAttribute('aria-expanded','false');});
    color.setAttribute('aria-controls','ws-colors');color.setAttribute('aria-expanded','false');
    left.append(settings,save,record,cameraTool,guide);right.append(paint,water,color);
    toolbar.append(left,brand,right);
    // Reuse the live palette including its existing custom-color and persistence behavior.
    palette.id='ws-colors';palette.classList.add('ws-panel');
    const paletteHead=element('header');const paletteTitle=element('h2');const hex=element('output','ws-hex');
    const paletteClose=button(L('Close','Kapat'),'close',closeAll);
    paletteHead.append(paletteTitle,hex,paletteClose);palette.prepend(paletteHead);
    palette.classList.remove('is-collapsed');
    const originalPaletteToggle=palette.querySelector('.ebru-palette-toggle');
    if(originalPaletteToggle)originalPaletteToggle.setAttribute('aria-expanded','true');
    function syncColor(){const value=root.style.getPropertyValue('--ebru-paint-color').trim()||'#c94b3c';color.style.setProperty('--chosen-color',value);hex.textContent=value.toUpperCase();describe(color,settingNames.colors()+' · '+value.toUpperCase());}
    new MutationObserver(syncColor).observe(root,{attributes:true,attributeFilter:['style']});
    function closeAll(){panel.hidden=true;if(body.classList.contains('ws-colors-open'))body.classList.remove('ws-colors-open');color.setAttribute('aria-expanded','false');Object.values(modeButtons).forEach(b=>b.setAttribute('aria-expanded','false'));}
    function displayValue(prop,value){return prop==='DROP_SIZE'?Math.round(value)+'%':prop==='SPLAT_RADIUS'?Math.round(value*100)+'%':String(Math.round(value*100)/100);}
    function syncField(input){const value=Number(config[input.dataset.property]);input.value=value;input.style.setProperty('--ws-fill',((value-Number(input.min))/(Number(input.max)-Number(input.min))*100)+'%');const shown=displayValue(input.dataset.property,value);input.setAttribute('aria-valuetext',shown);input.closest('label').querySelector('output').textContent=shown;}
    function sync(prop){for(const input of fields.get(prop)||[])if(input.isConnected)syncField(input);}
    function range(parent,name,prop,min,max,step,vertical=false){
        const row=element('label',vertical?'ws-rail-control':'ws-setting-row');
        const title=element('span',vertical?'ws-sr-only':'');title.textContent=name();
        const output=element('output');const input=element('input');input.type='range';input.min=min;input.max=max;input.step=step;input.dataset.property=prop;describe(input,name());
        const heading=element('div');heading.append(title,output);row.append(heading,input);parent.append(row);
        if(!fields.has(prop))fields.set(prop,new Set());fields.get(prop).add(input);syncField(input);
        input.addEventListener('input',()=>{config[prop]=Number(input.value);sync(prop);if(vertical)showSize(prop);});
        return input;
    }
    const sizeLabel=settingNames.size,radiusLabel=settingNames.radius;
    const sizeRail=range(rail,sizeLabel,'DROP_SIZE',25,200,5,true);rail.append(pause);
    const radiusRail=range(rail,radiusLabel,'SPLAT_RADIUS',.01,1,.01,true);
    function syncPause(){pause.innerHTML=svg(config.PAUSED?'play':'pause');pause.setAttribute('aria-pressed',String(config.PAUSED));describe(pause,config.PAUSED?L('Resume water','Suyu devam ettir'):L('Pause water','Suyu duraklat'));}
    function section(name){const h=element('h3');h.textContent=name;panel.append(h);}
    function inline(name,input){const row=element('label','ws-inline');const span=element('span');span.textContent=name;describe(input,name);row.append(span,input);panel.append(row);}
    function select(prop,name,choices,change){const input=element('select');for(const [value,label] of choices){const option=element('option');option.value=value;option.textContent=label;input.append(option);}input.value=String(config[prop]);input.addEventListener('change',()=>{config[prop]=Number(input.value);change();});inline(name,input);}
    function checkbox(prop,name,change=()=>{}){const input=element('input');input.type='checkbox';input.checked=config[prop];input.addEventListener('change',()=>{config[prop]=input.checked;change();});inline(name,input);}
    function action(name,fn,destructive=false){const b=button(name,null,fn,'ws-action'+(destructive?' ws-destructive':''));b.textContent=name;panel.append(b);}
    function openPanel(mode){
        const wasOpen=!panel.hidden&&panel.dataset.mode===mode;closeAll();if(wasOpen)return;
        for(const set of fields.values())for(const input of set)if(!rail.contains(input))set.delete(input);
        panel.dataset.mode=mode;panel.replaceChildren();const header=element('header');const h=element('h2');h.textContent=settingNames[mode]();header.append(h,button(L('Close','Kapat'),'close',closeAll));panel.append(header);panel.setAttribute('aria-label',h.textContent);
        if(mode==='settings'||mode==='paint'){section(settingNames.paint());range(panel,sizeLabel,'DROP_SIZE',25,200,5);range(panel,radiusLabel,'SPLAT_RADIUS',.01,1,.01);}
        if(mode==='settings'||mode==='water'){section(settingNames.water());range(panel,()=>L('Flow','Akış'),'VELOCITY_DISSIPATION',0,4,.1);range(panel,()=>t('pressure'),'PRESSURE',0,1,.01);range(panel,()=>L('Swirl','Girdap'),'CURL',0,50,1);}
        if(mode==='settings'){
            section(L('Canvas','Tuval'));
            const paper=element('input');paper.type='color';paper.value='#'+['r','g','b'].map(k=>Math.round(config.BACK_COLOR[k]).toString(16).padStart(2,'0')).join('');
            paper.addEventListener('input',()=>{const v=parseInt(paper.value.slice(1),16);config.BACK_COLOR={r:(v>>16)&255,g:(v>>8)&255,b:v&255};});inline(t('background'),paper);
            select('DYE_RESOLUTION',L('Image quality','Görüntü kalitesi'),[[1024,t('high')],[512,t('medium')],[256,t('low')],[128,t('veryLow')]],initFramebuffers);
            select('SIM_RESOLUTION',t('resolution'),[32,64,128,256].map(n=>[n,String(n)]),initFramebuffers);
            checkbox('SHADING',t('shading'),updateKeywords);checkbox('TRANSPARENT',t('transparent'));
            action(t('clear'),()=>{if(confirm(L('Clear the canvas?','Tuval temizlensin mi?'))){clearPaint();closeAll();}},true);
            section(L('Preferences','Tercihler'));
            const languages=element('div','ws-languages');
            for(const code of ['en','tr']){const b=button(code==='en'?'English':'Türkçe',null,()=>EbruI18n.setLanguage(code),'ws-language');b.textContent=code.toUpperCase();b.setAttribute('aria-pressed',String(EbruI18n.language===code));languages.append(b);}
            const locale=element('div','ws-inline');const label=element('span');label.textContent=t('language');locale.append(label,languages);panel.append(locale);
            action(t('openHelp'),()=>{closeAll();help.click();});
        }
        panel.hidden=false;modeButtons[mode].setAttribute('aria-expanded','true');
        // New fields become connected when the panel is displayed.
        for(const prop of fields.keys())sync(prop);
    }
    function showSize(prop='DROP_SIZE'){if(body.classList.contains('ebru-ui-hidden'))return;clearTimeout(toastTimer);toast.textContent=(prop==='DROP_SIZE'?sizeLabel():radiusLabel())+' · '+displayValue(prop,config[prop]);toast.hidden=false;toastTimer=setTimeout(()=>{toast.hidden=true;},900);}
    function adjustDrop(steps){const next=Math.max(25,Math.min(200,config.DROP_SIZE+steps*5));if(next!==config.DROP_SIZE){config.DROP_SIZE=next;sync('DROP_SIZE');}showSize();}
    // Scroll and middle-drag are scoped to the painting surface; settings retain native scrolling.
    surface.addEventListener('wheel',event=>{
        if(event.ctrlKey||event.metaKey||!event.deltaY)return;
        event.preventDefault();const amount=event.deltaY*(event.deltaMode===1?40:event.deltaMode===2?100:1);
        if(Math.sign(amount)!==Math.sign(wheelRemainder))wheelRemainder=0;
        wheelRemainder+=amount;const ticks=Math.trunc(wheelRemainder/40);if(ticks){wheelRemainder-=ticks*40;adjustDrop(-Math.sign(ticks));}
    },{passive:false});
    surface.addEventListener('mousedown',event=>{if(event.button!==1)return;event.preventDefault();middleDrag=event.clientY;showSize();},{capture:true});
    surface.addEventListener('auxclick',event=>{if(event.button===1)event.preventDefault();});
    window.addEventListener('mousemove',event=>{if(middleDrag===null)return;if(!(event.buttons&4)){middleDrag=null;return;}const steps=Math.trunc((middleDrag-event.clientY)/12);if(steps){middleDrag-=steps*12;adjustDrop(steps);}});
    window.addEventListener('mouseup',event=>{if(event.button===1)middleDrag=null;});
    window.addEventListener('blur',()=>{middleDrag=null;wheelRemainder=0;});
    surface.addEventListener('pointerdown',closeAll,{passive:true});
    window.addEventListener('keydown',event=>{if(event.key==='Escape')closeAll();if(event.code==='KeyP')syncPause();});
    function syncHidden(){if(body.classList.contains('ebru-ui-hidden')){closeAll();toast.hidden=true;}syncOrientation();}
    new MutationObserver(syncHidden).observe(body,{attributes:true,attributeFilter:['class']});
    function syncRecord(){const active=videoRecorder.state==='recording';const stopping=videoRecorder.state==='stopping';record.disabled=!videoRecorder.supported||stopping;record.setAttribute('aria-pressed',String(active));const seconds=videoRecorder.elapsedSeconds;const time=Math.floor(seconds/60).toString().padStart(2,'0')+':'+(seconds%60).toString().padStart(2,'0');describe(record,active?t('videoStop')+' · '+time:t(stopping?'videoSaving':'videoStart'));record.classList.toggle('ws-recording',active);record.dataset.time=active?time:'';const error=videoRecorder.errorKey;if(error){clearTimeout(toastTimer);toast.textContent=t(error);toast.hidden=false;toastTimer=setTimeout(()=>{toast.hidden=true;},3000);}}
    const previousRecordChange=videoRecorder.onStateChange;videoRecorder.onStateChange=()=>{previousRecordChange();syncRecord();};
    function syncCamera(){describe(cameraTool,camera.textContent.trim());cameraTool.setAttribute('aria-pressed',String(camera.dataset.i18n==='cameraOn'));cameraTool.disabled=camera.disabled;}
    new MutationObserver(syncCamera).observe(camera,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['disabled','data-i18n']});
    const portrait=window.matchMedia('(orientation: portrait)');
    function syncOrientation(){const show=window.EbruDevice.touch&&portrait.matches&&!rotationDismissed&&!body.classList.contains('ebru-ui-hidden');orientation.hidden=!show;orientationText.textContent=L('For the best experience, rotate your phone to landscape.','Daha iyi bir deneyim için telefonunu yatay çevir.');describe(orientationClose,L('Dismiss','Kapat'));}
    portrait.addEventListener('change',()=>{if(!portrait.matches)rotationDismissed=false;syncOrientation();});
    window.addEventListener('ebru-device-change',syncOrientation);
    function localize(){
        describe(settings,settingNames.settings());describe(paint,settingNames.paint());describe(water,settingNames.water());describe(save,t('screenshot'));describe(guide,t('openHelp'));describe(paletteClose,L('Close','Kapat'));paletteTitle.textContent=settingNames.colors();
        describe(sizeRail,sizeLabel());sizeRail.closest('label').querySelector('span').textContent=sizeLabel();describe(radiusRail,radiusLabel());radiusRail.closest('label').querySelector('span').textContent=radiusLabel();
        left.setAttribute('aria-label',settingNames.settings());right.setAttribute('aria-label',L('Painting tools','Boyama araçları'));rail.setAttribute('aria-label',L('Quick adjustments','Hızlı ayarlar'));closeAll();syncColor();syncPause();syncRecord();syncCamera();syncOrientation();
    }
    window.addEventListener('ebru-language-change',localize);
    // Keep the original eye toggle and camera status; no app services are imported.
    eye.classList.add('ws-eye');body.append(toolbar,rail,panel,toast,orientation,eye);
    root.classList.add('ebru-web-studio');
    localize();
})();
