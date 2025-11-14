import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sprout, TrendingUp, CloudRain, DollarSign, Calendar, AlertTriangle } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import { cropAPI, expenseAPI, weatherAPI } from '../services/api';

const Dashboard: React.FC = () => {
  const [crops, setCrops] = useState([]);
  const [expenseSummary, setExpenseSummary] = useState<any>(null);
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [cropsRes, expenseRes] = await Promise.all([
        cropAPI.getAll(),
        expenseAPI.getSummary(),
      ]);

      setCrops((cropsRes as any).data || []);
      setExpenseSummary((expenseRes as any).data);

      // Try to get weather if geolocation available
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (position) => {
          const weatherRes = await weatherAPI.getWeather(
            position.coords.latitude,
            position.coords.longitude
          );
          setWeather((weatherRes as any).data);
        });
      }
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    {
      title: 'Active Crops',
      value: crops.length,
      icon: Sprout,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Monthly Expenses',
      value: `₹${expenseSummary?.totalExpense?.toLocaleString() || 0}`,
      icon: DollarSign,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Temperature',
      value: weather ? `${Math.round(weather.temperature)}°C` : '--',
      icon: CloudRain,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
    {
      title: 'Upcoming Tasks',
      value: '5',
      icon: Calendar,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="page-title">Dashboard</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="hover:shadow-soft-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <h2 className="section-title">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-4">
              <Link
                to="/crops/new"
                className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all text-center"
              >
                <Sprout className="w-8 h-8 mx-auto mb-2 text-primary-600" />
                <p className="font-medium text-gray-700">Add Crop</p>
              </Link>
              <Link
                to="/crops/scan"
                className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all text-center"
              >
                <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-orange-600" />
                <p className="font-medium text-gray-700">Scan Disease</p>
              </Link>
              <Link
                to="/market"
                className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all text-center"
              >
                <TrendingUp className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                <p className="font-medium text-gray-700">Market Prices</p>
              </Link>
              <Link
                to="/expenses/new"
                className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all text-center"
              >
                <DollarSign className="w-8 h-8 mx-auto mb-2 text-green-600" />
                <p className="font-medium text-gray-700">Add Expense</p>
              </Link>
            </div>
          </Card>

          <Card>
            <h2 className="section-title">Recent Crops</h2>
            <div className="space-y-3">
              {crops.slice(0, 4).map((crop: any) => (
                <div key={crop.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{crop.cropName}</p>
                    <p className="text-sm text-gray-500">{crop.variety || 'Standard variety'}</p>
                  </div>
                  <Badge variant={crop.status === 'GROWING' ? 'success' : 'info'}>
                    {crop.status}
                  </Badge>
                </div>
              ))}
              {crops.length === 0 && (
                <p className="text-center text-gray-500 py-8">No crops added yet</p>
              )}
            </div>
          </Card>
        </div>

        {/* Weather Widget */}
        {weather && (
          <Card>
            <h2 className="section-title">Today's Weather</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <p className="text-sm text-gray-600">Temperature</p>
                <p className="text-xl font-bold text-gray-900">{Math.round(weather.temperature)}°C</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Humidity</p>
                <p className="text-xl font-bold text-gray-900">{weather.humidity}%</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Wind Speed</p>
                <p className="text-xl font-bold text-gray-900">{weather.windSpeed} km/h</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Condition</p>
                <p className="text-xl font-bold text-gray-900 capitalize">{weather.description}</p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
