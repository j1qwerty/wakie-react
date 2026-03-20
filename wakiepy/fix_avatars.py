import sqlite3

def fix_avatars():
    conn = sqlite3.connect('wakie_tracker.db')
    
    # Update topics
    print("Updating topics table...")
    curs = conn.execute("UPDATE topics SET avatar_url = REPLACE(avatar_url, '150.jpg', '304.jpg') WHERE avatar_url LIKE '%150.jpg%'")
    print(f"Updated {curs.rowcount} topics.")
    
    curs = conn.execute("UPDATE topics SET avatar_url = REPLACE(avatar_url, '80.jpg', '304.jpg') WHERE avatar_url LIKE '%80.jpg%'")
    print(f"Updated {curs.rowcount} topics from 80 to 304.")
    
    # Update users
    print("\nUpdating users table...")
    curs = conn.execute("UPDATE users SET avatar_url = REPLACE(avatar_url, '150.jpg', '304.jpg') WHERE avatar_url LIKE '%150.jpg%'")
    print(f"Updated {curs.rowcount} users.")
    
    curs = conn.execute("UPDATE users SET avatar_url = REPLACE(avatar_url, '80.jpg', '304.jpg') WHERE avatar_url LIKE '%80.jpg%'")
    print(f"Updated {curs.rowcount} users from 80 to 304.")

    # Update visitors (from user_profile)
    print("\nUpdating visitors table...")
    curs = conn.execute("UPDATE visitors SET avatar_url = REPLACE(avatar_url, '80.jpg', '304.jpg') WHERE avatar_url LIKE '%80.jpg%'")
    print(f"Updated {curs.rowcount} visitors.")

    conn.commit()
    conn.close()

if __name__ == "__main__":
    fix_avatars()
