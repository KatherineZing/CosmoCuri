# CosmoCuri

A simple astronomy-themed learning site built with HTML, CSS, and JavaScript.

## Run locally

1. Open this folder in VS Code.
2. Run the task: `Terminal` → `Run Task...` → `Serve CosmoCuri`.
3. Open `http://127.0.0.1:8000/index.html` in your browser.

Alternatively, use the launcher script:

```bash
cd /workspaces/CosmoCuri
python3 start-server.py 8000
```

The script will print the URL it starts on, such as `http://127.0.0.1:8000/index.html`.

## Forward the port from Codespaces

If you are working in a GitHub Codespace, run:

```bash
cd /workspaces/CosmoCuri
./codespace-forward.sh
```

This will forward `8000` from the active Codespace and show the forwarded port URL.
