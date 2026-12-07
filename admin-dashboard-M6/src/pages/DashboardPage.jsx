
import StatsCard from "../features/dashboard/components/StatsCard";
import useDashboard from "../features/dashboard/hooks/useDashboard";
import ErrorBoundary from "../components/common/ErrorBoundary";

const DashboardPage = () => {
  const { stats } = useDashboard();

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-gray-800">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (

          <ErrorBoundary>
          <StatsCard
            key={item.title}
            title={item.title}
            value={item.value}
            description={item.description}
          />
          </ErrorBoundary>

        ))}
      </div>
    </div>
  );
}

export default DashboardPage;
