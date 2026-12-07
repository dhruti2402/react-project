
import { useState, useEffect } from "react";
import { getDashboardStats } from "../services/dashboardService";

const useDashboard = () => {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    const data = getDashboardStats();

    setStats(data);
  }, []);

  return {
    stats,
    setStats,
  };
}

export default useDashboard;
