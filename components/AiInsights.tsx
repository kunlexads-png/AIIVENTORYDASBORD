import React from 'react';
import { TrendingUp, TrendingDown, Lightbulb } from 'lucide-react';
import { Alert } from '../types';

interface AiInsightsProps {
  strategicInsights: string[];
  alerts: Alert[];
  isLoading: boolean;
}

const SkeletonInsight: React.FC = () => (
    <div className="flex items-start space-x-3 animate-pulse">
        <div className="w-8 h-8 bg-gray-600 rounded-full"></div>
        <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-600 rounded w-full"></div>
            <div className="h-4 bg-gray-600 rounded w-2/3"></div>
        </div>
    </div>
);

const SkeletonAlert: React.FC = () => (
    <div className="flex items-center space-x-3 animate-pulse">
        <div className="w-8 h-8 bg-gray-600 rounded-full"></div>
        <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-600 rounded w-3/4"></div>
            <div className="h-3 bg-gray-600 rounded w-1/2"></div>
        </div>
    </div>
);

const AiInsights: React.FC<AiInsightsProps> = ({ strategicInsights, alerts, isLoading }) => {
    if (isLoading) {
        return (
            <div className="space-y-6">
                <SkeletonInsight />
                <SkeletonAlert />
                <SkeletonAlert />
            </div>
        );
    }

    if (strategicInsights.length === 0 && alerts.length === 0) {
        return (
            <div className="text-center py-8 text-gray-500">
                <p>No special insights or alerts at this time.</p>
            </div>
        );
    }
    
    return (
        <div className="space-y-6">
            {strategicInsights.length > 0 && (
                <div className="space-y-4">
                    {strategicInsights.map((insight, index) => (
                         <div key={index} className="flex items-start space-x-4 p-3 bg-gray-700/50 rounded-lg">
                            <div className="p-2 rounded-full bg-amber-500/20 flex-shrink-0">
                                <Lightbulb className="w-5 h-5 text-amber-400" />
                            </div>
                            <p className="text-sm text-gray-300">{insight}</p>
                        </div>
                    ))}
                </div>
            )}

            {alerts.length > 0 && strategicInsights.length > 0 && <hr className="border-gray-700"/>}

            {alerts.length > 0 && (
                <div className="space-y-4">
                    {alerts.map((alert) => (
                        <div key={alert.productId} className="flex items-start space-x-4">
                            <div className={`p-2 rounded-full flex-shrink-0 ${
                                alert.type === 'FAST_MOVING' ? 'bg-emerald-500/20' : 'bg-amber-500/20'
                            }`}>
                                {alert.type === 'FAST_MOVING' ? (
                                    <TrendingUp className="w-5 h-5 text-emerald-500" />
                                ) : (
                                    <TrendingDown className="w-5 h-5 text-amber-500" />
                                )}
                            </div>
                            <div>
                                <p className="font-semibold text-white">{alert.productName}</p>
                                <p className="text-sm text-gray-400">{alert.metric}: <span className="font-medium text-gray-300">{alert.value}</span></p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AiInsights;