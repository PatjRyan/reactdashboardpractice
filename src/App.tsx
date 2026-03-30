import { useEffect } from 'react'
import Dashboard from './components/dashboard/Dashboard'
import { useDashboardStore } from './store/useDashboardStore'
import './App.css'

function App() {
  const setWidgets = useDashboardStore(state => state.setWidgets);

  useEffect(() => {
    setWidgets([
      {
        id: '1',
        type: 'Graph',
        layout: { i: '1', x: 0, y: 0, w: 4, h: 4 }
      },
      {
        id: '2',
        type: 'Table',
        layout: { i: '2', x: 4, y: 0, w: 4, h: 2 }
      },
      {
        id: '3',
        type: 'Chart',
        layout: { i: '3', x: 0, y: 4, w: 8, h: 4 }
      },
      {
        id: '4',
        type: 'News',
        layout: { i: '4', x: 8, y: 0, w: 6, h: 8 }
      },
      {
        id: '5',
        type: 'Todo',
        layout: { i: '5', x: 0, y: 8, w: 4, h: 6 }
      }
    ]);
  }, [setWidgets]);

  return (
    <div className="min-h-screen bg-gray-100">
      <Dashboard />
    </div>
  )
}

export default App
