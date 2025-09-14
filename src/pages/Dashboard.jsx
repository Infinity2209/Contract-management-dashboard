import React, { useState, useContext, useMemo } from 'react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import Filters from '../components/Filters';
import ContractTable from '../components/ContractTable';
import UploadModal from '../components/UploadModal';
import { ContractsContext } from '../context/ContractsContext';
import { 
    BarChart3, 
    TrendingUp, 
    AlertTriangle, 
    FileText, 
    Calendar,
    Activity,
    ChevronRight,
    ChevronLeft,
    Download,
    Filter,
    Search,
    Plus,
    RefreshCw
} from 'lucide-react';

const Dashboard = () => {
    const { contracts, loading, error } = useContext(ContractsContext);
    const [filters, setFilters] = useState({ status: 'All', risk: 'All' });
    const [search, setSearch] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [uploadOpen, setUploadOpen] = useState(false);
    const [viewMode, setViewMode] = useState('table'); // 'grid' or 'table'
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

    const filteredContracts = useMemo(() => {
        return contracts
            .filter((c) => {
                if (filters.status !== 'All' && c.status !== filters.status) return false;
                if (filters.risk !== 'All' && c.risk !== filters.risk) return false;
                if (
                    search &&
                    !(
                        c.name.toLowerCase().includes(search.toLowerCase()) ||
                        c.parties.toLowerCase().includes(search.toLowerCase())
                    )
                )
                    return false;
                return true;
            });
    }, [contracts, filters, search]);

    // Dashboard stats calculation
    const stats = useMemo(() => {
        const total = contracts.length;
        const active = contracts.filter(c => c.status === 'Active').length;
        const pending = contracts.filter(c => c.status === 'Pending').length;
        const expired = contracts.filter(c => c.status === 'Expired').length;
        const highRisk = contracts.filter(c => c.risk === 'High').length;
        const mediumRisk = contracts.filter(c => c.risk === 'Medium').length;
        const lowRisk = contracts.filter(c => c.risk === 'Low').length;

        return { total, active, pending, expired, highRisk, mediumRisk, lowRisk };
    }, [contracts]);

    const contractsPerPage = 7;
    const totalPages = Math.ceil(filteredContracts.length / contractsPerPage);
    const paginatedContracts = filteredContracts.slice(
        (currentPage - 1) * contractsPerPage,
        currentPage * contractsPerPage
    );

    const handleFilterChange = (field, value) => {
        setFilters((prev) => ({ ...prev, [field]: value }));
        setCurrentPage(1);
    };

    const handleSearchChange = (value) => {
        setSearch(value);
        setCurrentPage(1);
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    const StatCard = ({ title, value, change, icon: Icon, color, bgColor }) => (
        <div className={`${bgColor} backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group`}>
            <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${color} shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                </div>
                <div className={`text-xs px-2 py-1 rounded-full ${change >= 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {change >= 0 ? '+' : ''}{change}%
                </div>
            </div>
            <div className="space-y-1">
                <p className="text-2xl font-bold text-gray-800">{value.toLocaleString()}</p>
                <p className="text-sm font-medium text-gray-600">{title}</p>
            </div>
        </div>
    );

    const RiskIndicator = ({ risk, count }) => {
        const colors = {
            High: 'bg-red-500',
            Medium: 'bg-yellow-500',
            Low: 'bg-green-500'
        };
        const percentage = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
        
        return (
            <div className="flex items-center space-x-3 p-3 rounded-xl bg-white/50 backdrop-blur-sm">
                <div className={`w-3 h-3 rounded-full ${colors[risk]}`}></div>
                <span className="text-sm font-medium text-gray-700">{risk} Risk</span>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div 
                        className={`h-2 rounded-full ${colors[risk]} transition-all duration-500`}
                        style={{ width: `${percentage}%` }}
                    ></div>
                </div>
                <span className="text-xs font-semibold text-gray-600">{count}</span>
            </div>
        );
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
                <div className="text-center">
                    <RefreshCw className="w-12 h-12 text-blue-500 animate-spin mx-auto mb-4" />
                    <p className="text-lg font-medium text-gray-600">Loading contracts...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen m-0 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            <Sidebar isCollapsed={isSidebarCollapsed} setIsCollapsed={setIsSidebarCollapsed} />
            <div className={`flex-1 flex flex-col transition-all duration-300 mr-0 ${isSidebarCollapsed ? 'ml-20' : 'ml-60'}`}>
                <Topbar onUploadClick={() => setUploadOpen(true)} />
                
                <main className="p-6 flex-1 overflow-auto">
                    {/* Header Section */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                                    Contract Dashboard
                                </h1>
                                <p className="text-gray-600 mt-1">Manage and analyze your contracts with AI-powered insights</p>
                            </div>
                            <div className="flex items-center space-x-3">
                                <button 
                                    onClick={() => setUploadOpen(true)}
                                    className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                                >
                                    <Plus className="w-5 h-5" />
                                    <span>Upload Contract</span>
                                </button>
                                <button className="flex items-center space-x-2 bg-white/70 backdrop-blur-sm text-gray-700 px-6 py-3 rounded-xl font-semibold border border-white/20 shadow-lg hover:shadow-xl hover:bg-white transition-all duration-200">
                                    <Download className="w-5 h-5" />
                                    <span>Export</span>
                                </button>
                            </div>
                        </div>

                        {/* Stats Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            <StatCard
                                title="Total Contracts"
                                value={stats.total}
                                change={12}
                                icon={FileText}
                                color="bg-gradient-to-r from-blue-500 to-blue-600"
                                bgColor="bg-white/70"
                            />
                            <StatCard
                                title="Active Contracts"
                                value={stats.active}
                                change={8}
                                icon={Activity}
                                color="bg-gradient-to-r from-green-500 to-green-600"
                                bgColor="bg-white/70"
                            />
                            <StatCard
                                title="Pending Review"
                                value={stats.pending}
                                change={-5}
                                icon={Calendar}
                                color="bg-gradient-to-r from-yellow-500 to-yellow-600"
                                bgColor="bg-white/70"
                            />
                            <StatCard
                                title="High Risk"
                                value={stats.highRisk}
                                change={3}
                                icon={AlertTriangle}
                                color="bg-gradient-to-r from-red-500 to-red-600"
                                bgColor="bg-white/70"
                            />
                        </div>

                        {/* Risk Distribution */}
                        <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl mb-8">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                                <BarChart3 className="w-5 h-5 mr-2" />
                                Risk Distribution
                            </h3>
                            <div className="space-y-3">
                                <RiskIndicator risk="High" count={stats.highRisk} />
                                <RiskIndicator risk="Medium" count={stats.mediumRisk} />
                                <RiskIndicator risk="Low" count={stats.lowRisk} />
                            </div>
                        </div>
                    </div>

                    {/* Filters Section */}
                    <div className="bg-white/70 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl mb-6">
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                            <div className="flex items-center space-x-4">
                                <Filter className="w-5 h-5 text-gray-600" />
                                <Filters
                                    filters={filters}
                                    onFilterChange={handleFilterChange}
                                    onSearchChange={handleSearchChange}
                                    search={search}
                                />
                            </div>
                            
                            <div className="flex items-center space-x-3">
                                <div className="flex items-center bg-gray-100 rounded-lg p-1">
                                    <button
                                        onClick={() => setViewMode('table')}
                                        className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                            viewMode === 'table' 
                                                ? 'bg-white text-blue-600 shadow-sm' 
                                                : 'text-gray-600 hover:text-gray-800'
                                        }`}
                                    >
                                        Table
                                    </button>
                                    <button
                                        onClick={() => setViewMode('grid')}
                                        className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                            viewMode === 'grid' 
                                                ? 'bg-white text-blue-600 shadow-sm' 
                                                : 'text-gray-600 hover:text-gray-800'
                                        }`}
                                    >
                                        Grid
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Content Section */}
                    {error ? (
                        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
                            <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                            <h3 className="text-lg font-semibold text-red-800 mb-2">Error Loading Contracts</h3>
                            <p className="text-red-600">{error}</p>
                        </div>
                    ) : (
                        <>
                            <div className="bg-white/70 backdrop-blur-xl rounded-2xl border border-white/20 shadow-xl overflow-hidden mb-6">
                                <ContractTable 
                                    contracts={paginatedContracts} 
                                    loading={loading} 
                                    error={error}
                                    viewMode={viewMode}
                                />
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="flex items-center justify-center space-x-2">
                                    <button
                                        onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                                        disabled={currentPage === 1}
                                        className="p-2 rounded-lg bg-white/70 backdrop-blur-sm border border-white/20 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-all duration-200"
                                    >
                                        <ChevronLeft className="w-5 h-5" />
                                    </button>
                                    
                                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                        let pageNum;
                                        if (totalPages <= 5) {
                                            pageNum = i + 1;
                                        } else if (currentPage <= 3) {
                                            pageNum = i + 1;
                                        } else if (currentPage >= totalPages - 2) {
                                            pageNum = totalPages - 4 + i;
                                        } else {
                                            pageNum = currentPage - 2 + i;
                                        }
                                        
                                        return (
                                            <button
                                                key={pageNum}
                                                onClick={() => handlePageChange(pageNum)}
                                                className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${
                                                    pageNum === currentPage
                                                        ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg'
                                                        : 'bg-white/70 backdrop-blur-sm border border-white/20 text-gray-700 hover:bg-white hover:shadow-md'
                                                }`}
                                            >
                                                {pageNum}
                                            </button>
                                        );
                                    })}
                                    
                                    <button
                                        onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                                        disabled={currentPage === totalPages}
                                        className="p-2 rounded-lg bg-white/70 backdrop-blur-sm border border-white/20 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white transition-all duration-200"
                                    >
                                        <ChevronRight className="w-5 h-5" />
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </main>
            </div>
            
            <UploadModal isOpen={uploadOpen} onClose={() => setUploadOpen(false)} />
        </div>
    );
};

export default Dashboard;