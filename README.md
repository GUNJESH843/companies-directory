# Companies Directory — Frontend Assessment

React + Vite + Material UI frontend that displays a directory of companies with advanced filtering, sorting, and pagination capabilities.

## 🎯 Features

- **Data Display**: Clean table layout on desktop, responsive card view on mobile
- **Search**: Search companies by name or industry with real-time filtering
- **Filters**: Filter by industry and location with dropdown controls
- **Sorting**: Sort by name (A-Z, Z-A), employees (high-low, low-high), or founded year (newest-oldest)
- **Pagination**: 5 companies per page with full pagination controls
- **Loading States**: Spinner during data fetch
- **Error Handling**: Error alerts with reload functionality
- **Responsive Design**: Adapts seamlessly to all screen sizes
- **Mock API**: Uses static JSON file (`public/companies.json`) for data

## 🚀 Tech Stack

- **React 18** - UI library with hooks for state management
- **Vite** - Fast build tool and dev server
- **Material UI (MUI)** - Component library for polished UI
- **Emotion** - CSS-in-JS styling (MUI dependency)

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps

1. **Clone or download the repository**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```
   Output will be in the `dist/` folder

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
companies-directory/
├── public/
│   └── companies.json          # Mock API data (12 sample companies)
├── src/
│   ├── components/
│   │   ├── CompanyDirectory.jsx    # Main container with data fetching & state
│   │   ├── Filters.jsx             # Search, filter, and sort controls
│   │   └── CompanyTable.jsx        # Table/card view with pagination
│   ├── App.jsx                 # Root component
│   └── main.jsx               # Entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Implementation Highlights

### State Management
- **React Hooks** (`useState`, `useEffect`, `useMemo`) for efficient state handling
- Centralized state in `CompanyDirectory.jsx`
- Memoized computed values to prevent unnecessary re-renders

### Filtering Logic
- **Search**: Case-insensitive partial match on company name and industry
- **Industry Filter**: Exact match on selected industry
- **Location Filter**: Exact match on selected location
- Filters work together (AND logic)

### Sorting
- 6 sort options covering all key fields
- Handles both string and numeric comparisons
- Ascending/descending support

### Responsive Design
- **Desktop (≥600px)**: Full table with columns
- **Mobile (<600px)**: Card layout for better touch interaction
- Uses MUI's `useMediaQuery` hook for breakpoint detection

### UX Considerations
- Loading spinner prevents blank screen during fetch
- Error alerts with reload button for failed requests
- "No results" message when filters return empty set
- Pagination resets intelligently when filter results change
- Refresh button to manually reload data

## 🌐 Deployment

### Deploy to Netlify

1. **Via Git (Recommended)**
   - Push your code to GitHub
   - Go to [Netlify](https://netlify.com) → "Add new site" → "Import from Git"
   - Select your repository
   - Build settings:
     - **Build command**: `npm run build`
     - **Publish directory**: `dist`
   - Click "Deploy site"

2. **Via Netlify CLI**
   ```bash
   npm install -g netlify-cli
   npm run build
   netlify deploy --prod --dir=dist
   ```

3. **Manual Deploy**
   - Run `npm run build`
   - Drag and drop the `dist/` folder to Netlify's deploy UI

### Deploy to Vercel

```bash
npm install -g vercel
npm run build
vercel --prod
```

## 📊 Sample Data

The project includes 12 sample Indian companies across various industries:
- Software, Agriculture, Data Science, Media, Manufacturing
- Healthcare, EdTech, FinTech, Logistics, Design, Biotech, Real Estate

**To add more companies**: Edit `public/companies.json` following the same schema:
```json
{
  "id": 13,
  "name": "Company Name",
  "industry": "Industry Type",
  "location": "City, India",
  "employees": 100,
  "founded": 2020
}
```

## 🎯 Assignment Requirements Met

✅ **Frontend Development (React.js)**: Built with React 18 + Vite  
✅ **Responsive UI**: Table for desktop, cards for mobile  
✅ **Filter Controls**: Search, industry dropdown, location dropdown  
✅ **Loading/Error States**: CircularProgress spinner + error alerts  
✅ **State Management**: React hooks (`useState`, `useEffect`, `useMemo`)  
✅ **API Integration**: Mock API via static JSON file  

### Bonus Features Implemented
✅ **Pagination**: 5 rows per page with navigation controls  
✅ **Sorting**: 6 sort options (name, employees, founded year)  
✅ **UI Library**: Material UI for professional appearance  
✅ **Deployment**: Ready to deploy to Netlify/Vercel  

## 🔧 Future Enhancements

If expanding this project, consider:
- Connect to real backend API (Node.js + Express + MongoDB)
- Add company detail modal/page
- Implement infinite scroll as alternative to pagination
- Add "Export to CSV" functionality
- Include company logo images
- Add more filter options (employee range, year range)
- Implement favorites/bookmarking
- Add dark mode toggle
- Unit tests with Vitest + React Testing Library

## 👨‍💻 Development Notes

- **Component Architecture**: Modular design with clear separation of concerns
- **Performance**: `useMemo` prevents unnecessary recalculations
- **Accessibility**: Semantic HTML, proper ARIA labels
- **Code Quality**: Clean, readable code with consistent formatting
- **Scalability**: Easy to extend with additional features or connect to real API

## 📝 License

This is a take-home assessment project for Frontlines Edutech.

---

**Built with ❤️ using React + Vite + Material UI**
