# Smart Energy Monitor UI

A modern, real-time energy monitoring dashboard with a clean white background and vibrant color accents using Tailwind CSS.

## Features

- **Real-time Monitoring**: Live updates of energy consumption, voltage, current, and power
- **Status Indicators**: LED indicators for TX, RX, and PWR status with pulsing animations
- **Connection Status**: Visual indicators for online and connected states
- **Data Analytics**: Daily average consumption, peak hours, and data transfer statistics
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Smooth Animations**: Engaging animations and transitions throughout the interface
- **Modern UI**: Built with Tailwind CSS for a clean, professional appearance

## Technology Stack

- **HTML5**: Semantic markup structure
- **Tailwind CSS**: Utility-first CSS framework via CDN
- **Vanilla JavaScript**: Real-time data simulation and interactions
- **CSS Animations**: Custom animations for LED indicators and transitions

## Color Palette

The design uses a carefully curated color scheme:

### Primary Colors
- **Black**: #000000
- **Navy Darkest**: #0F172A
- **Navy Dark**: #1E3A5F  
- **Navy**: #2C5F8D
- **Forest Green**: #1E4D2B

### Accent Colors
- **Blue**: #3B82F6 (Primary accent)
- **Lime Green**: #90D26D (Growth indicators)
- **Orange Dark**: #D97706
- **Orange**: #F59E0B (Peak hours)
- **Gold**: #FCD34D (Power indicator)
- **Peach**: #FFA07A
- **Purple**: #A855F7 (Gradient accents)

### Status Colors
- **Red**: #EF4444 (TX indicator)
- **Blue**: #3B82F6 (RX indicator)
- **Gold**: #FCD34D (PWR indicator)
- **Lime**: #90D26D (Online status)

## File Structure

```
Sunshare/
├── index.html      # Main HTML with Tailwind CSS
├── script.js       # JavaScript for real-time updates
└── README.md       # This file
```

## Usage

Simply open `index.html` in a modern web browser. The dashboard will start displaying simulated real-time data updates. Tailwind CSS is loaded via CDN, so no build process is required.

## Features Detail

### Energy Consumption Panel
- Large gradient text display of total energy consumption
- Live voltage, current, and power readings
- Smooth number animations on updates
- Gradient border with purple-to-blue accent

### Status Indicators
- Three LED indicators (TX, RX, PWR) with pulsing glow animations
- Online status badge with blinking green indicator
- Connected status with WiFi icon

### Information Cards
- **Data Transfer**: Shows 24-hour data transfer volume with blue gradient
- **Daily Average**: Displays average daily consumption with trend and lime gradient
- **Peak Hours**: Indicates peak usage time with orange gradient

### Real-time Updates
- Energy consumption updates every 3 seconds
- Voltage, current, and power metrics update every 2 seconds
- Sync time updates every second
- LED indicators pulse realistically

### Interactive Elements
- Cards lift on hover with smooth transitions
- Icon scaling on card hover
- Gradient borders and shadows for depth

## Browser Compatibility

Works best in modern browsers:
- Chrome/Edge (v90+)
- Firefox (v88+)
- Safari (v14+)

## Customization

You can customize the dashboard by:
1. Modifying colors in the `tailwind.config` section of `index.html`
2. Adjusting update intervals in `script.js`
3. Adding new metrics or cards by extending the HTML structure with Tailwind classes

## Performance

- Lightweight: Uses CDN for Tailwind CSS (no build required)
- Fast loading: Minimal custom CSS
- Smooth animations: Hardware-accelerated CSS transforms

## License

This project is open source and available for personal and commercial use.
