import Badge from "../components/Badge/Badge";

const Task3_Badge = () => {
  return (
    <div className="space-y-6 p-6">

      <h1 className="text-2xl font-bold">
        Badge Component
      </h1>

      <div className="flex flex-wrap gap-4">

        <Badge status="success">
          Active
        </Badge>

        <Badge status="warning">
          Pending
        </Badge>

        <Badge status="danger">
          Inactive
        </Badge>

        <Badge status="info">
          Information
        </Badge>

      </div>
    </div>
  );
}

export default Task3_Badge;