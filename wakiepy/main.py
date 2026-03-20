import sys
import os
import time

# Ensure the current directory is in the search path for local imports
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

from tracker import WakieTracker
from data_server import start_data_server

def main():
    print("Initializing Tracker (with SQLite database)...")
    tracker = WakieTracker()

    print("Starting Background Data Server on port 8765...")
    data_server = start_data_server(tracker, port=8765)

    print("")
    print("=" * 55)
    print("  Wakie Tracker is running!")
    print("  API Server  : http://localhost:8765")
    print("  React UI    : http://localhost:5173")
    print("  Open the React app in your browser.")
    print("  Press Ctrl+C to stop.")
    print("=" * 55)
    sys.stdout.flush()

    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\nShutting down...")
        data_server.stop()

if __name__ == "__main__":
    main()