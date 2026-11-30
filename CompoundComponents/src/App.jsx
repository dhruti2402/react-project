
import Tabs from "./components/Tabs";

function App() {

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

      <div className="w-full max-w-lg bg-white p-6 rounded-xl shadow">

        <h1 className="text-2xl font-bold mb-6">
          My Dashboard
        </h1>

        <Tabs>

          <Tabs.List>

            <Tabs.Tab value="Profile">
              Profile
            </Tabs.Tab>

            <Tabs.Tab value="Settings">
              Settings
            </Tabs.Tab>

            <Tabs.Tab value="About">
              About
            </Tabs.Tab>

          </Tabs.List>

          <Tabs.Panel value="Profile">
            <h2 className="text-xl font-bold mb-2">
              User Profile
            </h2>

            <p>Name: abc</p>
            <p>Role: Developer</p>
          </Tabs.Panel>

          <Tabs.Panel value="Settings">
            <h2 className="text-xl font-bold mb-2">
              Settings
            </h2>

            <p>Manage your account settings.</p>
          </Tabs.Panel>

          <Tabs.Panel value="About">
            <h2 className="text-xl font-bold mb-2">
              About
            </h2>

            <p>Welcome to my dashboard.</p>
          </Tabs.Panel>

        </Tabs>

      </div>

    </div>
  );
}

export default App;
