# home.py

def get_db_stats(tracker):
    return tracker.db.get_stats(tracker.get_active_account())

def get_topics_for_api(tracker, feed_type=None, limit=50, offset=0, user_id=None, search=None):
    return tracker.db.get_topics(
        account_token=tracker.get_active_account(),
        feed_type=feed_type, limit=limit, offset=offset,
        user_id=user_id, search=search
    )
