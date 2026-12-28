"""Test w Chrome (rozmiar telefonu) na symulowanych kursach. Wymaga playwright. Uruchom: python3 tests/przegladarka.py"""
import json,math,os,time,datetime as D,tempfile,functools,threading,http.server
from urllib.parse import urlparse,parse_qs
from playwright.sync_api import sync_playwright
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'); SHOT=os.environ.get('SHOTS')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=ROOT)); threading.Thread(target=srv.serve_forever,daemon=True).start()
URL=f'http://127.0.0.1:{srv.server_port}/index.html'; KEY='0123456789abcdef'*2
IV={'1m':60,'15m':900,'1h':3600,'4h':14400,'1d':86400,'1min':60,'15min':900,'1day':86400}; H={"access-control-allow-origin":"*"}
AMP={'v':.0001}
def price(s,t):
    b={'BTCUSDT':49000,'USDJPY':150,'GBPUSD':1.3}.get(s,1.07 if s.endswith('USD') else 10)
    return b*(1+(AMP['v'] if not s.endswith('USDT') else .004)*(math.sin(t/3000)+.4*math.sin(t/90000)+t%86400/86400))
def rows(s,iv,st,n):
    ms=IV[iv];now=time.time();e=int(now)//ms*ms;t=int(st) if st else e-(n-1)*ms;t=-(-t//ms)*ms;o=[]
    while t<=e and len(o)<n:
        a,c=price(s,t),price(s,min(t+ms,now));o.append((t,a,max(a,c)*1.00001,min(a,c)*.99999,c));t+=ms
    return o
def bn(r):
    u=urlparse(r.request.url);q={k:v[0] for k,v in parse_qs(u.query).items()}
    j=[[a*1000,*map(str,x)] for a,*x in rows(q['symbol'],q['interval'],int(q.get('startTime',0))/1000,int(q['limit']))] if 'klines' in u.path else [{"symbol":s,"price":str(price(s,time.time()))} for s in json.loads(q['symbols'])]
    r.fulfill(json=j,headers=H)
def td(r):
    q={k:v[0] for k,v in parse_qs(urlparse(r.request.url).query).items()};f=lambda x:D.datetime.fromisoformat(x+'+00:00').timestamp()
    v=[dict(zip(('datetime','open','high','low','close'),(D.datetime.fromtimestamp(a,D.timezone.utc).strftime('%Y-%m-%d %H:%M:%S'),*map(str,x)))) for a,*x in rows(q['symbol'].replace('/',''),q['interval'],f(q['start_date']) if 'start_date' in q else 0,int(q['outputsize']))]
    r.fulfill(json={"values":v,"status":"ok"},headers=H)
n=0
def ok(name,c,info=''):
    global n; n+=1; print('✔' if c else '✖',name,info if not c else ''); assert c,name
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME') or ('/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None))
    cx=b.new_context(viewport={'width':390,'height':844},accept_downloads=True); g=cx.new_page(); err=[]; logs=[]; g.on('console',lambda m:logs.append(m.text))
    g.on('pageerror',lambda e:err.append(str(e))); g.on('console',lambda m:err.append(m.text) if m.type=='error' and 'favicon' not in m.text+str(m.location) else None); g.on('dialog',lambda d:d.accept())
    cx.route('**/*binance*/**',bn); cx.route('**/api.twelvedata.com/**',td)
    T=lambda i:g.inner_text('#'+i); tab=lambda x:g.click(f'[data-tab={x}]')
    old={"start":10000,"bal":10012.5,"id":3,"pos":[{"id":2,"p":"BTC/USDT","side":1,"m":100,"lev":2,"e":49000,"px":49000,"sl":0,"tp":0,"t":int(time.time()*1000)-36e5,"chk":int(time.time()*1000)}],"hist":[{"p":"EUR/USD","side":-1,"lev":5,"m":50,"r":12.5,"why":"take profit","t":1.79e12}]}
    g.goto(URL); g.evaluate('([d,k])=>{localStorage.clear();localStorage.setItem("rynek_demo",JSON.stringify(d));localStorage.setItem("td_key",k)}',[old,KEY]); g.reload(); g.wait_for_timeout(1200)
    ok('start: analiza BTC działa','BTC/USDT' in T('price')); ok('wykres narysowany',g.evaluate('(()=>{const c=document.getElementById("chart");return c.getContext("2d").getImageData(0,0,c.width,c.height).data.some(x=>x)})()'))
    ok('stary klucz usunięty z localStorage',KEY not in g.evaluate('JSON.stringify(localStorage)'))
    ok('wkład wyliczony, limit widoczny','0,55 USD' in T('risk') and float(g.input_value('#stake'))>0,T('risk'))
    if SHOT: g.screenshot(path=SHOT+'/A.png',full_page=True)
    g.click('#buy'); g.wait_for_timeout(500); ok('zakup krypto z wyliczoną wielkością','Kupiono BTC/USDT' in T('omsg'),T('omsg'))
    tab('D'); ok('stara pozycja i historia zachowane',T('poss').count('Zamknij pozycję')==2 and 'EUR/USD' in T('hist')); ok('ryzyko widoczne w pozycji','Planowana strata przy stop lossie' in T('poss'))
    if SHOT: g.screenshot(path=SHOT+'/D.png',full_page=True)
    tab('U')
    with g.expect_download() as d: g.click('#exp')
    f=os.path.join(tempfile.mkdtemp(),d.value.suggested_filename); d.value.save_as(f); txt=open(f,encoding='utf8').read(); j=json.loads(txt)
    ok('plik kopii pobrany, bez klucza',len(j['konto']['hist'])==1 and len(j['konto']['pos'])==2 and KEY not in txt)
    ok('potwierdzenie kopii sprzed aktualizacji','✓ Kopia sprzed aktualizacji' in T('bold'),T('bold'))
    if SHOT: g.screenshot(path=SHOT+'/U.png',full_page=True)
    g.click('#reset'); tab('D'); ok('reset czyści konto','Brak. Otwórz' in T('poss')); tab('U'); g.set_input_files('#impf',f); g.wait_for_timeout(300); tab('D'); ok('kopia wczytana z powrotem',T('poss').count('Zamknij pozycję')==2 and 'EUR/USD' in T('hist'))
    g.click('#poss .pos:last-child button'); g.wait_for_timeout(600); ok('ręczne zamknięcie działa','zamknięta ręcznie' in T('hist'),T('dmsg'))
    tab('A'); g.select_option('#pair','EUR/USD'); g.wait_for_timeout(500); g.reload(); g.wait_for_timeout(600); g.select_option('#pair','EUR/USD'); g.wait_for_timeout(400); ok('po odświeżeniu Forex prosi o klucz','klucz' in T('warn'))
    tab('U'); g.fill('#key',KEY); g.click('#save'); tab('A'); g.wait_for_timeout(700); ok('Forex działa z kluczem','EUR/USD' in T('price'),T('warn')); ok('klucz nie jest zapisany: localStorage, sessionStorage, cookies, IndexedDB, Cache, adres',KEY not in g.evaluate('(async()=>JSON.stringify(localStorage)+JSON.stringify(sessionStorage)+document.cookie+location.href+JSON.stringify(await indexedDB.databases())+JSON.stringify(self.caches?await caches.keys():[])+document.documentElement.outerHTML)()'))
    ok('klucza nie ma w konsoli',not any(KEY in x for x in logs))
    g.evaluate('last.atr=.0013;last.s=4;risk()'); ok('za duże ryzyko: blokuje tylko transakcję demo, nie sygnał','zablokowana' in T('risk') and 'ablokowan' not in T('sig') and g.is_disabled('#buy') and g.is_disabled('#sell'),T('sig'))
    if SHOT: g.screenshot(path=SHOT+'/B.png',full_page=True)
    g.evaluate('last.atr=.0004;last.s=4;risk()'); g.select_option('#sl','1'); ok('mały stop loss: 0,01 lota dozwolone','0,01 lota' in T('risk') and not g.is_disabled('#buy'),T('risk'))
    g.click('#scan'); g.wait_for_timeout(1200); ok('skan Forex działa',T('scanT').count('/')>=5,T('scanT'))
    g.select_option('#pair','BTC/USDT'); tab('P'); g.wait_for_timeout(3000); ok('Prognoza działa','Nauka i test na' in T('fnote'),T('fp'))
    ok('zewnętrzny adres zablokowany przez CSP',g.evaluate('fetch("https://example.com/").then(()=>false,()=>true)')); err=[e for e in err if 'example.com' not in e]
    ok('nic nie wystaje poza ekran',g.evaluate('document.documentElement.scrollWidth')==390); ok('brak błędów JavaScript',not err,err)
    k=cx.new_page(); k.goto(URL.replace('index.html','kopia.html')); before=k.evaluate('JSON.stringify(localStorage)')
    with k.expect_download() as d: k.click('#d')
    f2=os.path.join(tempfile.mkdtemp(),'k.json'); d.value.save_as(f2); k.set_input_files('#f',f2); k.wait_for_timeout(200); ok('kopia.html: plik pobrany i sprawdzony','✓ Plik jest poprawny' in k.inner_text('#m'),k.inner_text('#m'))
    ok('kopia.html niczego nie zmienia',before==k.evaluate('JSON.stringify(localStorage)')); g.set_input_files('#impf',f2); g.wait_for_timeout(200); ok('program wczytuje plik z kopia.html','Kopia wczytana' in g.evaluate('document.getElementById("bmsg").textContent'))
    if SHOT: k.screenshot(path=SHOT+'/K.png')
    print(n,'sprawdzeń, wszystkie zaliczone')
