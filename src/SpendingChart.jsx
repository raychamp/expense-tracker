import { PieChart, Pie, Sector, Tooltip, ResponsiveContainer } from "recharts";
import { formatMoney } from "./format";
import { colorFor } from "./categoryColors";

// A stroke in the panel color (--surface) leaves a thin gap between adjacent slices.
const SURFACE_COLOR = "#1b2331";
const ColoredSlice = (props) => (
  <Sector {...props} fill={props.payload.color} stroke={SURFACE_COLOR} strokeWidth={2} />
);

function ChartTooltip({ active, payload }) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }
  const { category, amount, share } = payload[0].payload;
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip-label">{category}</p>
      <p>{formatMoney(amount)}</p>
      <p className="chart-tooltip-share">{share}% of spending</p>
    </div>
  );
}

function SpendingChart({ transactions, categories }) {
  const totals = {};
  transactions
    .filter(t => t.type === "expense")
    .forEach(t => {
      totals[t.category] = (totals[t.category] || 0) + t.amount;
    });

  const totalSpending = Object.values(totals).reduce((sum, v) => sum + v, 0);
  const data = Object.entries(totals)
    .map(([category, amount]) => ({
      category,
      amount,
      share: Math.round((amount / totalSpending) * 100),
      color: colorFor(category, categories),
    }))
    .sort((a, b) => b.amount - a.amount);

  return (
    <section className="panel spending-chart">
      <h2>Where your money went</h2>
      {data.length === 0 ? (
        <p className="empty">No expenses yet. Add one above to see the breakdown.</p>
      ) : (
        <div className="spending-chart-body">
          <div className="spending-chart-pie">
            <ResponsiveContainer width="100%" height={240}>
              <PieChart title="Spending by category">
                <Pie
                  data={data}
                  dataKey="amount"
                  nameKey="category"
                  innerRadius="55%"
                  outerRadius="95%"
                  startAngle={90}
                  endAngle={-270}
                  shape={ColoredSlice}
                />
                <Tooltip content={<ChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="spending-legend">
            {data.map(d => (
              <li key={d.category}>
                <span className="legend-swatch" style={{ background: d.color }} />
                <span className="legend-name">{d.category}</span>
                <span className="legend-amount">{formatMoney(d.amount)}</span>
                <span className="legend-share">{d.share}%</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export default SpendingChart;
