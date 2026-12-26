import os; os.makedirs('/tmp/w',exist_ok=True)
from playwright.sync_api import sync_playwright
from PIL import Image
U='http://localhost:8124/'
J=lambda g,s:g.evaluate(s)
with sync_playwright() as pw:
    b=pw.chromium.launch(); o=Image.new('RGB',(1900,1010),'#0a0'); x=0
    g=b.new_page(viewport={'width':1280,'height':760}); er=[]; kb=[0]
    g.on('pageerror',lambda e:er.append(str(e))); g.on('console',lambda m:m.type=='error' and er.append(m.text)); g.on('response',lambda r:(kb.__setitem__(0,kb[0]+int(r.headers.get('content-length',0))),r.status>=400 and er.append(r.url)))
    g.goto(U); g.wait_for_timeout(2500); print('peso inicial KB',kb[0]//1024)
    ab="[...document.querySelectorAll('.hoja')].findIndex(h=>h.classList.contains('abierta'))"
    J(g,"document.querySelector('.hojas').scrollIntoView({block:'center',behavior:'instant'})"); g.wait_for_timeout(400)
    r=[]
    for i in (2,3,0,1):
        bx=g.locator('.hoja').nth(i).bounding_box(); g.mouse.move(bx['x']+bx['width']/2,bx['y']+200); g.wait_for_timeout(900); r.append(J(g,ab))
    print('servicios ratón',r); g.screenshot(path='/tmp/w/x.png'); o.paste(Image.open('/tmp/w/x.png').convert('RGB').resize((760,451)),(0,0))
    g.mouse.move(5,5); g.locator('.hoja button').nth(3).focus(); g.wait_for_timeout(700); print('teclado',J(g,ab))
    J(g,"scrollTo({top:0,behavior:'instant'})"); g.wait_for_timeout(500); g.click('#pausa'); a=J(g,"[...document.querySelectorAll('.toma')].findIndex(t=>t.classList.contains('ve'))"); g.wait_for_timeout(6500); print('pausa',a==J(g,"[...document.querySelectorAll('.toma')].findIndex(t=>t.classList.contains('ve'))"),J(g,"document.querySelector('#pausa').getAttribute('aria-label')")); g.click('#pausa')
    for a in ('#servicios','#mochilas','#eventos','#equipo','#contacto'): g.click(f'.cab a[href="{a}"]'); g.wait_for_timeout(1500); print(a,round(J(g,f"document.querySelector('{a}').getBoundingClientRect().top")),end=' ')
    fps="""()=>new Promise(f=>{scrollTo({top:0,behavior:'instant'});let t=performance.now(),d=[],y=0,H=document.documentElement.scrollHeight-innerHeight;(function p(n){d.push(n-t);t=n;y+=30;scrollTo({top:y,behavior:'instant'});y<H?requestAnimationFrame(p):(d.sort((a,b)=>a-b),f('mediana '+d[d.length>>1].toFixed(1)+' p99 '+d[Math.floor(d.length*.99)].toFixed(1)))})(t)})"""
    print('\nfluidez',J(g,fps)); print('errores',er)
    for w,h in ((320,640),(360,740),(430,930),(768,1024),(820,1180),(1024,768),(1280,600),(1920,1080)):
        g.set_viewport_size({'width':w,'height':h}); g.goto(U); g.wait_for_timeout(1400)
        J(g,"document.querySelectorAll('img').forEach(i=>i.loading='eager')")
        print(w,J(g,"document.documentElement.scrollWidth-innerWidth"),J(g,"""[...document.querySelectorAll('h1 .l>span,h2 .l>span,.frase span,.vias b,.boton,.hoja h3,.mensaje')].filter(e=>{const r=e.getBoundingClientRect(),p=e.closest('.l');return (r.right>innerWidth+1&&!(innerWidth<761&&e.closest('.hoja')))||(p&&e.offsetHeight>parseFloat(getComputedStyle(e).fontSize)*1.4)||e.matches('.mensaje')&&r.top<60}).map(e=>e.className+e.textContent.slice(0,20)).join('|')"""))
        if w in (320,820,1920): g.screenshot(path='/tmp/w/x.png'); m=Image.open('/tmp/w/x.png').convert('RGB'); m.thumbnail((620,520)); o.paste(m,(x,460)); x+=m.width+8
    m=b.new_context(viewport={'width':390,'height':780},device_scale_factor=2,is_mobile=True,has_touch=True).new_page(); m.goto(U); m.wait_for_timeout(12000); m.screenshot(path='/tmp/w/x.png'); o.paste(Image.open('/tmp/w/x.png').convert('RGB').resize((270,540)),(x,460)); x+=278
    m.tap('#abre'); m.wait_for_timeout(400); m.keyboard.press('Escape'); m.wait_for_timeout(200); c=J(m,"document.querySelector('#menu').hidden"); m.tap('#abre'); m.tap('#menu a[href="#mochilas"]'); m.wait_for_timeout(1500); print('menú móvil',c,J(m,"[document.querySelector('#menu').hidden,Math.round(document.querySelector('#mochilas').getBoundingClientRect().top)]"),'fluidez',J(m,fps))
    for n,k in (('reducido',{'reduced_motion':'reduce'}),('sinjs',{'java_script_enabled':False})):
        q=b.new_context(viewport={'width':1280,'height':760},**k).new_page(); q.goto(U); q.wait_for_timeout(800); q.screenshot(path='/tmp/w/x.png',full_page=True); m=Image.open('/tmp/w/x.png').convert('RGB'); print(n,m.size); m.thumbnail((400,1000)); o.paste(m,(1000+(400 if n=='sinjs' else 0),0))
    o.save('/tmp/w/fin.png')
