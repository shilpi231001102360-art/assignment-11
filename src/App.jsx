
import React, { useMemo, useState } from "react";
import {
  Box, Card, CardContent, Typography, Button,
  TextField, MenuItem, Chip, Avatar, Stack,
  ThemeProvider, createTheme
} from "@mui/material";

import {
  Dashboard, ShoppingBag, People, Inventory,
  AttachMoney, TrendingUp, Notifications,
  Search, CalendarMonth, MoreHoriz
} from "@mui/icons-material";

import {
  ResponsiveContainer, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, Legend
} from "recharts";

import "./App.css";

const theme = createTheme({
  typography: {
    fontFamily: "Inter, Arial, sans-serif"
  },
  palette: {
    primary: { main: "#087F8C" },
    secondary: { main: "#F29F67" }
  },
  shape: { borderRadius: 12 }
});

const orders = [
  { id: "ORD-1024", customer: "Aarav Sharma", category: "Electronics", product: "Wireless Headphones", date: "2026-11-30", amount: 4500, qty: 2, status: "Completed" },
  { id: "ORD-1025", customer: "Priya Das", category: "Fashion", product: "Summer Dress", date: "2026-11-29", amount: 2800, qty: 3, status: "Processing" },
  { id: "ORD-1026", customer: "Rahul Roy", category: "Electronics", product: "Smart Watch", date: "2026-11-28", amount: 6500, qty: 1, status: "Pending" },
  { id: "ORD-1027", customer: "Sneha Paul", category: "Home", product: "Table Lamp", date: "2026-11-27", amount: 1800, qty: 2, status: "Completed" },
  { id: "ORD-1028", customer: "Arjun Sen", category: "Fashion", product: "Casual Shoes", date: "2026-11-26", amount: 3200, qty: 1, status: "Cancelled" },
  { id: "ORD-1029", customer: "Riya Ghosh", category: "Home", product: "Wall Clock", date: "2026-11-25", amount: 1500, qty: 2, status: "Completed" },
  { id: "ORD-1030", customer: "Kabir Khan", category: "Electronics", product: "Bluetooth Speaker", date: "2026-11-24", amount: 3900, qty: 2, status: "Processing" },
  { id: "ORD-1031", customer: "Ananya Bose", category: "Fashion", product: "Handbag", date: "2026-11-23", amount: 2400, qty: 1, status: "Pending" },
  { id: "ORD-1032", customer: "Dev Mehta", category: "Home", product: "Coffee Maker", date: "2026-11-22", amount: 5200, qty: 1, status: "Completed" },
  { id: "ORD-1033", customer: "Mira Paul", category: "Electronics", product: "Keyboard", date: "2026-11-21", amount: 2100, qty: 2, status: "Cancelled" }
];

const statusColors = {
  Completed: "#16A085",
  Processing: "#3984D6",
  Pending: "#E9A23B",
  Cancelled: "#E36B70"
};

function App() {
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [startDate, setStartDate] = useState("2026-11-01");
  const [endDate, setEndDate] = useState("2026-11-30");
  const [search, setSearch] = useState("");

  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      const dateMatch =
        (!startDate || order.date >= startDate) &&
        (!endDate || order.date <= endDate);

      const categoryMatch =
        category === "All" || order.category === category;

      const statusMatch =
        status === "All" || order.status === status;

      const searchMatch =
        `${order.id} ${order.customer} ${order.product}`
          .toLowerCase().includes(search.toLowerCase());

      return dateMatch && categoryMatch && statusMatch && searchMatch;
    });
  }, [category, status, startDate, endDate, search]);

  const totalRevenue = filteredOrders
    .filter(o => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.amount, 0);

  const totalSales = filteredOrders
    .filter(o => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.qty, 0);

  const totalOrders = filteredOrders.length;

  const totalCustomers = new Set(
    filteredOrders.map(o => o.customer)
  ).size;

  const trendData = useMemo(() => {
    const days = ["21", "22", "23", "24", "25", "26", "27", "28", "29", "30"];

    return days.map(day => {
      const dayOrders = filteredOrders.filter(
        o => o.date.endsWith(`-${day}`)
      );

      return {
        day: `${day} Nov`,
        revenue: dayOrders
          .filter(o => o.status !== "Cancelled")
          .reduce((sum, o) => sum + o.amount, 0),
        sales: dayOrders
          .filter(o => o.status !== "Cancelled")
          .reduce((sum, o) => sum + o.qty * 1000, 0)
      };
    });
  }, [filteredOrders]);

  const pieData = ["Completed", "Processing", "Pending", "Cancelled"]
    .map(name => ({
      name,
      value: filteredOrders.filter(o => o.status === name).length
    }))
    .filter(item => item.value > 0);

  const stats = [
    {
      title: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString("en-IN")}`,
      change: "Revenue generated",
      icon: <AttachMoney />,
      color: "#087F8C",
      bg: "#E5F5F3"
    },
    {
      title: "Total Sales",
      value: totalSales.toLocaleString("en-IN"),
      change: "Products sold",
      icon: <TrendingUp />,
      color: "#E99A43",
      bg: "#FFF3E4"
    },
    {
      title: "Total Orders",
      value: totalOrders.toString(),
      change: "Orders received",
      icon: <ShoppingBag />,
      color: "#5278D5",
      bg: "#EAF0FF"
    },
    {
      title: "Customers",
      value: totalCustomers.toString(),
      change: "Unique customers",
      icon: <People />,
      color: "#A16BC2",
      bg: "#F4EBFA"
    }
  ];

  const resetFilters = () => {
    setCategory("All");
    setStatus("All");
    setStartDate("2026-11-01");
    setEndDate("2026-11-30");
    setSearch("");
  };

  return (
    <ThemeProvider theme={theme}>
      <div className="dashboard">

        <aside className="sidebar">
          <div className="brand">
            <div className="brand-icon">O</div>
            <span>Orderly<span className="brand-dot">.</span></span>
          </div>

          <p className="menu-label">MAIN MENU</p>

          <div className="nav-item active">
            <Dashboard /> <span>Dashboard</span>
          </div>
          <div className="nav-item">
            <ShoppingBag /> <span>Orders</span>
          </div>
          <div className="nav-item">
            <Inventory /> <span>Products</span>
          </div>
          <div className="nav-item">
            <People /> <span>Customers</span>
          </div>

          <div className="sidebar-bottom">
            <div className="profile">
              <Avatar sx={{ bgcolor: "#F29F67" }}>SP</Avatar>
              <div>
                <strong>Admin User</strong>
                <small>Administrator</small>
              </div>
            </div>
          </div>
        </aside>

        <main className="main-content">

          <header className="topbar">
            <div>
              <h2>Dashboard Overview</h2>
              <p>Welcome back! Here's what's happening with your store.</p>
            </div>

            <div className="top-actions">
              <div className="search-box">
                <Search />
                <input
                  placeholder="Search orders..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
              <button className="notification">
                <Notifications />
                <span></span>
              </button>
              <Avatar sx={{ bgcolor: "#087F8C" }}>SP</Avatar>
            </div>
          </header>

          <section className="welcome-row">
            <div>
              <h3>Analytics Overview</h3>
              <p>Monitor your business performance at a glance.</p>
            </div>
            <div className="live-badge">
              <span></span> Live Dashboard
            </div>
          </section>

          <section className="filter-panel">
            <div className="filter-heading">
              <CalendarMonth />
              <strong>Filter Orders</strong>
            </div>

            <div className="filters">
              <TextField
                label="Start Date"
                type="date"
                size="small"
                value={startDate}
                onChange={e => setStartDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
              />

              <TextField
                label="End Date"
                type="date"
                size="small"
                value={endDate}
                onChange={e => setEndDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
              />

              <TextField
                select label="Category" size="small"
                value={category}
                onChange={e => setCategory(e.target.value)}
              >
                {["All", "Electronics", "Fashion", "Home"].map(item => (
                  <MenuItem key={item} value={item}>{item}</MenuItem>
                ))}
              </TextField>

              <TextField
                select label="Status" size="small"
                value={status}
                onChange={e => setStatus(e.target.value)}
              >
                {["All", "Completed", "Processing", "Pending", "Cancelled"].map(item => (
                  <MenuItem key={item} value={item}>{item}</MenuItem>
                ))}
              </TextField>

              <Button variant="outlined" onClick={resetFilters}>
                Reset
              </Button>
            </div>
          </section>

          <section className="stats-grid">
            {stats.map((stat, index) => (
              <Card className="stat-card" key={index} elevation={0}>
                <CardContent>
                  <div className="stat-top">
                    <div>
                      <p>{stat.title}</p>
                      <h2>{stat.value}</h2>
                    </div>
                    <div
                      className="stat-icon"
                      style={{ color: stat.color, background: stat.bg }}
                    >
                      {stat.icon}
                    </div>
                  </div>
                  <div className="stat-bottom">
                    <span className="positive">●</span>
                    {stat.change}
                  </div>
                </CardContent>
              </Card>
            ))}
          </section>

          <section className="charts-grid">
            <Card className="chart-card" elevation={0}>
              <CardContent>
                <div className="card-heading">
                  <div>
                    <h3>Revenue & Sales Trend</h3>
                    <p>Daily performance overview</p>
                  </div>
                  <MoreHoriz />
                </div>

                <div className="chart-legend">
                  <span><i className="teal-dot"></i> Revenue (₹)</span>
                  <span><i className="orange-dot"></i> Sales (₹)</span>
                </div>

                <div className="line-chart">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trendData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EDF0F4" />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#8993A4", fontSize: 11 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: "#8993A4", fontSize: 11 }} />
                      <Tooltip />
                      <Line type="monotone" dataKey="revenue" stroke="#087F8C" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                      <Line type="monotone" dataKey="sales" stroke="#F29F67" strokeWidth={3} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="chart-card status-chart-card" elevation={0}>
              <CardContent>
                <div className="card-heading">
                  <div>
                    <h3>Order Status</h3>
                    <p>Order distribution</p>
                  </div>
                  <MoreHoriz />
                </div>

                <div className="pie-chart">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="48%"
                        innerRadius={65}
                        outerRadius={95}
                        paddingAngle={4}
                      >
                        {pieData.map((entry, index) => (
                          <Cell
                            key={entry.name}
                            fill={statusColors[entry.name]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend verticalAlign="bottom" height={35} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </section>

          <section className="orders-card">
            <div className="orders-header">
              <div>
                <h3>Recent Orders</h3>
                <p>Latest customer transactions</p>
              </div>
              <Chip
                label={`${filteredOrders.length} Orders`}
                sx={{ bgcolor: "#E5F5F3", color: "#087F8C", fontWeight: 700 }}
              />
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
                  {filteredOrders.length > 0 ? (
                    filteredOrders.map(order => (
                      <tr key={order.id}>
                        <td className="order-id">{order.id}</td>
                        <td>
                          <div className="customer-cell">
                            <Avatar sx={{ width: 30, height: 30, fontSize: 12, bgcolor: "#E5F5F3", color: "#087F8C" }}>
                              {order.customer.split(" ").map(n => n[0]).join("")}
                            </Avatar>
                            {order.customer}
                          </div>
                        </td>
                        <td>{order.product}</td>
                        <td>{order.date}</td>
                        <td className="amount">₹{order.amount.toLocaleString("en-IN")}</td>
                        <td>
                          <span
                            className="status-badge"
                            style={{
                              color: statusColors[order.status],
                              background: `${statusColors[order.status]}18`
                            }}
                          >
                            <i style={{ background: statusColors[order.status] }}></i>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="empty-row">
                        No orders found. Try changing your filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <footer className="footer">
            © 2026 Orderly Analytics Dashboard. All rights reserved.
          </footer>

        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;
