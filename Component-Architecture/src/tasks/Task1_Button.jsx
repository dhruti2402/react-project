import Button from "../components/Button/Button";

const Task1_Button = () => {
  return (
    <div className="flex gap-4 p-6">
      <Button variant="primary" size="small">
        Login
      </Button>

      <Button variant="secondary" size="medium">
        Signup
      </Button>

      <Button variant="danger" size="large">
        Delete
      </Button>
    </div>
  );
}

export default Task1_Button;