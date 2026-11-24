import { createRoutesFromElements, Route } from 'react-router'
import App from './components/App.tsx'
import Home from './pages/Home.tsx'
<<<<<<< HEAD
import ResourcesPage from './pages/ResourcesPage.tsx'
=======
import UnitPage from './pages/UnitPage.tsx'
>>>>>>> main

export default createRoutesFromElements(
  <Route path="/" element={<App />}>
    <Route index element={<Home />} />
<<<<<<< HEAD
    <Route path="resources" element={<ResourcesPage />} />
=======
    <Route path="units/:unitId" element={<UnitPage />} />
>>>>>>> main
  </Route>,
)
