import React, { useState } from 'react';
import LoginPage from './components/LoginPage';
import TwoFactorAuth from './components/TwoFactorAuth';
import Sidebar from './components/Sidebar';
import MapView from './components/MapView';
import IssuesSidebar from './components/IssuesSidebar';
import IssuesPage from './components/IssuesPage';
import DepartmentsPage from './components/DepartmentsPage';
import { mockIssues, mockDepartments } from './data/mockData';

function App() {
  const [authStep, setAuthStep] = useState('login'); // 'login', '2fa', 'dashboard'
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('map');
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [issues, setIssues] = useState(mockIssues);
  const [departments] = useState(mockDepartments);

  const handleLogin = () => {
    setAuthStep('2fa');
  };

  const handle2FASuccess = () => {
    setAuthStep('dashboard');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setAuthStep('login');
    setIsAuthenticated(false);
    setSelectedIssue(null);
    setActiveTab('map');
  };

  const handleIssueSelect = (issue) => {
    setSelectedIssue(issue);
  };

  const handleAssignDepartment = (issueId, departmentIds) => {
    setIssues(prevIssues => 
      prevIssues.map(issue => 
        issue.id === issueId 
          ? { 
              ...issue, 
              assignedDepartments: departmentIds,
              status: departmentIds.length > 0 ? 'assigned' : 'pending',
              updatedAt: new Date().toISOString()
            }
          : issue
      )
    );
    
    // Show success message
    const departmentNames = departments
      .filter(dept => departmentIds.includes(dept.id))
      .map(dept => dept.name)
      .join(', ');
    
    alert(`शिकायत सफलतापूर्वक आवंटित की गई!\nIssue successfully assigned to: ${departmentNames}`);
  };

  const handleUpdateIssueStatus = (issueId, newStatus) => {
    setIssues(prevIssues =>
      prevIssues.map(issue =>
        issue.id === issueId
          ? { ...issue, status: newStatus, updatedAt: new Date().toISOString() }
          : issue
      )
    );

    const statusLabels = {
      'pending': 'लंबित / Pending',
      'assigned': 'आवंटित / Assigned',
      'in-progress': 'प्रगतिशील / In Progress',
      'completed': 'पूर्ण / Completed'
    };

    alert(`शिकायत की स्थिति अपडेट की गई: ${statusLabels[newStatus]}`);
  };

  if (authStep === 'login') {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (authStep === '2fa') {
    return <TwoFactorAuth onSuccess={handle2FASuccess} />;
  }

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold text-gray-800">
                {activeTab === 'map' && 'मुख्य मानचित्र / Main Map'}
                {activeTab === 'issues' && 'शिकायत प्रबंधन / Issue Management'}
                {activeTab === 'departments' && 'विभाग प्रबंधन / Department Management'}
              </h1>
              <p className="text-sm text-gray-600">
                इंदौर नगर निगम प्रशासन डैशबोर्ड / Indore Municipal Corporation Admin Dashboard
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-800">व्यवस्थापक / Administrator</p>
              <p className="text-xs text-gray-600">लॉग इन / Logged in</p>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 flex overflow-hidden">
          {activeTab === 'map' && (
            <>
              <MapView 
                issues={issues} 
                onIssueSelect={handleIssueSelect}
              />
              <IssuesSidebar 
                issues={issues} 
                onIssueSelect={handleIssueSelect}
                selectedIssue={selectedIssue}
              />
            </>
          )}
          
          {activeTab === 'issues' && (
            <div className="flex-1">
              <IssuesPage 
                issues={issues}
                departments={departments}
                onAssignDepartment={handleAssignDepartment}
                onUpdateIssueStatus={handleUpdateIssueStatus}
              />
            </div>
          )}
          
          {activeTab === 'departments' && (
            <div className="flex-1">
              <DepartmentsPage 
                departments={departments}
                issues={issues}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;