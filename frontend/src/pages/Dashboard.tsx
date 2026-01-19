import React from 'react';
import { Card } from '../components/ui/Card';
import { Activity, CheckCircle2, Folder, Zap } from 'lucide-react';
import clsx from 'clsx';

const StatsCard = ({ icon: Icon, label, value, trend, color }: any) => (
    <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">
        <div className="flex justify-between items-start mb-4">
            <div className={clsx("p-2 rounded-lg bg-gray-800", color)}>
                <Icon size={20} />
            </div>
            <span className={clsx("text-xs font-medium px-2 py-1 rounded-full bg-gray-800", color.replace('text-', 'text-opacity-80 text-'))}>
                {trend}
            </span>
        </div>
        <p className="text-gray-400 text-sm">{label}</p>
        <p className="text-2xl font-bold text-white mt-1">{value}</p>
    </div>
);

const Dashboard = () => {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
                <p className="text-gray-400">Welcome back, Matheus. Here's what's happening with your projects.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    icon={Folder}
                    label="Active Projects"
                    value="12"
                    trend="+2 this week"
                    color="text-blue-500"
                />
                <StatsCard
                    icon={CheckCircle2}
                    label="Tasks Completed"
                    value="48"
                    trend="+15% vs last week"
                    color="text-green-500"
                />
                <StatsCard
                    icon={Zap}
                    label="AI Predictions"
                    value="120"
                    trend="98% accuracy"
                    color="text-purple-500"
                />
                <StatsCard
                    icon={Activity}
                    label="Team Velocity"
                    value="24"
                    trend="Story points / week"
                    color="text-orange-500"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Activity */}
                <div className="lg:col-span-2 space-y-6">
                    <Card title="Recent Activity">
                        <div className="space-y-6">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex gap-4 items-start">
                                    <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center flex-shrink-0 text-xs font-bold">
                                        AS
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-200">
                                            <span className="font-semibold">Alex Smith</span> completed the task <span className="text-primary-400 cursor-pointer hover:underline">Integrate Stripe Payments</span>
                                        </p>
                                        <p className="text-xs text-gray-500 mt-1">2 hours ago • E-commerce Platform</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>

                {/* AI Insights - Highlight */}
                <div>
                    <Card className="bg-gradient-to-b from-purple-900/20 to-gray-900 border-purple-500/20">
                        <div className="flex items-center gap-2 mb-4">
                            <Zap className="text-purple-400 fill-purple-400" size={20} />
                            <h3 className="text-lg font-semibold text-white">AI Insights</h3>
                        </div>
                        <div className="space-y-4">
                            <div className="p-3 bg-purple-900/20 rounded-lg border border-purple-500/10">
                                <p className="text-sm text-gray-200 mb-2 font-medium">Risk Alert</p>
                                <p className="text-xs text-gray-400">
                                    Project <span className="text-white">Mobile App Redesign</span> is trending 3 days behind schedule based on current velocity.
                                </p>
                            </div>
                            <div className="p-3 bg-purple-900/20 rounded-lg border border-purple-500/10">
                                <p className="text-sm text-gray-200 mb-2 font-medium">Optimization</p>
                                <p className="text-xs text-gray-400">
                                    3 tasks in <span className="text-white">Backend API</span> could be parallelized to save ~12 hours.
                                </p>
                            </div>
                            <button className="w-full py-2 bg-purple-600 hover:bg-purple-500 rounded-lg text-sm font-medium text-white transition-colors">
                                Run Deep Analysis
                            </button>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
