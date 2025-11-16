import { useContext, useEffect, useState, useRef } from "react";
import { CartContext } from "./CartContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
} from "recharts";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

function Chart() {
  const { orders } = useContext(CartContext);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [dateFilter, setDateFilter] = useState("all");
  const [chartData, setChartData] = useState([]);
  const [statusData, setStatusData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [weeklyData, setWeeklyData] = useState([]);

  const barRef = useRef(null);
  const pieRef = useRef(null);
  const lineRef = useRef(null);
  const weekRef = useRef(null);

  useEffect(() => {
    const now = new Date();
    let filtered = [...orders];

    if (dateFilter === "7days") {
      filtered = orders.filter((o) => {
        const date = new Date(o.date || new Date());
        return (now - date) / (1000 * 60 * 60 * 24) <= 7;
      });
    } else if (dateFilter === "30days") {
      filtered = orders.filter((o) => {
        const date = new Date(o.date || new Date());
        return (now - date) / (1000 * 60 * 60 * 24) <= 30;
      });
    }

    setFilteredOrders(filtered);
  }, [dateFilter, orders]);

  useEffect(() => {
    if (filteredOrders.length > 0) {
      const summary = filteredOrders.map((order) => ({
        name: order.userInfo.name,
        total: order.items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      }));

      const statusSummary = [
        { name: "Pending", value: filteredOrders.filter((o) => o.status === "Pending").length },
        { name: "Shipped", value: filteredOrders.filter((o) => o.status === "Shipped").length },
        { name: "Out for Delivery", value: filteredOrders.filter((o) => o.status === "Out for Delivery").length },
        { name: "Delivered", value: filteredOrders.filter((o) => o.status === "Delivered").length },
      ];

      const monthly = {};
      filteredOrders.forEach((o) => {
        const date = new Date(o.date || new Date());
        const month = date.toLocaleString("default", { month: "short" });
        const total = o.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
        monthly[month] = (monthly[month] || 0) + total;
      });
      const monthlyChart = Object.keys(monthly).map((m) => ({ month: m, revenue: monthly[m] }));

      const weekly = {};
      filteredOrders.forEach((o) => {
        const date = new Date(o.date || new Date());
        const day = date.toLocaleString("default", { weekday: "short" });
        weekly[day] = (weekly[day] || 0) + 1;
      });
      const weeklyChart = Object.keys(weekly).map((d) => ({ day: d, orders: weekly[d] }));

      setChartData(summary);
      setStatusData(statusSummary);
      setMonthlyData(monthlyChart);
      setWeeklyData(weeklyChart);
    } else {
      setChartData([]);
      setStatusData([]);
      setMonthlyData([]);
      setWeeklyData([]);
    }
  }, [filteredOrders]);

  const COLORS = ["#ff9800", "#03a9f4", "#2196f3", "#4caf50"];

  // 🧾 Export CSV
  const exportCSV = () => {
    const rows = [
      ["Order ID", "Customer Name", "Email", "Phone", "Status", "Total (Rs)"],
      ...filteredOrders.map((o) => [
        o.id,
        o.userInfo.name,
        o.userInfo.email,
        o.userInfo.phone,
        o.status,
        o.items.reduce((s, i) => s + i.price * i.quantity, 0),
      ]),
    ];
    const csvContent = "data:text/csv;charset=utf-8," + rows.map((r) => r.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "order_report.csv");
    document.body.appendChild(link);
    link.click();
  };

  // 📄 Export PDF (Fixed - Clean readable text)
  const exportPDF = () => {
    const doc = new jsPDF("p", "mm", "a4");
    const marginLeft = 14;

    doc.setFont("helvetica", "normal");

    doc.setFontSize(16);
    doc.text("Pet Marketplace - Detailed Order Report", marginLeft, 15);
    doc.setFontSize(11);
    doc.text(
      `Report Range: ${
        dateFilter === "all"
          ? "All Time"
          : dateFilter === "7days"
          ? "Last 7 Days"
          : "Last 30 Days"
      }`,
      marginLeft,
      23
    );
    doc.text(`Total Orders: ${filteredOrders.length}`, marginLeft, 29);
    doc.line(14, 32, 195, 32);

    let currentY = 37;

    // Summary Table
    autoTable(doc, {
      startY: currentY,
      head: [["Order ID", "Customer", "Status", "Total (Rs)"]],
      body: filteredOrders.map((o) => [
        o.id,
        o.userInfo.name,
        o.status,
        o.items.reduce((s, i) => s + i.price * i.quantity, 0),
      ]),
      styles: { fontSize: 10 },
      headStyles: { fillColor: [66, 133, 244] },
    });

    currentY = doc.lastAutoTable.finalY + 8;

    // Detailed Product Table
    filteredOrders.forEach((order, index) => {
      const total = order.items.reduce((s, i) => s + i.price * i.quantity, 0);
      doc.setFontSize(13);
      doc.text(
        `Order #${order.id} - ${order.userInfo.name} (${order.status})`,
        marginLeft,
        currentY
      );

      currentY += 4;

      autoTable(doc, {
        startY: currentY,
        head: [["Product", "Qty", "Price (Rs)", "Total (Rs)"]],
        body: order.items.map((item) => [
          item.name,
          item.quantity,
          item.price,
          item.price * item.quantity,
        ]),
        styles: { fontSize: 9 },
        theme: "striped",
        headStyles: { fillColor: [40, 167, 69] },
      });

      currentY = doc.lastAutoTable.finalY + 5;
      doc.setFontSize(11);
      doc.text(`Order Total: Rs ${total}`, marginLeft, currentY);
      currentY += 10;

      if (currentY > 260 && index < filteredOrders.length - 1) {
        doc.addPage();
        currentY = 20;
      }
    });

    doc.setFontSize(9);
    doc.text(
      "Generated by Pet Marketplace Dashboard",
      marginLeft,
      doc.internal.pageSize.height - 10
    );

    doc.save("PetMarketplace_Order_Report.pdf");
  };

  // 🖼️ Export Charts
  const exportChartsAsImages = async () => {
    const html2canvas = (await import("html2canvas")).default;
    const refs = [barRef, pieRef, lineRef, weekRef];
    refs.forEach(async (ref, index) => {
      if (ref.current) {
        const canvas = await html2canvas(ref.current);
        const link = document.createElement("a");
        link.download = `chart_${index + 1}.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();
      }
    });
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>📊 Order Analytics & Delivery Report</h2>
        <div className="d-flex gap-2">
          <select
            className="form-select w-auto"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          >
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="all">All Time</option>
          </select>

          <button className="btn btn-outline-success" onClick={exportCSV}>
            📊 Export CSV
          </button>
          <button className="btn btn-outline-danger" onClick={exportPDF}>
            📄 Export PDF
          </button>
          <button className="btn btn-outline-primary" onClick={exportChartsAsImages}>
            🖼️ Export Charts (PNG)
          </button>
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <p>No orders available for this period.</p>
      ) : (
        <>
          <div ref={barRef} className="card p-3 mb-4 shadow-sm">
            <h5>💰 Total Spending by Customer</h5>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="total" fill="#4caf50" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div ref={pieRef} className="card p-3 mb-4 shadow-sm">
            <h5>📦 Orders by Status</h5>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" outerRadius={100} label>
                  {statusData.map((entry, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div ref={lineRef} className="card p-3 mb-4 shadow-sm">
            <h5>📈 Monthly Revenue Trend</h5>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="#ff9800" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div ref={weekRef} className="card p-3 mb-4 shadow-sm">
            <h5>🗓️ Orders by Day of Week</h5>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="orders" fill="#03a9f4" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
}

export default Chart;
