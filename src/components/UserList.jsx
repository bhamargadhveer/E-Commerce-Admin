import { useState } from "react";
import { FiUser } from "react-icons/fi";

function UserList() {
  const [users, setUsers] = useState([
    { name: 'User 1', email: 'user1@gmail.com', phone: '03123456722', isBlocked: false },
    { name: 'User 2', email: 'user2@gmail.com', phone: '03123456722', isBlocked: false },
    { name: 'User 3', email: 'user3@gmail.com', phone: '03123456722', isBlocked: false },
    { name: 'User 4', email: 'user4@gmail.com', phone: '03123456722', isBlocked: false },
    { name: 'User 5', email: 'user5@gmail.com', phone: '03123456722', isBlocked: false },
  ])

  function handleBlock(index) {
    const updated = users.map((user, i) => {
      if (i === index) {
        return { ...user, isBlocked: !user.isBlocked };
      }
      return user;
    })
    setUsers(updated)
  }

  return (

    <div className="p-3">

      <h1 className="text-3xl font-bold mb-3 flex items-center gap-2"><FiUser />Users</h1>

      <div className="flex justify-between items-center mb-4">
        <p className="text-sm text-gray-500">Dashboard / <span className="font-semibold">Users</span></p>

        <input
          type="text"
          placeholder="Search..."
          className="border border-gray-300 outline-none px-3 py-1 w-70 rounded text-sm"
        />
      </div>

      <div className="overflow-x-auto bg-white rounded-sm">
        <table className="w-full text-sm text-left">
          <thead className="bg-[#343a40] text-white">
            <tr>
              <th className="px-5 py-2 font-semibold  text-center">#</th>
              <th className="px-10 py-2 font-semibold">Name</th>
              <th className="px-10 py-2 font-semibold">Email</th>
              <th className="px-10 py-2 font-semibold">Phone</th>
              <th className="px-3 py-2 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr
                key={index}
                className="border-b border-gray-300 hover:bg-gray-50 cursor-pointer"
              >
                <td className="px-5 py-3 text-center font-semibold">{index + 1}</td>
                <td className="px-10 py-3">{user.name}</td>
                <td className="px-10 py-3">{user.email}</td>
                <td className="px-10 py-3">{user.phone}</td>

                <td className="px-1 py-3">
                  <button
                    className={`text-white w-16 py-1 rounded font-semibold cursor-pointer hover:scale-110 transition 
                      ${user.isBlocked ? "bg-red-600" : "bg-[#343a40]"}`}
                    onClick={() => handleBlock(index)}
                  >
                    {user.isBlocked ? "Unblock" : "Block"}
                  </button>

                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  )
}

export default UserList;