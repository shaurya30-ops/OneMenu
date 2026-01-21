
from bs4 import BeautifulSoup
import json

try:
    with open('swiggy_dump.html', 'r', encoding='utf-8') as f:
        html = f.read()

    soup = BeautifulSoup(html, 'html.parser')
    
    script = soup.find('script', id='__NEXT_DATA__')
    if script:
        data = json.loads(script.string)
        with open('swiggy_data.json', 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2)
        print("Successfully extracted JSON to swiggy_data.json")
    else:
        print("Could not find __NEXT_DATA__ script tag")

except Exception as e:
    print(f"Error: {e}")
