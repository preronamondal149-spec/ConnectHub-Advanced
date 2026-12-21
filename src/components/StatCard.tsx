
import type { LucideIcon } from "lucide-react";
import "../styles/StatCard.css";

interface StatCardProps {
  title: string;
  count: number;
  icon: LucideIcon;
  color: string;
}

function StatCard({
  title,
  count,
  icon: Icon,
  color
}: StatCardProps) {
  return (
    <div className="stat-card">

      <div className="stat-info">
        <p>{title}</p>
        <h2>{count}</h2>
      </div>

      <div
        className="stat-icon"
        style={{ backgroundColor: color }}
      >
        <Icon size={24} />
      </div>

    </div>
  );
}

export default StatCard;
