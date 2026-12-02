
import { useState } from "react";
import {
    Users,
    ShoppingBag,
    ChartNoAxesCombined,
    CheckSquare,
    Settings,
    Search,
    Plus,
    Download,
    CheckCircle2,
    Clock3,
    CircleDollarSign
} from "lucide-react";
import "./SectionPage.css";

const pageInfo = {
    customers: {
        title: "Customers",
        subtitle: "Understand your audience and build stronger relationships.",
        icon: Users,
        metric: "8,549",
        metricLabel: "Total customers",
        items: ["Olivia Rhye", "Phoenix Baker", "Lana Steiner", "Demi Wilkinson"]
    },
    orders: {
        title: "Orders",
        subtitle: "Track, review and manage your latest transactions.",
        icon: ShoppingBag,
        metric: "1,284",
        metricLabel: "Total orders",
        items: ["#NX-1048", "#NX-1047", "#NX-1046", "#NX-1045"]
    },
    analytics: {
        title: "Analytics",
        subtitle: "Explore your business performance and growth.",
        icon: ChartNoAxesCombined,
        metric: "$48,290",
        metricLabel: "Total revenue",
        items: ["Revenue overview", "Customer growth", "Order performance", "Monthly report"]
    },
    tasks: {
        title: "Tasks",
        subtitle: "Keep your work organized and stay on top of priorities.",
        icon: CheckSquare,
        metric: "12",
        metricLabel: "Open tasks",
        items: ["Review new orders", "Prepare monthly report", "Contact new customers", "Update product details"]
    },
    settings: {
        title: "Settings",
        subtitle: "Manage your workspace preferences.",
        icon: Settings,
        metric: "Nexora Studio",
        metricLabel: "Workspace",
        items: ["Workspace profile", "Notifications", "Account preferences", "Privacy"]
    }
};

export default function SectionPage({ type }) {
    const page = pageInfo[type];
    const Icon = page.icon;
    const [search, setSearch] = useState("");
    const [completed, setCompleted] = useState([]);

    const filteredItems = page.items.filter((item) =>
        item.toLowerCase().includes(search.toLowerCase())
    );

    function addItem() {
        const name = window.prompt(`Add a new ${type === "tasks" ? "task" : "item"}:`);
        if (name && name.trim()) {
            page.items.push(name.trim());
            setSearch("");
        }
    }

    function exportItems() {
        const content = ["Item", ...page.items]
            .map((item) => `"${String(item).replaceAll('"', '""')}"`)
            .join("\n");

        const blob = new Blob(["\uFEFF" + content], {
            type: "text/csv;charset=utf-8;"
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `${type}.csv`;
        link.click();
        URL.revokeObjectURL(url);
    }

    return (
        <div className="section-page">
            <header className="section-topbar">
                <div className="section-breadcrumb">
                    <span>Workspace</span>
                    <span>/</span>
                    <strong>{page.title}</strong>
                </div>

                <div className="section-top-date">NEXORA STUDIO / 2026</div>
            </header>

            <div className="section-page-content">
                <div className="section-hero">
                    <div className="section-icon-large">
                        <Icon size={25} />
                    </div>

                    <div>
                        <div className="section-eyebrow">NEXORA WORKSPACE</div>
                        <h1>{page.title}</h1>
                        <p>{page.subtitle}</p>
                    </div>
                </div>

                <div className="section-summary-grid">
                    <div className="section-summary-card">
                        <span>{page.metricLabel}</span>
                        <strong>{page.metric}</strong>
                        <small><CheckCircle2 size={14} /> Workspace overview</small>
                    </div>

                    <div className="section-summary-card">
                        <span>Workspace status</span>
                        <strong>Active</strong>
                        <small><CheckCircle2 size={14} /> All systems operational</small>
                    </div>

                    <div className="section-summary-card">
                        <span>Last updated</span>
                        <strong>Today</strong>
                        <small><Clock3 size={14} /> December 02, 2026</small>
                    </div>
                </div>

                <div className="section-list-card">
                    <div className="section-list-heading">
                        <div>
                            <span className="section-eyebrow">MANAGE YOUR WORKSPACE</span>
                            <h2>{type === "tasks" ? "Your tasks" : `All ${page.title.toLowerCase()}`}</h2>
                        </div>

                        <div className="section-list-actions">
                            <button className="section-export" onClick={exportItems}>
                                <Download size={16} />
                                Export
                            </button>

                            <button className="section-add" onClick={addItem}>
                                <Plus size={17} />
                                Add new
                            </button>
                        </div>
                    </div>

                    <label className="section-search">
                        <Search size={17} />
                        <input
                            placeholder={`Search ${page.title.toLowerCase()}...`}
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                    </label>

                    <div className="section-items">
                        {filteredItems.map((item, index) => {
                            const isDone = completed.includes(item);

                            return (
                                <div className="section-item" key={`${item}-${index}`}>
                                    <div className="section-item-icon">
                                        {type === "tasks" ? (
                                            <CheckSquare size={18} />
                                        ) : type === "orders" ? (
                                            <ShoppingBag size={18} />
                                        ) : type === "analytics" ? (
                                            <ChartNoAxesCombined size={18} />
                                        ) : type === "customers" ? (
                                            <Users size={18} />
                                        ) : (
                                            <Settings size={18} />
                                        )}
                                    </div>

                                    <span className={isDone ? "item-completed" : ""}>{item}</span>

                                    {type === "tasks" ? (
                                        <button
                                            className={`task-toggle ${isDone ? "task-done" : ""}`}
                                            onClick={() =>
                                                setCompleted((previous) =>
                                                    isDone
                                                        ? previous.filter((entry) => entry !== item)
                                                        : [...previous, item]
                                                )
                                            }
                                        >
                                            {isDone ? "Completed" : "Mark complete"}
                                        </button>
                                    ) : (
                                        <span className="item-open-label">View item</span>
                                    )}
                                </div>
                            );
                        })}

                        {filteredItems.length === 0 && (
                            <div className="section-empty">
                                No results found. Try another search.
                            </div>
                        )}
                    </div>
                </div>

                <footer className="section-page-footer">
                    <span>© 2026 NEXORA STUDIO</span>
                    <span>Made for better business decisions.</span>
                </footer>
            </div>
        </div>
    );
}
