export function AdminDashboard() {
  return (
    <div>
      <div className="mb-8 flex justify-between items-center">
        <h1 className="text-3xl font-serif text-gray-800">Dashboard Overview</h1>
        <div className="text-sm text-gray-500">Logged in as Administrator</div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium mb-2">Total Pages</h3>
          <p className="text-3xl font-bold text-brand-900">0</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium mb-2">Blog Posts</h3>
          <p className="text-3xl font-bold text-brand-900">0</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium mb-2">Upcoming Events</h3>
          <p className="text-3xl font-bold text-brand-900">0</p>
        </div>
      </div>
    </div>
  );
}
