# GraphicStudio — Local dev notes

Quick start (Windows):

You can open `graphic template .html` or `image-studio.html` directly in your browser or via VS Code Live Server.

## Architecture Update (Background Removal)

The background removal feature has been upgraded to run **100% in your browser** using the `@imgly/background-removal` WebAssembly library. 
- You no longer need to run a local Node server or Python backend.
- This permanently fixes the "Connection Error: Could not reach the server" issue.
- The AI models are downloaded directly to the client's browser upon first use and cached.

*(Note: The old `server.js` and `remove_bg.py` files remain in the project as reference or for backend file storage needs, but they are no longer required for the background removal editor to function).*
