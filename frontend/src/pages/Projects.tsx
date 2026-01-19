import React from 'react';
import { Card } from '../components/ui/Card';

const Projects = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-white">Projects</h1>
                <button className="bg-primary-600 px-4 py-2 rounded-lg text-white font-medium">Create Project</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5].map((project) => (
                    <Card key={project} className="hover:border-primary-500/50 transition-colors cursor-pointer group">
                        <div className="h-32 bg-gray-800 rounded-lg mb-4 flex items-center justify-center text-gray-600 group-hover:bg-gray-700 transition-colors">
                            Project Cover
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Project {project}</h3>
                        <p className="text-gray-400 text-sm mb-4">A brief description of this project to show on the dashboard.</p>
                        <div className="flex justify-between items-center text-xs text-gray-500">
                            <span>Updated 2h ago</span>
                            <div className="flex -space-x-2">
                                <div className="w-6 h-6 rounded-full bg-blue-500 border border-gray-900"></div>
                                <div className="w-6 h-6 rounded-full bg-purple-500 border border-gray-900"></div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Projects;
