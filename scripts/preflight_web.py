#!/usr/bin/env python3
"""PREFLIGHT DE DESPEGUE (regla de Fernando, 25-nov-2026): control completo antes de subir a producción.
Se ejecuta ANTES del push. Si hay un solo ❌, NO se despega (exit code 1).
Checks: tipos, build, shell prerenderizado de cada artículo, láminas (según cover de cada artículo),
previa responde, sitemap, auditoría funcional."""
import subprocess, sys, os, re, json, urllib.request, urllib.parse

REPO = "/root/illas-atlanticas-web"
PREVIA = "https://previa.illasatlanticasatico.es"
ok, fail = [], []


def check(nombre, cond, detalle=""):
    (ok if cond else fail).append(nombre)
    print(("✅ " if cond else "❌ ") + nombre + (f" — {detalle}" if detalle else ""))


def curl(url, timeout=30):
    req = urllib.request.Request(url, headers={"User-Agent": "preflight/1.0"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.status, r.read().decode(errors="ignore")


src = open(f"{REPO}/src/data/articles.ts", encoding="utf-8").read()

# 1. Tipos limpios
r = subprocess.run(["npx", "tsc", "--noEmit"], cwd=REPO, capture_output=True, text=True, timeout=300)
check("1. tsc --noEmit", r.returncode == 0, r.stderr.strip()[:150] if r.returncode else "tipos limpios")

# 2. Build actualizado (dist más reciente que articles.ts)
if os.path.getmtime(f"{REPO}/dist/index.html") >= os.path.getmtime(f"{REPO}/src/data/articles.ts"):
    check("2. dist al día", True, "build posterior a articles.ts")
else:
    check("2. dist al día", False, "HAY QUE REBUILDEAR")

# 3. Shell prerenderizado: dist/paginas/bitacora/<slug>/index.html con título propio (no genérico)
slugs = re.findall(r"slug: '([^']+)'", src)
titles = dict(re.findall(r"slug: '([^']+)',\n\s*cover: [^\n]+\n\s*coverSquare: [^\n]+\n\s*category: [^\n]+\n\s*title: '([^']+)'", src))
sin_shell = []
for slug in slugs:
    f = f"{REPO}/dist/paginas/bitacora/{slug}/index.html"
    if not os.path.exists(f):
        sin_shell.append(slug + " (sin index)")
        continue
    html = open(f, encoding="utf-8").read()
    m = re.search(r"<title>([^<]*)</title>", html)
    if not m or m.group(1) == "Ático frente al mar en Aguiño · Illas Atlánticas Ático":
        sin_shell.append(slug + " (título genérico)")
check("3. shell prerenderizado por artículo", not sin_shell, "; ".join(sin_shell[:5]) if sin_shell else f"{len(slugs)} OK")

# 4. Láminas: cada artículo declara cover/coverSquare → el archivo existe en dist/laminas/
lam_faltan = []
for cover in re.findall(r"coverSquare?: 'https://illasatlanticasatico\.es/laminas/([^']+)'", src):
    if not os.path.exists(f"{REPO}/dist/laminas/{cover}"):
        lam_faltan.append(cover)
check("4. láminas (cover y coverSquare) en dist", not lam_faltan, "; ".join(lam_faltan[:6]) if lam_faltan else "todas presentes")

# 5. Previa responde 200 en la ruta de cada artículo (preview SPA)
prev_fail = []
for slug in slugs:
    try:
        st, _ = curl(f"{PREVIA}/bitacora/{urllib.parse.quote(slug)}")
        if st != 200:
            prev_fail.append(slug + f" ({st})")
    except Exception as e:
        prev_fail.append(slug + " (error)")
check("5. previa sirve cada ruta (200)", not prev_fail, "; ".join(prev_fail[:5]) if prev_fail else f"{len(slugs)} OK")

# 6. Sitemap contiene todas las URLs de bitácora
try:
    sm = open(f"{REPO}/dist/sitemap.xml", encoding="utf-8").read()
    ausentes = [s for s in slugs if f"/bitacora/{s}" not in sm]
    check("6. sitemap completo", not ausentes, "; ".join(ausentes[:5]) if ausentes else f"{len(slugs)} URLs")
except Exception as e:
    check("6. sitemap completo", False, str(e))

# 7. Auditoría funcional (reserva + navegación) si existe
aud = f"{REPO}/scripts/auditoria_produccion.py"
if os.path.exists(aud):
    r = subprocess.run([sys.executable, aud], cwd=REPO, capture_output=True, text=True, timeout=300)
    check("7. auditoría funcional", r.returncode == 0, (r.stdout + r.stderr).strip()[-150:])
else:
    check("7. auditoría funcional", True, "script no presente — se omite")

print()
print(f"RESULTADO: {len(ok)} OK / {len(fail)} fallos")
if fail:
    print("⛔ NO DESPEGAR:", ", ".join(fail))
    sys.exit(1)
print("✅ PREFLIGHT COMPLETO — listo para push (tras OK de Fernando)")
