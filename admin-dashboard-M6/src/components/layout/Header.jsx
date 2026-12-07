
const Header = () => {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">

    
      <h2 className="text-xl font-bold text-gray-800">
        Admin Dashboard
      </h2>

     
      <div className="flex items-center gap-5">

        <button className="text-gray-600 hover:text-blue-600">
          Notifications
        </button>

        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
            A
          </div>

          <span className="text-sm font-medium text-gray-700">
            Admin
          </span>
        </div>

      </div>

    </header>
  );
}

export default Header;
