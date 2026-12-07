
import Card from "../../../components/common/Card";

const StatsCard = ({ title, value, description }) => {

    // throw new Error("Testing Error Boundary");

  return (
    <Card title={title}>
      <p className="text-3xl font-bold text-gray-800">
        {value}
      </p>

      <p className="mt-2 text-sm text-gray-500">
        {description}
      </p>
    </Card>
  );
}

export default StatsCard;
