#!/usr/bin/env python3
import socket
import subprocess
import sys


def find_free_port(start=8000, end=8100):
    for port in range(start, end + 1):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
            sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
            try:
                sock.bind(("127.0.0.1", port))
                return port
            except OSError:
                continue
    return None


def main():
    if len(sys.argv) > 1:
        try:
            port = int(sys.argv[1])
        except ValueError:
            print(f"Invalid port: {sys.argv[1]}")
            sys.exit(1)
    else:
        port = find_free_port(8000, 8100)

    if port is None:
        print("No free port found between 8000 and 8100.")
        sys.exit(1)

    print(f"Starting CosmoCuri on http://127.0.0.1:{port}/index.html")
    subprocess.run([sys.executable, "-m", "http.server", str(port), "--bind", "127.0.0.1", "--directory", "."], check=True)


if __name__ == "__main__":
    main()
