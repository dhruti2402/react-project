const Settings = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      <div className="bg-white rounded-xl shadow p-6 space-y-5">

        <div>
          <h2 className="font-semibold text-lg">General Settings</h2>
          <p>Application Name: Employee Management System</p>
          <p>Language: English</p>
          <p>Timezone: Asia/Kolkata</p>
          <p>Date Format: DD/MM/YYYY</p>
        </div>

        <hr />

        <div>
          <h2 className="font-semibold text-lg">Account Settings</h2>
          <p>Email: admin@gmail.com</p>
          <p>Account Status: Active</p>
          <button className="mt-2 bg-blue-600 text-white px-4 py-2 rounded-lg">
            Change Password
          </button>
        </div>

        <hr />

        <div>
          <h2 className="font-semibold text-lg">Notification Settings</h2>
          <p>Email Notifications: Enabled</p>
          <p>Task Notifications: Enabled</p>
          <p>Employee Updates: Enabled</p>
        </div>

        <hr />

        <div>
          <h2 className="font-semibold text-lg">Appearance</h2>
          <p>Theme: Light</p>
          <p>Sidebar: Expanded</p>
        </div>

      </div>
    </div>
  );
};

export default Settings;