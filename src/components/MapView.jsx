import React, { useState, useEffect } from 'react';
import { Filter, X } from 'lucide-react';

const MapView = ({ issues, onIssueSelect }) => {
  const [hoveredIssue, setHoveredIssue] = useState(null);
  const [filter, setFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const filteredIssues = issues.filter(issue => 
    filter === 'all' || issue.priority === filter
  );

  const getPinColor = (priority) => {
    switch (priority) {
      case 'high': return '#DC2626'; // Red
      case 'medium': return '#D97706'; // Yellow/Orange
      case 'low': return '#059669'; // Green
      default: return '#6B7280'; // Gray
    }
  };

  const getPriorityLabel = (priority) => {
    switch (priority) {
      case 'high': return 'उच्च / High';
      case 'medium': return 'मध्यम / Medium';
      case 'low': return 'कम / Low';
      default: return priority;
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'pending': return 'लंबित / Pending';
      case 'assigned': return 'आवंटित / Assigned';
      case 'in-progress': return 'प्रगतिशील / In Progress';
      case 'completed': return 'पूर्ण / Completed';
      default: return status;
    }
  };

  return (
    <div className="flex-1 bg-gray-50 relative">
      {/* Filter Bar */}
      <div className="absolute top-4 left-4 z-10 bg-white rounded-lg shadow-lg p-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Filter size={16} />
            <span>फिल्टर / Filter</span>
          </button>
          
          {showFilters && (
            <div className="flex space-x-2">
              {['all', 'high', 'medium', 'low'].map((priority) => (
                <button
                  key={priority}
                  onClick={() => setFilter(priority)}
                  className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                    filter === priority
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {priority === 'all' ? 'सभी / All' : getPriorityLabel(priority)}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Map Container */}
      <div className="relative w-full h-full bg-gradient-to-br from-green-100 to-blue-100 overflow-hidden">
        {/* Map Background (Simulated) */}
        <div className="absolute inset-0 bg-green-50">
          {/* Simulated map grid */}
          <div className="absolute inset-0 opacity-20">
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={`h-${i}`}
                className="absolute border-t border-gray-300"
                style={{ top: `${(i + 1) * 5}%`, width: '100%' }}
              />
            ))}
            {Array.from({ length: 30 }).map((_, i) => (
              <div
                key={`v-${i}`}
                className="absolute border-l border-gray-300"
                style={{ left: `${(i + 1) * 3.33}%`, height: '100%' }}
              />
            ))}
          </div>

          {/* City label */}
          <div className="absolute top-8 right-8 bg-white bg-opacity-90 px-4 py-2 rounded-lg">
            <h3 className="font-bold text-gray-800">इंदौर, मध्य प्रदेश</h3>
            <p className="text-sm text-gray-600">Indore, Madhya Pradesh</p>
          </div>

          {/* Issue Pins */}
          {filteredIssues.map((issue) => (
            <div
              key={issue.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
              style={{
                left: `${((issue.location.lng - 75.8) / 0.15) * 100}%`,
                top: `${((22.75 - issue.location.lat) / 0.08) * 100}%`,
              }}
              onMouseEnter={() => setHoveredIssue(issue)}
              onMouseLeave={() => setHoveredIssue(null)}
              onClick={() => onIssueSelect(issue)}
            >
              {/* Pin */}
              <div className="relative">
                <div
                  className="w-6 h-6 rounded-full border-2 border-white shadow-lg transform transition-transform hover:scale-125"
                  style={{ backgroundColor: getPinColor(issue.priority) }}
                />
                <div
                  className="absolute top-6 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-2 border-r-2 border-t-4 border-transparent"
                  style={{ borderTopColor: getPinColor(issue.priority) }}
                />
              </div>

              {/* Hover Tooltip */}
              {hoveredIssue?.id === issue.id && (
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-xl p-3 min-w-64 z-20 border">
                  <div className="space-y-2">
                    <div className="font-semibold text-gray-800">
                      शिकायत संख्या: {issue.complaintNumber}
                    </div>
                    <div className="text-sm text-gray-600">
                      नाम: {issue.userName}
                    </div>
                    <div className="text-sm font-medium text-gray-800">
                      {issue.title}
                    </div>
                    <div className="text-xs text-gray-500">
                      {issue.description.slice(0, 80)}...
                    </div>
                    <div className="flex items-center justify-between">
                      <span
                        className="px-2 py-1 rounded-full text-xs text-white font-medium"
                        style={{ backgroundColor: getPinColor(issue.priority) }}
                      >
                        {getPriorityLabel(issue.priority)}
                      </span>
                      <span className="text-xs text-gray-500">
                        {getStatusLabel(issue.status)}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-4">
        <h4 className="font-semibold text-gray-800 mb-2">प्राथमिकता / Priority</h4>
        <div className="space-y-2">
          {[
            { priority: 'high', label: 'उच्च / High' },
            { priority: 'medium', label: 'मध्यम / Medium' },
            { priority: 'low', label: 'कम / Low' }
          ].map(({ priority, label }) => (
            <div key={priority} className="flex items-center space-x-2">
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: getPinColor(priority) }}
              />
              <span className="text-sm text-gray-700">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Issue Count */}
      <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-4">
        <h4 className="font-semibold text-gray-800 mb-2">कुल शिकायतें</h4>
        <div className="text-2xl font-bold text-blue-600">{filteredIssues.length}</div>
        <div className="text-sm text-gray-600">Total Issues</div>
      </div>
    </div>
  );
};

export default MapView;