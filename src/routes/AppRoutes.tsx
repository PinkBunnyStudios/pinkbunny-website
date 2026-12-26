import { Route, Routes } from 'react-router'
import ContactModule from '~/features/contact/pages/ContactModule'
import HomeModule from '~/features/home/pages/HomeModule'
import NotFoundModule from '~/features/not-found/pages/NotFoundModule'
import PortfolioModule from '~/features/portfolio/pages/PortfolioModule'
import TeamModule from '~/features/team/pages/TeamModule'
import TeamProfileModule from '~/features/team/pages/TeamProfileModule'
import { mapRoutes } from '~/shared/routes/routesMap'
import MainLayout from './MainLayout'

const AppRoutes = () => (
  <Routes>
    <Route element={<MainLayout />}>
      <Route path={mapRoutes.home} element={<HomeModule />} />
      <Route path="/index.html" element={<HomeModule />} />
      <Route path={mapRoutes.portfolio} element={<PortfolioModule />} />
      <Route path={mapRoutes.team} element={<TeamModule />} />
      <Route path={mapRoutes.teamProfile} element={<TeamProfileModule />} />
      <Route path={mapRoutes.contact} element={<ContactModule />} />
    </Route>
    <Route path="*" element={<NotFoundModule />} />
  </Routes>
)

export default AppRoutes
