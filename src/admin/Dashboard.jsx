// const Dashboard = () => {
//   return (
//     <>
//       <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
//       <p className="text-gray-600">
//         Welcome to Nexora Studio Admin Panel.
//       </p>
//     </>
//   );
// };

// export default Dashboard;


const Dashboard = () => {
  return (
    <>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Projects</h3>
          <p className="text-3xl font-bold text-blue-600">📁</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Clients</h3>
          <p className="text-3xl font-bold text-green-600">👤</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Contacts</h3>
          <p className="text-3xl font-bold text-orange-500">📬</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Subscribers</h3>
          <p className="text-3xl font-bold text-purple-600">📧</p>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
