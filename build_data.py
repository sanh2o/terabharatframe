#!/usr/bin/env python3
"""YAML records -> site/data.json for the public page."""
import json
import sys
from pathlib import Path
R = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(R / "scripts"))
import tbyaml  # noqa: E402
rd = lambda p: tbyaml.load(p.read_text(encoding="utf-8"))
nodes = [rd(p) for p in sorted((R / "skeleton").glob("*.yaml"))]
edges = rd(R / "links" / "it-appeals.yaml")["edges"]
dom = rd(R / "schema" / "domains.yaml")["domains"]
docs = []
for p in sorted((R / "corpus" / "manifest").glob("*.yaml")):
    d = rd(p); v = d["versions"][-1]
    docs.append({"id": d["id"], "title": d["title"], "type": d["doc_type"], "url": d.get("canonical_url"), "fetched": str(v["fetched_at"])[:10], "bytes": v["bytes"], "sha": v["sha256"], "versions": len(d["versions"])})
out = {"domains": [{"id": k, "name": v["name"], "status": v["status"], "sources": v["sources"]} for k, v in dom.items()],
       "nodes": [{k: n.get(k) for k in ("id", "type", "kind", "name", "aka", "level", "parent", "instance_of", "official_ids", "status", "sources")} for n in nodes],
       "edges": [{("from" if k == "from" else k): e.get(k) for k in ("type", "from", "to", "conditions", "basis", "locator", "power", "status")} for e in edges], "docs": docs}
s = json.dumps(out, ensure_ascii=False, default=str)
(Path(__file__).with_name("site")).mkdir(exist_ok=True)
(Path(__file__).with_name("site") / "data.json").write_text(s, encoding="utf-8")
print(len(nodes), len(edges), len(dom), len(docs))
for d in out["domains"]:
    print(d["name"], "|", [(x["doc"], x["locator"][:90]) for x in d["sources"]])
