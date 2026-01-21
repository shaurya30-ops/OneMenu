
try:
    with open('swiggy_dump.html', 'r', encoding='utf-8') as f:
        content = f.read()

    idx = 0
    count = 0
    while count < 3:
        idx = content.find('Biryani', idx + 1)
        if idx == -1:
            break
        
        start = max(0, idx - 500)
        end = min(len(content), idx + 1000)
        print(f"--- MATCH {count + 1} ---")
        print(content[start:end])
        print("\n" + "="*50 + "\n")
        count += 1
        
    if count == 0:
        print("No matches found for 'Biryani'")

except Exception as e:
    print(f"Error: {e}")
