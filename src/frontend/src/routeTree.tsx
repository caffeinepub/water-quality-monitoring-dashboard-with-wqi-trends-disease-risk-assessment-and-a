import { createRootRoute, createRoute, Outlet } from '@tanstack/react-router';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { DataEntryPage } from './pages/DataEntryPage';
import { MeasurementsPage } from './pages/MeasurementsPage';
import { TrendsPage } from './pages/TrendsPage';
import { RiskPage } from './pages/RiskPage';
import { AlertsPage } from './pages/AlertsPage';
import { MethodologyPage } from './pages/MethodologyPage';

const rootRoute = createRootRoute({
  component: () => (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: DataEntryPage,
});

const dataEntryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/data-entry',
  component: DataEntryPage,
});

const measurementsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/measurements',
  component: MeasurementsPage,
});

const trendsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/trends',
  component: TrendsPage,
});

const riskRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/risk',
  component: RiskPage,
});

const alertsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/alerts',
  component: AlertsPage,
});

const methodologyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/methodology',
  component: MethodologyPage,
});

export const routeTree = rootRoute.addChildren([
  indexRoute,
  dataEntryRoute,
  measurementsRoute,
  trendsRoute,
  riskRoute,
  alertsRoute,
  methodologyRoute,
]);
