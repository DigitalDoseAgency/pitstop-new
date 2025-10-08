'use client';
import { useEffect, useState } from 'react';
import styles from './overView.module.css';
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    PieChart,
    Pie,
    Cell,
} from 'recharts';

export default function Page() {
    const [overviewData, setOverviewData] = useState({
        totalSpareParts: 0,
        totalOrders: 0,
        totalEarnings: 0,
        customerSatisfaction: 0,
    });

    const [orders, setOrders] = useState([]);
    const [salesData, setSalesData] = useState([]);
    const [orderStatusData, setOrderStatusData] = useState([]);
    const [reminders, setReminders] = useState([]);
    const [notifications, setNotifications] = useState({ today: [], yesterday: [] });

    useEffect(() => {
        // 🧩 Dummy data (replace with fetch('/api/dashboard') later)
        const dummy = {
            overview: {
                totalSpareParts: 899,
                totalOrders: 56,
                totalEarnings: 'AED 23,450',
                customerSatisfaction: 4.5,
            },
            orders: [
                {
                    id: '#1024',
                    customer: 'Amit Singh',
                    part: 'Engine Oil Filter',
                    quantity: 23,
                    date: '13/2/2025',
                    amount: 'AED 200',
                    payment: 'Wallet',
                    status: 'Ongoing',
                },
                {
                    id: '#1025',
                    customer: 'Amit Singh',
                    part: 'Headlight Bulb',
                    quantity: 23,
                    date: '13/2/2025',
                    amount: 'AED 200',
                    payment: 'Wallet',
                    status: 'Pending',
                },
                {
                    id: '#1026',
                    customer: 'Amit Singh',
                    part: 'Shock Absorber',
                    quantity: 23,
                    date: '13/2/2025',
                    amount: 'AED 200',
                    payment: 'Wallet',
                    status: 'Completed',
                },
            ],
            sales: [
                { day: 'MON', value: 180 },
                { day: 'TUE', value: 95 },
                { day: 'WED', value: 120 },
                { day: 'THU', value: 110 },
                { day: 'FRI', value: 200 },
                { day: 'SAT', value: 80 },
                { day: 'SUN', value: 115 },
            ],
            orderStatus: [
                { name: 'Completed', value: 58 },
                { name: 'Pending', value: 24 },
                { name: 'Cancelled', value: 18 },
            ],
            reminders: [
                'Battery Warranty Period Is Expiring Soon, Notify The Customer.',
                'Alternator AL-456 Out Of Stock.',
                'You Have 3 Orders Pending That Need To Be Packed And Dispatched Today.',
                'Battery Warranty Period Is Expiring Soon, Notify The Customer.',
                'Follow Up With The Supplier About Delayed Shipments This Week.',
            ],
            notifications: {
                today: [
                    '💰 Payment Of AED 450 Received From Ahmed Khan For Order #1234.',
                    '🔍 Verification Completed – Admin Approved [Vendor Name] Spare Parts Listing.',
                    '🚗 New Order Received From AutoFix Garage (5x Brake Pads).',
                ],
                yesterday: [
                    '💸 Price Updated – [Vendor Name] Reduced Cost Of [Spare Part].',
                ],
            },
        };

        // Simulate async API call
        setTimeout(() => {
            setOverviewData(dummy.overview);
            setOrders(dummy.orders);
            setSalesData(dummy.sales);
            setOrderStatusData(dummy.orderStatus);
            setReminders(dummy.reminders);
            setNotifications(dummy.notifications);
        }, 800);
    }, []);

    const PIE_COLORS = ['#66B98B', '#DFB419', '#697ACE'];

    return (
        <div className={styles.container}>
            {/* ===== Top Stats ===== */}
            <div className={styles.statsGrid}>
                <div className={`${styles.card} ${styles.blue}`}>
                    <h2>{overviewData.totalSpareParts}</h2>
                    <p>Total Spare Parts</p>
                </div>
                <div className={`${styles.card} ${styles.yellow}`}>
                    <h2>{overviewData.totalOrders}</h2>
                    <p>Total Orders</p>
                </div>
                <div className={`${styles.card} ${styles.green}`}>
                    <h2>{overviewData.totalEarnings}</h2>
                    <p>Total Earnings</p>
                </div>
                <div className={`${styles.card} ${styles.red}`}>
                    <h2>{overviewData.customerSatisfaction}</h2>
                    <p>Customer Satisfaction</p>
                </div>
            </div>

            {/* ===== Table (Desktop) ===== */}
            <div className={styles.tableContainer}>
                <h3>Spare Parts Overview</h3>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Customer Name</th>
                            <th>Spare Part Name</th>
                            <th>Quantity</th>
                            <th>Date</th>
                            <th>Amount</th>
                            <th>Payment Mode</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((item, index) => (
                            <tr key={index}>
                                <td>{item.id}</td>
                                <td>{item.customer}</td>
                                <td>{item.part}</td>
                                <td>{item.quantity}</td>
                                <td>{item.date}</td>
                                <td>{item.amount}</td>
                                <td>{item.payment}</td>
                                <td>
                                    <span className={`${styles.badge} ${styles[item.status.toLowerCase()]}`}>
                                        {item.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* ===== Charts Section ===== */}
            <div className={styles.chartsWrapper}>
                <div className={styles.chartsGrid}>
                    {/* Sales Analytics */}
                    <div className={styles.chartCard}>
                        <div className={styles.chartHeader}>
                            <h4>Sells Analytics</h4>
                            <div className={styles.selector}>June ▾</div>
                        </div>
                        <ResponsiveContainer width="100%" height={180}>
                            <BarChart data={salesData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                                <YAxis hide />
                                <Tooltip />
                                <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={18}>
                                    {salesData.map((_, i) => (
                                        <Cell key={i} fill="rgba(223,180,25,0.75)" />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Order Status */}
                    <div className={styles.chartCard}>
                        <div className={styles.chartHeader}>
                            <h4>Order Status</h4>
                            <div className={styles.selector}>Weekly ▾</div>
                        </div>
                        <div className={styles.chartBodyPie}>
                            <ResponsiveContainer width="100%" height={180}>
                                <PieChart>
                                    <Pie
                                        data={orderStatusData}
                                        dataKey="value"
                                        nameKey="name"
                                        innerRadius={55}
                                        outerRadius={80}
                                        startAngle={90}
                                        endAngle={-270}
                                        paddingAngle={2}
                                    >
                                        {orderStatusData.map((entry, i) => (
                                            <Cell key={i} fill={PIE_COLORS[i]} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                            <div className={styles.pieLegend}>
                                {orderStatusData.map((d, i) => (
                                    <div className={styles.legendItem} key={i}>
                                        <span
                                            className={styles.legendColor}
                                            style={{ background: PIE_COLORS[i] }}
                                        />
                                        <div className={styles.legendText}>
                                            <div className={styles.legendName}>{d.name}</div>
                                            <div className={styles.legendPerc}>{d.value}%</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ===== Reminders & Notifications ===== */}
            <div className={styles.reminderNotifyWrapper}>
                <div className={styles.reminderNotifyGrid}>
                    <div className={styles.reminderCard}>
                        <h4>Reminders</h4>
                        {reminders.map((r, i) => (
                            <div key={i} className={styles.reminderItem}>
                                <span className={styles.infoIcon}>ℹ️</span>
                                <p>{r}</p>
                            </div>
                        ))}
                    </div>

                    <div className={styles.notificationCard}>
                        <h4>Notifications</h4>
                        <h5>Today</h5>
                        {notifications.today.map((n, i) => (
                            <p key={i}>{n}</p>
                        ))}
                        <h5>Yesterday</h5>
                        {notifications.yesterday.map((n, i) => (
                            <p key={i}>{n}</p>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
