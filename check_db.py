import sqlite3
import json

def check_db():
    conn = sqlite3.connect('wakie_tracker.db')
    conn.row_factory = sqlite3.Row
    
    count_missing = conn.execute("SELECT COUNT(*) FROM topics WHERE avatar_url = '' OR avatar_url IS NULL").fetchone()[0]
    print(f"Total topics with missing avatar_url: {count_missing}")
    
    if count_missing > 0:
        print("\nSamples of missing avatars:")
        rows = conn.execute("SELECT topic_id, author_name, avatar_url, created_at FROM topics WHERE avatar_url = '' OR avatar_url IS NULL ORDER BY created_at DESC LIMIT 5").fetchall()
        for r in rows:
            print(f"ID: {r['topic_id']} | Author: {r['author_name']} | Avatar: '{r['avatar_url']}'")

    print("\nRecent 5 topics:")
    rows = conn.execute("SELECT topic_id, author_name, avatar_url, created_at FROM topics ORDER BY created_at DESC LIMIT 5").fetchall()
    for r in rows:
        print(f"ID: {r['topic_id']} | Author: {r['author_name']} | Avatar: '{r['avatar_url']}'")

    conn.close()

if __name__ == "__main__":
    check_db()
