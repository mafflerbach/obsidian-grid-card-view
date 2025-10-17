# Installation Instructions

## Quick Start

1. **Build the plugin** (you've already done this!):
   ```bash
   npm install
   npm run build
   ```

2. **Copy to your Obsidian vault**:
   - Copy the entire plugin folder to: `<your-vault>/.obsidian/plugins/`
   - Or create a symlink:
     ```bash
     ln -s /Users/maren/development/obsidian-vertical-base-view <your-vault>/.obsidian/plugins/grid-card-view
     ```

3. **Enable the plugin**:
   - Open Obsidian Settings
   - Go to: Settings → Community Plugins
   - Disable Safe Mode if it's on
   - Find "Grid Card View" in your installed plugins
   - Toggle it on

4. **Use the view**:
   - Open any Base file
   - Click the view type selector (top right)
   - Select "Grid Card View"

## Files Required in Obsidian

The following files must be in your plugin folder:
- `main.js` - The compiled plugin code
- `manifest.json` - Plugin metadata
- `styles.css` - Card view styling

## Development Mode

To develop with hot reload:
```bash
npm run dev
```

This will watch for changes and rebuild automatically. You'll need to reload Obsidian (Ctrl/Cmd + R) to see changes.
