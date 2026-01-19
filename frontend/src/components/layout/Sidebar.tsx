import React from 'react';
import { LayoutDashboard, FolderKanban, Settings, Plus, Sparkles } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import clsx from 'clsx';

const Sidebar = () => {
    const location = useLocation();

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: FolderKanban, label: 'Projects', path: '/projects' },
        { icon: Settings, label: 'Settings', path: '/settings' },
    ];

    return (
        <div className="w-64 h-screen bg-gray-900 border-r border-gray-800 flex flex-col">
            <div className="p-6">
                <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-white mb-8">
                    <Sparkles className="w-6 h-6 text-primary-500" />
                    <span>AI-PM Tool</span>
                </div>

                <button className="w-full bg-primary-600 hover:bg-primary-500 text-white p-3 rounded-lg flex items-center justify-center gap-2 transition-all font-medium shadow-lg shadow-primary-900/20 mb-6">
                    <Plus size={18} />
                    <span>New Project</span>
                </button>

                <nav className="flex flex-col gap-1">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={clsx(
                                    "flex items-center gap-3 px-4 py-3 rounded-md transition-colors",
                                    isActive
                                        ? "bg-gray-800 text-white"
                                        : "text-gray-400 hover:bg-gray-800/50 hover:text-gray-200"
                                )}
                            >
                                <item.icon size={20} />
                                <span className="font-medium">{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div className="mt-auto p-6 border-t border-gray-800">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-primary-500 flex items-center justify-center text-white font-bold">
                        MB
                    </div>
                    <div>
                        <p className="text-sm font-medium text-white">Matheus B.</p>
                        <p className="text-xs text-gray-500">Pro Plan</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
