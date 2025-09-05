import { Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export default function Overview() {
  const summary = [
    { title: "Total Projects", value: 12 },
    { title: "Earnings", value: "$5,400" },
    { title: "Tasks Due", value: 4 }
  ];

  const recentActivities = [
    "Completed Website Redesign",
    "Submitted Proposal to Client A",
    "Updated Portfolio"
  ];

  const barData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Earnings ($)',
        data: [1200, 1900, 3000, 2500, 2200, 4000],
        backgroundColor: 'rgba(34,197,94,0.7)',
      },
    ],
  };

  const pieData = {
    labels: ['Completed', 'In Progress', 'Pending'],
    datasets: [
      {
        label: 'Projects Status',
        data: [5, 4, 3],
        backgroundColor: [
          'rgba(34,197,94,0.7)',
          'rgba(59,130,246,0.7)',
          'rgba(245,158,11,0.7)'
        ],
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' },
      title: { display: true, text: 'Monthly Earnings' },
    },
  };

  const pieOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' },
      title: { display: true, text: 'Project Status Distribution' },
    },
  };

  return (
   <div className="space-y-6 w-full">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
    {summary.map((item, index) => (
      <div key={index} className="bg-white dark:bg-gray-200 dark:bg-gray-800 p-6 rounded-lg shadow hover:shadow-lg transition-shadow w-full">
        <h3 className="text-gray-500 dark:text-gray-900">{item.title}</h3>
        <p className="text-2xl font-bold mt-2">{item.value}</p>
      </div>
    ))}
  </div>

  <div className="bg-white dark:bg-gray-200 p-6 rounded-lg shadow w-full">
    <h3 className="text-xl font-semibold mb-4">Recent Activities</h3>
    <ul className="list-disc list-inside space-y-2">
      {recentActivities.map((act, index) => (
        <li key={index} className="text-gray-700 dark:text-gray-900">{act}</li>
      ))}
    </ul>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
    <div className="bg-white dark:bg-gray-200 p-6 rounded-lg shadow w-full">
      <Bar data={barData} options={chartOptions} />
    </div>
    <div className="bg-white dark:bg-gray-200 p-6 rounded-lg shadow w-full">
      <Pie data={pieData} options={pieOptions} />
    </div>
  </div>
</div>


  );
}
