import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    FileText,
    Calendar,
    Users,
    AlertTriangle,
    CheckCircle,
    Clock,
    XCircle,
    Eye,
    Edit,
    Trash2,
    MoreHorizontal,
    ChevronDown,
} from 'lucide-react';

const ContractTable = ({ contracts, loading, error, viewMode = 'table' }) => {
    const [sortField, setSortField] = useState('name');
    const [sortDirection, setSortDirection] = useState('asc');
    const [selectedContracts, setSelectedContracts] = useState([]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-16">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
                <p className="text-lg font-medium text-gray-600">Loading contracts...</p>
                <p className="text-sm text-gray-500">Please wait while we fetch your data</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center py-16">
                <AlertTriangle className="w-16 h-16 text-red-500 mb-4" />
                <h3 className="text-lg font-semibold text-red-800 mb-2">Error Loading Contracts</h3>
                <p className="text-red-600 text-center">{error}</p>
                <button className="mt-4 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                    Retry
                </button>
            </div>
        );
    }

    if (contracts.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-16">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                    <FileText className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">No contracts found</h3>
                <p className="text-gray-600 text-center mb-6 max-w-md">
                    You haven't uploaded any contracts yet. Start by uploading your first contract document.
                </p>
                <button className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200">
                    Upload First Contract
                </button>
            </div>
        );
    }

    const getRiskColor = (risk) => {
        switch (risk) {
            case 'Low':
                return 'text-green-700 bg-green-100';
            case 'Medium':
                return 'text-yellow-700 bg-yellow-100';
            case 'High':
                return 'text-red-700 bg-red-100';
            default:
                return 'text-gray-700 bg-gray-100';
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Active':
                return 'text-green-700 bg-green-100';
            case 'Expired':
                return 'text-red-700 bg-red-100';
            case 'Pending':
                return 'text-yellow-700 bg-yellow-100';
            case 'Renewal Due':
                return 'text-orange-700 bg-orange-100';
            default:
                return 'text-gray-700 bg-gray-100';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Active':
                return <CheckCircle className="w-4 h-4" />;
            case 'Expired':
                return <XCircle className="w-4 h-4" />;
            case 'Pending':
                return <Clock className="w-4 h-4" />;
            case 'Renewal Due':
                return <AlertTriangle className="w-4 h-4" />;
            default:
                return <FileText className="w-4 h-4" />;
        }
    };

    const handleSort = (field) => {
        if (sortField === field) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortDirection('asc');
        }
    };

    const sortedContracts = [...contracts].sort((a, b) => {
        if (sortDirection === 'asc') {
            return a[sortField] > b[sortField] ? 1 : -1;
        } else {
            return a[sortField] < b[sortField] ? 1 : -1;
        }
    });

    const toggleSelectContract = (contractId) => {
        setSelectedContracts(prev =>
            prev.includes(contractId)
                ? prev.filter(id => id !== contractId)
                : [...prev, contractId]
        );
    };

    const selectAllContracts = () => {
        if (selectedContracts.length === contracts.length) {
            setSelectedContracts([]);
        } else {
            setSelectedContracts(contracts.map(c => c.id));
        }
    };

    // Card View Component
    const CardView = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            {sortedContracts.map((contract) => (
                <div
                    key={contract.id}
                    className="bg-white/70 backdrop-blur-sm rounded-xl border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group"
                >
                    {/* Card Header */}
                    <div className="p-6 border-b border-gray-100">
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                                <Link
                                    to={`/contracts/${contract.id}`}
                                    className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors line-clamp-2 group-hover:text-blue-600"
                                >
                                    {contract.name}
                                </Link>
                                <div className="flex items-center text-sm text-gray-600 mt-2">
                                    <Users className="w-4 h-4 mr-1" />
                                    <span className="truncate">{contract.parties}</span>
                                </div>
                            </div>
                            <div className="ml-4">
                                <button className="p-2 hover:bg-gray-100 rounded-lg opacity-0 group-hover:opacity-100 transition-all">
                                    <MoreHorizontal className="w-4 h-4 text-gray-500" />
                                </button>
                            </div>
                        </div>

                        {/* Status and Risk Badges */}
                        <div className="flex items-center space-x-2">
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(contract.status)}`}>
                                {getStatusIcon(contract.status)}
                                <span className="ml-1">{contract.status}</span>
                            </span>
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getRiskColor(contract.risk)}`}>
                                {contract.risk} Risk
                            </span>
                        </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6">
                        <div className="flex items-center text-sm text-gray-600 mb-4">
                            <Calendar className="w-4 h-4 mr-2" />
                            <span>Expires: {contract.expiry}</span>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center space-x-2">
                            <Link
                                to={`/contracts/${contract.id}`}
                                className="flex-1 bg-blue-600 text-white text-center py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                            >
                                <Eye className="w-4 h-4 inline mr-1" />
                                View
                            </Link>
                            <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                                <Edit className="w-4 h-4" />
                            </button>
                            <button className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );

    // Table View Component
    const TableView = () => (
        <div className="overflow-hidden">
            {/* Table Header Actions */}
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50/50">
                <div className="flex flex-end">
                    <div className="text-sm text-gray-500">
                        {contracts.length} contracts
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50/70">
                        <tr>
                            {[
                                { key: 'name', label: 'Contract Name', icon: FileText },
                                { key: 'parties', label: 'Parties', icon: Users },
                                { key: 'expiry', label: 'Expiry Date', icon: Calendar },
                                { key: 'status', label: 'Status', icon: CheckCircle },
                                { key: 'risk', label: 'Risk Score', icon: AlertTriangle }
                            ].map(({ key, label, icon: Icon }) => (
                                <th
                                    key={key}
                                    scope="col"
                                    className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100/50 transition-colors"
                                    onClick={() => handleSort(key)}
                                >
                                    <div className="flex items-center space-x-2">
                                        <Icon className="w-4 h-4" />
                                        <span>{label}</span>
                                        {sortField === key && (
                                            <ChevronDown
                                                className={`w-4 h-4 transition-transform ${sortDirection === 'asc' ? 'rotate-180' : ''
                                                    }`}
                                            />
                                        )}
                                    </div>
                                </th>
                            ))}
                            <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white/50 divide-y divide-gray-200">
                        {sortedContracts.map((contract) => (
                            <tr
                                key={contract.id}
                                className="hover:bg-white/80 transition-colors group"
                            >
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <Link
                                        to={`/contracts/${contract.id}`}
                                        className="text-blue-600 hover:text-blue-800 font-medium hover:underline transition-colors"
                                    >
                                        {contract.name}
                                    </Link>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                    <div className="flex items-center">
                                        <Users className="w-4 h-4 text-gray-400 mr-2" />
                                        <span className="truncate max-w-xs">{contract.parties}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                    <div className="flex items-center">
                                        <Calendar className="w-4 h-4 text-gray-400 mr-2" />
                                        {contract.expiry}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(contract.status)}`}>
                                        {getStatusIcon(contract.status)}
                                        <span className="ml-1">{contract.status}</span>
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getRiskColor(contract.risk)}`}>
                                        {contract.risk}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Link
                                            to={`/contracts/${contract.id}`}
                                            className="text-blue-600 hover:text-blue-900 p-1 hover:bg-blue-50 rounded transition-colors"
                                            title="View Contract"
                                        >
                                            <Eye className="w-4 h-4" />
                                        </Link>
                                        <button
                                            className="text-gray-600 hover:text-gray-900 p-1 hover:bg-gray-50 rounded transition-colors"
                                            title="Edit Contract"
                                        >
                                            <Edit className="w-4 h-4" />
                                        </button>
                                        <button
                                            className="text-red-600 hover:text-red-900 p-1 hover:bg-red-50 rounded transition-colors"
                                            title="Delete Contract"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

    return (
        <div className="w-full">
            {viewMode === 'grid' ? <CardView /> : <TableView />}
        </div>
    );
};

export default ContractTable;