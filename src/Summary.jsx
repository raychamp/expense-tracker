import { formatMoney } from "./format";

function Summary({ transactions }) {
  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  if (transactions.length === 0) {
    return (
      <section className="summary">
        <p className="summary-sentence">Add your first transaction to see where your money goes.</p>
      </section>
    );
  }

  const spentShare = totalIncome > 0 ? Math.round((totalExpenses / totalIncome) * 100) : null;

  return (
    <section className="summary" aria-label="Summary">
      <p className="summary-sentence">
        {balance >= 0
          ? `You've brought in ${formatMoney(totalIncome)}, spent ${formatMoney(totalExpenses)}, and have ${formatMoney(balance)} left.`
          : `You've brought in ${formatMoney(totalIncome)} and spent ${formatMoney(totalExpenses)}, which puts you ${formatMoney(-balance)} over.`}
      </p>
      {spentShare !== null && (
        <div className="summary-meter">
          <div
            className="meter-track"
            role="meter"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.min(spentShare, 100)}
            aria-label="Share of income spent"
          >
            <div
              className={spentShare > 100 ? "meter-fill over" : "meter-fill"}
              style={{ width: `${Math.min(spentShare, 100)}%` }}
            />
          </div>
          <p className="meter-caption">{spentShare}% of income spent</p>
        </div>
      )}
    </section>
  );
}

export default Summary;
