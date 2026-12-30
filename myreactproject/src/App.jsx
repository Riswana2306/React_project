import { Routes, Route } from 'react-router-dom'
import MainLayout from './layout/MainLayout'
import Home from './pages/Home'
import OutputPage from './pages/OutputPage'
import NotFound from './pages/NotFound'
import { daysList } from './daysList'

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />

        {daysList.map(({ path, label, component: Component }) => (
          <Route
            key={path}
            path={path}
            element={
              <OutputPage title={label}>
                <Component />
              </OutputPage>
            }
          />
        ))}

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
