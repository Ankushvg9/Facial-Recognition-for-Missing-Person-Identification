from PIL import Image
from io import BytesIO
import io
import requests
import json
from images_update import makenew

def getimages():
    url = "http://localhost:5000/api/missingpeople/getallpersons"
    mydata = requests.get(url)
    finaldata = mydata.json()

    makenew()  # clear old images

    for person in finaldata:
        fdata = person['image']['data']['data']
        newobj = bytes(fdata)  # ✅ Fix here

        newname = person['name'] + '_' + person['adhaar_number']
        img = Image.open(io.BytesIO(newobj))
        img.save("./images/" + newname + ".png")
