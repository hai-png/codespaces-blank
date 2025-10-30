# Triplex Web Editor

A full-featured web-based visual workspace for building [React](https://react.dev/) / [Three Fiber](https://r3f.docs.pmnd.rs/) components. This is the web version of Triplex, providing the same powerful visual editing capabilities as the Electron and VSCode apps, accessible directly from your browser.

## Features

✅ **Complete Feature Parity** - All features from Electron and VSCode apps:
- **Visual Scene Editing** - Edit 3D scenes with visual and input controls
- **Component Browser** - Browse and manage React Three Fiber components
- **Props Inspector** - Edit component properties with type-aware controls
- **Scene Hierarchy** - View and manipulate scene graph structure
- **Camera Controls** - Multiple camera modes (editor, default)
- **Element Actions** - Duplicate, delete, group, move elements
- **Hot Reload** - Instant updates as you edit
- **File Management** - Create, save, and organize components
- **Play/Pause Controls** - Preview animations and interactions
- **WebXR Support** - VR/AR editing capabilities (experimental)
- **AI Chat** - AI assistant for scene creation (when enabled)

## Architecture

The web editor uses the official Triplex packages:

- `@triplex/server` - Backend REST API + WebSocket server for file operations
- `@triplex/client` - Vite dev server with scene rendering and HMR
- `@triplex/editor-next` - Full editor UI with all panels and controls
- `@triplex/renderer` - React Three Fiber scene renderer
- `@triplex/bridge` - Communication layer between components

## Prerequisites

- Node.js 18+ (20+ recommended)
- pnpm 8+ (for monorepo management)
- A Triplex project with `triplex.config.js` or Triplex configuration in `package.json`

## Installation

1. Clone the Triplex repository:
```bash
git clone https://github.com/pmndrs/triplex.git
cd triplex
```

2. Install dependencies:
```bash
pnpm install
```

3. Navigate to the web-editor:
```bash
cd apps/web-editor
```

## Usage

### Development Mode

Start the web editor pointing to your Triplex project:

```bash
# From the triplex root
pnpm dev:web-editor

# Or from apps/web-editor
PROJECT_PATH=/path/to/your/triplex-project pnpm dev
```

The editor will automatically:
1. Find your Triplex project configuration
2. Start the backend server (REST API + WebSocket)
3. Start the frontend server (Vite dev server)
4. Open at `http://localhost:3000`

### Environment Variables

- `PROJECT_PATH` - Path to your Triplex project (default: current directory)
- `PORT` - Main HTTP server port (default: 3000)
- `FG_ENVIRONMENT_OVERRIDE` - Feature gate environment (`development` or `production`)
- `TELEMETRY_ENABLED` - Enable/disable telemetry (default: true)

### Opening Specific Components

You can open specific components by passing query parameters:

```
http://localhost:3000?path=/src/Scene.tsx&exportName=MyComponent
```

## Project Structure

```
apps/web-editor/
├── src/
│   ├── server/
│   │   ├── index.ts              # Main server entry point
│   │   └── triplex-server.ts     # Triplex server integration
│   ├── client/
│   │   ├── main.tsx              # Client entry point
│   │   ├── components/           # React components
│   │   │   ├── AppRoot.tsx       # Main app (from editor-next)
│   │   │   ├── RootErrorBoundary.tsx
│   │   │   ├── AuthenticationProvider.tsx
│   │   │   ├── EnsureAuthenticated.tsx
│   │   │   ├── EnsureDependencies.tsx
│   │   │   └── EnsureCodeValidity.tsx
│   │   └── styles.css            # Global styles
│   └── types/
│       └── config.ts             # Type definitions
├── package.json
├── tsconfig.json                 # TypeScript config (client)
├── tsconfig.server.json          # TypeScript config (server)
└── vite.config.ts                # Vite configuration
```

## How It Works

### Server Architecture

The web editor runs a dual-server architecture:

1. **Express Server** (Port 3000) - Serves the editor HTML and acts as a proxy
2. **Triplex Backend** (Port 3151) - REST API for file operations and scene management
3. **Triplex Frontend** (Port 3050) - Vite dev server for scene rendering
4. **WebSocket Server** (Port 3251) - Real-time communication for live updates

### Client Architecture

The client uses the full `@triplex/editor-next` package which includes:

- **Panels** - File browser, scene hierarchy, properties inspector
- **Floating Controls** - Camera, play/pause, settings
- **Dialogs** - Modals for various actions
- **Events System** - Keyboard shortcuts and commands
- **WebXR** - VR/AR support
- **AI Chat** - AI assistant integration

## Features in Detail

### Visual Scene Editing

- Click elements in the 3D view to select them
- Use transform controls to move, rotate, and scale
- Edit properties in the right panel with type-aware controls
- Changes are immediately reflected in the scene

### Component Management

- Browse components by folder in the left panel
- Create new components with templates
- Duplicate, delete, and organize components
- Group elements together

### Camera Controls

- **Editor Camera** - Free-flying camera for scene editing
- **Default Camera** - Your scene's configured camera
- Reset, frame, and navigate with intuitive controls

### File Operations

- Save all changes with Cmd/Ctrl+S
- Auto-save on navigation
- Undo/redo support
- File watching for external changes

## Browser Compatibility

- **Chrome/Edge 90+** - Full support
- **Firefox 90+** - Full support
- **Safari 15+** - Full support (with SharedArrayBuffer enabled)

**Note:** Some features require:
- SharedArrayBuffer support (enabled by COOP/COEP headers)
- WebGL 2.0
- WebSocket support

## Differences from Electron/VSCode

The web editor has feature parity but with browser-specific adaptations:

✅ **Same Features:**
- All editing capabilities
- Full UI components
- Hot reload and live updates
- File management

🔄 **Browser Adaptations:**
- No native file system access (uses File System Access API where available)
- No native menus (uses in-app UI)
- No auto-updates (manual refresh)
- Session-based instead of persistent user accounts

## Troubleshooting

### Cannot find Triplex project

Make sure you have a `triplex.config.js` or Triplex configuration in your `package.json`:

```js
// triplex.config.js
export default {
  files: ['src/**/*.tsx'],
  renderer: 'src/renderer.tsx',
};
```

### Ports already in use

The editor automatically finds available ports, but if you encounter issues:

```bash
# Check for processes using ports
lsof -ti:3000,3050,3151,3251 | xargs kill -9
```

### Scene not loading

1. Check browser console for errors
2. Verify your project has the required dependencies:
   - `react`
   - `react-dom`
   - `three`
   - `@react-three/fiber`
3. Ensure your renderer file is valid

### WebSocket connection failed

Make sure all Triplex servers are running. Check the terminal for any error messages.

## Development

### Building for Production

```bash
# Build both client and server
pnpm build

# Start production server
pnpm start
```

### Running Tests

```bash
pnpm test
```

## Contributing

Contributions are welcome! Please see the main [CONTRIBUTING.md](../../CONTRIBUTING.md) for guidelines.

## License

See [LICENSE](../../LICENSE) for details.

## Links

- [Triplex Documentation](https://triplex.dev/docs)
- [GitHub Repository](https://github.com/pmndrs/triplex)
- [Discord Community](https://discord.gg/SUHCwfEk)
- [Twitter](https://twitter.com/trytriplex)

## Credits

Built with the official Triplex packages by the Triplex team and contributors.
