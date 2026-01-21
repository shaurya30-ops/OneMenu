
from bs4 import BeautifulSoup
import re

try:
    with open('swiggy_dump.html', 'r', encoding='utf-8') as f:
        html = f.read()

    soup = BeautifulSoup(html, 'html.parser')
    
    # Remove script and style elements
    for script in soup(["script", "style"]):
        script.extract()

    # Get text
    text = soup.get_text()

    # Break into lines and remove leading/trailing space on each
    lines = (line.strip() for line in text.splitlines())
    # Break multi-headlines into a line each
    chunks = (phrase.strip() for line in lines for phrase in line.split("  "))
    # Drop blank lines
    text = '\n'.join(chunk for chunk in chunks if chunk)

    print("--- PAGE TEXT CONTENT ---")
    print(text[:2000]) # Print first 2000 chars
    print("-------------------------")

except Exception as e:
    print(f"Error parsing HTML: {e}")
