import urllib.request
import json

def find_topic_created():
    try:
        data = json.loads(urllib.request.urlopen('http://localhost:8765/traffic').read().decode())
        logs = [l for l in data['logs'] if l['type'] == 'Received' and 'topic.created' in str(l['data'])]
        
        if not logs:
            logs = [l for l in data['logs'] if l['type'] == 'Received' and 'feed.get_live' in str(l['data'])]
            
        with open('debug_payload.json', 'w', encoding='utf-8') as f:
            json.dump(logs[:3], f, indent=2)
            
        print(f"Saved {len(logs[:3])} logs to debug_payload.json")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    find_topic_created()
