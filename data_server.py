# data_server.py
# Background server that continuously saves topics and users data
# and serves it via HTTP for real-time updates

import json
import threading
import time
import datetime
import sys
from http.server import HTTPServer, BaseHTTPRequestHandler
from tracker import WakieTracker

# Fix Unicode for Windows
if sys.platform == "win32":
    import codecs
    sys.stdout = codecs.getwriter('utf-8')(sys.stdout.buffer, 'strict')
    sys.stderr = codecs.getwriter('utf-8')(sys.stderr.buffer, 'strict')

class DataHandler(BaseHTTPRequestHandler):
    """HTTP request handler for serving tracker data"""
    tracker = None  # Will be set when server starts
    
    def do_GET(self):
        if self.path == '/data':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            
            if DataHandler.tracker:
                data = {
                    "timestamp": datetime.datetime.now().isoformat(),
                    "connected": DataHandler.tracker.is_connected,
                    "live_feed_count": len(DataHandler.tracker.live_feed),
                    "personal_feed_count": len(DataHandler.tracker.personal_feed),
                    "users_count": len(DataHandler.tracker.user_db.users),
                    "live_feed": list(DataHandler.tracker.live_feed.values()),
                    "personal_feed": list(DataHandler.tracker.personal_feed.values()),
                    "users": list(DataHandler.tracker.user_db.users.values())
                }
            else:
                data = {"error": "Tracker not initialized"}
            self.wfile.write(json.dumps(data, indent=2).encode())
            
        elif self.path == '/status':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            if DataHandler.tracker:
                status = {
                    "connected": DataHandler.tracker.is_connected,
                    "live_topics": len(DataHandler.tracker.live_feed),
                    "personal_topics": len(DataHandler.tracker.personal_feed),
                    "captured_users": len(DataHandler.tracker.user_db.users),
                    "last_update": datetime.datetime.now().isoformat()
                }
            else:
                status = {"connected": False}
            self.wfile.write(json.dumps(status).encode())
            
        elif self.path == '/health':
            self.send_response(200)
            self.send_header('Content-type', 'text/plain')
            self.end_headers()
            self.wfile.write(b'OK')
        else:
            self.send_response(404)
            self.end_headers()
            
    def log_message(self, format, *args):
        # Suppress HTTP server logs
        pass


class DataServer:
    def __init__(self, tracker, port=8765, save_interval=10):
        self.tracker = tracker
        self.port = port
        self.save_interval = save_interval
        self.running = False
        self.server = None
        self.server_thread = None
        
    def start(self):
        """Start the background data server"""
        self.running = True
        
        # Start the data saving thread
        save_thread = threading.Thread(target=self._save_loop, daemon=True)
        save_thread.start()
        
        # Start the HTTP server thread
        self.server_thread = threading.Thread(target=self._run_server, daemon=True)
        self.server_thread.start()
        
        print(f"[DataServer] Started on http://localhost:{self.port}")
        sys.stdout.flush()
        print(f"[DataServer] Auto-saving data every {self.save_interval} seconds")
        sys.stdout.flush()
        
    def _save_loop(self):
        """Continuously save data at regular intervals"""
        while self.running:
            time.sleep(self.save_interval)
            if self.running and self.tracker.is_connected:
                try:
                    filepath = self.tracker.save_data_to_file("wakie_data.json")
                    print(f"[DataServer] Saved data to {filepath}")
                    sys.stdout.flush()
                except Exception as e:
                    print(f"[DataServer] Error saving data: {e}")
                    sys.stdout.flush()
    
    def _run_server(self):
        """Run the HTTP server to serve data"""
        self.server = HTTPServer(('localhost', self.port), DataHandler)
        self.server.serve_forever()
    
    def stop(self):
        """Stop the server"""
        self.running = False
        if self.server:
            self.server.shutdown()
        print("[DataServer] Stopped")
        sys.stdout.flush()


def start_data_server(tracker, port=8765, save_interval=10):
    """Start the background data server"""
    server = DataServer(tracker, port, save_interval)
    server.start()
    return server
