# Grid Card View for Obsidian Bases

A customizable card view plugin for Obsidian Bases that displays your data in a flexible grid layout with adjustable card sizes.

![Habit Tracker Example](screenshots/02-habit-tracker-grid-layout.png)

## Features

- **Adjustable Card Dimensions**: Control card width (150-800px) and height (100-600px) via sliders
- **Scrollable Content**: Cards automatically show scrollbars when content exceeds the set dimensions
- **Property Layout Toggle**: Switch between vertical list and responsive grid layout for properties
- **Show All Properties**: Displays all checked properties (even empty ones) with a placeholder indicator
- **Flexible Property Display**: Limit the maximum number of properties shown per card
- **Responsive Grid Layout**: Cards automatically arrange themselves in a grid that adapts to container width
- **Clickable Headers**: Card headers link directly to the file for quick navigation
- **Hover Actions**: Quick access button to open files directly from cards

## Installation

### Manual Installation

1. Download the latest release from [GitHub Releases](https://github.com/mafflerbach/obsidian-grid-card-view/releases)
2. Extract the files to your vault's plugins folder: `<vault>/.obsidian/plugins/grid-card-view/`
3. Reload Obsidian
4. Enable the plugin in Settings → Community Plugins

### From Source

1. Clone this repository into your Obsidian plugins folder:
   ```bash
   cd /path/to/vault/.obsidian/plugins/
   git clone https://github.com/mafflerbach/obsidian-grid-card-view.git
   cd obsidian-grid-card-view
   ```

2. Install dependencies and build:
   ```bash
   npm install
   npm run build
   ```

3. Reload Obsidian and enable the plugin in Settings → Community Plugins

### Development

For development with hot reload:
```bash
npm run dev
```

## Screenshots

### Configuration Panel
![Settings Panel](screenshots/01-settings-panel-configuration.png)

### Property Layouts
**Vertical List Layout:**
![Vertical List Layout](screenshots/04-vertical-list-full-view.png)

**Grid Property Layout (Compact):**
![Grid Property Layout](screenshots/05-grid-property-layout-compact.png)

### Different Use Cases
**Article/Blog Database:**
![Article Database](screenshots/07-article-database-example.png)

## Usage

1. Open a Base file in Obsidian
2. Click the view type selector and choose "Grid Card View"
3. Configure your view using the options panel:
   - **Card Dimensions**: Adjust width and height sliders
   - **Title Property**: Choose which property appears as card header
   - **Property Layout**: Toggle between list and grid layout

### Configuration Options

#### Card Dimensions
- **Card width**: 150-800px (default: 300px)
- **Card height**: 100-600px (default: 200px)

#### Content Settings
- **Title property**: Select which property appears as the card header
- **Use grid layout for properties**: Toggle between vertical list and responsive grid

## Features in Detail

### Adjustable Card Sizing
Use the width and height sliders in the view options to customize card dimensions. The grid automatically adjusts to fit as many cards as possible while maintaining your chosen width.

### Scrollable Content
When content exceeds the card dimensions, scrollbars appear automatically:
- Vertical scrollbar for long content
- Horizontal scrollbar if needed
- Smooth scrolling with styled scrollbars

### Card Layout
- Selected title property appears as the card header (defaults to first property)
- Remaining properties display in the card body
- Property labels show above values (even for empty properties)
- Empty properties display with "—" placeholder
- Quick action button to open the file

### Property Grid Layout
When "Use grid layout for properties" is enabled:
- Properties arrange in a responsive grid
- Auto-fits columns based on card width (minimum 120px per property)
- Compact display ideal for many checkbox properties or short values

## Technical Details

Built using:
- TypeScript 5.9.3
- Obsidian API (latest)
- esbuild for bundling

Extends `BasesView` to integrate seamlessly with Obsidian's Bases feature.

## Contributing

Issues and pull requests are welcome! Please visit the [GitHub repository](https://github.com/mafflerbach/obsidian-grid-card-view).

## License

MIT License - see [LICENSE](LICENSE) file for details.

## Author

Created by [Maren Afflerbach](https://github.com/mafflerbach)
