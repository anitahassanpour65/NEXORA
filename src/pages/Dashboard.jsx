
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    ArrowDownRight,
    ArrowUpRight,
    Bell,
    CalendarDays,
    ChevronDown,
    Download,
    Plus,
    Search,
    Wallet,
    ShoppingCart,
    Users,
    CreditCard,
    MoreHorizontal,
    ArrowUpRight as ExternalLink,
    TrendingUp,
    Clock3,
    CheckCircle2,
    Package,
    Moon,
    Sun,
    X
} from "lucide-react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";
import "./Dashboard.css";

const chartData = {
    "7 days": [
        { name: "Mon", revenue: 3200, expenses: 1800 },
        { name: "Tue", revenue: 4100, expenses: 2100 },
        { name: "Wed", revenue: 3600, expenses: 1900 },
        { name: "Thu", revenue: 5200, expenses: 2600 },
        { name: "Fri", revenue: 4700, expenses: 2300 },
        { name: "Sat", revenue: 6100, expenses: 2900 },
        { name: "Sun", revenue: 5700, expenses: 2500 }
    ],
    "30 days": [
        { name: "Week 1", revenue: 12000, expenses: 7200 },
        { name: "Week 2", revenue: 15800, expenses: 9100 },
        { name: "Week 3", revenue: 13900, expenses: 8300 },
        { name: "Week 4", revenue: 21300, expenses: 11200 }
    ],
    "90 days": [
        { name: "Oct", revenue: 42000, expenses: 27000 },
        { name: "Nov", revenue: 51000, expenses: 31000 },
        { name: "Dec", revenue: 64000, expenses: 36000 }
    ]
};

const orders = [
    { id: "#NX-1048", customer: "Olivia Rhye", product: "Premium Plan", date: "Dec 02, 2026", amount: "$249.00", status: "Completed", initials: "OR" },
    { id: "#NX-1047", customer: "Phoenix Baker", product: "Business Plan", date: "Dec 02, 2026", amount: "$180.00", status: "Pending", initials: "PB" },
    { id: "#NX-1046", customer: "Lana Steiner", product: "Starter Plan", date: "Dec 01, 2026", amount: "$89.00", status: "Completed", initials: "LS" },
    { id: "#NX-1045", customer: "Demi Wilkinson", product: "Premium Plan", date: "Dec 01, 2026", amount: "$249.00", status: "Cancelled", initials: "DW" },
    { id: "#NX-1044", customer: "Candice Wu", product: "Business Plan", date: "Nov 30, 2026", amount: "$180.00", status: "Completed", initials: "CW" }
];

const activities = [
    { icon: ShoppingCart, title: "New order received", detail: "Order #NX-1048 was placed.", time: "12 minutes ago" },
    { icon: Users, title: "New customer joined", detail: "A new account was created.", time: "48 minutes ago" },
    { icon: CreditCard, title: "Payment completed", detail: "Payment of $249.00 received.", time: "2 hours ago" },
    { icon: Package, title: "Order delivered", detail: "Order #NX-1039 was completed.", time: "4 hours ago" }
];

function formatCSV(rows) {
    const headers = ["Order ID", "Customer", "Product", "Date", "Amount", "Status"];
    const values = rows.map((row) => [
        row.id,
        row.customer,
        row.product,
        row.date,
        row.amount,
        row.status
    ]);

    return [headers, ...values]
        .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
        .join("\n");
}

function downloadCSV(rows) {
    const blob = new Blob(["\uFEFF" + formatCSV(rows)], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "nexora-orders.csv";
    link.click();
    URL.revokeObjectURL(url);
}

function StatCard({ title, value, change, icon: Icon, tone, dark }) {
    return (
        <article className={`stat-card ${dark ? "stat-card-dark" : ""}`}>
            <div className="stat-top">
                <div className={`stat-icon ${tone}`}>
                    <Icon size={21} />
                </div>
                <button
                    className="icon-button"
                    title={`${title} information`}
                    onClick={() => alert(`${title}: ${value}. Demo dashboard data.`)}
                >
                    <MoreHorizontal size={20} />
                </button>
            </div>

            <p className="stat-title">{title}</p>
            <div className="stat-value">{value}</div>

            <div className="stat-change">
                <span className="change-positive">
                    <ArrowUpRight size={15} /> {change}
                </span>
                <span className="stat-period">vs last month</span>
            </div>
        </article>
    );
}

export default function Dashboard({ darkMode, setDarkMode }) {
    const navigate = useNavigate();
    const [period, setPeriod] = useState("30 days");
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [notificationsOpen, setNotificationsOpen] = useState(false);

    const filteredOrders = useMemo(() => {
        return orders.filter((order) => {
            const matchesSearch = [
                order.id,
                order.customer,
                order.product
            ].join(" ").toLowerCase().includes(search.toLowerCase());

            const matchesFilter = filter === "All" || order.status === filter;
            return matchesSearch && matchesFilter;
        });
    }, [search, filter]);

    const currentChart = chartData[period];

    function exportReport() {
        downloadCSV(filteredOrders);
    }

    return (
        <div className="dashboard-page">
            <header className="topbar">
                <div className="breadcrumb">
                    <span>Workspace</span>
                    <span className="breadcrumb-slash">/</span>
                    <strong>Overview</strong>
                </div>

                <div className="topbar-actions">
                    <div className="date-display">
                        <CalendarDays size={17} />
                        <span>December 2026</span>
                    </div>

                    <button className="top-export-button" onClick={exportReport}>
                        <Download size={17} />
                        <span>Export</span>
                    </button>

                    <button
                        className="theme-button"
                        title="Toggle theme"
                        onClick={() => setDarkMode(!darkMode)}
                    >
                        {darkMode ? <Sun size={19} /> : <Moon size={19} />}
                    </button>

                    <div className="notification-wrap">
                        <button
                            className="notification-button"
                            title="Notifications"
                            onClick={() => setNotificationsOpen(!notificationsOpen)}
                        >
                            <Bell size={19} />
                            <span className="notification-dot" />
                        </button>

                        {notificationsOpen && (
                            <div className="notification-popover">
                                <div className="notification-heading">
                                    <strong>Notifications</strong>
                                    <button onClick={() => setNotificationsOpen(false)}>
                                        <X size={17} />
                                    </button>
                                </div>
                                <div className="notification-item">
                                    <span className="notification-mark" />
                                    <div>
                                        <strong>New order received</strong>
                                        <p>Order #NX-1048 is ready to review.</p>
                                        <small>12 minutes ago</small>
                                    </div>
                                </div>
                                <div className="notification-item">
                                    <span className="notification-mark muted-mark" />
                                    <div>
                                        <strong>Weekly report available</strong>
                                        <p>Your latest business summary is ready.</p>
                                        <small>Yesterday</small>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="top-avatar">A</div>
                </div>
            </header>

            <section className="welcome-section">
                <div className="welcome-copy">
                    <div className="eyebrow">
                        <span className="eyebrow-line" />
                        WEDNESDAY, DECEMBER 02, 2026
                    </div>

                    <h1>
                        Good morning,
                        <span>let's grow your business.</span>
                    </h1>

                    <p>
                        Your business at a glance. Here's what's happening today.
                    </p>
                </div>

                <button
                    className="create-report-button"
                    onClick={exportReport}
                >
                    <Plus size={19} />
                    Create Report
                </button>
            </section>

            <section className="dashboard-section">
                <div className="section-heading">
                    <div>
                        <span className="section-number">01</span>
                        <span className="section-title">BUSINESS OVERVIEW</span>
                    </div>
                    <span className="demo-indicator">
                        <i /> DEMO DATA
                    </span>
                </div>

                <div className="stats-grid">
                    <StatCard
                        title="Total Revenue"
                        value="$48,290"
                        change="+12.8%"
                        icon={Wallet}
                        tone="lime-tone"
                        dark
                    />

                    <StatCard
                        title="Total Orders"
                        value="1,284"
                        change="+8.2%"
                        icon={ShoppingCart}
                        tone="green-tone"
                    />

                    <StatCard
                        title="Total Customers"
                        value="8,549"
                        change="+14.6%"
                        icon={Users}
                        tone="orange-tone"
                    />

                    <StatCard
                        title="Total Expenses"
                        value="$12,480"
                        change="+4.3%"
                        icon={CreditCard}
                        tone="blue-tone"
                    />
                </div>
            </section>

            <section className="dashboard-section analytics-section">
                <div className="section-heading">
                    <div>
                        <span className="section-number">02</span>
                        <span className="section-title">PERFORMANCE</span>
                    </div>

                    <label className="period-select-wrap">
                        <span>Period</span>
                        <select
                            value={period}
                            onChange={(event) => setPeriod(event.target.value)}
                        >
                            <option>7 days</option>
                            <option>30 days</option>
                            <option>90 days</option>
                        </select>
                        <ChevronDown size={14} />
                    </label>
                </div>

                <div className="analytics-grid">
                    <div className="chart-card">
                        <div className="chart-card-heading">
                            <div>
                                <p className="card-overline">REVENUE OVERVIEW</p>
                                <h2>$48,290 <span>USD</span></h2>
                                <div className="chart-subtitle">
                                    <span><ArrowUpRight size={14} /> 12.8%</span>
                                    compared to previous period
                                </div>
                            </div>

                            <button
                                className="chart-action"
                                onClick={() => navigate("/analytics")}
                                title="Open analytics"
                            >
                                <ExternalLink size={17} />
                            </button>
                        </div>

                        <div className="chart-legend">
                            <span><i className="legend-revenue" /> Revenue</span>
                            <span><i className="legend-expenses" /> Expenses</span>
                        </div>

                        <div className="chart-container">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={currentChart} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#a9d94f" stopOpacity={0.28} />
                                            <stop offset="100%" stopColor="#a9d94f" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#9baba0" stopOpacity={0.17} />
                                            <stop offset="100%" stopColor="#9baba0" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>

                                    <CartesianGrid strokeDasharray="3 5" vertical={false} stroke="var(--chart-grid)" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 11 }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: "var(--muted)", fontSize: 11 }} tickFormatter={(value) => `$${value / 1000}k`} />
                                    <Tooltip
                                        contentStyle={{
                                            background: "var(--surface)",
                                            border: "1px solid var(--border)",
                                            borderRadius: "10px",
                                            color: "var(--text)",
                                            fontSize: "12px"
                                        }}
                                        formatter={(value) => [`$${value.toLocaleString()}`, ""]}
                                    />
                                    <Area type="monotone" dataKey="expenses" stroke="#9baba0" strokeWidth={2} fill="url(#expenseGradient)" />
                                    <Area type="monotone" dataKey="revenue" stroke="#83b936" strokeWidth={3} fill="url(#revenueGradient)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="activity-card">
                        <div className="activity-heading">
                            <div>
                                <p className="card-overline">LATEST UPDATES</p>
                                <h3>Recent activity</h3>
                            </div>
                            <span className="live-status"><i /> LIVE</span>
                        </div>

                        <div className="activity-list">
                            {activities.map((activity, index) => {
                                const Icon = activity.icon;

                                return (
                                    <div className="activity-item" key={index}>
                                        <div className="activity-icon">
                                            <Icon size={17} />
                                        </div>
                                        <div className="activity-content">
                                            <strong>{activity.title}</strong>
                                            <p>{activity.detail}</p>
                                            <small>{activity.time}</small>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <button
                            className="activity-footer"
                            onClick={() => navigate("/analytics")}
                        >
                            View activity <ExternalLink size={15} />
                        </button>
                    </div>
                </div>
            </section>

            <section className="dashboard-section orders-section">
                <div className="section-heading">
                    <div>
                        <span className="section-number">03</span>
                        <span className="section-title">RECENT ORDERS</span>
                    </div>

                    <button
                        className="view-all-button"
                        onClick={() => navigate("/orders")}
                    >
                        View all orders <ExternalLink size={15} />
                    </button>
                </div>

                <div className="orders-card">
                    <div className="orders-toolbar">
                        <div className="orders-intro">
                            <h3>Latest transactions</h3>
                            <p>A quick look at your recent customer orders.</p>
                        </div>

                        <div className="orders-controls">
                            <label className="search-box">
                                <Search size={16} />
                                <input
                                    type="text"
                                    placeholder="Search orders..."
                                    value={search}
                                    onChange={(event) => setSearch(event.target.value)}
                                />
                                {search && (
                                    <button onClick={() => setSearch("")} title="Clear search">
                                        <X size={14} />
                                    </button>
                                )}
                            </label>

                            <select
                                className="status-filter"
                                value={filter}
                                onChange={(event) => setFilter(event.target.value)}
                            >
                                <option>All</option>
                                <option>Completed</option>
                                <option>Pending</option>
                                <option>Cancelled</option>
                            </select>
                        </div>
                    </div>

                    <div className="table-scroll">
                        <table className="orders-table">
                            <thead>
                                <tr>
                                    <th>ORDER ID</th>
                                    <th>CUSTOMER</th>
                                    <th>PRODUCT</th>
                                    <th>DATE</th>
                                    <th>AMOUNT</th>
                                    <th>STATUS</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredOrders.map((order) => (
                                    <tr key={order.id}>
                                        <td className="order-id">{order.id}</td>
                                        <td>
                                            <div className="customer-cell">
                                                <span className="customer-avatar">{order.initials}</span>
                                                <strong>{order.customer}</strong>
                                            </div>
                                        </td>
                                        <td>{order.product}</td>
                                        <td>{order.date}</td>
                                        <td className="amount-cell">{order.amount}</td>
                                        <td>
                                            <span className={`status-badge ${order.status.toLowerCase()}`}>
                                                <i />
                                                {order.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {filteredOrders.length === 0 && (
                            <div className="empty-state">
                                <Search size={22} />
                                <strong>No matching orders</strong>
                                <span>Try a different search or status filter.</span>
                            </div>
                        )}
                    </div>

                    <div className="orders-footer">
                        <span>Showing {filteredOrders.length} of {orders.length} orders</span>
                        <button onClick={() => downloadCSV(filteredOrders)}>
                            <Download size={15} /> Download CSV
                        </button>
                    </div>
                </div>
            </section>

            <footer className="dashboard-footer">
                <span>© 2026 NEXORA STUDIO</span>
                <span>Designed for better business decisions.</span>
            </footer>
        </div>
    );
}
