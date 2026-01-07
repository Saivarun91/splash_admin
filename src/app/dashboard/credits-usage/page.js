'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import { Coins, TrendingUp, TrendingDown, Activity, Zap, Download, Filter } from 'lucide-react';
import { useState, useEffect } from 'react';
import { creditsAPI } from '@/lib/api';

export default function CreditsUsagePage() {
  const [timeRange, setTimeRange] = useState('month');
  const [loading, setLoading] = useState(true);
  const [usageData, setUsageData] = useState([]);

  useEffect(() => {
    const fetchCreditsUsage = async () => {
      setLoading(true);
      try {
        const data = await creditsAPI.getAllOrganizationsUsage();
        if (data.organizations) {
          // Transform backend data to match frontend format
          const transformed = data.organizations.map(org => {
            const totalDebits = org.summary?.total_debits || 0;
            const currentBalance = org.organization?.current_balance || 0;
            const totalCredits = currentBalance + totalDebits; // Approximate total
            
            return {
              organization: org.organization?.name || 'Unknown',
              organizationId: org.organization?.id || '',
              creditsUsed: totalDebits,
              creditsRemaining: currentBalance,
              totalCredits: totalCredits || currentBalance,
              usagePercent: totalCredits > 0 ? Math.round((totalDebits / totalCredits) * 100) : 0,
            };
          });
          setUsageData(transformed);
        }
      } catch (error) {
        console.error('Failed to fetch credits usage:', error);
        setUsageData([]);
      } finally {
        setLoading(false);
      }
    };
    fetchCreditsUsage();
  }, []);

  // Mock data fallback
  const mockUsageData = [
    { organization: 'Acme Corp', organizationId: 'org-1', creditsUsed: 8500, creditsRemaining: 1500, totalCredits: 10000, usagePercent: 85 },
    { organization: 'Tech Solutions', organizationId: 'org-2', creditsUsed: 3200, creditsRemaining: 1800, totalCredits: 5000, usagePercent: 64 },
    { organization: 'Creative Studio', organizationId: 'org-3', creditsUsed: 12000, creditsRemaining: 3000, totalCredits: 15000, usagePercent: 80 },
    { organization: 'Design Co', organizationId: 'org-4', creditsUsed: 4500, creditsRemaining: 500, totalCredits: 5000, usagePercent: 90 },
  ];

  const monthlyUsage = [
    { month: 'Jan', credits: 12000, debit: 10000, credit: 2000 },
    { month: 'Feb', credits: 15000, debit: 12000, credit: 3000 },
    { month: 'Mar', credits: 18000, debit: 15000, credit: 3000 },
    { month: 'Apr', credits: 22000, debit: 18000, credit: 4000 },
    { month: 'May', credits: 25000, debit: 20000, credit: 5000 },
  ];

  const displayData = usageData.length > 0 ? usageData : mockUsageData;
  const totalCreditsUsed = displayData.reduce((sum, org) => sum + org.creditsUsed, 0);
  const totalCreditsRemaining = displayData.reduce((sum, org) => sum + org.creditsRemaining, 0);
  const totalCredits = displayData.reduce((sum, org) => sum + org.totalCredits, 0);
  const averageUsage = displayData.length > 0 ? Math.round(totalCreditsUsed / displayData.length) : 0;

  if (loading) {
    return (
      <>
        <div className="flex items-center justify-center h-64">
          <div className="flex flex-col items-center gap-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <div className="text-gray-500 dark:text-gray-400">Loading credits usage...</div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Credits Usage
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2 text-lg">
              Monitor and analyze credits consumption across all organizations
            </p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-sm font-medium">
              <Filter size={18} />
              Filters
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-sm font-medium">
              <Download size={18} />
              Export
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl p-5 border border-blue-200 dark:border-blue-800">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-blue-900 dark:text-blue-300">Total Credits Used</p>
              <Coins className="text-blue-600 dark:text-blue-400" size={20} />
            </div>
            <p className="text-3xl font-bold text-blue-900 dark:text-blue-100">{totalCreditsUsed.toLocaleString()}</p>
            <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">
              {((totalCreditsUsed / totalCredits) * 100).toFixed(1)}% of total
            </p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl p-5 border border-green-200 dark:border-green-800">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-green-900 dark:text-green-300">Average Usage</p>
              <TrendingUp className="text-green-600 dark:text-green-400" size={20} />
            </div>
            <p className="text-3xl font-bold text-green-900 dark:text-green-100">{averageUsage.toLocaleString()}</p>
            <p className="text-xs text-green-700 dark:text-green-300 mt-1">Per organization</p>
          </div>
          <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 rounded-xl p-5 border border-yellow-200 dark:border-yellow-800">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-yellow-900 dark:text-yellow-300">Remaining Credits</p>
              <TrendingDown className="text-yellow-600 dark:text-yellow-400" size={20} />
            </div>
            <p className="text-3xl font-bold text-yellow-900 dark:text-yellow-100">{totalCreditsRemaining.toLocaleString()}</p>
            <p className="text-xs text-yellow-700 dark:text-yellow-300 mt-1">
              {((totalCreditsRemaining / totalCredits) * 100).toFixed(1)}% remaining
            </p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl p-5 border border-purple-200 dark:border-purple-800">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-purple-900 dark:text-purple-300">Total Allocated</p>
              <Zap className="text-purple-600 dark:text-purple-400" size={20} />
            </div>
            <p className="text-3xl font-bold text-purple-900 dark:text-purple-100">{totalCredits.toLocaleString()}</p>
            <p className="text-xs text-purple-700 dark:text-purple-300 mt-1">Across all orgs</p>
          </div>
        </div>

        {/* Monthly Usage Chart */}
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-200 dark:border-gray-800 p-6 lg:p-8 hover:shadow-xl transition-shadow duration-300">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Monthly Credits Usage
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Track credits consumption trends over time
              </p>
            </div>
            <div className="flex gap-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
              {['month', 'week', 'day'].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                    timeRange === range
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {range.charAt(0).toUpperCase() + range.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={monthlyUsage}>
              <defs>
                <linearGradient id="colorDebit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorCredit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-800" />
              <XAxis
                dataKey="month"
                className="text-gray-600 dark:text-gray-400"
                tick={{ fill: 'currentColor', fontSize: 12 }}
                stroke="currentColor"
              />
              <YAxis
                className="text-gray-600 dark:text-gray-400"
                tick={{ fill: 'currentColor', fontSize: 12 }}
                stroke="currentColor"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.98)',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                }}
              />
              <Legend />
              <Area type="monotone" dataKey="debit" stackId="1" stroke="#ef4444" fill="url(#colorDebit)" name="Debits" />
              <Area type="monotone" dataKey="credit" stackId="1" stroke="#10b981" fill="url(#colorCredit)" name="Credits" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Organization Usage Table */}
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-200 dark:border-gray-800 overflow-hidden">
          <div className="p-6 border-b border-gray-200 dark:border-gray-800 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <Activity className="text-blue-600 dark:text-blue-400" size={20} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  Credits Usage by Organization
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Detailed breakdown of credits consumption per organization
                </p>
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    Organization
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    Credits Used
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    Credits Remaining
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    Total Credits
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    Usage %
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
                {displayData.map((org, index) => {
                  const usagePercent = ((org.creditsUsed / org.totalCredits) * 100).toFixed(1);
                  const isHighUsage = usagePercent > 90;
                  const isMediumUsage = usagePercent > 70 && usagePercent <= 90;
                  return (
                    <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                            <Coins className="text-blue-600 dark:text-blue-400" size={18} />
                          </div>
                          <div className="text-sm font-semibold text-gray-900 dark:text-white">
                            {org.organization}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-semibold text-gray-900 dark:text-white">
                          {org.creditsUsed.toLocaleString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {org.creditsRemaining.toLocaleString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {org.totalCredits.toLocaleString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 min-w-[100px]">
                            <div
                              className={`h-2.5 rounded-full transition-all ${
                                isHighUsage ? 'bg-red-500' : isMediumUsage ? 'bg-yellow-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${Math.min(usagePercent, 100)}%` }}
                            />
                          </div>
                          <span className={`text-sm font-semibold w-14 text-right ${
                            isHighUsage ? 'text-red-600 dark:text-red-400' : 
                            isMediumUsage ? 'text-yellow-600 dark:text-yellow-400' : 
                            'text-green-600 dark:text-green-400'
                          }`}>
                            {usagePercent}%
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-3 py-1 text-xs font-semibold rounded-full ${
                            isHighUsage
                              ? 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-300'
                              : isMediumUsage
                              ? 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-300'
                              : 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-300'
                          }`}
                        >
                          {isHighUsage ? 'High' : isMediumUsage ? 'Medium' : 'Low'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

