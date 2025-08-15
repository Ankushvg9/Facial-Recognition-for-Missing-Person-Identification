import requests

def getlocation():
    try:
        ip_request = requests.get("https://get.geojs.io/v1/ip.json", timeout=5)
        ip_request.raise_for_status()
        ipAdd = ip_request.json().get("ip", None)

        if not ipAdd:
            return {}

        url = f"https://get.geojs.io/v1/ip/geo/{ipAdd}.json"
        geo_request = requests.get(url, timeout=5)
        geo_request.raise_for_status()
        geo_data = geo_request.json()

        # Provide default values if keys are missing
        return {
            "city": geo_data.get("city", "Unknown"),
            "region": geo_data.get("region", "Unknown"),
            "country": geo_data.get("country", "Unknown"),
            "latitude": geo_data.get("latitude", "0.0"),
            "longitude": geo_data.get("longitude", "0.0")
        }

    except Exception as e:
        print("⚠️ Location fetching failed:", e)
        return {
            "city": "Unknown",
            "region": "Unknown",
            "country": "Unknown",
            "latitude": "0.0",
            "longitude": "0.0"
        }
