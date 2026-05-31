import React from 'react'
import { useQuery } from 'react-query'
import axios from 'axios'

function Observability() {
  const { data, isLoading, isError, refetch } = useQuery(
    'metrics',
    async () => {
      const { data } = await axios.get('/metrics')
      return data
    },
    {
      refetchInterval: 2000, // Poll every 2 seconds for real-time dashboard updates
      placeholderData: {
        totalRequests: 0,
        successRequests: 0,
        errorRequests: 0,
        statusCodes: {},
        topEndpoints: {},
        avgLatency: 0,
        latencies: []
      }
    }
  )

  const successRate = data?.totalRequests > 0
    ? ((data.successRequests / data.totalRequests) * 100).toFixed(1)
    : '100.0'

  return (
    <div className="observability-page container page" style={{ marginTop: '2rem', minHeight: '80vh' }}>
      <div className="row" style={{ marginBottom: '2rem' }}>
        <div className="col-md-12">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1 style={{ fontSize: '2.5rem', fontWeight: 800, margin: 0, color: '#0f172a' }}>
                System Observability Dashboard
              </h1>
              <p style={{ color: '#64748b', fontSize: '1.1rem', marginTop: '4px' }}>
                Real-time API performance metrics, errors tracker, and stress latency spikes
              </p>
            </div>
            <button 
              onClick={() => refetch()} 
              className="btn btn-outline-primary"
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <i className="ion-refresh" /> Force Refresh
            </button>
          </div>
          <hr style={{ borderColor: '#e2e8f0', margin: '1.5rem 0' }} />
        </div>
      </div>

      {isError && (
        <div className="alert alert-danger" role="alert" style={{ borderRadius: '12px' }}>
          <strong>Error:</strong> Failed to fetch live backend metrics. Make sure your backend API server is running on port 3000.
        </div>
      )}

      {/* Grid of Key Performance Indicators (KPIs) */}
      <div className="row" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginBottom: '2.5rem' }}>
        {/* KPI 1 */}
        <div className="kpi-card" style={{ flex: '1 1 22%', minWidth: '220px', padding: '24px', background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
          <span style={{ color: '#64748b', fontWeight: 600, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total API Requests</span>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0f172a', margin: '12px 0 0 0' }}>{data?.totalRequests}</h2>
        </div>
        
        {/* KPI 2 */}
        <div className="kpi-card" style={{ flex: '1 1 22%', minWidth: '220px', padding: '24px', background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
          <span style={{ color: '#64748b', fontWeight: 600, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Average Latency</span>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#4f46e5', margin: '12px 0 0 0' }}>
            {data?.avgLatency} <span style={{ fontSize: '1rem', fontWeight: 500, color: '#64748b' }}>ms</span>
          </h2>
        </div>

        {/* KPI 3 */}
        <div className="kpi-card" style={{ flex: '1 1 22%', minWidth: '220px', padding: '24px', background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
          <span style={{ color: '#64748b', fontWeight: 600, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Transaction Success Rate</span>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: parseFloat(successRate) < 99 ? '#ea580c' : '#16a34a', margin: '12px 0 0 0' }}>
            {successRate}%
          </h2>
        </div>

        {/* KPI 4 */}
        <div className="kpi-card" style={{ flex: '1 1 22%', minWidth: '220px', padding: '24px', background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
          <span style={{ color: '#64748b', fontWeight: 600, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Failed Transactions</span>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: data?.errorRequests > 0 ? '#dc2626' : '#1e293b', margin: '12px 0 0 0' }}>
            {data?.errorRequests}
          </h2>
        </div>
      </div>

      <div className="row">
        {/* Latency History Graph */}
        <div className="col-md-8" style={{ marginBottom: '2rem' }}>
          <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '24px', height: '100%' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', marginBottom: '16px' }}>
              Transaction Latency History (Last 50 API Calls)
            </h3>
            <p style={{ color: '#64748b', fontSize: '0.88rem', marginBottom: '24px' }}>
              Visualizes real-time performance spikes during automated E2E Cypress or stress load runs.
            </p>
            
            <div style={{ display: 'flex', alignItems: 'flex-end', height: '200px', gap: '4px', borderBottom: '1px solid #cbd5e1', paddingBottom: '4px' }}>
              {data?.latencies && data.latencies.length > 0 ? (
                data.latencies.slice(-50).map((latency, idx) => {
                  const barHeight = Math.min((latency / 200) * 100, 100) // Caps at 200ms visual height
                  let barColor = '#4f46e5' // default indigo
                  if (latency > 100) barColor = '#ea580c' // warning orange
                  if (latency > 180) barColor = '#dc2626' // danger red

                  return (
                    <div 
                      key={idx} 
                      title={`${latency} ms`}
                      style={{ 
                        flex: 1, 
                        height: `${Math.max(barHeight, 2)}%`, 
                        background: barColor, 
                        borderRadius: '2px 2px 0 0',
                        transition: 'height 0.3s ease'
                      }} 
                    />
                  )
                })
              ) : (
                <div style={{ width: '100%', textAlign: 'center', color: '#94a3b8', lineHeight: '200px' }}>
                  No API traffic recorded yet. Run Postman or navigate around the site!
                </div>
              )}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94a3b8', fontSize: '0.8rem', marginTop: '8px' }}>
              <span>Oldest call</span>
              <span>Newest call</span>
            </div>
          </div>
        </div>

        {/* Status Codes & Active Endpoints */}
        <div className="col-md-4" style={{ marginBottom: '2rem' }}>
          <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '24px', height: '100%' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', marginBottom: '16px' }}>
              Status Distribution
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '2rem' }}>
              {Object.entries(data?.statusCodes || {}).map(([code, count]) => {
                let badgeStyle = { background: '#f1f5f9', color: '#475569' }
                if (code.startsWith('2')) badgeStyle = { background: '#dcfce7', color: '#16a34a' }
                if (code.startsWith('4')) badgeStyle = { background: '#ffedd5', color: '#ea580c' }
                if (code.startsWith('5')) badgeStyle = { background: '#fee2e2', color: '#dc2626' }

                return (
                  <div key={code} style={{ padding: '8px 14px', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.03)', fontWeight: 650, fontSize: '0.9rem', ...badgeStyle }}>
                    HTTP {code}: {count}
                  </div>
                )
              })}
              {Object.keys(data?.statusCodes || {}).length === 0 && (
                <span style={{ color: '#94a3b8', fontSize: '0.9rem' }}>No responses logged yet.</span>
              )}
            </div>

            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a', marginBottom: '12px' }}>
              Top API Operations
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {Object.entries(data?.topEndpoints || {}).map(([endpoint, count]) => (
                <li key={endpoint} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f1f5f9', fontSize: '0.9rem' }}>
                  <code style={{ color: '#4f46e5', fontSize: '0.85rem' }}>{endpoint}</code>
                  <span style={{ fontWeight: 600, color: '#0f172a' }}>{count} hits</span>
                </li>
              ))}
              {Object.keys(data?.topEndpoints || {}).length === 0 && (
                <li style={{ color: '#94a3b8', padding: '8px 0', fontSize: '0.9rem' }}>No calls logged.</li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Observability
