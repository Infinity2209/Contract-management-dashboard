import React from 'react';
import { Search, Filter, X } from 'lucide-react';

const Filters = ({ filters, onFilterChange, onSearchChange, search }) => {
    const statusOptions = ['All', 'Active', 'Expired', 'Renewal Due'];
    const riskOptions = ['All', 'Low', 'Medium', 'High'];

    const getActiveFiltersCount = () => {
        let count = 0;
        if (filters.status !== 'All') count++;
        if (filters.risk !== 'All') count++;
        return count;
    };

    const clearAllFilters = () => {
        onFilterChange('status', 'All');
        onFilterChange('risk', 'All');
        onSearchChange('');
    };

    const getRiskColor = (risk) => {
        switch (risk) {
            case 'High': return 'text-red-600';
            case 'Medium': return 'text-yellow-600';
            case 'Low': return 'text-green-600';
            default: return 'text-gray-600';
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Active': return 'text-green-600';
            case 'Expired': return 'text-red-600';
            case 'Renewal Due': return 'text-orange-600';
            default: return 'text-gray-600';
        }
    };

    return (
        <div>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 items-start sm:items-center">
                {/* Search Input */}
                <div className="relative flex-1 min-w-0 w-full sm:w-auto">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search contracts by name, parties, or keywords..."
                        value={search}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
                    />
                    {search && (
                        <button
                            onClick={() => onSearchChange('')}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    )}
                </div>

                {/* Status Filter */}
                <div className="relative">
                    <select
                        value={filters.status}
                        onChange={(e) => onFilterChange('status', e.target.value)}
                        className="appearance-none bg-white border border-gray-200 rounded-lg px-4 py-3 pr-8 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 min-w-40"
                    >
                        {statusOptions.map((status) => (
                            <option key={status} value={status}>
                                Status: {status}
                            </option>
                        ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>

                {/* Risk Filter */}
                <div className="relative">
                    <select
                        value={filters.risk}
                        onChange={(e) => onFilterChange('risk', e.target.value)}
                        className="appearance-none bg-white border border-gray-200 rounded-lg px-4 py-3 pr-8 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 min-w-36"
                    >
                        {riskOptions.map((risk) => (
                            <option key={risk} value={risk}>
                                Risk: {risk}
                            </option>
                        ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>

                {/* Filter Indicator and Clear Button */}
                {getActiveFiltersCount() > 0 && (
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-2 rounded-lg text-sm font-medium">
                            <Filter className="w-4 h-4" />
                            <span>{getActiveFiltersCount()} active</span>
                        </div>
                        <button
                            onClick={clearAllFilters}
                            className="text-gray-500 hover:text-gray-700 text-sm font-medium transition-colors"
                        >
                            Clear all
                        </button>
                    </div>
                )}
            </div>

            {/* Active Filters Display */}
            {(search || filters.status !== 'All' || filters.risk !== 'All') && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex flex-wrap gap-2">
                        {search && (
                            <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                                Search: "{search}"
                                <button onClick={() => onSearchChange('')} className="text-gray-500 hover:text-gray-700">
                                    <X className="w-3 h-3" />
                                </button>
                            </span>
                        )}
                        {filters.status !== 'All' && (
                            <span className={`inline-flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full text-sm ${getStatusColor(filters.status)}`}>
                                Status: {filters.status}
                                <button onClick={() => onFilterChange('status', 'All')} className="text-gray-500 hover:text-gray-700">
                                    <X className="w-3 h-3" />
                                </button>
                            </span>
                        )}
                        {filters.risk !== 'All' && (
                            <span className={`inline-flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full text-sm ${getRiskColor(filters.risk)}`}>
                                Risk: {filters.risk}
                                <button onClick={() => onFilterChange('risk', 'All')} className="text-gray-500 hover:text-gray-700">
                                    <X className="w-3 h-3" />
                                </button>
                            </span>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Filters;