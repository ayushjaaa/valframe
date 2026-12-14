import {
  LayoutDashboard,
  Package,
  MapPin,
  User,
  LogOut,
  ChevronRight,
  X,
} from "lucide-react";

import { Reveal } from "@/components/motion";
import styles from "./PostOrderExperience.module.css";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, active: false },
  { label: "Orders", icon: Package, active: true },
  { label: "Addresses", icon: MapPin, active: false },
  { label: "Profile", icon: User, active: false },
];

const orders = [
  {
    id: "#GD-10482",
    date: "Nov 18, 2026",
    time: "2:14 PM",
    items: 6,
    amount: "$1,240.00",
    status: "Pending review",
  },
  {
    id: "#GD-10471",
    date: "Nov 12, 2026",
    time: "11:02 AM",
    items: 3,
    amount: "$612.50",
    status: "Pending review",
  },
  {
    id: "#GD-10459",
    date: "Nov 4, 2026",
    time: "4:46 PM",
    items: 9,
    amount: "$2,085.00",
    status: "Pending review",
  },
];

export default function PostOrderExperience() {
  return (
    <section className={styles.section} aria-labelledby="post-order-heading">
      <div className={styles.container}>

        {/* Editorial header */}
        <header className={styles.header}>
          <span className={styles.bigNumber} aria-hidden="true">05</span>

          <div className={styles.headingGroup}>
            <span className={styles.eyebrow}>05 / Customer Workspace</span>

            <Reveal as="h2" id="post-order-heading" delay={80} className={styles.heading}>
              <span>An order, after</span>
              <span className={styles.headingAccent}>it&apos;s placed.</span>
            </Reveal>
          </div>

          <Reveal as="div" delay={160} className={styles.introduction}>
            <p>
              Every wholesale account gets a self-service workspace to
              track order requests from submission to confirmation.
            </p>
          </Reveal>
        </header>

        {/* Main visual stage: dashboard + floating drawer */}
        <div className={styles.visualStage}>

          {/* Top contextual annotation */}
          <div className={styles.contextAnnotation}>
            <svg
              className={styles.contextConnector}
              viewBox="0 0 50 76"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M 25 76 V 20 Q 25 5 40 5 H 50"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="25" cy="76" r="3.5" fill="currentColor" />
            </svg>

            <span>Self-service order history</span>
          </div>

          {/* Right invoice annotation */}
          <div className={styles.invoiceAnnotation}>
            <svg
              className={styles.invoiceConnector}
              viewBox="0 0 82 13"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M 82 6.5 H 15 Q 5 6.5 5 2"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="5" cy="2" r="3.5" fill="currentColor" />
            </svg>

            <span>Invoice ready at confirmation</span>
          </div>

          <Reveal as="div" variant="left" delay={120} className={styles.dashboard}>

            {/* Dark sidebar */}
            <aside className={styles.sidebar}>
              <div className={styles.customerProfile}>
                <span className={styles.avatar}>GD</span>
                <span>Gemini Account</span>
              </div>

              <nav className={styles.navigation}>
                {navItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className={`${styles.navigationItem} ${
                        item.active ? styles.activeNavigation : ""
                      }`}
                    >
                      <Icon strokeWidth={1.6} />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </nav>

              <div className={styles.sidebarDivider} />

              <div className={styles.navigationItem}>
                <LogOut strokeWidth={1.6} />
                <span className={styles.logout}>Log out</span>
              </div>
            </aside>

            {/* Dashboard content */}
            <div className={styles.dashboardContent}>
              <div className={styles.orderHistory}>

                <div className={styles.historyHeader}>
                  <h3>Order history</h3>
                  <p>Every request you&apos;ve placed, start to finish.</p>
                </div>

                <div className={styles.dateFilters}>
                  <span className={`${styles.dateFilter} ${styles.activeDateFilter}`}>
                    All time
                  </span>
                  <span className={styles.dateFilter}>Last 30 days</span>
                  <span className={styles.dateFilter}>Last 90 days</span>
                </div>

                <div className={styles.statusFilters}>
                  <span className={styles.activeStatusFilter}>All orders</span>
                  <span>Pending review</span>
                  <span>Confirmed</span>
                </div>

                <div className={styles.tableWrapper}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>Order</th>
                        <th>Date</th>
                        <th>Items</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th aria-hidden="true" />
                      </tr>
                    </thead>

                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id}>
                          <td className={styles.orderId}>{order.id}</td>

                          <td className={styles.orderDate}>
                            <span>{order.date}</span>
                            <span>{order.time}</span>
                          </td>

                          <td className={styles.itemCount}>
                            {order.items} items
                          </td>

                          <td className={styles.orderAmount}>{order.amount}</td>

                          <td>
                            <span className={styles.orderStatus}>
                              {order.status}
                            </span>
                          </td>

                          <td>
                            <ChevronRight
                              className={styles.tableArrow}
                              strokeWidth={1.8}
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

              </div>
            </div>
          </Reveal>

          {/* Floating order details drawer */}
          <Reveal as="div" variant="right" delay={240} className={styles.orderDetails}>

            <div className={styles.detailsHeader}>
              <h3>Order details</h3>
              <X strokeWidth={1.8} />
            </div>

            <div className={styles.detailsBody}>

              <div className={styles.orderReference}>
                <h4>#GD-10482</h4>
                <p>Submitted Nov 18, 2026 at 2:14 PM</p>
              </div>

              <div className={styles.divider} />

              <div className={styles.orderActions}>
                <div className={styles.invoiceGroup}>
                  <div className={styles.buttonRow}>
                    <button type="button" className={styles.reorderButton}>
                      Reorder
                    </button>
                    <button type="button" className={styles.invoiceButton} disabled>
                      View invoice
                    </button>
                  </div>
                  <span className={styles.invoiceNote}>
                    Available once confirmed
                  </span>
                </div>
              </div>

              <div className={styles.divider} />

              <div className={styles.detailSection}>
                <h5>Shipping to</h5>
                <p>Gemini Distribution — 142 Harbourfront Rd, Vancouver, BC</p>
              </div>

              <div className={styles.divider} />

              <div className={styles.detailSection}>
                <h5>Items</h5>

                <div className={styles.orderItem}>
                  <div className={styles.orderItemInfo}>
                    <span>Alpha Disposable — Mixed flavours</span>
                    <span>4 variants</span>
                  </div>
                  <span className={styles.itemAmount}>$640.00</span>
                </div>

                <div className={styles.orderItem}>
                  <div className={styles.orderItemInfo}>
                    <span>G-Core Pods — Assorted</span>
                    <span>2 variants</span>
                  </div>
                  <span className={styles.itemAmount}>$600.00</span>
                </div>
              </div>

              <div className={styles.divider} />

              <div className={styles.totalRow}>
                <span>Order total</span>
                <strong>$1,240.00</strong>
              </div>

            </div>
          </Reveal>

          <span className={styles.srOnly}>
            Illustrative customer workspace showing order history and an
            open order details drawer.
          </span>

        </div>

        {/* Bottom two-column explanation */}
        <footer className={styles.footer}>
          <Reveal as="article" className={styles.footerItem}>
            <h3>Order history</h3>

            <p>
              A complete, searchable order history
              with status, items and amounts at a glance.
            </p>
          </Reveal>

          <Reveal as="article" delay={100} className={styles.footerItem}>
            <h3>Self-service documentation</h3>

            <p>
              View full order details and access your
              invoice once the order is finalized.
            </p>
          </Reveal>

        </footer>

      </div>
    </section>
  );
}
