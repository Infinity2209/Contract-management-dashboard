import React, { useContext, useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ContractsContext } from '../context/ContractsContext';
import {
    ArrowLeft,
    Calendar,
    Users,
    AlertTriangle,
    CheckCircle,
    Clock,
    FileText,
    Shield,
    Brain,
    Search,
    Download,
    Edit,
    Share2,
    MoreVertical,
    TrendingUp,
    TrendingDown,
    Minus,
    Eye,
    Star,
    Tag,
    ChevronRight,
    Activity
} from 'lucide-react';

const ContractDetail = () => {
    const { id } = useParams();
    const { getContractById } = useContext(ContractsContext);
    const [contract, setContract] = useState(null);
    const [activeTab, setActiveTab] = useState('overview');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchContract = async () => {
            setLoading(true);
            const data = getContractById(id);
            setContract(data);
            setLoading(false);
        };
        fetchContract();
    }, [id, getContractById]);

    const getRiskColor = (risk) => {
        switch (risk) {
            case 'Low':
                return 'text-green-600';
            case 'Medium':
                return 'text-yellow-600';
            case 'High':
                return 'text-red-600';
            default:
                return 'text-gray-600';
        }
    };

    const getRiskBadge = (risk) => {
        const colors = {
            Low: 'bg-green-100 text-green-800 border-green-200',
            Medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
            High: 'bg-red-100 text-red-800 border-red-200'
        };
        return colors[risk] || 'bg-gray-100 text-gray-800 border-gray-200';
    };

    const getStatusBadge = (status) => {
        const colors = {
            Active: 'bg-green-100 text-green-800 border-green-200',
            Pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
            Expired: 'bg-red-100 text-red-800 border-red-200',
            Draft: 'bg-gray-100 text-gray-800 border-gray-200'
        };
        return colors[status] || 'bg-gray-100 text-gray-800 border-gray-200';
    };

    const InfoCard = ({ icon: Icon, label, value, subValue, color = "text-gray-600" }) => (
        <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 border border-white/20 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${color.replace('text-', 'bg-').replace('-600', '-100')}`}>
                    <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-500">{label}</p>
                    <p className="text-lg font-semibold text-gray-900 truncate">{value}</p>
                    {subValue && <p className="text-xs text-gray-500">{subValue}</p>}
                </div>
            </div>
        </div>
    );

    const ClauseCard = ({ clause, index }) => (
        <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm hover:shadow-md transition-all duration-200 group">
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center text-white font-semibold text-sm">
                        {index + 1}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800">{clause.title}</h3>
                </div>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-gray-100 rounded-lg">
                    <MoreVertical className="w-4 h-4 text-gray-500" />
                </button>
            </div>
            
            <p className="text-gray-600 mb-4 leading-relaxed">{clause.summary}</p>
            
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm text-gray-600">Confidence</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div 
                                className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${clause.confidence * 100}%` }}
                            ></div>
                        </div>
                        <span className="text-sm font-semibold text-gray-700">
                            {(clause.confidence * 100).toFixed(1)}%
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );

    const InsightCard = ({ insight, index }) => {
        const riskColors = {
            High: 'from-red-500 to-red-600',
            Medium: 'from-yellow-500 to-yellow-600',
            Low: 'from-green-500 to-green-600'
        };

        const RiskIcon = insight.risk === 'High' ? AlertTriangle : insight.risk === 'Medium' ? Clock : CheckCircle;

        return (
            <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm hover:shadow-md transition-all duration-200">
                <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${riskColors[insight.risk]} shadow-lg`}>
                        <RiskIcon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getRiskBadge(insight.risk)}`}>
                                {insight.risk} Risk
                            </span>
                        </div>
                        <p className="text-gray-700 leading-relaxed">{insight.message}</p>
                    </div>
                </div>
            </div>
        );
    };

    const EvidenceCard = ({ evidence, index }) => (
        <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                    <div className="p-2 bg-purple-100 rounded-lg">
                        <Search className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                        <h4 className="font-semibold text-gray-800">Source: {evidence.source}</h4>
                        <div className="flex items-center space-x-2 mt-1">
                            <Star className="w-4 h-4 text-yellow-500" />
                            <span className="text-sm text-gray-600">
                                Relevance: {(evidence.relevance * 100).toFixed(1)}%
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            
            <blockquote className="border-l-4 border-purple-300 pl-4 italic text-gray-600 bg-purple-50/50 p-3 rounded-r-lg">
                "{evidence.snippet}"
            </blockquote>
        </div>
    );

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
                <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center mb-4 animate-pulse">
                        <FileText className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-lg font-medium text-gray-600">Loading contract details...</p>
                </div>
            </div>
        );
    }

    if (!contract) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
                <div className="text-center">
                    <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Contract Not Found</h2>
                    <p className="text-gray-600 mb-6">The contract you're looking for doesn't exist or has been removed.</p>
                    <Link 
                        to="/" 
                        className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        <span>Back to Dashboard</span>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            {/* Header */}
            <div className="bg-white/70 backdrop-blur-xl border-b border-white/20 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <Link 
                                to="/" 
                                className="inline-flex items-center space-x-2 text-gray-600 hover:text-blue-600 font-medium transition-colors group"
                            >
                                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                                <span>Back to Dashboard</span>
                            </Link>
                            <ChevronRight className="w-4 h-4 text-gray-400" />
                            <span className="font-semibold text-gray-800 truncate max-w-md">{contract.name}</span>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                            <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                                <Share2 className="w-5 h-5" />
                            </button>
                            <button className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                                <Download className="w-5 h-5" />
                            </button>
                            <button className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-2 rounded-lg font-semibold hover:shadow-lg transition-all duration-200">
                                <Edit className="w-4 h-4" />
                                <span>Edit</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-8">
                {/* Contract Header */}
                <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-8 border border-white/20 shadow-xl mb-8">
                    <div className="flex items-start justify-between mb-6">
                        <div className="flex-1">
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">{contract.name}</h1>
                            <p className="text-gray-600 text-lg">{contract.parties}</p>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                            <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold border ${getStatusBadge(contract.status)}`}>
                                {contract.status}
                            </span>
                            <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold border ${getRiskBadge(contract.risk)}`}>
                                {contract.risk} Risk
                            </span>
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <InfoCard
                            icon={Calendar}
                            label="Start Date"
                            value={new Date(contract.start).toLocaleDateString()}
                            color="text-blue-600"
                        />
                        <InfoCard
                            icon={Clock}
                            label="Expiry Date"
                            value={new Date(contract.expiry).toLocaleDateString()}
                            subValue={`${Math.ceil((new Date(contract.expiry) - new Date()) / (1000 * 60 * 60 * 24))} days left`}
                            color="text-orange-600"
                        />
                        <InfoCard
                            icon={Users}
                            label="Parties Involved"
                            value={contract.parties.split(',').length}
                            subValue="Total parties"
                            color="text-purple-600"
                        />
                        <InfoCard
                            icon={Activity}
                            label="AI Confidence"
                            value={`${Math.round(contract.clauses.reduce((acc, c) => acc + c.confidence, 0) / contract.clauses.length * 100)}%`}
                            subValue="Overall score"
                            color="text-green-600"
                        />
                    </div>
                </div>

                {/* Navigation Tabs */}
                <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-2 border border-white/20 shadow-lg mb-8">
                    <div className="flex space-x-2">
                        {[
                            { id: 'overview', label: 'Overview', icon: FileText },
                            { id: 'clauses', label: 'Clauses', icon: Tag },
                            { id: 'insights', label: 'AI Insights', icon: Brain },
                            { id: 'evidence', label: 'Evidence', icon: Search }
                        ].map(({ id, label, icon: Icon }) => (
                            <button
                                key={id}
                                onClick={() => setActiveTab(id)}
                                className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                                    activeTab === id
                                        ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg'
                                        : 'text-gray-600 hover:text-gray-800 hover:bg-white/50'
                                }`}
                            >
                                <Icon className="w-5 h-5" />
                                <span>{label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content Sections */}
                <div className="space-y-8">
                    {activeTab === 'overview' && (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Contract Summary */}
                            <div className="lg:col-span-2 space-y-6">
                                <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-8 border border-white/20 shadow-xl">
                                    <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                                        <FileText className="w-6 h-6 mr-3" />
                                        Contract Summary
                                    </h2>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <h3 className="font-semibold text-gray-700 mb-2">Contract Details</h3>
                                            <div className="space-y-3">
                                                <div className="flex justify-between">
                                                    <span className="text-gray-600">Name:</span>
                                                    <span className="font-medium text-gray-800">{contract.name}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-gray-600">Status:</span>
                                                    <span className={`font-medium ${getRiskColor(contract.status)}`}>{contract.status}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-gray-600">Risk Level:</span>
                                                    <span className={`font-medium ${getRiskColor(contract.risk)}`}>{contract.risk}</span>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div>
                                            <h3 className="font-semibold text-gray-700 mb-2">Timeline</h3>
                                            <div className="space-y-3">
                                                <div className="flex justify-between">
                                                    <span className="text-gray-600">Start Date:</span>
                                                    <span className="font-medium text-gray-800">{new Date(contract.start).toLocaleDateString()}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-gray-600">End Date:</span>
                                                    <span className="font-medium text-gray-800">{new Date(contract.expiry).toLocaleDateString()}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-gray-600">Duration:</span>
                                                    <span className="font-medium text-gray-800">
                                                        {Math.ceil((new Date(contract.expiry) - new Date(contract.start)) / (1000 * 60 * 60 * 24))} days
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Quick Actions */}
                                <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl">
                                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                        <button className="flex flex-col items-center space-y-2 p-4 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors">
                                            <Eye className="w-6 h-6 text-blue-600" />
                                            <span className="text-sm font-medium text-blue-700">View Full</span>
                                        </button>
                                        <button className="flex flex-col items-center space-y-2 p-4 bg-green-50 hover:bg-green-100 rounded-xl transition-colors">
                                            <Download className="w-6 h-6 text-green-600" />
                                            <span className="text-sm font-medium text-green-700">Download</span>
                                        </button>
                                        <button className="flex flex-col items-center space-y-2 p-4 bg-purple-50 hover:bg-purple-100 rounded-xl transition-colors">
                                            <Edit className="w-6 h-6 text-purple-600" />
                                            <span className="text-sm font-medium text-purple-700">Edit</span>
                                        </button>
                                        <button className="flex flex-col items-center space-y-2 p-4 bg-orange-50 hover:bg-orange-100 rounded-xl transition-colors">
                                            <Share2 className="w-6 h-6 text-orange-600" />
                                            <span className="text-sm font-medium text-orange-700">Share</span>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="space-y-6">
                                {/* Risk Analysis */}
                                <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl">
                                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                                        <Shield className="w-5 h-5 mr-2" />
                                        Risk Analysis
                                    </h3>
                                    <div className="space-y-4">
                                        <div className="text-center">
                                            <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full text-2xl font-bold text-white mb-2 ${
                                                contract.risk === 'High' ? 'bg-red-500' :
                                                contract.risk === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'
                                            }`}>
                                                {contract.risk === 'High' ? '⚠️' : contract.risk === 'Medium' ? '⚡' : '✓'}
                                            </div>
                                            <p className={`text-lg font-semibold ${getRiskColor(contract.risk)}`}>{contract.risk} Risk</p>
                                        </div>
                                        
                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="text-gray-600">Overall Score</span>
                                                <span className="font-semibold">{contract.risk}</span>
                                            </div>
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="text-gray-600">AI Insights</span>
                                                <span className="font-semibold">{contract.insights.length}</span>
                                            </div>
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="text-gray-600">Evidence Found</span>
                                                <span className="font-semibold">{contract.evidence.length}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Recent Activity */}
                                <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl">
                                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                                        <Activity className="w-5 h-5 mr-2" />
                                        Recent Activity
                                    </h3>
                                    <div className="space-y-3">
                                        {[
                                            { action: 'Contract analyzed', time: '2 hours ago', type: 'analysis' },
                                            { action: 'Risk assessment updated', time: '1 day ago', type: 'update' },
                                            { action: 'Contract uploaded', time: '3 days ago', type: 'upload' }
                                        ].map((activity, idx) => (
                                            <div key={idx} className="flex items-center space-x-3 p-3 bg-gray-50/50 rounded-lg">
                                                <div className={`w-2 h-2 rounded-full ${
                                                    activity.type === 'analysis' ? 'bg-blue-500' :
                                                    activity.type === 'update' ? 'bg-green-500' : 'bg-purple-500'
                                                }`}></div>
                                                <div className="flex-1">
                                                    <p className="text-sm font-medium text-gray-800">{activity.action}</p>
                                                    <p className="text-xs text-gray-500">{activity.time}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'clauses' && (
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                                    <Tag className="w-6 h-6 mr-3" />
                                    Contract Clauses ({contract.clauses.length})
                                </h2>
                                <div className="text-sm text-gray-600">
                                    Avg. Confidence: {Math.round(contract.clauses.reduce((acc, c) => acc + c.confidence, 0) / contract.clauses.length * 100)}%
                                </div>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {contract.clauses.map((clause, index) => (
                                    <ClauseCard key={index} clause={clause} index={index} />
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'insights' && (
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                                    <Brain className="w-6 h-6 mr-3" />
                                    AI Insights ({contract.insights.length})
                                </h2>
                                <div className="flex items-center space-x-2 text-sm text-gray-600">
                                    <div className="flex items-center space-x-1">
                                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                                        <span>High: {contract.insights.filter(i => i.risk === 'High').length}</span>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                                        <span>Medium: {contract.insights.filter(i => i.risk === 'Medium').length}</span>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                        <span>Low: {contract.insights.filter(i => i.risk === 'Low').length}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-6">
                                {contract.insights.map((insight, index) => (
                                    <InsightCard key={index} insight={insight} index={index} />
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'evidence' && (
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                                    <Search className="w-6 h-6 mr-3" />
                                    Supporting Evidence ({contract.evidence.length})
                                </h2>
                                <div className="text-sm text-gray-600">
                                    Avg. Relevance: {Math.round(contract.evidence.reduce((acc, e) => acc + e.relevance, 0) / contract.evidence.length * 100)}%
                                </div>
                            </div>
                            <div className="space-y-6">
                                {contract.evidence.map((evidence, index) => (
                                    <EvidenceCard key={index} evidence={evidence} index={index} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ContractDetail;