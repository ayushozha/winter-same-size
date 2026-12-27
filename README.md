# Same Size

A hands-on fraction lab. Predict a sum, line up pieces of equal size and explain why the shortcut failed.

[Open Same Size](https://winterlabs.srv1165436.hstgr.cloud/same-size/) · [Watch the 43-second film](https://winterlabs.srv1165436.hstgr.cloud/same-size/watch.html) · [Read the project notes](projects/same-size/README.md)

[![Same Size film poster](projects/same-size/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/same-size/watch.html)

Built for [ConstructEd 2026](https://constructed-2026.devpost.com/). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/same-size/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/same-size/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py same-size
```

To test the hosted app and film playback, run `python test/flows.py same-size --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/same-size/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/dc8cd0cb1a2cd9a7dda6793947e6dfe804b2ee85/projects/same-size/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/dc8cd0cb1a2cd9a7dda6793947e6dfe804b2ee85/motion/same-size) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/same-size.mp4) or read the [captions](projects/same-size/captions.vtt). The film’s SHA-256 digest is `211e19d1668fa678562dbefee3e1140989a2092aa4f57a744d91ca0a17091c04`.
