# ScaleMyImage Frontend

A modern, responsive React frontend for the ScaleMyImage AI image upscaling service, built with TypeScript and Tailwind CSS.

## Features

- 🎨 **Modern UI/UX**: Clean, professional design with smooth animations
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- 🖼️ **Drag & Drop Upload**: Intuitive image upload with drag-and-drop functionality
- ⚡ **Real-time Processing**: Live progress updates during AI processing
- 🔄 **Before/After Comparison**: Side-by-side image comparison with toggle functionality
- 💾 **Download Results**: Easy download of processed images
- 🎯 **TypeScript**: Full type safety and better developer experience
- 🎨 **Tailwind CSS**: Utility-first CSS framework for rapid development

## Tech Stack

- **React 19** - Latest React with concurrent features
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS 4** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **ESLint** - Code linting and formatting

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Navigation header
│   ├── ImageUpload.tsx # Drag & drop upload component
│   ├── ProcessingStatus.tsx # Processing progress UI
│   ├── ResultsDisplay.tsx   # Results and comparison
│   └── Footer.tsx      # Footer component
├── App.tsx             # Main application component
├── main.tsx           # Application entry point
└── index.css          # Global styles and Tailwind imports
```

## Key Components

### ImageUpload
- Drag and drop functionality
- Multiple file selection
- Image preview with remove option
- File size and type validation

### ProcessingStatus
- Real-time progress tracking
- Animated loading indicators
- Processing step visualization
- Estimated time remaining

### ResultsDisplay
- Before/after image comparison
- Download functionality
- Processing statistics
- Batch operations

## Styling

The application uses Tailwind CSS with custom components and utilities:

- **Custom Colors**: Primary and secondary color palettes
- **Animations**: Fade-in, slide-up, and pulse animations
- **Components**: Reusable button and card styles
- **Responsive**: Mobile-first responsive design

## API Integration

The frontend is designed to work with a backend API for image processing. The current implementation includes mock processing for demonstration purposes.

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

MIT License - see LICENSE file for details