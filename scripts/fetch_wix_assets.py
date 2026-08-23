import re
import urllib.request

url = "https://jdavidcm7.wixsite.com/capital/inicio"
req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
html = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", errors="ignore")
imgs = sorted(set(re.findall(r"https://static\.wixstatic\.com/media/[^\s\"'<>]+", html)))
print(f"Found {len(imgs)} images")
for u in imgs:
    print(u)
