"""Test w Chrome (rozmiar telefonu) na symulowanych kursach. Wymaga playwright. Uruchom: python3 tests/przegladarka.py"""
import json,math,os,time,datetime as D,tempfile,functools,threading,http.server
from urllib.parse import urlparse,parse_qs
from playwright.sync_api import sync_playwright
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'); SHOT=os.environ.get('SHOTS')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=ROOT)); threading.Thread(target=srv.serve_forever,daemon=True).start()
URL=f'http://127.0.0.1:{srv.server_port}/index.html'; KEY='0123456789abcdef'*2
TDQ=[]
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
    if r.request.method=='GET': TDQ.append((r.request.url,r.request.headers.get('authorization','')))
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
    OLD=json.dumps({"start":10000,"bal":10012.5,"id":3,"w":2,"pos":[{"id":2,"p":"BTC/USDT","side":1,"m":100,"lev":2,"e":49000,"px":49000,"sl":0,"tp":52000,"t":1798440000000,"chk":1798440000000,"v":2}],"hist":[{"p":"EUR/USD","side":-1,"lev":5,"m":50,"r":12.5,"why":"take profit","t":1.79e12}]})
    V1=json.dumps({"start":10000,"bal":9000,"id":1,"pos":[],"hist":[]}); LS='JSON.stringify(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)]))'
    g.goto(URL); g.evaluate('([d,v,k])=>{localStorage.clear();localStorage.setItem("rynek_demo",d);localStorage.setItem("rynek_demo_kopia_v1",v);localStorage.setItem("td_key",k)}',[OLD,V1,KEY]); g.reload(); g.wait_for_timeout(1200)
    data=json.dumps([["rynek_demo",OLD],["rynek_demo_kopia_v1",V1]])
    same=lambda:json.loads(g.evaluate(LS))==json.loads(data)
    ok('start: analiza BTC działa','BTC/USDT' in T('price')); ok('wykres narysowany',g.evaluate('(()=>{const c=document.getElementById("chart");return c.getContext("2d").getImageData(0,0,c.width,c.height).data.some(x=>x)})()'))
    ok('stary klucz usunięty, dane demo nietknięte',same()); ok('trzy zakładki',g.eval_on_selector_all('nav button','b=>b.map(x=>x.textContent).join()')=='Analiza,Prognoza,Ustawienia')
    ok('brak elementów handlowych',not g.evaluate('/saldo|lota|dźwigni|Kup$|Sprzedaj$|stop loss|take profit|wkład/im.test(document.querySelector("main").innerText)'))
    if SHOT: g.screenshot(path=SHOT+'/A.png',full_page=True)
    a=T('price'); AMP['v']=.0002; g.evaluate('last.price=1'); g.wait_for_timeout(5600); ok('kurs krypto odświeża się sam','49' in T('price') or '48' in T('price'),T('price'))
    g.click('#scan'); g.wait_for_timeout(900); ok('skan krypto działa',T('scanT').count('/USDT')==8)
    g.select_option('#pair','EUR/USD'); g.wait_for_timeout(400); ok('bez klucza Forex prosi o klucz','klucz' in T('warn') or 'EUR/USD' in T('price'))
    g.reload(); g.wait_for_timeout(700); g.select_option('#pair','EUR/USD'); g.wait_for_timeout(400); ok('po odświeżeniu klucza nie ma','klucz' in T('warn')); ok('przycisk skanu zmienia nazwę',T('scan')=='Skanuj Forex')
    tab('U'); g.fill('#key',KEY); g.click('#save'); g.wait_for_timeout(300)
    if SHOT: g.screenshot(path=SHOT+'/U.png',full_page=True)
    tab('A'); g.wait_for_timeout(700); ok('Forex działa z kluczem','EUR/USD' in T('price'),T('warn'))
    ok('klucz nie jest nigdzie zapisany',KEY not in g.evaluate('(async()=>JSON.stringify(localStorage)+JSON.stringify(sessionStorage)+document.cookie+location.href+JSON.stringify(await indexedDB.databases())+JSON.stringify(self.caches?await caches.keys():[])+document.documentElement.outerHTML)()')); ok('klucza nie ma w konsoli',not any(KEY in x for x in logs)); ok('klucz w nagłówku, nie w adresie',len(TDQ)>0 and all(KEY not in u and 'apikey' not in u.lower() for u,_ in TDQ) and any(h=='apikey '+KEY for _,h in TDQ),TDQ[:1] and TDQ[0][0])
    g.click('#scan'); g.wait_for_timeout(1200); ok('skan Forex działa',T('scanT').count('/')>=5,T('scanT'))
    g.select_option('#pair','BTC/USDT'); tab('P'); g.wait_for_timeout(3000); ok('Prognoza działa','Nauka i test na' in T('fnote'),T('fp'))
    if SHOT: g.screenshot(path=SHOT+'/P.png',full_page=True)
    ok('obcy adres zablokowany przez CSP',g.evaluate('fetch("https://example.com/").then(()=>false,()=>true)')); err=[e for e in err if 'example.com' not in e]
    ok('nic nie wystaje poza ekran',g.evaluate('document.documentElement.scrollWidth')==390); ok('brak błędów JavaScript',not err,err); ok('po całym teście dane demo co do znaku te same',same())
    tab('U'); g.click('a[href="kopia.html"]'); g.wait_for_timeout(300); t=g.inner_text('body'); ok('kopia.html pokazuje saldo, pozycję, historię i starsze kopie','10 012,50 USD' in t.replace('\xa0',' ') and 'Kupno BTC/USDT' in t and 'Sprzedaż EUR/USD' in t and 'Starsze kopie' in t,t)
    with g.expect_download() as d: g.click('#d')
    f2=os.path.join(tempfile.mkdtemp(),'k.json'); d.value.save_as(f2); g.set_input_files('#f',f2); g.wait_for_timeout(200); ok('pełna kopia pobrana i identyczna','✓ Pełna kopia' in T('m'),T('m')); j=json.load(open(f2,encoding='utf8')); ok('w pliku są wszystkie zapisy, bez klucza',j['archiwum']=={'rynek_demo':OLD,'rynek_demo_kopia_v1':V1} and KEY not in json.dumps(j))
    if SHOT: g.screenshot(path=SHOT+'/K.png',full_page=True)
    ok('kopia.html niczego nie zmieniła',same())
    print(n,'sprawdzeń, wszystkie zaliczone')
