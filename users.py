# users.py

def get_users_for_api(tracker):
    return tracker.db.get_all_users()
