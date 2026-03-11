# ui.py
import json
import re
import pandas as pd
import gradio as gr
from config import DEFAULT_AUTH_TOKEN, DEFAULT_UDID, get_default_payload

def clean_json_format(text):
    if not text: return json.dumps(get_default_payload(), indent=2)
    text = re.sub(r'\bTrue\b', 'true', text)
    text = re.sub(r'\bFalse\b', 'false', text)
    text = re.sub(r'\bNone\b', 'null', text)
    try: return json.dumps(json.loads(text), indent=2)
    except: return text

def build_ui(tracker):
    with gr.Blocks() as app:
        gr.Markdown("# 🎧 Wakie Auto-Sync Command Center")
        
        # This hidden timer will auto-update the UI every 2 seconds without you clicking anything
        auto_timer = gr.Timer(value=2)
        current_traffic_filter = gr.State(value="All")
        
        with gr.Tabs():
            with gr.Tab("1. Connection & Config"):
                with gr.Row():
                    token_in = gr.Textbox(label="X-AUTH-TOKEN", value=DEFAULT_AUTH_TOKEN)
                    udid_in = gr.Textbox(label="X-UDID", value=DEFAULT_UDID)
                
                with gr.Accordion("⚙️ Advanced: Payload Configuration", open=False):
                    payload_in = gr.Code(label="JSON Payload", language="json", lines=15, value=json.dumps(get_default_payload(), indent=2))
                    with gr.Row():
                        btn_reset = gr.Button("🔄 Reset Payload")
                        btn_format = gr.Button("✨ Clean Python Bools to JSON")

                with gr.Row():
                    btn_conn = gr.Button("🚀 Connect to Wakie", variant="primary", scale=2)
                    status = gr.Textbox(label="Status", interactive=False, scale=3)

                btn_reset.click(lambda: json.dumps(get_default_payload(), indent=2), outputs=payload_in)
                btn_format.click(clean_json_format, inputs=payload_in, outputs=payload_in)
                def connect_wrapper(token, udid, payload):
                    return tracker.connect(token, udid, clean_json_format(payload))
                btn_conn.click(connect_wrapper, inputs=[token_in, udid_in, payload_in], outputs=status)

            with gr.Tab("2. User Stats"):
                with gr.Row():
                    with gr.Column(scale=1):
                        gr.Markdown("### 👤 User Information")
                        profile_avatar = gr.Image(label="Avatar", interactive=False)
                        profile_basic = gr.JSON(label="General Info")
                    with gr.Column(scale=2):
                        gr.Markdown("### 📊 Important Statistics")
                        profile_stats = gr.JSON(label="Account Activity & Metrics")

            with gr.Tab("3. Feeds (Auto-Updating)"):
                gr.Markdown("*Topics load automatically. Click 'Load Older History' to fetch deeper into the past.*")
                with gr.Tabs():
                    with gr.Tab("🌐 Live Feed"):
                        btn_history_live = gr.Button("⏬ Load Older History (Pagination)")
                        # datatype="html" enables the avatar rendering
                        live_table = gr.Dataframe(datatype=["str", "html", "str", "number", "number", "str", "html"], interactive=False)

                    with gr.Tab("👤 Personal Feed"):
                        btn_history_personal = gr.Button("⏬ Load Older History (Pagination)")
                        personal_table = gr.Dataframe(datatype=["str", "html", "str", "number", "number", "str", "html"], interactive=False)

            with gr.Tab("4. Captured Users"):
                gr.Markdown("Every unique user found in the live background stream is permanently recorded here.")
                user_table = gr.Dataframe(interactive=False)

            with gr.Tab("5. Traffic Sniffer"):
                traffic_filter = gr.Radio(["All", "Received", "Sent", "Error", "System"], value="All", label="Filter")
                traffic_view = gr.Code(label="Sequential Traffic Log (Auto-Updating)", language="json", lines=30)


        # --- UPDATE FUNCTIONS ---
        def auto_update_all(filt_val):
            # 1. Dashboard Info
            with tracker.lock:
                avatar_url = tracker.user_basic_info.get("Avatar URL")
                display_basic = tracker.user_basic_info.copy()
                if "Avatar URL" in display_basic: del display_basic["Avatar URL"]
                imp_stats = tracker.user_important_stats.copy()

            # 2. Dataframes - feeds without avatars, users with avatars
            live_df = tracker.get_live_df()
            pers_df = tracker.get_personal_df()
            users_df = tracker.get_users_with_avatars()

            # 3. Traffic Log
            with tracker.lock:
                if filt_val == "All": logs = tracker.traffic_log
                else: logs = [l for l in tracker.traffic_log if l["type"] == filt_val]
            log_str = json.dumps(logs, indent=2, ensure_ascii=False)

            return avatar_url, display_basic, imp_stats, live_df, pers_df, users_df, log_str

        def update_filter_state(f): return f

        # --- WIRE LISTENERS ---
        # The Timer automatically triggers the big update function every 2 seconds
        auto_timer.tick(
            auto_update_all, 
            inputs=[current_traffic_filter], 
            outputs=[profile_avatar, profile_basic, profile_stats, live_table, personal_table, user_table, traffic_view]
        )
        
        traffic_filter.change(update_filter_state, inputs=traffic_filter, outputs=current_traffic_filter)
        
        # History Buttons
        btn_history_live.click(lambda: tracker.fetch_history("live"))
        btn_history_personal.click(lambda: tracker.fetch_history("personal"))

    return app