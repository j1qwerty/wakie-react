import urllib.request
import json

def find_topic_created():
    try:
        data = json.loads(urllib.request.urlopen('http://localhost:8765/traffic').read().decode())
        logs = [l for l in data['logs'] if l['type'] == 'Received' and 'feed.get_live' in str(l['data'])]
        
        for l in logs[:1]:
            content = l['data'].get('content', [])
            if not isinstance(content, list): content = [content]
            for item in content[:3]:
                topic = item.get('content', item)
                author = topic.get('author', {})
                avatar = author.get('avatar')
                print(f"Topic ID: {topic.get('id')}")
                print(f"Author Avatar Raw: {repr(avatar)}")
                print("-" * 20)
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    find_topic_created()
