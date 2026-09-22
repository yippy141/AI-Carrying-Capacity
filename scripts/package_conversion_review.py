#!/usr/bin/env python3
"""Package allowlisted local review artifacts; never network, push or publish."""
from pathlib import Path
import argparse,hashlib,json,subprocess,zipfile
ROOT=Path(__file__).resolve().parents[1]
ROOTS=['scripts/conversion','scripts/run_conversion.py','scripts/run_conversion_v2.py','scripts/package_conversion_review.py','scripts/build_reader.ts','scripts/check_reader_publication.ts','scripts/reader_publication.test.ts','docs/CONVERSION_MODEL.md','docs/CONVERSION_MODEL_V2.md','docs/PROJECT_STATE.md','docs/DECISIONS.md','docs/TASKS.md','reports/conversion-v1','reports/conversion-v2','research/strategic-futures/conversion-v1','research/strategic-futures/conversion-v2','public/reader/conversion-v1','public/reader/conversion-v2','components/conversion','components/layout','lib/conversion','lib/conversionV2.test.ts','lib/buildPolicy.ts','app/model','app/api/conversion','app/page.tsx','app/layout.tsx','app/globals.css','tests/conversion.spec.ts','tests/conversion-v2.spec.ts','playwright.conversion.config.ts','playwright.conversion-v2.config.ts','package.json','package-lock.json','next.config.ts','PRODUCT.md','DESIGN.md']
SUFFIXES={'.py','.ts','.tsx','.json','.md','.css','.png','.pdf'}
def main():
 p=argparse.ArgumentParser();p.add_argument('--output',default='reports/conversion-v2/review/ai-conversion-model-revised-2026-09-22.zip');a=p.parse_args()
 files=[]
 for name in ROOTS:
  path=ROOT/name
  for f in path.rglob('*') if path.is_dir() else [path]:
   if f.is_file() and f.suffix in SUFFIXES and not any(s in f.parts for s in ('node_modules','__pycache__','.git','.next')):files.append(f)
 files=sorted(set(files));refs={}
 for name in ['HEAD','main','product/full-v1','release/first-reader-edition']:
  proc=subprocess.run(['git','rev-parse','--verify',name],cwd=ROOT,capture_output=True,text=True)
  if proc.returncode==0:refs[name]=proc.stdout.strip()
 manifest=dict(bundle='AI Conversion Model revised review, 2026-09-22',refs=refs,
  verified_remote=dict(date='2026-09-22',main='5dcf523e250b1989a92c034d8f4e40706df94051',pr43='b6177e5c3a91f931f43b85381eddae67f5723339',pr_state='OPEN DRAFT; no write'),
  working_tree=subprocess.check_output(['git','status','--porcelain'],cwd=ROOT,text=True),
  files=[dict(path=str(f.relative_to(ROOT)),sha256=hashlib.sha256(f.read_bytes()).hexdigest(),bytes=f.stat().st_size) for f in files])
 dest=Path(a.output);dest=dest if dest.is_absolute() else ROOT/dest;dest.parent.mkdir(parents=True,exist_ok=True)
 with zipfile.ZipFile(dest,'w',zipfile.ZIP_DEFLATED) as z:
  for f in files:z.write(f,str(f.relative_to(ROOT)))
  z.writestr('REVIEW_MANIFEST.json',json.dumps(manifest,indent=2)+'\n')
  z.writestr('START_HERE.md','''# AI Conversion Model local review bundle

Start with reports/conversion-v2/PM_REPORT.md, RESULTS.md and AUTHOR_GUIDE.md.
The complete numerical core runs from an extracted copy with Python3 standard
library, no API keys or paid service:

    python3 scripts/run_conversion.py --check
    python3 scripts/run_conversion_v2.py --check
    python3 -m unittest scripts.conversion.test_engine scripts.conversion.test_extension
    python3 scripts/run_conversion_v2.py --reproduce public/reader/conversion-v2/reference.json

The full frontend runs in the existing local checkout with its inherited app,
source registers and installed Node dependencies; this is a core review bundle,
not a redistributed node_modules or full third-party research archive. It includes
the actual changed UI/API code, all model inputs/outputs, screenshots, print,
example comparison export, provenance, tests and source locators. Check every
file against REVIEW_MANIFEST.json. The input and output numbers are provisional
scenarios except the explicitly scoped source observations. No publication or
author approval is supplied by this bundle. No push/merge required.
''')
 print(json.dumps(dict(path=str(dest),sha256=hashlib.sha256(dest.read_bytes()).hexdigest(),files=len(files),bytes=dest.stat().st_size)))
if __name__=='__main__':main()
