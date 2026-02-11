# DataViz Pro - Data Analysis & Monitoring Platform

A production-ready web application for data analysis and monitoring, built with modern web technologies. Upload datasets, run analyses, visualize statistics, and monitor trends over time.

## Features

### Core Functionality
- **Dataset Upload**: Drag-and-drop interface for CSV and JSON files
- **Automated Analysis**: Statistical analysis with metrics calculation
- **Data Visualization**: Interactive charts and graphs with Recharts
- **Anomaly Detection**: Automatic detection of data anomalies
- **Dataset Management**: View, analyze, and manage all uploaded datasets
- **Real-time Monitoring**: Track KPIs and trends over time

### User Experience
- **Modern SaaS Design**: Clean, professional interface
- **Dark/Light Mode**: Full theme support with smooth transitions
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Toast Notifications**: User-friendly feedback system
- **Loading States**: Smooth loading indicators and skeletons

## Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State Management**: Zustand
- **Charts**: Recharts
- **Database**: Supabase (PostgreSQL)
- **Icons**: Lucide React

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx          # Navigation sidebar
│   │   ├── Topbar.tsx           # Top navigation bar
│   │   └── Layout.tsx           # Main layout wrapper
│   ├── ui/
│   │   ├── KPICard.tsx          # KPI display cards
│   │   ├── DataTable.tsx        # Sortable data table
│   │   ├── UploadZone.tsx       # File upload component
│   │   ├── Modal.tsx            # Reusable modal
│   │   ├── Tabs.tsx             # Tab navigation
│   │   ├── Loader.tsx           # Loading indicators
│   │   └── Toast.tsx            # Toast notifications
│   └── charts/
│       ├── LineChartWrapper.tsx # Line chart component
│       └── BarChartWrapper.tsx  # Bar chart component
├── pages/
│   ├── Dashboard.tsx            # Main dashboard
│   ├── DataUpload.tsx           # Upload interface
│   ├── AnalysisResults.tsx      # Detailed analysis view
│   ├── DatasetHistory.tsx       # Dataset management
│   └── Settings.tsx             # User settings
├── services/
│   └── api.ts                   # API service layer
├── store/
│   └── useStore.ts              # Zustand store
├── types/
│   └── index.ts                 # TypeScript interfaces
├── utils/
│   └── helpers.ts               # Utility functions
├── lib/
│   └── supabase.ts              # Supabase client
├── App.tsx                      # Main app component
└── main.tsx                     # Entry point
```

## Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Supabase account (database is already configured)

### Steps

1. **Install Dependencies**
```bash
npm install
```

2. **Environment Setup**
The Supabase environment variables are already configured in your `.env` file:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

3. **Start Development Server**
```bash
npm run dev
```

4. **Build for Production**
```bash
npm run build
```

5. **Preview Production Build**
```bash
npm run preview
```

## Database Schema

### Tables

#### `datasets`
Stores metadata about uploaded datasets.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| name | text | Dataset name |
| filename | text | Original filename |
| file_type | text | File type (csv/json) |
| row_count | integer | Number of rows |
| column_count | integer | Number of columns |
| file_size | bigint | File size in bytes |
| status | text | Processing status |
| uploaded_at | timestamptz | Upload timestamp |
| user_id | uuid | User identifier |

#### `analysis_results`
Stores analysis results for each dataset.

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| dataset_id | uuid | Foreign key to datasets |
| metrics | jsonb | Statistical metrics |
| charts_data | jsonb | Data for visualizations |
| anomalies | jsonb | Detected anomalies |
| correlations | jsonb | Correlation data |
| success_rate | numeric | Success rate percentage |
| analyzed_at | timestamptz | Analysis timestamp |

## Usage Guide

### 1. Dashboard
The main dashboard provides an overview of your data analysis:
- **KPI Cards**: Total records, anomalies detected, success rate, last analysis time
- **Activity Chart**: Line chart showing trends over time
- **Distribution Chart**: Bar chart showing data distribution
- **Recent Datasets**: Table of recently uploaded datasets

### 2. Upload Data
Upload your datasets for analysis:
1. Navigate to "Upload Data" from the sidebar
2. Drag and drop a CSV or JSON file, or click to browse
3. Review the data preview (first 10 rows)
4. Click "Start Analysis" to begin processing
5. You'll be redirected to the History page automatically

### 3. View Analysis Results
View detailed analysis of your datasets:
1. Navigate to "History" from the sidebar
2. Click the eye icon on any analyzed dataset
3. Explore three tabs:
   - **Summary Statistics**: Mean, median, variance, std deviation, min/max for each numeric column
   - **Charts**: Time series and distribution visualizations
   - **Anomalies**: Detected data anomalies with severity levels

### 4. Manage Datasets
View and manage all your uploaded datasets:
- See all datasets with their status (uploaded/processing/analyzed/error)
- View details like row count, file size, and upload time
- Delete datasets you no longer need
- Click to view analysis results for completed datasets

### 5. Settings
Configure your preferences:
- **Theme**: Switch between light and dark mode
- **API Configuration**: Set custom API endpoint
- **Auto Refresh**: Enable automatic dashboard data refresh

## Sample Data

A sample CSV file (`sample-data.csv`) is included in the project root for testing. It contains 30 rows of time-series data with the following columns:
- timestamp
- value
- category
- status
- metric

## Key Features Explained

### Statistical Analysis
The application automatically calculates:
- Mean (average)
- Median (middle value)
- Variance (spread)
- Standard Deviation
- Minimum and Maximum values
- Q1 and Q3 (quartiles)

### Anomaly Detection
Uses statistical methods to detect outliers:
- Calculates standard deviation
- Flags values that deviate significantly from the mean
- Categorizes anomalies by severity (low/medium/high)

### Data Visualization
Provides multiple chart types:
- **Line Charts**: For time-series analysis and trends
- **Bar Charts**: For distribution and comparisons
- **Interactive**: Hover for detailed information

### Real-time Updates
- Dataset status updates automatically while processing
- Toast notifications for all user actions
- Smooth transitions and loading states

## Architecture Decisions

### State Management
- **Zustand** for global state: Simple, minimal boilerplate
- Stores: theme, datasets, analysis results, toasts, settings
- Reactive updates across all components

### API Layer
- **Supabase Client**: Direct database access with Row Level Security
- **Service Layer**: Abstraction for all database operations
- **Error Handling**: Comprehensive try-catch with user feedback

### Component Design
- **Atomic Design**: Small, reusable components
- **TypeScript**: Full type safety across the application
- **Props Validation**: Strict typing for all component props

### Performance
- **Code Splitting**: React Router lazy loading
- **Optimized Renders**: Proper use of React hooks
- **Database Indexes**: For fast queries on large datasets

## Development Scripts

```bash
# Development server
npm run dev

# Type checking
npm run typecheck

# Linting
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Security

- Row Level Security (RLS) enabled on all tables
- Secure database policies
- Environment variables for sensitive data
- Input validation on all file uploads
- XSS and injection protection

## Future Enhancements

Potential improvements for future versions:
- User authentication and multi-user support
- Export analysis results to PDF/Excel
- Custom analysis algorithms
- Real-time collaboration features
- Advanced filtering and search
- Scheduled analysis jobs
- Email notifications
- API webhooks

## Troubleshooting

### Build Issues
If you encounter build errors:
```bash
rm -rf node_modules dist
npm install
npm run build
```

### Database Connection
If database queries fail, verify your `.env` file contains valid Supabase credentials.

### Type Errors
Run type checking to identify issues:
```bash
npm run typecheck
```

## License

MIT

## Support

For issues or questions, please refer to the documentation or contact support.
