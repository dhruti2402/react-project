const employeeProfile = {
  name: "Rahul Sharma",
  email: "rahul@gmail.com",
  phone: "+91 9876543210",
  role: "Employee",
  employeeId: "EMP001",
  department: "Development",
  designation: "Frontend Developer",
  location: "Rajkot, Gujarat",
  joiningDate: "15 March 2025",
  status: "Active",
};

const Profile = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">My Profile</h1>

      <div className="bg-white shadow rounded-xl p-6 space-y-4">
        <h2 className="text-xl font-semibold">{employeeProfile.name}</h2>

        <p>Email: {employeeProfile.email}</p>
        <p>Phone: {employeeProfile.phone}</p>
        <p>Role: {employeeProfile.role}</p>
        <p>Employee ID: {employeeProfile.employeeId}</p>
        <p>Department: {employeeProfile.department}</p>
        <p>Designation: {employeeProfile.designation}</p>
        <p>Location: {employeeProfile.location}</p>
        <p>Joining Date: {employeeProfile.joiningDate}</p>
        <p>Status: {employeeProfile.status}</p>
      </div>
    </div>
  );
};

export default Profile;