# main.py
from tracker import WakieTracker
from ui import build_ui
from data_server import start_data_server
import gradio as gr

def main():
    print("Initializing Tracker...")
    tracker = WakieTracker()
    
    print("Starting Background Data Server...")
    data_server = start_data_server(tracker, port=8765, save_interval=10)
    
    print("Building Auto-Updating UI...")
    app = build_ui(tracker)
    
    print("Starting App...")
    app.launch(theme=gr.themes.Soft(), share=False, server_name="127.0.0.1", server_port=7860)

if __name__ == "__main__":
    main()