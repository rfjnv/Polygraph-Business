const brands = {
  pb: {
    name: 'Polygraph Business', path: '/qr',
    title: ['Материалы|для полиграфии', 'Poligrafiya|materiallari'],
    phones: ['90 900 33 55', '99 907 33 55', '91 485 33 55', '95 831 33 55'],
    telegram: ['pbtrade1', 'pbtrade2', 'pbtrade3', 'pbtrade4'],
    items: [
      ['Самоклеящаяся бумага','O‘zi yopishadigan qog‘oz','Листы 50 × 70 и 70 × 100 см, с насечкой и без.','50 × 70 va 70 × 100 sm o‘lchamdagi varaqlar. Orqa qatlami kesilgan va kesilmagan turlari bor.'],
      ['Плёнка для ламинации','Laminatsiya plyonkasi','Глянцевая, матовая, голографическая, Soft Touch и металлизированная под золото или серебро.','Yaltiroq, mat, golografik, Soft Touch, oltin va kumush rangli metall qoplamali plyonkalar.'],
      ['Фольга для тиснения','Bosma folga','Золотая, серебряная, цветная, голографическая и перламутровая фольга.','Oltin, kumush, rangli, golografik va sadaf tusli folga.'],
      ['Офсетные и пантонные краски','Ofset va Pantone bo‘yoqlari','Краски CMYK и смесевые цвета по палитре Pantone.','CMYK bo‘yoqlari hamda Pantone palitrasi bo‘yicha aralash ranglar.'],
      ['Другие материалы','Boshqa materiallar','Офсетные пластины и резина, УФ-лак, термоклей, биговальные каналы и химия для офсетной и ролевой печати.','Ofset plastinalari va rezinasi, UV lak, termoyelim, bigovka kanallari, ofset va rulonli bosma uchun kimyoviy vositalar.']
    ]
  },
  pps: {
    name: 'Prime Press System', path: '/qr/pps',
    mapUrl: 'https://yandex.uz/maps/10335/tashkent/?ll=69.219274%2C41.263245&mode=whatshere&whatshere%5Bpoint%5D=69.218998%2C41.263243&whatshere%5Bzoom%5D=17&z=19.92',
    title: ['От чертежа|до вырубки','Chizmadan|kesishgacha'],
    phones: ['20 026 33 55','99 871 05 65'],
    items: [
      ['Конструкция и макет','Konstruksiya va maket','Проектируем штанцформу в CAD и готовим макет под форму упаковки.','CAD dasturida shtansforma loyihasini chizamiz va qadoq shakliga mos maket tayyorlaymiz.'],
      ['Ламинация','Laminatsiya','Покрываем упаковку матовой, глянцевой или бархатистой плёнкой Soft Touch.','Qadoqni mat, yaltiroq yoki baxmaldek mayin Soft Touch plyonkasi bilan qoplaymiz.'],
      ['Тиснение и лак','Folgalash va laklash','Выделяем логотип, надпись или детали рисунка фольгой и выборочным лаком.','Logotip, yozuv yoki naqshni folga yoki tanlab laklash yordamida ajratib ko‘rsatamiz.'],
      ['Штанцформа и вырубка','Shtansforma va kesish','Изготавливаем штамп и вырубаем заготовки по контуру упаковки.','Shtamp tayyorlaymiz va qadoqni belgilangan kontur bo‘ylab kesamiz.']
    ]
  },
  basys: {
    name: 'Basys Print', path: '/qr/basys',
    mapUrl: 'https://yandex.uz/maps/org/basys_print/16843993710/?ll=69.257314%2C41.269672&z=17.19',
    title: ['Вывод офсетных|пластин CTCP','CTCP ofset|plastinalarini|tayyorlash'],
    phones: ['71 250 66 86','99 908 33 55','99 814 07 14'],
    items: [
      ['Цветоделение','Ranglarni ajratish','Для каждого цвета готовим отдельное изображение.','Har bir rang uchun alohida tasvir tayyorlaymiz.'],
      ['Экспонирование','Eksponirlash','Переносим изображение на пластину с помощью УФ-света, без фотоплёнки.','Tasvirni fotoplyonkasiz, ultrabinafsha nur yordamida plastinaga tushiramiz.'],
      ['Проявление','Ochiltirish','Удаляем покрытие на участках, которые не должны принимать краску.','Bo‘yoq tushmasligi kerak bo‘lgan joylardan qoplamani olib tashlaymiz.'],
      ['Готовые формы','Tayyor bosma qoliplari','Для полноцветной печати CMYK выдаём комплект из четырёх пластин.','To‘liq rangli CMYK bosmasi uchun to‘rtta plastinadan iborat to‘plam beramiz.']
    ]
  }
}
const icons = {
  pin: '<path d="M20 10c0 5.6-8 12-8 12S4 15.6 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  phone: '<path d="M6 3H4.6a1.8 1.8 0 0 0-1.8 2c.9 8.5 7.7 15.3 16.2 16.2a1.8 1.8 0 0 0 2-1.8v-3a1.7 1.7 0 0 0-1.3-1.7l-3.5-.9a1.7 1.7 0 0 0-1.6.5l-1.5 1.5a15 15 0 0 1-5-5l1.5-1.5a1.7 1.7 0 0 0 .5-1.6l-.9-3.5A1.7 1.7 0 0 0 7.5 3Z"/>',
  tg: '<path fill="currentColor" stroke="none" d="M21.8 3.8c.8.4.4 2.1.3 2.9l-2.6 13.1c-.3 1.6-1.2 1.7-2.3 1l-6-4.5c-1.1-.8-.6-1.5 0-2.1l6.6-6.4c.4-.4.1-.6-.3-.4L8 13.5c-.7.5-1.5.5-2.3.3l-4-1.3c-1.5-.6-.4-1.4.3-1.7l17.6-7c.9-.3 1.7-.3 2.2 0Z"/>',
  save:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
  share:'<path d="M12 15V2m-5 5 5-5 5 5M7 10H4v11h16V10h-3"/>',
  arrow:'<path d="M5 19 19 5M6 5h13v13"/>',
  plus:'<path d="M5 12h14m-7-7v14"/>',
  layers:'<path d="m2 8 10-5 10 5-10 5ZM2 12l10 5 10-5M2 16l10 5 10-5"/>'
}
const icon = key => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[key]+'</svg>'
const paths = Object.keys(brands)
const key = paths.find(k => brands[k].path === location.pathname.replace(/\/+$/, '')) || 'pb'
const asset = file => '/qr-assets/'+file
const pageLink = k => brands[k].path
const brand = brands[key]
const url = 'https://www.polygraphbusiness.com'+brand.path
const tel = n => '+998'+n.replaceAll(' ','')
let lang = Number(new URLSearchParams(location.search).get('lang') === 'uz')
const t = (ru,uz) => lang ? uz : ru
const root = document.getElementById('root')
const vcard = ['BEGIN:VCARD','VERSION:3.0','FN:'+brand.name,'N:'+brand.name+';;;;','ORG:'+brand.name,
  ...brand.phones.map(n=>'TEL;TYPE=WORK,VOICE:'+tel(n)), 'URL:'+url+'?via=card',
  ...(brand.telegram ? ['NOTE:'+brand.telegram.map((handle,i)=>(i+1)+'. @'+handle).join(' / ')] : []),
  'END:VCARD',''].join('\r\n')
const vcfLink = 'data:text/vcard;charset=utf-8,'+encodeURIComponent(vcard)
function render() {
  const heading = brand.title[lang]
  document.title = brand.name+' — '+heading.replaceAll('|',' ')
  document.querySelector('meta[name=description]').content = document.title+' · '+brand.phones.map(n=>'+998 '+n).join(' · ')
  document.querySelector('meta[name=theme-color]').content = '#ffffff'
  document.documentElement.lang = t('ru','uz')
  document.body.className = key
  const retained = [...root.querySelectorAll('details')].map(d=>d.open)
  root.innerHTML = `
  <header>
    <img class="logo" src="${asset(key+'.svg')}" alt="${brand.name}">
    <nav aria-label="${t('Язык','Til')}">
      ${['RU','UZ'].map((l,i)=>`<button type="button" aria-pressed="${i===lang}" lang="${l.toLowerCase()}">${l}</button>`).join('')}
    </nav>
  </header>
  <main>
    <div class="cover">
      <img fetchpriority="high" src="${asset(key+'.webp')}" alt="">
      <h1>${heading.split('|').map(line=>'<span>'+line+'</span>').join('')}</h1>
    </div>
    <section class="contacts">
      <h2>${key==='pb'?t('Менеджеры','Menejerlar'):t('Контакты','Aloqa')}</h2>
      <div class="numbers">${brand.phones.map((n,i)=>`
        <div class="person">
          <a class="call" href="tel:${tel(n)}" aria-label="${t('Позвонить','Qo‘ng‘iroq qilish')} +998 ${n}">${icon('phone')}<span>+998 ${n}</span>${brand.telegram?'':icon('arrow')}</a>
          ${brand.telegram?`<a class="tg" href="https://t.me/${brand.telegram[i]}" aria-label="Telegram @${brand.telegram[i]}">${icon('tg')}@${brand.telegram[i]}</a>`:''}
        </div>`).join('')}</div>
      <div class="actions">
        <a class="save" href="${vcfLink}" download="${brand.name.replaceAll(' ','-')}.vcf">${icon('save')}${t('Сохранить контакты','Kontaktlarni saqlash')}</a>
        <button type="button" class="share" aria-label="${t('Поделиться','Ulashish')}" title="${t('Поделиться','Ulashish')}">${icon('share')}</button>
      </div>
      <div class="feedback" role="status"></div>
      ${brand.mapUrl ? `<a class="catalog" href="${brand.mapUrl.replaceAll('&','&amp;')}" target="_blank" rel="noopener noreferrer">${icon('pin')}${t('Открыть в Яндекс Картах','Yandex Xaritalarda ochish')}${icon('arrow')}</a>` : ''}
    </section>
    <section class="range">
      <h2>${key==='pb'?t('Материалы','Materiallar'):key==='pps'?t('Услуги','Xizmatlar'):t('Этапы работы','Ish bosqichlari')}</h2>
      ${brand.items.map((item,i)=>`<details ${retained[i]?'open':''}>
        <summary>${i===4?'<span class="stack">'+icon('layers')+'</span>':'<img loading="lazy" alt="" src="'+asset(key+i+'.webp')+'">'}<span>${item[lang]}</span>${icon('plus')}</summary>
        <p>${item[lang+2]}</p>
      </details>`).join('')}
      ${key==='pb'?`<a class="catalog" href="https://www.polygraphbusiness.com/products">${t('Открыть каталог','Katalogni ochish')}${icon('arrow')}</a>`:''}
    </section>
  </main>
  <footer>
   <h2>${t('Группа компаний','Kompaniyalar guruhi')}</h2>
   <div>${paths.filter(k=>k!==key).map(k=>`<a href="${pageLink(k)}?via=group${lang?'&lang=uz':''}"><img src="${asset(k+'.svg')}" alt="${brands[k].name}">${icon('arrow')}</a>`).join('')}</div>
  </footer>`
  root.querySelectorAll('nav button').forEach((button,i)=>button.onclick=()=>{
    if(lang===i) return
    lang=i
    track('language')
    const here = new URL(location.href)
    if(lang) here.searchParams.set('lang','uz')
    else here.searchParams.delete('lang')
    try {history.replaceState(null,'',here)} catch {}
    render()
    root.querySelectorAll('nav button')[i].focus({preventScroll:true})
  })
  root.querySelector('.share').onclick=async()=>{
    const link=url+'?via=share'+(lang?'&lang=uz':'')
    const status=root.querySelector('.feedback')
    if(navigator.share){
      try {await navigator.share({title:brand.name,url:link});return}
      catch(e){if(e.name==='AbortError')return}
    }
    try{
      await navigator.clipboard.writeText(link)
      status.textContent=t('Ссылка скопирована','Havola nusxalandi')
      setTimeout(()=>status.textContent='',3000)
    } catch {
      const input=document.createElement('input')
      input.value=link
      input.readOnly=true
      input.setAttribute('aria-label',t('Ссылка для копирования','Nusxa olish uchun havola'))
      status.replaceChildren(input)
      input.select()
    }
  }
}
const check = new URLSearchParams(location.search).get('qrcheck') === '1'
const enabled = navigator.doNotTrack !== '1' && navigator.globalPrivacyControl !== true
const storageKey = 'pb:qr:repeat'
let visit, visitor, source
function request(kind, target = 0) {
  const data = {
    id: kind === 'open' ? visit : crypto.randomUUID(), visit, brand:key, source,
    kind, target, lang:t('ru','uz'),
    visitor: kind === 'open' || kind === 'optin' ? visitor : undefined
  }
  return fetch('https://polygraphbusinesscrm.app/api/public/qr/'+(check?'check':'event'), {
    method:'POST', mode:'cors', credentials:'omit', referrerPolicy:'no-referrer',
    headers:{'Content-Type':'text/plain;charset=UTF-8'}, keepalive:true, body:JSON.stringify(data)
  })
}
function track(kind, target) {
  if (check || !enabled || !visit) return
  try { request(kind,target).catch(()=>{}) } catch {}
}
function start() {
  if (visit || document.visibilityState !== 'visible' || (!enabled && !check)) return
  const via = new URLSearchParams(location.search).get('via')
  const navigation = performance.getEntriesByType?.('navigation')[0]?.type
  source = navigation === 'reload' || navigation === 'back_forward' ? 'reload'
    : ['group','share','card'].includes(via) ? via
    : document.referrer ? 'external' : 'direct'
  visit = crypto.randomUUID()
  if (check) {
    const status = root.querySelector('.feedback')
    status.textContent = 'Проверяю связь с CRM…'
    request('open').then(response=>{
      status.textContent = response.status===204 ? 'Связь с CRM проверена · тест без записи' : 'Ошибка проверки CRM'
    }).catch(()=>{ status.textContent='CRM недоступна' })
    return
  }
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey))
    if (stored?.until>Date.now() && /^[a-f0-9-]{36}$/.test(stored.id)) visitor=stored.id
    else localStorage.removeItem(storageKey)
  } catch {}
  track('open')
  const label=document.createElement('label')
  label.style.cssText='display:flex;gap:9px;align-items:center;padding:0 var(--pad) 24px;color:#586270;font-size:13px;line-height:1.45'
  const box=document.createElement('input')
  box.type='checkbox'
  box.checked=!!visitor
  box.onchange=()=>{
    try {
      if (box.checked) {
        const id=crypto.randomUUID()
        localStorage.setItem(storageKey,JSON.stringify({id,until:Date.now()+30*86400000}))
        visitor=id
        track('optin')
      } else {
        visitor=undefined
        localStorage.removeItem(storageKey)
      }
    } catch { box.checked=false; visitor=undefined }
  }
  const copy=document.createElement('span')
  const translate=()=>{ copy.textContent=t('Разрешить учитывать повторные визиты в этом браузере в течение 30 дней','Ushbu brauzerda 30 kun davomida takroriy tashriflarni hisoblashga ruxsat berish') }
  translate()
  label.append(box,copy)
  root.after(label)
  root.addEventListener('click', e=>{
    if (e.target.closest('nav button')) translate()
  })
}
render()
root.addEventListener('click', e=>{
  const el=e.target.closest('a,button,summary')
  if (!el) return
  if (el.matches('.call,.tg')) {
    track(el.matches('.tg')?'tg':'call', [...root.querySelectorAll('.person')].indexOf(el.closest('.person'))+1)
  } else if (el.matches('.save')) track('save')
  else if (el.matches('.share')) track('share')
  else if (el.matches('.catalog')) track(brand.mapUrl?'map':'catalog')
  else if (el.matches('summary') && !el.parentElement.open) {
    track('item',[...root.querySelectorAll('summary')].indexOf(el)+1)
  }
},true)
const initTracking=()=>{ try { start() } catch {} }
document.addEventListener('visibilitychange',initTracking)
initTracking()

