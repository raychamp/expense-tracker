import { PieChart, Pie, Sector, Tooltip, ResponsiveContainer } from "recharts";

// Fixed categorical order: a category's color comes from its position in the
// `categories` list, never from its rank, so colors stay put as totals change.
const PALETTE = ["#2a78d6", "#eb6834", "#1baf7a", "#eda100", "#e87ba4", "#008300", "#6250d6", "#e34948"];
const FALLBACK_COLOR = "#999";

const formatAmount = (value) => `$${value.toLocaleString()}`;

const colorFor = (category, categories) => {
  const index = categories.indexOf(category);
  return index >= 0 && index < PALETTE.length ? PALETTE[index] : FALLBACK_COLOR;
};

// White stroke leaves a thin gap between adjacent slices.
const ColoredSlice = (props) => (
  <Sector {...props} fill={props.payload.color} stroke="#fff" strokeWidth={2} />
);

function ChartTooltip({ active, payload }) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }
  const { category, amount, share } = payload[0].payload;
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip-label">{category}</p>
      <p>{formatAmount(amount)} · {share}% of spending</p>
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
    <div className="spending-chart">
      <h2>Spending by Category</h2>
      {data.length === 0 ? (
        <p className="chart-empty">No expenses yet.</p>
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
                <span className="legend-amount">{formatAmount(d.amount)}</span>
                <span className="legend-share">{d.share}%</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default SpendingChart;
