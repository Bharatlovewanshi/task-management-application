import { useState } from "react";

export default function TaskCard({ task, onDelete, onUpdate }) {
  

  const [status, setStatus] = useState("Pending");
  const getRemainingTime = (dueDate) => {
    const now = new Date();
    const due = new Date(dueDate);
    const diff = due - now;
    if (diff <= 0) return "Expired";
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    if (days > 0) return `${days}d ${hours}h left`;
    if (hours > 0) return `${hours}h ${minutes}m left`;
    return `${minutes}m left`;
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow flex justify-between items-center">
      <div>
        {/** Title */}
        <h3 className="font-semibold text-lg">{task.title}</h3>
        
        {/** Task Status */}
        <div className="flex items-center gap-3 mt-2 text-sm">
          <span className={`px-2 py-1 rounded-full text-black border border-gray-500`}>
            {status}
          </span>

          {/** remaining time */}
          <span className="text-gray-700 border border-gray-500 rounded-full px-2 py-1">
            ⏳ {getRemainingTime(task.dueDate)}
          </span>
        </div>

        {/** Description */}
        <p className="pr-2 mt-3 text-sm text-gray-600">{task.description}</p>
        
        
      </div>
      
      {/** Update and Delete Buttons */}
      <div className="flex flex-col gap-y-7">
        <button
          onClick={() => onUpdate(task)}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Edit
        </button>
      
        <button
          onClick={() => setStatus("In Progress")}
          className="bg-orange-500 text-white px-3 py-1 rounded"
        >
          In Progress
        </button>

        <button
          onClick={() => setStatus("Complete")}
          className="bg-green-500 text-white px-3 py-1 rounded"
        >
          Complete
        </button>

        <button
          onClick={() => onDelete(task._id)}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
