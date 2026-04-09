# 🌬️ Air Quality Monitoring Dashboard - Frontend

> **Modern, Real-Time Air Quality Monitoring Dashboard**
> Built with Next.js 16, TypeScript, Tailwind CSS, Socket.IO, and Recharts

![Status](https://img.shields.io/badge/status-production%20ready-success)
![License](https://img.shields.io/badge/license-MIT-blue)
![Node](https://img.shields.io/badge/node-18%2B-green)

---

## 🎯 Features

✨ **Real-Time Monitoring**
- Live sensor data updates via Socket.IO
- PM2.5, AQI, Gas levels, Temperature, Humidity tracking
- Unified Air Quality Score (UAQS) and Cognitive Risk Index (CRI)

📊 **Advanced Visualizations**
- Multi-line charts for PM2.5, UAQS, and CRI trends
- Gauge meters with threshold indicators
- Responsive grid layout with Recharts

🎯 **Smart Sensitivity Modes**
- Normal, Child, Elderly, and Asthma modes
- Dynamic threshold adjustment based on sensitivity
- Color-coded status indicators

🚨 **Alert System**
- Real-time alerts for air quality changes
- Severity-based notifications (Info, Warning, Danger)
- Alert history with timestamps

🎨 **Modern UI**
- ShadCN UI components
- Gradient cards and smooth animations
- Dark mode compatible
- Mobile-responsive design

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS v4 + ShadCN UI
- **Charts**: Recharts
- **Real-Time**: Socket.IO Client
- **State Management**: Zustand
- **Icons**: Lucide React
- **Type Safety**: TypeScript

## Getting Started

### Installation

```bash
npm install
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js app directory
├── components/             # React components
│   ├── Dashboard.tsx
│   ├── MetricCard.tsx
│   ├── StatusBadge.tsx
│   ├── ChartSection.tsx
│   ├── AlertPanel.tsx
│   ├── SensitivityModeSelector.tsx
│   ├── GaugeMeter.tsx
│   ├── ui/                # ShadCN UI components
│   └── index.ts
├── lib/
│   ├── socket.ts          # Socket.IO client
│   └── utils.ts
├── store/
│   └── airQualityStore.ts # Zustand store
└── types/
    └── index.ts           # TypeScript types
```

## Features Explained

### Real-Time Data Updates
- Connects via Socket.IO to backend server
- Listens to "sensor-update" events
- Automatically generates data history
- Mock data for demo mode

### Air Quality Status
- Green (GOOD): Safe for all
- Yellow (MODERATE): Sensitive groups should limit exposure
- Red (DANGER): Everyone should avoid outdoor activities

### Sensitivity Modes
Adjust thresholds for different user groups:
- Normal: Standard adult thresholds
- Child: Lower sensitivity thresholds
- Elderly: Lower sensitivity thresholds
- Asthma: Lowest thresholds for safety

### Data Visualization
- PM2.5 trends over time
- UAQS and CRI trend lines
- Environmental data (temperature, humidity)
- Gauge meters with threshold zones

### Alert Management
- Automatic alerts on status changes
- Manual alert dismissal
- Color-coded severity levels
- Time-stamped history

## Configuration

### Socket.IO URL
Edit `src/lib/socket.ts` to change the backend URL:

```typescript
export const initializeSocket = (url: string = "http://localhost:3001")
```

## Data Format

Expected sensor data format:

```typescript
{
  pm25: number,          // Fine particulate matter
  aqi: number,           // Air Quality Index
  mq135_ppm: number,     // Gas level
  aci: number,           // Air composition index
  uaqs: number,          // Unified Air Quality Score
  cri: number,           // Cognitive Risk Index
  temp: number,          // Temperature (°C)
  humidity: number,      // Humidity (%)
  exposure: number,      // Exposure level
  timestamp: number      // Unix timestamp
}
```

## Development

### Add a Component
1. Create in `src/components/`
2. Export from `src/components/index.ts`
3. Import in Dashboard

### Update State
Modify `src/store/airQualityStore.ts`

### Add Types
Add to `src/types/index.ts`

## Performance Notes

- Charts limited to 100 data points
- Alerts limited to 20 items
- Efficient state updates with Zustand
- Memoized chart calculations
- Optimized re-renders

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions

## Future Enhancements

- Dark mode toggle
- Export data to CSV/PDF
- Custom threshold configuration
- Multi-location comparison
- Health recommendations
- Historical analytics
- Mobile app

## License

MIT

---

**Built with ❤️ for IoT Air Quality Monitoring**
