# Triplex Web Editor - Quick Start Guide

Get started with the Triplex Web Editor in minutes!

## What is Triplex Web Editor?

Triplex Web Editor is a browser-based visual workspace for creating and editing React Three Fiber components. It provides the same powerful features as the Electron and VSCode apps, accessible directly from your browser.

## Quick Start (5 minutes)

### 1. Prerequisites

Make sure you have:
- **Node.js 18+** (20+ recommended)
- **pnpm 8+** installed globally

```bash
# Check versions
node --version   # Should be 18+ or 20+
pnpm --version   # Should be 8+

# Install pnpm if needed
npm install -g pnpm
```

### 2. Clone and Setup

```bash
# Clone the Triplex repository
git clone https://github.com/pmndrs/triplex.git
cd triplex

# Install all dependencies
pnpm install
```

### 3. Start the Editor

```bash
# Start web editor (from triplex root)
pnpm dev:web-editor
```

The editor will:
1. Find a Triplex project (or use the current directory)
2. Start backend servers (REST API + WebSocket)
3. Start frontend server (Vite)
4. Open at **http://localhost:3000**

## Using with Your Project

### Option 1: From Triplex Root

```bash
# Navigate to triplex root
cd /path/to/triplex

# Set your project path and start
PROJECT_PATH=/path/to/your/react-three-project pnpm dev:web-editor
```

### Option 2: From Web Editor Directory

```bash
# Navigate to web editor
cd apps/web-editor

# Start with your project
PROJECT_PATH=/path/to/your/react-three-project pnpm dev
```

## Your First Project

If you don't have a Triplex project yet:

### Create a New Project

```bash
# Use create-triplex-project
npx create-triplex-project my-triplex-app
cd my-triplex-app

# Install dependencies
pnpm install

# Start Triplex Web Editor pointing to this project
PROJECT_PATH=$(pwd) pnpm --filter @triplex/web-editor dev
```

### Add to Existing React Three Fiber Project

Add Triplex configuration to your `package.json`:

```json
{
  "triplex": {
    "files": ["src/**/*.tsx"],
    "renderer": "src/renderer.tsx"
  }
}
```

Or create `triplex.config.js`:

```js
export default {
  files: ['src/**/*.tsx'],
  renderer: 'src/renderer.tsx',
};
```

## First Steps in the Editor

1. **Browse Components** - Left panel shows your project files
2. **Select a Scene** - Click on a component to open it
3. **Edit Visually** - Click elements in the 3D view to edit them
4. **Adjust Properties** - Use the right panel to change values
5. **See Changes Live** - Your scene updates in real-time!

## Common Actions

### Open a Specific Component

```
http://localhost:3000?path=/src/Scene.tsx&exportName=MyComponent
```

### Keyboard Shortcuts

- `Esc` - Deselect element
- `Delete` - Delete selected element
- `Cmd/Ctrl + D` - Duplicate selected element
- `Cmd/Ctrl + S` - Save all changes

### Camera Controls

- **Mouse Drag** - Rotate camera
- **Mouse Wheel** - Zoom in/out
- **Right Click** - Pan camera
- **F** - Frame selected object

## Troubleshooting

### "Cannot find Triplex project"

Make sure your project has a `triplex.config.js` file or Triplex configuration in `package.json`.

### Ports Already in Use

The editor will automatically find available ports. If you still have issues:

```bash
# Kill processes on default ports
lsof -ti:3000,3050,3151,3251 | xargs kill -9
```

### Scene Not Loading

1. Check browser console for errors
2. Verify your project has required dependencies:
   ```bash
   pnpm add react react-dom three @react-three/fiber
   ```
3. Make sure your renderer file exists and is valid

## Next Steps

- **Read the docs**: [Triplex Documentation](https://triplex.dev/docs)
- **Join the community**: [Discord](https://discord.gg/SUHCwfEk)
- **Learn more**: Check out the full [README.md](README.md)

## Getting Help

- **Documentation**: https://triplex.dev/docs
- **Discord**: https://discord.gg/SUHCwfEk
- **GitHub Issues**: https://github.com/pmndrs/triplex/issues
- **Twitter**: https://twitter.com/trytriplex

---

Happy building with Triplex! 🎨✨
