import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { AudioBot } from '../components/AudioBot';
import { societyService, demoService, aiService } from '../services/api';
import { useSocket } from '../hooks/useSocket';
import { Play, Pause, Volume2, BarChart3, Zap, AlertCircle } from 'lucide-react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

interface Society {
  id: number;
  name: string;
  qr_code: string;
  address: string;
  penalty_points: number;
  reward_points: number;
  status: string;
  video_url?: string;
}

interface AIInsights {
  summary: string;
  chartData: any;
  metrics?: {
    totalEvents: number;
    complianceRate: number;
    commonIssues: string[];
    recommendations: string[];
  };
}

export const SocietyProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [society, setSociety] = useState<Society | null>(null);
  const [aiInsights, setAiInsights] = useState<AIInsights | null>(null);
  const [loading, setLoading] = useState(true);
  const [demoLoading, setDemoLoading] = useState(false);
  const [insightsLoading, setInsightsLoading] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const { on, off } = useSocket();

  useEffect(() => {
    if (id) {
      loadSocietyProfile(parseInt(id));
    }

    // Listen for real-time events
    const handleNonCompliantEvent = (data: any) => {
      console.log('Non-compliant event received:', data);
      // Show toast notification
      showNotification(`Non-compliant event detected at ${data.society_name}`, 'error');
    };

    on('event:non_compliant', handleNonCompliantEvent);

    return () => {
      off('event:non_compliant', handleNonCompliantEvent);
    };
  }, [id, on, off]);

  const loadSocietyProfile = async (societyId: number) => {
    try {
      setLoading(true);
      const response = await societyService.getProfile(societyId);
      setSociety(response.data.society);
    } catch (error) {
      console.error('Error loading society profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const runDemoVisit = async () => {
    if (!society) return;

    try {
      setDemoLoading(true);
      const response = await demoService.runDemo(society.id);
      
      showNotification(
        `Demo completed! Created ${response.data.events_created} events, added ${response.data.penalty_points_added} penalty points`,
        'success'
      );

      // Reload society data
      await loadSocietyProfile(society.id);
    } catch (error) {
      console.error('Demo run error:', error);
      showNotification('Demo run failed', 'error');
    } finally {
      setDemoLoading(false);
    }
  };

  const loadAIInsights = async () => {
    if (!society) return;

    try {
      setInsightsLoading(true);
      const response = await aiService.getInsights(society.id);
      setAiInsights(response.data);
    } catch (error) {
      console.error('Error loading AI insights:', error);
      showNotification('Failed to load AI insights', 'error');
    } finally {
      setInsightsLoading(false);
    }
  };

  const showNotification = (message: string, type: 'success' | 'error' | 'info') => {
    // Simple toast notification (you can replace with a proper toast library)
    const toast = document.createElement('div');
    toast.className = `fixed top-4 right-4 p-4 rounded-lg text-white z-50 ${
      type === 'success' ? 'bg-green-500' : 
      type === 'error' ? 'bg-red-500' : 'bg-blue-500'
    }`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      document.body.removeChild(toast);
    }, 5000);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-500"></div>
      </div>
    );
  }

  if (!society) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900">Society not found</h2>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{society.name}</h1>
          <p className="text-gray-600 mt-1">QR Code: {society.qr_code}</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={runDemoVisit}
            disabled={demoLoading}
            className={`px-4 py-2 rounded-lg font-medium text-white transition-colors ${
              demoLoading 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {demoLoading ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                <span>Running Demo...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Zap className="w-4 h-4" />
                <span>Run Demo Visit</span>
              </div>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Society Info */}
          <Card title="Society Information">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Address</p>
                <p className="font-medium">{society.address}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <span className={`inline-block px-2 py-1 rounded-full text-sm font-medium ${
                  society.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {society.status}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-600">Penalty Points</p>
                <p className="font-medium text-red-600">{society.penalty_points}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Reward Points</p>
                <p className="font-medium text-green-600">{society.reward_points}</p>
              </div>
            </div>
          </Card>

          {/* Video Section */}
          <Card title="Waste Segregation Guide">
            <div className="space-y-4">
              <div className="relative bg-gray-900 rounded-lg overflow-hidden">
                <video
                  className="w-full h-64 object-cover"
                  poster="https://images.pexels.com/photos/3735196/pexels-photo-3735196.jpeg?auto=compress&cs=tinysrgb&w=800"
                  muted
                  autoPlay={videoPlaying}
                  loop
                  onClick={() => setShowVideoModal(true)}
                >
                  <source src="/intro.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <div className="absolute inset-0 flex items-center justify-center">
                  <button
                    onClick={() => setShowVideoModal(true)}
                    className="bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-4 transition-all"
                  >
                    <Play className="w-8 h-8 text-gray-900" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                Watch this guide to learn proper waste segregation techniques for better compliance.
              </p>
            </div>
          </Card>

          {/* AI Insights Panel */}
          <Card title="AI Insights & Analytics">
            <div className="space-y-4">
              {!aiInsights ? (
                <div className="text-center py-8">
                  <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">Get AI-powered insights about waste segregation performance</p>
                  <button
                    onClick={loadAIInsights}
                    disabled={insightsLoading}
                    className={`px-4 py-2 rounded-lg font-medium text-white transition-colors ${
                      insightsLoading 
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : 'bg-green-600 hover:bg-green-700'
                    }`}
                  >
                    {insightsLoading ? 'Loading...' : 'Generate Insights'}
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* AI Summary */}
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-semibold text-blue-900 mb-2">AI Analysis Summary</h4>
                    <p className="text-blue-800">{aiInsights.summary}</p>
                  </div>

                  {/* Charts */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h5 className="font-medium text-gray-900 mb-3">Compliance Overview</h5>
                      <div className="h-48">
                        <Doughnut 
                          data={aiInsights.chartData}
                          options={{
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                              legend: {
                                position: 'bottom'
                              }
                            }
                          }}
                        />
                      </div>
                    </div>
                    
                    {aiInsights.metrics && (
                      <div className="bg-gray-50 rounded-lg p-4">
                        <h5 className="font-medium text-gray-900 mb-3">Key Metrics</h5>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Total Events:</span>
                            <span className="font-medium">{aiInsights.metrics.totalEvents}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Compliance Rate:</span>
                            <span className="font-medium text-green-600">{aiInsights.metrics.complianceRate}%</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Recommendations */}
                  {aiInsights.metrics?.recommendations && (
                    <div className="bg-yellow-50 rounded-lg p-4">
                      <h5 className="font-medium text-yellow-900 mb-2 flex items-center">
                        <AlertCircle className="w-4 h-4 mr-2" />
                        Recommendations
                      </h5>
                      <ul className="text-yellow-800 space-y-1">
                        {aiInsights.metrics.recommendations.map((rec, index) => (
                          <li key={index} className="text-sm">• {rec}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Audio Bot */}
                  <div className="border-t pt-4">
                    <AudioBot 
                      text={aiInsights.summary}
                      title="Listen to AI Insights"
                    />
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <Card title="Quick Stats">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                <div>
                  <p className="text-sm text-red-600">Penalty Points</p>
                  <p className="text-2xl font-bold text-red-700">{society.penalty_points}</p>
                </div>
                <AlertCircle className="w-8 h-8 text-red-500" />
              </div>
              
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div>
                  <p className="text-sm text-green-600">Reward Points</p>
                  <p className="text-2xl font-bold text-green-700">{society.reward_points}</p>
                </div>
                <Zap className="w-8 h-8 text-green-500" />
              </div>
            </div>
          </Card>

          {/* Recent Activity */}
          <Card title="Recent Activity">
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Compliant collection</p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Non-compliant event</p>
                  <p className="text-xs text-gray-500">1 day ago</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Payment received</p>
                  <p className="text-xs text-gray-500">3 days ago</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Video Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-lg font-semibold">Waste Segregation Guide</h3>
              <button
                onClick={() => setShowVideoModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>
            <div className="p-4">
              <video
                className="w-full h-96 object-cover rounded-lg"
                controls
                autoPlay
              >
                <source src="/intro.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};