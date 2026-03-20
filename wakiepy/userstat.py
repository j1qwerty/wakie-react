# userstat.py

def parse_profile(profile_data):
    if not profile_data or not isinstance(profile_data, dict):
        return {}, {}

    avatar = profile_data.get("avatar", "")
    if isinstance(avatar, str) and "{size}" in avatar:
        avatar = avatar.replace("{size}", "304")

    about = profile_data.get("about", "No description provided.")
    country_data = profile_data.get("country", {})
    country = country_data.get("title", "Unknown") if isinstance(country_data, dict) else "Unknown"

    basic_info = {
        "Name": profile_data.get("name", "Unknown"),
        "Avatar URL": avatar,
        "About": about,
        "Age": profile_data.get("age", "N/A"),
        "Gender": str(profile_data.get("gender", "N/A")).capitalize(),
        "Country": country
    }

    stats = profile_data.get("stats", {})
    custom_info = profile_data.get("custom_info", [])
    
    sign_up_date = "Unknown"
    likes_given, likes_received = 0, 0
    comments_given, comments_received = 0, 0
    
    for group in custom_info:
        for item in group:
            title = item.get("t", "")
            value = item.get("v", "")
            if title == "Sign up date": sign_up_date = value
            elif title == "Likes given": likes_given = value
            elif title == "Likes received": likes_received = value
            elif title == "Comments given": comments_given = value
            elif title == "Comments received": comments_received = value

    important_stats = {
        "Sign Up Date": sign_up_date,
        "Total Topics": stats.get("topics", 0),
        "Total Calls": stats.get("talks", 0),
        "Faves Count": stats.get("faves", 0),
        "Faved By Others": stats.get("faved", 0),
        "Likes Received": likes_received,
        "Likes Given": likes_given,
        "Comments Received": comments_received,
        "Comments Given": comments_given
    }

    return basic_info, important_stats