import { Card } from "@repo/ui/card";
import { LineChart, BarChart, PieChart } from "@repo/ui/charts";
import { useTranslations } from "next-intl";


function Dashboard() {
  const t = useTranslations("common");

  // Sample data for charts
  const lineData = {
    xAxis: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    series: [
      {
        name: 'Sales',
        data: [120, 200, 150, 80, 70, 110]
      },
      {
        name: 'Revenue',
        data: [220, 182, 191, 234, 290, 330]
      }
    ]
  };

  const barData = {
    xAxis: ['Q1', 'Q2', 'Q3', 'Q4'],
    series: [
      {
        name: 'Target',
        data: [100, 120, 150, 180]
      },
      {
        name: 'Actual',
        data: [90, 110, 140, 170]
      }
    ]
  };

  const pieData = [
    { name: 'Desktop', value: 40 },
    { name: 'Mobile', value: 35 },
    { name: 'Tablet', value: 25 }
  ];

  return (
    <div className="w-full grid grid-co space-y-6">
      <Card title={t("dashboard.title")} href="#">
        {t("dashboard.welcome")}
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Sales Trend</h3>
          <LineChart data={lineData} />
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Quarterly Performance</h3>
          <BarChart data={barData} />
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow max-w-md mx-auto">
        <h3 className="text-lg font-semibold mb-4 text-center">Device Usage</h3>
        <PieChart data={pieData} />
      </div>
    </div>
  );
}

export default Dashboard;
