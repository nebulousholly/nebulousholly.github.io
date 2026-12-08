"""Coleta um retrato da frota do BRT Rio a partir da API pública de GPS
(https://dados.mobilidade.rio/gps/brt) e grava um resumo em public/data/brt.json.

A API não libera acesso direto pelo navegador (sem cabeçalho CORS), então o site
lê este arquivo. No GitHub, o workflow .github/workflows/brt.yml roda este script
de tempos em tempos e publica o resumo atualizado.

Uso: python scripts/brt_snapshot.py
"""
import gzip
import json
import statistics
import urllib.request
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

API = "https://dados.mobilidade.rio/gps/brt"
SAIDA = Path(__file__).resolve().parent.parent / "public" / "data" / "brt.json"

# Caixa que contém a cidade do Rio: descarta GPS zerado ou fora do município.
LAT_MIN, LAT_MAX = -23.1, -22.7
LON_MIN, LON_MAX = -43.8, -43.1
# Posição com mais de 15 min de atraso não conta como "agora".
MAX_ATRASO_MS = 15 * 60 * 1000


def baixar() -> list[dict]:
    req = urllib.request.Request(API, headers={"User-Agent": "portfolio-brt-snapshot/1.0"})
    with urllib.request.urlopen(req, timeout=60) as resp:
        bruto = resp.read()
    if bruto[:2] == b"\x1f\x8b":  # a API às vezes responde comprimida em gzip
        bruto = gzip.decompress(bruto)
    dados = json.loads(bruto)
    return dados.get("veiculos", dados) if isinstance(dados, dict) else dados


def resumir(veiculos: list[dict]) -> dict:
    agora_ms = int(datetime.now(timezone.utc).timestamp() * 1000)
    validos = []
    for v in veiculos:
        try:
            lat, lon = float(v["latitude"]), float(v["longitude"])
            vel = float(v.get("velocidade") or 0)
            ts = int(v.get("dataHora") or 0)
        except (KeyError, TypeError, ValueError):
            continue
        if not (LAT_MIN <= lat <= LAT_MAX and LON_MIN <= lon <= LON_MAX):
            continue
        if agora_ms - ts > MAX_ATRASO_MS:
            continue
        validos.append({"linha": str(v.get("linha") or "?"), "lat": lat, "lon": lon, "vel": vel})

    em_movimento = [v for v in validos if v["vel"] > 3]
    # Linha "0" ou vazia = veículo sem serviço atribuído (garagem, deslocamento).
    por_linha = Counter(v["linha"] for v in validos if v["linha"] not in ("0", "", "?"))
    linhas = []
    for linha, n in por_linha.most_common():
        vs = [v for v in validos if v["linha"] == linha]
        mov = [v["vel"] for v in vs if v["vel"] > 3]
        linhas.append({
            "linha": linha,
            "veiculos": n,
            "em_movimento": len(mov),
            "velocidade_media_kmh": round(statistics.mean(mov), 1) if mov else 0,
        })
    return {
        "atualizado_em": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "fonte": API,
        "frota": len(validos),
        "em_movimento": len(em_movimento),
        "parados": len(validos) - len(em_movimento),
        "linhas_ativas": len(por_linha),
        "velocidade_media_kmh": round(statistics.mean(v["vel"] for v in em_movimento), 1) if em_movimento else 0,
        "top_linhas": [{"linha": l, "veiculos": n} for l, n in por_linha.most_common(5)],
        "linhas": linhas,
        # Pontos arredondados (≈100 m) para o mapa: [lat, lon, velocidade, linha]
        "pontos": [[round(v["lat"], 3), round(v["lon"], 3), round(v["vel"]), v["linha"]] for v in validos],
    }


def main() -> None:
    resumo = resumir(baixar())
    SAIDA.parent.mkdir(parents=True, exist_ok=True)
    SAIDA.write_text(json.dumps(resumo, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"{resumo['frota']} veículos, {resumo['linhas_ativas']} linhas -> {SAIDA}")


if __name__ == "__main__":
    main()
