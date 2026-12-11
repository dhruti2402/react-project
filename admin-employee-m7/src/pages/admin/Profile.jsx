const adminProfile = {
  name: "Admin",
  email: "admin@gmail.com",
  phone: "+91 9876543210",
  role: "Administrator",
  employeeId: "ADM001",
  department: "Management",
  location: "Rajkot, Gujarat",
  joiningDate: "01 January 2024",
  status: "Active",
};

const Profile = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Admin Profile</h1>

      <div className="bg-white rounded-xl shadow p-6 space-y-4">
        <h2 className="text-xl font-semibold">{adminProfile.name}</h2>

        <p>Email: {adminProfile.email}</p>
        <p>Phone: {adminProfile.phone}</p>
        <p>Role: {adminProfile.role}</p>
        <p>Employee ID: {adminProfile.employeeId}</p>
        <p>Department: {adminProfile.department}</p>
        <p>Location: {adminProfile.location}</p>
        <p>Joining Date: {adminProfile.joiningDate}</p>
        <p>Status: {adminProfile.status}</p>
      </div>
    </div>
  );
};

export default Profile;