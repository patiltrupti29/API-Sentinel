
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Activity,
  ShieldCheck,
  AlertTriangle,
  Clock,
  RefreshCw,
  Plus,
  X,
  LayoutDashboard,
  History,
  BarChart3,
} from "lucide-react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";
import "./App.css";

const API = "http://localhost:5000/api/monitored-apis";

const STATUS_COLORS = {
  Healthy: "#10b981",
  Degraded: "#f59e0b",
  Down: "#ef4444",
  Unknown: "#94a3b8",
};

function App() {
  const [apis, setApis] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [history, setHistory] = useState([]);
  const [selectedAPI, setSelectedAPI] = useState("");
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [activePage, setActivePage] = useState("Dashboard");

  const [formData, setFormData] = useState({
    name: "",
    url: "",
    monitoringInterval: 10,
  });

  const [message, setMessage] = useState("");

  const fetchDashboard = async () => {
    try {
      const apiResponse = await axios.get(API);
      const incidentResponse = await axios.get(`${API}/incidents/all`);

      setApis(apiResponse.data.data || []);
      setIncidents(incidentResponse.data.data || []);
    } catch (error) {
      console.error("Dashboard loading failed:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchHistory = async (id) => {
    if (!id) {
      setHistory([]);
      return;
    }

    try {
      const response = await axios.get(`${API}/${id}/history`);
      setHistory(response.data.data || []);
    } catch (error) {
      console.error("History loading failed:", error.message);
      setHistory([]);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  useEffect(() => {
    if (
      (activePage === "API History" || activePage === "Analytics") &&
      selectedAPI
    ) {
      fetchHistory(selectedAPI);
    }
  }, [activePage, selectedAPI]);

  const healthy = apis.filter((api) => api.status === "Healthy").length;
  const degraded = apis.filter((api) => api.status === "Degraded").length;
  const down = apis.filter((api) => api.status === "Down").length;
  const unknown = apis.filter(
    (api) => !["Healthy", "Degraded", "Down"].includes(api.status)
  ).length;

  const openIncidents = incidents.filter(
    (incident) => incident.status === "Open"
  ).length;

  const resolvedIncidents = incidents.filter(
    (incident) => incident.status === "Resolved"
  ).length;

  const statusChartData = [
    { name: "Healthy", value: healthy },
    { name: "Degraded", value: degraded },
    { name: "Down", value: down },
    { name: "Unknown", value: unknown },
  ].filter((item) => item.value > 0);

  const responseChartData = apis.map((api) => ({
    name:
      api.name.length > 16
        ? `${api.name.substring(0, 16)}...`
        : api.name,
    responseTime: api.lastResponseTime || 0,
  }));

  const trendChartData = [...history]
    .reverse()
    .map((item, index) => ({
      check: `Check ${index + 1}`,
      responseTime: item.responseTime || 0,
    }));

  const runCheck = async (id) => {
    try {
      await axios.post(`${API}/${id}/check`);
      await fetchDashboard();

      if (
        (activePage === "API History" || activePage === "Analytics") &&
        selectedAPI === id
      ) {
        await fetchHistory(id);
      }
    } catch (error) {
      alert(error.response?.data?.message || "Health check failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this API?")) {
      return;
    }

    try {
      await axios.delete(`${API}/${id}`);

      if (selectedAPI === id) {
        setSelectedAPI("");
        setHistory([]);
      }

      await fetchDashboard();
      alert("API deleted successfully!");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete API");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await axios.post(API, {
        ...formData,
        monitoringInterval: Number(formData.monitoringInterval),
      });

      setMessage("API added successfully!");

      setFormData({
        name: "",
        url: "",
        monitoringInterval: 10,
      });

      setShowForm(false);
      await fetchDashboard();
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Failed to add API. Check the details."
      );
    }
  };

  const renderDashboard = () => (
    <>
      <header className="topbar">
        <div>
          <h1>Dashboard</h1>
          <p>Monitor your APIs and reliability in real time.</p>
        </div>

        <button className="refresh-button" onClick={fetchDashboard}>
          <RefreshCw size={16} /> Refresh
        </button>
      </header>

      <section className="stats">
        <div className="stat-card">
          <span>Total APIs</span>
          <h2>{apis.length}</h2>
          <Activity color="#6366f1" />
        </div>

        <div className="stat-card">
          <span>Healthy APIs</span>
          <h2>{healthy}</h2>
          <ShieldCheck color="#10b981" />
        </div>

        <div className="stat-card">
          <span>Down APIs</span>
          <h2>{down}</h2>
          <AlertTriangle color="#ef4444" />
        </div>

        <div className="stat-card">
          <span>Open Incidents</span>
          <h2>{openIncidents}</h2>
          <Clock color="#f59e0b" />
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <h2>Monitored APIs</h2>
            <p>Health status of registered endpoints</p>
          </div>

          <button
            className="add-button"
            onClick={() => {
              setMessage("");
              setShowForm(true);
            }}
          >
            <Plus size={16} /> Add API
          </button>
        </div>

        {showForm && (
          <form className="api-form" onSubmit={handleSubmit}>
            <div className="form-heading">
              <h3>Register New API</h3>

              <button
                type="button"
                className="close-button"
                onClick={() => setShowForm(false)}
              >
                <X size={20} />
              </button>
            </div>

            <label>API Name</label>
            <input
              type="text"
              placeholder="Example: Payment API"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
            />

            <label>API Endpoint URL</label>
            <input
              type="url"
              placeholder="https://example.com/api"
              value={formData.url}
              onChange={(e) =>
                setFormData({ ...formData, url: e.target.value })
              }
              required
            />

            <label>Monitoring Interval (minutes)</label>
            <input
              type="number"
              min="10"
              value={formData.monitoringInterval}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  monitoringInterval: e.target.value,
                })
              }
              required
            />

            <button type="submit" className="add-button">
              Save API
            </button>
          </form>
        )}

        {message && <p className="form-message">{message}</p>}

        {loading ? (
          <p>Loading APIs...</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>API Name</th>
                  <th>Endpoint</th>
                  <th>Status</th>
                  <th>Response Time</th>
                  <th>Last Checked</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {apis.map((api) => (
                  <tr key={api._id}>
                    <td>{api.name}</td>
                    <td className="url-cell">{api.url}</td>
                    <td>
                      <span className={`status ${api.status?.toLowerCase()}`}>
                        {api.status}
                      </span>
                    </td>
                    <td>{api.lastResponseTime ?? "--"} ms</td>
                    <td>
                      {api.lastCheckedAt
                        ? new Date(api.lastCheckedAt).toLocaleString()
                        : "Not checked"}
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="check-button"
                          onClick={() => runCheck(api._id)}
                        >
                          Check
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => handleDelete(api._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );

  const renderIncidents = () => (
    <>
      <header className="topbar">
        <div>
          <h1>Incidents</h1>
          <p>Track API failures and recovery events.</p>
        </div>

        <button className="refresh-button" onClick={fetchDashboard}>
          <RefreshCw size={16} /> Refresh
        </button>
      </header>

      <section className="stats">
        <div className="stat-card">
          <span>Total Incidents</span>
          <h2>{incidents.length}</h2>
          <AlertTriangle color="#6366f1" />
        </div>

        <div className="stat-card">
          <span>Open Incidents</span>
          <h2>{openIncidents}</h2>
          <Clock color="#ef4444" />
        </div>

        <div className="stat-card">
          <span>Resolved Incidents</span>
          <h2>{resolvedIncidents}</h2>
          <ShieldCheck color="#10b981" />
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <h2>Incident Records</h2>
            <p>All recorded API incidents</p>
          </div>
        </div>

        {loading ? (
          <p>Loading incidents...</p>
        ) : incidents.length === 0 ? (
          <p>No incidents recorded.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Incident</th>
                  <th>Severity</th>
                  <th>Status</th>
                  <th>Started At</th>
                  <th>Resolved At</th>
                  <th>Duration</th>
                </tr>
              </thead>

              <tbody>
                {incidents.map((incident) => (
                  <tr key={incident._id}>
                    <td>{incident.title}</td>
                    <td>{incident.severity}</td>
                    <td>
                      <span
                        className={`status ${incident.status.toLowerCase()}`}
                      >
                        {incident.status}
                      </span>
                    </td>
                    <td>{new Date(incident.startedAt).toLocaleString()}</td>
                    <td>
                      {incident.resolvedAt
                        ? new Date(incident.resolvedAt).toLocaleString()
                        : "--"}
                    </td>
                    <td>
                      {incident.duration != null
                        ? `${Math.floor(incident.duration / 60)} min ${
                            incident.duration % 60
                          } sec`
                        : "Ongoing"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );

  const renderHistory = () => (
    <>
      <header className="topbar">
        <div>
          <h1>API History</h1>
          <p>View previous health checks and API performance.</p>
        </div>

        <button
          className="refresh-button"
          onClick={() => fetchHistory(selectedAPI)}
          disabled={!selectedAPI}
        >
          <RefreshCw size={16} /> Refresh
        </button>
      </header>

      <section className="panel">
        <div className="panel-header">
          <div>
            <h2>Select an API</h2>
            <p>Choose an API to view its monitoring history.</p>
          </div>
        </div>

        <select
          className="history-select"
          value={selectedAPI}
          onChange={(e) => setSelectedAPI(e.target.value)}
        >
          <option value="">Select an API</option>
          {apis.map((api) => (
            <option key={api._id} value={api._id}>
              {api.name}
            </option>
          ))}
        </select>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <h2>Health Check Records</h2>
            <p>Latest monitoring results</p>
          </div>
        </div>

        {!selectedAPI ? (
          <p>Please select an API first.</p>
        ) : history.length === 0 ? (
          <p>No history records found for this API.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Status</th>
                  <th>HTTP Code</th>
                  <th>Response Time</th>
                  <th>Error</th>
                  <th>Checked At</th>
                </tr>
              </thead>

              <tbody>
                {history.map((item) => (
                  <tr key={item._id}>
                    <td>
                      <span className={`status ${item.status.toLowerCase()}`}>
                        {item.status}
                      </span>
                    </td>
                    <td>{item.statusCode ?? "--"}</td>
                    <td>{item.responseTime} ms</td>
                    <td>{item.errorMessage || "--"}</td>
                    <td>{new Date(item.checkedAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );

  const renderAnalytics = () => (
    <>
      <header className="topbar">
        <div>
          <h1>Analytics</h1>
          <p>Visual insights into API health and performance.</p>
        </div>

        <button
          className="refresh-button"
          onClick={async () => {
            await fetchDashboard();
            if (selectedAPI) await fetchHistory(selectedAPI);
          }}
        >
          <RefreshCw size={16} /> Refresh
        </button>
      </header>

      <section className="stats">
        <div className="stat-card">
          <span>Healthy</span>
          <h2>{healthy}</h2>
          <ShieldCheck color="#10b981" />
        </div>

        <div className="stat-card">
          <span>Degraded</span>
          <h2>{degraded}</h2>
          <Clock color="#f59e0b" />
        </div>

        <div className="stat-card">
          <span>Down</span>
          <h2>{down}</h2>
          <AlertTriangle color="#ef4444" />
        </div>

        <div className="stat-card">
          <span>Resolved Incidents</span>
          <h2>{resolvedIncidents}</h2>
          <Activity color="#6366f1" />
        </div>
      </section>

      <section className="analytics-grid">
        <div className="panel analytics-panel">
          <div className="panel-header">
            <div>
              <h2>API Status Distribution</h2>
              <p>Current status of monitored APIs</p>
            </div>
          </div>

          {statusChartData.length === 0 ? (
            <p>No API data available for this chart.</p>
          ) : (
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={statusChartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={95}
                    label
                  >
                    {statusChartData.map((entry) => (
                      <Cell
                        key={entry.name}
                        fill={STATUS_COLORS[entry.name]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="panel analytics-panel">
          <div className="panel-header">
            <div>
              <h2>API Response Time</h2>
              <p>Latest response time in milliseconds</p>
            </div>
          </div>

          {responseChartData.length === 0 ? (
            <p>Add an API to view response-time data.</p>
          ) : (
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={responseChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar
                    dataKey="responseTime"
                    name="Response Time (ms)"
                    fill="#6366f1"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <h2>Health Check Performance Trend</h2>
            <p>Response time across previous health checks</p>
          </div>
        </div>

        <select
          className="history-select"
          value={selectedAPI}
          onChange={(e) => setSelectedAPI(e.target.value)}
        >
          <option value="">Select an API</option>
          {apis.map((api) => (
            <option key={api._id} value={api._id}>
              {api.name}
            </option>
          ))}
        </select>

        {!selectedAPI ? (
          <p>Select an API to view its performance trend.</p>
        ) : trendChartData.length === 0 ? (
          <p>No health-check history available for this API.</p>
        ) : (
          <div className="chart-container trend-chart">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="check" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="responseTime"
                  name="Response Time (ms)"
                  stroke="#6366f1"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>
    </>
  );

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>
          <ShieldCheck size={25} /> API Sentinel
        </h2>

        <p className="menu-title">MONITORING</p>

        <div
          className={`menu-item ${
            activePage === "Dashboard" ? "active" : ""
          }`}
          onClick={() => setActivePage("Dashboard")}
        >
          <LayoutDashboard size={18} /> Dashboard
        </div>

        <div
          className={`menu-item ${
            activePage === "Incidents" ? "active" : ""
          }`}
          onClick={() => setActivePage("Incidents")}
        >
          <AlertTriangle size={18} /> Incidents
        </div>

        <div
          className={`menu-item ${
            activePage === "API History" ? "active" : ""
          }`}
          onClick={() => setActivePage("API History")}
        >
          <History size={18} /> API History
        </div>

        <div
          className={`menu-item ${
            activePage === "Analytics" ? "active" : ""
          }`}
          onClick={() => setActivePage("Analytics")}
        >
          <BarChart3 size={18} /> Analytics
        </div>

        <div className="sidebar-bottom">
          Intelligent API Reliability Platform
        </div>
      </aside>

      <main className="main-content">
        {activePage === "Dashboard" && renderDashboard()}
        {activePage === "Incidents" && renderIncidents()}
        {activePage === "API History" && renderHistory()}
        {activePage === "Analytics" && renderAnalytics()}
      </main>
    </div>
  );
}


export default App;