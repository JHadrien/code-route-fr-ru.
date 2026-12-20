"""Collect licensed Wikimedia candidates, not approved question material.

The endpoint is read-only. Requests are serial and the script stops at rate
limits; resuming later skips categories already retrieved. Human review must
inspect pixels and the source page before an asset is assigned to a question.
"""
import argparse,json,re,time
from pathlib import Path
from urllib.parse import quote,urlencode
from urllib.request import Request,urlopen
from urllib.error import HTTPError

parser=argparse.ArgumentParser()
parser.add_argument('destination',type=Path)
parser.add_argument('--per-category',type=int,default=30,choices=range(5,51))
parser.add_argument('--max-new',type=int,default=6)
args=parser.parse_args()
table={
 'Roundabouts in France':'circulation',
 'Pedestrian crossings in France':'circulation et autres usagers',
 'Traffic lights in France':'circulation',
 'Level crossings in France':'circulation',
 'Road signs in France':'circulation',
 'Bicycle lanes in France':'autres usagers',
 'Traffic jams':'conducteur et circulation',
 'Car interiors':'conducteur et installation',
 'Automobile dashboards':'conducteur et mécanique',
 'Road tunnels in France':'route',
 'Snow-covered roads':'route et météo',
 'Road works':'route et travaux',
 'Disabled parking spaces in France':'notions diverses',
 'Warning triangles':'premiers secours et signalement',
 'Automated external defibrillators':'premiers secours',
 'Cardiopulmonary resuscitation training':'premiers secours',
 'Tire pressure gauges':'mécanique',
 'Motor vehicle tires':'mécanique',
 'Child safety seats':'sécurité des passagers',
 'Seat belts':'sécurité des passagers',
 'Charging stations for electric vehicles in France':'environnement',
 'Carpooling in France':'environnement',
}
dirty=lambda s:' '.join(re.sub('<[^>]+>',' ',s or '').split())
p=args.destination; old=json.loads(p.read_text()) if p.exists() else {}
fetched=0
for category,group in table.items():
 if category in old or fetched>=args.max_new:continue
 query=urlencode({'action':'query','generator':'categorymembers','gcmtitle':'Category:'+category,'gcmtype':'file','gcmlimit':args.per_category,'prop':'imageinfo','iiprop':'url|extmetadata|mime|size|sha1','iiurlwidth':800,'formatversion':2,'format':'json'})
 try:
  with urlopen(Request('https://commons.wikimedia.org/w/api.php?'+query,headers={'User-Agent':'FR-RU road learning: attribution and licence discovery'}),timeout=15) as response:data=json.load(response)
 except HTTPError as exc:
  print(category,'HTTP',exc.code,'Retry-After',exc.headers.get('Retry-After','not provided'),flush=True)
  if exc.code in [403,429,503]: break
  continue
 records=[]
 for x in data.get('query',{}).get('pages',[]):
  if not x.get('imageinfo'):continue
  info=x['imageinfo'][0]
  if info['mime'] not in {'image/jpeg','image/webp','image/png'} or info['width']<400:continue
  meta=info.get('extmetadata',{})
  field=lambda k:dirty(meta.get(k,{}).get('value',''))
  lic=field('LicenseShortName');url=field('LicenseUrl');author=field('Artist')
  if not lic.startswith(('CC BY','CC0')) or not url or not author:continue
  if len(author)>350: continue
  records.append(dict(id=x.get('pageid'),sha1=info.get('sha1'),title=x['title'],source=info['descriptionurl'],photo=info.get('thumburl',info['url']),original=info['url'],licence=lic,licenceUrl=url,author=author,group=group,editorialStatus='to_review'))
 old[category]=records
 p.parent.mkdir(parents=True,exist_ok=True);p.write_text(json.dumps(old,ensure_ascii=False,indent=2))
 fetched+=1;print(category,len(records),flush=True);time.sleep(2)
print('Candidates:',len({x['sha1'] for rows in old.values() for x in rows if x.get('sha1')}))
