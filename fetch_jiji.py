import json
import ssl
import urllib.request

try:
    import certifi
    ssl_ctx = ssl.create_default_context(cafile=certifi.where())
except ImportError:
    ssl_ctx = ssl.create_default_context()

CATEGORIES = {
    "solar_inverters": "https://jiji.ng/api_web/v1/listing?query=solar+inverter&page=1",
    "solar_batteries": "https://jiji.ng/api_web/v1/listing?query=lithium+battery+solar&page=1",
    "solar_panels": "https://jiji.ng/api_web/v1/listing?query=solar+panel&page=1",
    "gen_small": "https://jiji.ng/api_web/v1/listing?query=15kva+generator&page=1",
    "gen_medium": "https://jiji.ng/api_web/v1/listing?query=100kva+perkins+generator&page=1",
    "gen_big": "https://jiji.ng/api_web/v1/listing?query=350kva+perkins+generator&page=1",
}

headers = {
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
    "Accept": "application/json",
}

results = {}

for key, url in CATEGORIES.items():
    print(f"Fetching {key}...")
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=15, context=ssl_ctx) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            items = data.get("adverts_list", {}).get("adverts", [])
            cleaned = []
            for item in items[:15]:
                img = item.get("image_obj", {}).get("url") or ""
                price_obj = item.get("price_obj", {})
                cleaned.append({
                    "id": str(item.get("id")),
                    "name": item.get("title"),
                    "price": price_obj.get("value", 0),
                    "location": item.get("region_name", "Lagos"),
                    "image": img,
                    "description": item.get("short_description", ""),
                    "url": "https://jiji.ng" + item.get("url", ""),
                })
            results[key] = cleaned
            print(f"  -> Got {len(cleaned)} items")
    except Exception as e:
        print(f"  -> Error on {key}: {e}")
        results[key] = []

with open("fetched_catalog.json", "w") as f:
    json.dump(results, f, indent=2)

print("Done! Saved to fetched_catalog.json")
