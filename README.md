# Computer Networking

[Open the study guide](https://gtu-computer-networking.netlify.app/)

An offline study page for GTU Computer Networking (BC03001031). The five units cover network models, physical transmission, data link and medium access control, network and transport protocols, and applications.

Open `index.html` in a browser. Use Ctrl+K or Command+K to search the 28 topics. The 27 diagrams include interactive examples of packet delivery, modulation, retransmission, routing, the TCP handshake and DNS resolution.

## Editing the guide

Edit the templates, unit notes, illustrations and reader controls in `src/`. Rebuild from the repository root with Python 3. No third-party dependencies are required.

```sh
python build.py
```

The build writes both the standalone `index.html` and a copy in `dist/`. Only the contents of `dist/` are needed for a static deployment. The Netlify configuration uses this folder as the publish directory.

The embedded Inter font is distributed under the [SIL Open Font License](src/LICENSE).
