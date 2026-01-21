
import json

def find_paths(obj, target, current_path=""):
    if isinstance(obj, dict):
        for k, v in obj.items():
            new_path = f"{current_path}.{k}" if current_path else k
            if target.lower() in str(k).lower() or target.lower() in str(v).lower():
                print(f"Found '{target}' at: {new_path} (Value: {str(v)[:50]}...)")
            find_paths(v, target, new_path)
    elif isinstance(obj, list):
        for i, item in enumerate(obj):
            new_path = f"{current_path}[{i}]"
            if target.lower() in str(item).lower():
                 # Don't print for every list item match if it's huge, but here it's fine
                 pass
            find_paths(item, target, new_path)

try:
    with open('swiggy_data.json', 'r', encoding='utf-8') as f:
        data = json.load(f)
    print("--- Searching for 'Biryani' ---")
    find_paths(data, "Biryani")
    print("\n--- Searching for 'restaurants' ---")
    find_paths(data, "restaurants")
except Exception as e:
    print(f"Error: {e}")
