import Card from "../components/Card/Card";
import Badge from "../components/Badge/Badge";
import Button from "../components/Button/Button";

const Task4_Card = () => {
  return (
    <div className="min-h-screen space-y-6 bg-gray-100 p-8">

      <h1 className="text-3xl font-bold">
        Reusable Card Component
      </h1>

      
      <Card title="User Profile">
        <p className="mb-3 text-gray-600">
          Name: abc
        </p>

        <p className="mb-3 text-gray-600">
          Email: abc@gmail.com
        </p>

        <Badge status="success">
          Active
        </Badge>
      </Card>

      <Card title="Product Details">
        <p className="mb-3 text-gray-600">
          Product: Laptop
        </p>

        <p className="mb-3 text-gray-600">
          Price: ₹50,000
        </p>

        <Button variant="primary">
          Buy Now
        </Button>
      </Card>

    </div>
  );
}

export default Task4_Card;