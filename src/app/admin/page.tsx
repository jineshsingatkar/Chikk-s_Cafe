import { DashboardClient } from '@/components/cafe/DashboardClient';
import { kpiData, revenueData } from '@/lib/data';

export default function AdminDashboardPage() {
  return <DashboardClient kpiData={kpiData} revenueData={revenueData} />;
}
