'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { useUsageStore } from '@/lib/store/usageStore';
import { useChatStore } from '@/lib/store/chatStore';
import { useProviders } from '@/lib/hooks/useProviders';
import { BarChart3, DollarSign, MessageSquare, TrendingUp, Clock, Cpu } from 'lucide-react';
import { useState, useEffect } from 'react';
import { UsageStats } from '@/types';

const defaultUsage: UsageStats = {
  totalTokens: 0,
  totalCost: 0,
  totalRequests: 0,
  providerUsage: {},
  modelUsage: {},
  dailyUsage: {},
};

export function UsageTracker() {
  const { getTotalUsage, getUsageForProvider, getUsageForModel } = useUsageStore();
  const { selectedProvider, selectedModel } = useChatStore();
  const { selectedProvider: provider } = useProviders();
  const [usage, setUsage] = useState<UsageStats>(defaultUsage);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    setUsage(getTotalUsage());
  }, [getTotalUsage]);

  useEffect(() => {
    if (isMounted) {
      setUsage(getTotalUsage());
    }
  }, [getTotalUsage, isMounted]);

  // Don't render until mounted to prevent hydration mismatch
  if (!isMounted) {
    return (
      <Card className="w-full">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center space-x-2 text-lg">
            <BarChart3 className="h-5 w-5 text-blue-600" />
            <span>API Usage Analytics</span>
          </CardTitle>
          <CardDescription className="text-sm">
            Monitor your API consumption and costs across all providers
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg border bg-blue-50 text-blue-600 border-blue-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <MessageSquare className="w-4 h-4" />
                  <span className="text-xs font-medium">Total Requests</span>
                </div>
                <span className="text-sm font-bold">-</span>
              </div>
            </div>
            <div className="p-3 rounded-lg border bg-green-50 text-green-600 border-green-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-xs font-medium">Total Tokens</span>
                </div>
                <span className="text-sm font-bold">-</span>
              </div>
            </div>
            <div className="p-3 rounded-lg border bg-purple-50 text-purple-600 border-purple-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <DollarSign className="w-4 h-4" />
                  <span className="text-xs font-medium">Total Cost</span>
                </div>
                <span className="text-sm font-bold">-</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const formatCost = (cost: number): string => {
    return `$${cost.toFixed(3)}`;
  };

  const getProviderUsage = () => {
    if (!selectedProvider) return null;
    return getUsageForProvider(selectedProvider);
  };

  const getModelUsage = () => {
    if (!selectedModel) return null;
    return getUsageForModel(selectedModel);
  };

  const getDailyUsagePercentage = () => {
    const today = new Date().toISOString().split('T')[0];
    const todayUsage = usage.dailyUsage[today] || 0;
    const dailyLimit = 100000;
    return Math.min((todayUsage / dailyLimit) * 100, 100);
  };

  const StatCard = ({ icon: Icon, label, value, color = "blue" }: {
    icon: any;
    label: string;
    value: string;
    color?: "blue" | "green" | "purple";
  }) => {
    const colorClasses = {
      blue: "bg-blue-50 text-blue-600 border-blue-200",
      green: "bg-green-50 text-green-600 border-green-200",
      purple: "bg-purple-50 text-purple-600 border-purple-200",
    };

    return (
      <div className={`p-3 rounded-lg border ${colorClasses[color]}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon className="w-4 h-4" />
            <span className="text-xs font-medium">{label}</span>
          </div>
          <span className="text-sm font-bold">{value}</span>
        </div>
      </div>
    );
  };

  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center space-x-2 text-lg">
          <BarChart3 className="h-5 w-5 text-blue-600" />
          <span>API Usage Analytics</span>
        </CardTitle>
        <CardDescription className="text-sm">
          Monitor your API consumption and costs across all providers
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Overall Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <StatCard
            icon={MessageSquare}
            label="Total Requests"
            value={formatNumber(usage.totalRequests)}
            color="blue"
          />
          <StatCard
            icon={TrendingUp}
            label="Total Tokens"
            value={formatNumber(usage.totalTokens)}
            color="green"
          />
          <StatCard
            icon={DollarSign}
            label="Total Cost"
            value={formatCost(usage.totalCost)}
            color="purple"
          />
        </div>

        {/* Daily Usage Progress */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium">Daily Usage</span>
            </div>
            <Badge variant="outline" className="text-xs">
              {formatNumber(usage.dailyUsage[new Date().toISOString().split('T')[0]] || 0)} / 100K
            </Badge>
          </div>
          <Progress value={getDailyUsagePercentage()} className="h-2" />
          <div className="flex justify-between text-xs text-gray-500">
            <span>{getDailyUsagePercentage().toFixed(1)}% of daily limit</span>
            <span>{100000 - (usage.dailyUsage[new Date().toISOString().split('T')[0]] || 0)} tokens remaining</span>
          </div>
        </div>

        {/* Current Provider Usage */}
        {selectedProvider && provider && (
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Cpu className="w-4 h-4 text-gray-500" />
              <h4 className="text-sm font-semibold">Current Provider</h4>
              <Badge variant="secondary" className="text-xs">
                {provider.displayName}
              </Badge>
            </div>
            {(() => {
              const providerUsage = getProviderUsage();
              if (!providerUsage) {
                return (
                  <div className="text-center py-4 px-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-500">No usage data for this provider yet</p>
                  </div>
                );
              }
              return (
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-blue-50 p-2 rounded">
                    <span className="text-gray-600 block">Requests</span>
                    <span className="font-semibold text-blue-600">{providerUsage.requestsCount}</span>
                  </div>
                  <div className="bg-green-50 p-2 rounded">
                    <span className="text-gray-600 block">Tokens</span>
                    <span className="font-semibold text-green-600">{formatNumber(providerUsage.totalTokens)}</span>
                  </div>
                  <div className="bg-purple-50 p-2 rounded">
                    <span className="text-gray-600 block">Input</span>
                    <span className="font-semibold text-purple-600">{formatNumber(providerUsage.inputTokens)}</span>
                  </div>
                  <div className="bg-orange-50 p-2 rounded">
                    <span className="text-gray-600 block">Output</span>
                    <span className="font-semibold text-orange-600">{formatNumber(providerUsage.outputTokens)}</span>
                  </div>
                  <div className="col-span-2 bg-gray-100 p-2 rounded">
                    <span className="text-gray-600 block">Total Cost</span>
                    <span className="font-semibold text-gray-700">{formatCost(providerUsage.cost || 0)}</span>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* Current Model Usage */}
        {selectedModel && (
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <BarChart3 className="w-4 h-4 text-gray-500" />
              <h4 className="text-sm font-semibold">Current Model</h4>
              <Badge variant="outline" className="text-xs max-w-[120px] truncate">
                {selectedModel}
              </Badge>
            </div>
            {(() => {
              const modelUsage = getModelUsage();
              if (!modelUsage) {
                return (
                  <div className="text-center py-4 px-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-500">No usage data for this model yet</p>
                  </div>
                );
              }
              return (
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-blue-50 p-2 rounded">
                    <span className="text-gray-600 block">Requests</span>
                    <span className="font-semibold text-blue-600">{modelUsage.requestsCount}</span>
                  </div>
                  <div className="bg-green-50 p-2 rounded">
                    <span className="text-gray-600 block">Tokens</span>
                    <span className="font-semibold text-green-600">{formatNumber(modelUsage.totalTokens)}</span>
                  </div>
                  <div className="bg-purple-50 p-2 rounded">
                    <span className="text-gray-600 block">Avg/Request</span>
                    <span className="font-semibold text-purple-600">
                      {formatNumber(Math.round(modelUsage.totalTokens / modelUsage.requestsCount))}
                    </span>
                  </div>
                  <div className="bg-orange-50 p-2 rounded">
                    <span className="text-gray-600 block">Cost</span>
                    <span className="font-semibold text-orange-600">{formatCost(modelUsage.cost || 0)}</span>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* Top Models */}
        {Object.keys(usage.modelUsage).length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-gray-500" />
              <h4 className="text-sm font-semibold">Most Used Models</h4>
            </div>
            <div className="space-y-2">
              {Object.values(usage.modelUsage)
                .sort((a, b) => b.totalTokens - a.totalTokens)
                .slice(0, 3)
                .map((model, index) => (
                  <div key={`${model.providerId}:${model.modelId}`} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="text-xs w-6 h-6 p-0 flex items-center justify-center">
                        #{index + 1}
                      </Badge>
                      <span className="text-xs font-medium max-w-[120px] truncate">{model.modelId}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-xs text-gray-600">
                      <span className="flex items-center space-x-1">
                        <TrendingUp className="w-3 h-3" />
                        <span>{formatNumber(model.totalTokens)}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <MessageSquare className="w-3 h-3" />
                        <span>{model.requestsCount}</span>
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
