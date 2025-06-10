import React, { useState } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import Header from "../../components/Header/Header";
import doctorImg from "../../assets/doctor_and_child.png";

const initialTimelineData = [
    {
        time: "10.20 am",
        status: "complete",
        title: "Patient checkup",
        description: "Routine checkup for patient John Doe."
    },
    {
        time: "11.00 am",
        status: "pending",
        title: "Fill prescription",
        description: "Filling prescription for patient John Doe. Medication: Amoxicillin 500mg, 3 times a day for 7 days."
    },
    {
        time: "11.30 am",
        status: "complete",
        title: "Medical consultation",
        description: "Consultation with Dr. Smith regarding patient's ongoing treatment plan and next steps."
    },
    {
        time: "12.00 am",
        status: "occupies",
        title: "Operation",
        description: "Scheduled operation for patient Jane Doe. Procedure: Appendectomy. Team: Dr. Lee, Nurse Kim."
    },
    {
        time: "12.20 am",
        status: "occupies",
        title: "Operation",
        description: "Emergency operation for patient Mark. Procedure: Fracture repair. Team: Dr. Lee, Nurse Kim."
    },
    {
        time: "12.50 am",
        status: "complete",
        title: "Patient checkup",
        description: "Follow-up checkup for patient Anna. Monitoring recovery progress."
    }
];

export default function AppointmentPage() {
    const [timelineData, setTimelineData] = useState(initialTimelineData);
    const [selectedTask, setSelectedTask] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false);
    const [form, setForm] = useState({ name: '', date: '', time: '' });

    const handleInputChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleAddSubmit = (e) => {
        e.preventDefault();
        const newTask = {
            time: form.time,
            status: "pending",
            title: form.name,
            description: `Task scheduled for ${form.date} at ${form.time}.`
        };
        setTimelineData([...timelineData, newTask]);
        setShowAddModal(false);
        setForm({ name: '', date: '', time: '' });
    };

    return (
        <div className="flex min-h-screen bg-[#F4F8FF] relative">
            {/* Sidebar */}
            <Sidebar />
            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                {/* Header */}
                <div className="px-8 pt-6 pb-2 bg-white flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <span className="font-semibold text-black">Dashboard</span>
                        <span className="mx-2">/</span>
                        <span className="text-indigo-600 font-semibold">Appointment</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <input type="text" placeholder="Search" className="border rounded-md px-3 py-1 text-sm" />
                        <span className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">🔔</span>
                        <span className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">📞</span>
                        <span className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">👤</span>
                    </div>
                </div>
                {/* Content */}
                <div className="flex-1 flex gap-6 p-6">
                    {/* Left Main Section */}
                    <div className="flex-1 flex flex-col gap-6">
                        {/* Stats & Illustration */}
                        <div className="flex gap-6 h-40">
                            <div className="flex flex-1 gap-4 bg-white rounded-xl p-4 items-center shadow-md">
                                <div className="flex flex-col gap-3 flex-1">
                                    <div className="flex gap-3">
                                        <div className="bg-[#7FD9F7] rounded-xl px-4 py-2 flex flex-col items-center min-w-[120px]">
                                            <span className="text-xs text-gray-700">Complete appointment this week</span>
                                            <span className="text-2xl font-bold">56</span>
                                        </div>
                                        <div className="bg-[#7FD9F7] rounded-xl px-4 py-2 flex flex-col items-center min-w-[120px]">
                                            <span className="text-xs text-gray-700">Pending appointment this week</span>
                                            <span className="text-2xl font-bold">52</span>
                                        </div>
                                    </div>
                                    <div className="bg-[#7FD9F7] rounded-xl px-4 py-2 flex flex-col items-center min-w-[120px] w-1/2">
                                        <span className="text-xs text-gray-700">Total appointment this week</span>
                                        <span className="text-2xl font-bold">108</span>
                                    </div>
                                </div>
                                <img src={doctorImg} alt="Doctor" className="h-40 object-contain" />
                            </div>
                        </div>
                        {/* Calendar */}
                        <div className="bg-white rounded-xl p-4 shadow-md mb-4">
                            <div className="font-semibold mb-2">Calendar</div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-xs text-gray-500">SUN</span>
                                <span className="text-xs text-gray-500">MON</span>
                                <span className="text-xs text-gray-500">TUE</span>
                                <span className="text-xs text-gray-500">WED</span>
                                <span className="text-xs text-gray-500">THU</span>
                                <span className="text-xs text-gray-500">FRI</span>
                                <span className="text-xs text-gray-500">SAT</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-xs">11</span>
                                <span className="text-xs">12</span>
                                <span className="text-xs">13</span>
                                <span className="text-xs bg-indigo-600 text-white rounded-full px-2 py-0.5">14</span>
                                <span className="text-xs">15</span>
                                <span className="text-xs">16</span>
                                <span className="text-xs">17</span>
                            </div>
                        </div>
                        {/* Timeline (now under Calendar) */}
                        <div className="bg-white rounded-xl p-8 shadow-md min-h-[450px] flex flex-col justify-start">
                            <div className="font-semibold mb-6 text-lg">Timeline</div>
                            <div className="flex flex-col gap-6 flex-1">
                                {timelineData.map((item, idx) => (
                                    <TimelineItem
                                        key={idx}
                                        time={item.time}
                                        status={item.status}
                                        title={item.title}
                                        onViewDetails={() => setSelectedTask(item)}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                    {/* Right Section: Add Task & Task Details */}
                    <div className="w-96 flex flex-col gap-6">
                        {/* Add task card (moved and enlarged) */}
                        <div className="bg-white rounded-xl p-8 flex flex-col items-center shadow-md w-full mb-2">
                            <div className="w-30 h-30 bg-[#E6F0FF] rounded-full flex items-center justify-center mb-4">
                                <img src={doctorImg} alt="Add task" className="h-28 object-contain" />
                            </div>
                            <div className="text-center text-lg font-semibold mb-4">Add task in your schedule now</div>
                            <button className="bg-indigo-600 text-white px-6 py-2 rounded-md text-base font-semibold" onClick={() => setShowAddModal(true)}>
                                Add Task
                            </button>
                        </div>
                        {/* Task Details table */}
                        <div className="bg-white rounded-xl p-4 shadow-md flex flex-col min-h-[460px] w-full">
                            <div className="font-semibold mb-4 text-lg">Task details</div>
                            {selectedTask ? (
                                <>
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className={`w-3 h-3 rounded-full ${selectedTask.status === "complete" ? "bg-green-500" : selectedTask.status === "pending" ? "bg-yellow-400" : "bg-red-500"}`}></span>
                                        <span className="font-medium text-base">{selectedTask.title}</span>
                                    </div>
                                    <div className="text-sm text-gray-600 mb-2">
                                        {selectedTask.description}
                                    </div>
                                    <div className="text-xs text-gray-400">{selectedTask.time}</div>
                                </>
                            ) : (
                                <div className="text-gray-400 text-sm">Select a task to see details.</div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            {/* Add Task Modal */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl p-8 w-96 shadow-lg relative">
                        <button className="absolute top-2 right-4 text-gray-400 text-2xl" onClick={() => setShowAddModal(false)}>&times;</button>
                        <h2 className="text-xl font-semibold mb-4 text-center">Add Task</h2>
                        <form onSubmit={handleAddSubmit} className="flex flex-col gap-4">
                            <input
                                type="text"
                                name="name"
                                placeholder="Name"
                                value={form.name}
                                onChange={handleInputChange}
                                className="border rounded-md px-3 py-2"
                                required
                            />
                            <input
                                type="date"
                                name="date"
                                value={form.date}
                                onChange={handleInputChange}
                                className="border rounded-md px-3 py-2"
                                required
                            />
                            <input
                                type="time"
                                name="time"
                                value={form.time}
                                onChange={handleInputChange}
                                className="border rounded-md px-3 py-2"
                                required
                            />
                            <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-md font-semibold">Add</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

function TimelineItem({ time, status, title, onViewDetails }) {
    const statusColor =
        status === "complete"
            ? "bg-green-500"
            : status === "pending"
                ? "bg-yellow-400"
                : "bg-red-500";
    return (
        <div className="flex items-center text-sm group">
            <span className="w-20 text-gray-500">{time}</span>
            <span className={`w-3 h-3 rounded-full ${statusColor} mx-2`}></span>
            <span className="flex-1">{title}</span>
            <button
                className="text-indigo-600 hover:underline text-xs ml-2 focus:outline-none"
                onClick={onViewDetails}
            >
                View details
            </button>
        </div>
    );
}