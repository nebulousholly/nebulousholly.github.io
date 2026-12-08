"""Extrai do GTFS oficial do Rio (SMTR/Data.Rio) as linhas de BRT, com traçado e
estações de cada sentido, e grava public/data/brt_linhas.json para o app LiveBus.

Uso: python scripts/gtfs_brt.py caminho/para/gtfs_rio.zip

O GTFS pode ser baixado em https://www.data.rio (feed da SMTR). As rotas de BRT
têm route_type 702.
"""
import csv
import io
import json
import sys
import zipfile
from collections import defaultdict
from pathlib import Path

SAIDA = Path(__file__).resolve().parent.parent / "public" / "data" / "brt_linhas.json"
TOLERANCIA = 0.00007  # ~7 m: simplificação do traçado


def abrir_csv(z, nome):
    bruto = z.read(nome)
    for cod in ("utf-8-sig", "cp1252"):
        try:
            texto = bruto.decode(cod)
            break
        except UnicodeDecodeError:
            continue
    return csv.DictReader(io.StringIO(texto))


def simplificar(pts, tol):
    """Douglas-Peucker iterativo."""
    if len(pts) < 3:
        return pts
    manter = [False] * len(pts)
    manter[0] = manter[-1] = True
    pilha = [(0, len(pts) - 1)]
    while pilha:
        a, b = pilha.pop()
        (ya, xa), (yb, xb) = pts[a], pts[b]
        dx, dy = xb - xa, yb - ya
        norma = (dx * dx + dy * dy) ** 0.5 or 1e-12
        maior, idx = 0.0, None
        for i in range(a + 1, b):
            y, x = pts[i]
            d = abs(dy * (x - xa) - dx * (y - ya)) / norma
            if d > maior:
                maior, idx = d, i
        if idx is not None and maior > tol:
            manter[idx] = True
            pilha += [(a, idx), (idx, b)]
    return [p for p, k in zip(pts, manter) if k]


def main(caminho_zip):
    z = zipfile.ZipFile(caminho_zip)
    rotas = {r["route_id"]: r for r in abrir_csv(z, "routes.txt") if r["route_type"] == "702"}

    # Uma viagem representativa por (rota, sentido, traçado): a primeira encontrada.
    viagens = {}
    for t in abrir_csv(z, "trips.txt"):
        if t["route_id"] in rotas:
            chave = (t["route_id"], t["direction_id"], t["shape_id"])
            viagens.setdefault(chave, t)
    shapes_usados = {k[2] for k in viagens}
    trips_usadas = {t["trip_id"]: k for k, t in viagens.items()}

    shapes = defaultdict(list)
    for s in abrir_csv(z, "shapes.txt"):
        if s["shape_id"] in shapes_usados:
            shapes[s["shape_id"]].append((int(s["shape_pt_sequence"]), float(s["shape_pt_lat"]), float(s["shape_pt_lon"])))

    paradas_viagem = defaultdict(list)
    for st in abrir_csv(z, "stop_times.txt"):
        if st["trip_id"] in trips_usadas:
            paradas_viagem[st["trip_id"]].append((int(st["stop_sequence"]), st["stop_id"]))

    stops = {s["stop_id"]: s for s in abrir_csv(z, "stops.txt")}

    linhas = {}
    for (route_id, sentido, shape_id), trip in viagens.items():
        r = rotas[route_id]
        pts = [(la, lo) for _, la, lo in sorted(shapes[shape_id])]
        pts = [(round(la, 5), round(lo, 5)) for la, lo in simplificar(pts, TOLERANCIA)]
        paradas = []
        for _, sid in sorted(paradas_viagem[trip["trip_id"]]):
            s = stops.get(sid)
            if s:
                paradas.append({"nome": s["stop_name"].strip(), "lat": round(float(s["stop_lat"]), 5), "lon": round(float(s["stop_lon"]), 5)})
        linha = linhas.setdefault(r["route_short_name"], {
            "linha": r["route_short_name"],
            "nome": r["route_long_name"].strip(),
            "cor": "#" + (r["route_color"] or "4A86E8"),
            "sentidos": [],
        })
        # Guarda o traçado mais completo de cada sentido.
        existente = next((s for s in linha["sentidos"] if s["direcao"] == sentido), None)
        novo = {"direcao": sentido, "destino": trip["trip_headsign"].strip(), "tracado": pts, "paradas": paradas}
        if existente is None:
            linha["sentidos"].append(novo)
        elif len(paradas) > len(existente["paradas"]):
            linha["sentidos"][linha["sentidos"].index(existente)] = novo

    saida = sorted(linhas.values(), key=lambda l: (len(l["linha"]), l["linha"]))
    SAIDA.parent.mkdir(parents=True, exist_ok=True)
    SAIDA.write_text(json.dumps(saida, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    pontos = sum(len(s["tracado"]) for l in saida for s in l["sentidos"])
    print(f"{len(saida)} linhas, {pontos} pontos de traçado -> {SAIDA} ({SAIDA.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main(sys.argv[1])
