import Button from "../common/Button";

const EmployeePagination = ({page,setPage,total,limit,}) => {
    
  const totalPages = Math.ceil(total / limit);

  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-between items-center mt-6">

      <p className="text-sm text-gray-600">
        Page {page} of {totalPages} · {total} employees
      </p>

      <div className="flex gap-2">
        <Button
          variant="secondary"
          disabled={page === 1}
          onClick={() => setPage((prev) => prev - 1)}
        >
          Previous
        </Button>

        <Button
          disabled={page >= totalPages}
          onClick={() => setPage((prev) => prev + 1)}
        >
          Next
        </Button>
      </div>

    </div>
  );
};

export default EmployeePagination;