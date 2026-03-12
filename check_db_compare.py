import sqlite3
import json

def check_db():
    conn = sqlite3.connect('wakie_tracker.db')
    conn.row_factory = sqlite3.Row
    
    print("--- 10 Oldest topics with avatars ---")
    rows = conn.execute("SELECT topic_id, author_name, avatar_url, created_at FROM topics WHERE avatar_url != '' AND avatar_url IS NOT NULL ORDER BY created_at ASC LIMIT 10").fetchall()
    for r in rows:
        print(f"ID: {r['topic_id']} | Author: {r['author_name']} | Avatar: {r['avatar_url']}")
        
    print("\n--- 10 Newest topics with avatars ---")
    rows = conn.execute("SELECT topic_id, author_name, avatar_url, created_at FROM topics WHERE avatar_url != '' AND avatar_url IS NOT NULL ORDER BY created_at DESC LIMIT 10").fetchall()
    for r in rows:
        print(f"ID: {r['topic_id']} | Author: {r['author_name']} | Avatar: {r['avatar_url']}")

    conn.close()

if __name__ == "__main__":
    check_db()
