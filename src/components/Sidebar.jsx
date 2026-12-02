
import { NavLink } from "react-router-dom";
import {
    Zap,
    LayoutDashboard,
    Users,
    ShoppingBag,
    ChartNoAxesCombined,
    CheckSquare,
    Settings,
    CircleHelp,
    ChevronDown,
    LogOut
} from "lucide-react";

const mainLinks = [
    { label: "Overview", path: "/", icon: LayoutDashboard },
    { label: "Customers", path: "/customers", icon: Users },
    { label: "Orders", path: "/orders", icon: ShoppingBag },
    { label: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
    { label: "Tasks", path: "/tasks", icon: CheckSquare }
];

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <div className="brand-icon">
                    <Zap size={21} fill="currentColor" />
                </div>

                <div>
                    <div className="brand-name">
                        NEXORA<span>®</span>
                    </div>
                    <div className="brand-caption">BUSINESS INTELLIGENCE</div>
                </div>
            </div>

            <button
  className="workspace-switcher"
  onClick={() => alert("Nexora Studio is your current workspace.")}
>
                <div className="workspace-avatar">N</div>

                <div className="workspace-info">
                    <strong>Nexora Studio</strong>
                    <span>Workspace</span>
                </div>

                <ChevronDown size={16} />
            </button>

            <div className="nav-section-label">WORKSPACE</div>

            <nav className="sidebar-nav">
                {mainLinks.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/"}
                            className={({ isActive }) =>
                                `nav-link ${isActive ? "active" : ""}`
                            }
                        >
                            <Icon size={19} />
                            <span>{item.label}</span>
                        </NavLink>
                    );
                })}
            </nav>

            <div className="nav-section-label preferences-label">
                PREFERENCES
            </div>

            <nav className="sidebar-nav">
                <NavLink
                    to="/settings"
                    className={({ isActive }) =>
                        `nav-link ${isActive ? "active" : ""}`
                    }
                >
                    <Settings size={19} />
                    <span>Settings</span>
                </NavLink>

                <a
                    className="nav-link"
                    href="mailto:support@nexora.example"
                >
                    <CircleHelp size={19} />
                    <span>Help Center</span>
                </a>
            </nav>

            <div className="sidebar-bottom">
                <div className="upgrade-card">
                    <div className="upgrade-icon">
                        <Zap size={17} />
                    </div>

                    <strong>Make better decisions.</strong>
                    <p>Your business, all in one place.</p>

                    <span className="upgrade-label">NEXORA STUDIO</span>
                </div>

                <div className="profile-card">
                    <div className="profile-avatar">A</div>

                    <div className="profile-info">
                        <strong>Admin User</strong>
                        <span>Administrator</span>
                    </div>

                    <button
                        className="profile-logout"
                        title="Sign out"
                        onClick={() => alert("This is a demo account.")}
                    >
                        <LogOut size={17} />
                    </button>
                </div>
            </div>
        </aside>
    );
}
