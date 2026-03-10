import urllib.request
import re
import json

def get_pexels_images(query):
    url = f"https://www.pexels.com/search/{query.replace(' ', '%20')}/"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        html = urllib.request.urlopen(req).read().decode('utf-8')
        # Pexels embeds images in standard tags, look for pexels.com/photos/ID
        matches = re.findall(r'https://images.pexels.com/photos/(\d+)/pexels-photo-\1\.jpeg', html)
        # Deduplicate
        return list(dict.fromkeys(matches))[:10]
    except Exception as e:
        print(f"Error for {query}: {e}")
        return []

print("Cabin:", get_pexels_images("forest cabin exterior"))
print("Interior:", get_pexels_images("cabin interior bedroom"))
print("Forest:", get_pexels_images("deep dark forest trees"))
