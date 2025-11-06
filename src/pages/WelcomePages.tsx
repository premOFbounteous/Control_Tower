import { useNavigate } from 'react-router-dom';
import { CheckCircleIcon, Squares2X2Icon } from '@heroicons/react/24/solid';
import rawData from '../data/dummyData.json';
import type { AppData } from '../data/types';

const data: AppData = rawData;

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 text-gray-800">
      <div className="text-center">
        {/* Logo */}
        <Squares2X2Icon className="mx-auto h-12 w-12 text-gray-400" />

        {/* Welcome Text */}
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-900">
          Welcome to Control Tower
        </h1>
        <p className="mt-4 max-w-lg text-lg text-gray-600">
          Create customized dashboards to monitor policies, track
          metrics, and manage your governance, risk, and compliance
          requirements in one place.
        </p>

        {/* CTA Button */}
        <button
          onClick={() => navigate('/add-metrics')}
          className="mt-8 flex items-center gap-2 rounded-lg bg-gray-900 px-6 py-3 text-lg font-semibold text-white shadow-sm transition hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"
        >
          Create Your Dashboard
          <span aria-hidden="true">&rarr;</span>
        </button>

        {/* Features */}
        <div className="mt-12 flex justify-center gap-8">
          {data.welcomeStats.map((stat) => (
            <div key={stat.id} className="flex items-center gap-2 text-gray-600">
              <CheckCircleIcon className="h-5 w-5 text-green-500" />
              <span className="font-medium">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}