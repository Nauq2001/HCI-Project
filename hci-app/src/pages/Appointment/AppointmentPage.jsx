import React, { useState, useEffect, memo } from "react";
import { Calendar, Clock, Plus, X, ChevronLeft, ChevronRight, CheckCircle2, AlertCircle, Clock4 } from "lucide-react";
import doctorImg from "../../assets/doctor_and_child.png";

// Sample patient names and conditions for generating random tasks
const samplePatients = [
    { name: "John Doe", condition: "Regular Checkup" },
    { name: "Sarah Smith", condition: "Dental Cleaning" },
    { name: "Mike Johnson", condition: "Blood Test" },
    { name: "Emily Brown", condition: "Vaccination" },
    { name: "David Wilson", condition: "Physical Therapy" },
    { name: "Lisa Anderson", condition: "Eye Examination" },
    { name: "James Taylor", condition: "Cardiology Consultation" },
    { name: "Maria Garcia", condition: "Dermatology Check" }
];

// Sample time slots
const timeSlots = [
    "09:00 am", "09:30 am", "10:00 am", "10:30 am", "11:00 am", "11:30 am",
    "01:00 pm", "01:30 pm", "02:00 pm", "02:30 pm", "03:00 pm", "03:30 pm"
];

// Function to generate random tasks for a specific date
const generateTasksForDate = (date) => {
    const numberOfTasks = Math.floor(Math.random() * 5) + 2; // Generate 2-6 tasks
    const tasks = [];
    const usedTimeSlots = new Set();

    for (let i = 0; i < numberOfTasks; i++) {
        // Get random patient and time slot
        const patient = samplePatients[Math.floor(Math.random() * samplePatients.length)];
        let timeSlot;
        do {
            timeSlot = timeSlots[Math.floor(Math.random() * timeSlots.length)];
        } while (usedTimeSlots.has(timeSlot));
        
        usedTimeSlots.add(timeSlot);

        // Generate random status
        const status = Math.random() < 0.3 ? "complete" : 
                      Math.random() < 0.6 ? "pending" : "occupies";

        tasks.push({
            time: timeSlot,
            status: status,
            title: patient.condition,
            description: `Patient: ${patient.name}\nCondition: ${patient.condition}\nScheduled for: ${date.toLocaleDateString()}`,
            patientName: patient.name
        });
    }

    // Sort tasks by time
    return tasks.sort((a, b) => {
        const timeA = new Date(`01/01/2024 ${a.time}`);
        const timeB = new Date(`01/01/2024 ${b.time}`);
        return timeA - timeB;
    });
};

// Helper function to format time to AM/PM
const formatTime = (time) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours, 10);
    const ampm = hour >= 12 ? 'pm' : 'am';
    const formattedHour = hour % 12 || 12;
    return `${formattedHour}:${minutes} ${ampm}`;
};

// Separate AddTaskModal component
const AddTaskModal = memo(({ onClose, onSubmit, selectedDate }) => {
    const [formData, setFormData] = useState({
        name: '',
        time: '09:00',
        description: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
        setFormData({ name: '', time: '09:00', description: '' });
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center z-50">
            <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose}></div>
            <div 
                className="relative bg-white/90 backdrop-blur-md rounded-[40px] p-8 w-full max-w-md mx-4 shadow-2xl transform transition-all duration-300 animate-fadeIn"
                onClick={e => e.stopPropagation()}
            >
                <div className="text-center mb-6">
                    <h2 className="text-3xl md:text-4xl font-black text-black mb-2">Add New Appointment</h2>
                    <p className="text-lg md:text-xl font-bold text-black opacity-40">
                        {selectedDate.toLocaleDateString()}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="text-xl font-black text-black block mb-2">
                            Patient Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full h-12 border border-[#4185e5] rounded-[10px] px-3 py-2 text-lg font-inter focus:outline-none focus:border-[#1266de] focus:shadow-md transition-all duration-300 hover:border-[#1266de]"
                            placeholder="Enter patient name"
                            required
                        />
                    </div>

                    <div>
                        <label className="text-xl font-black text-black block mb-2">
                            Time
                        </label>
                        <input
                            type="time"
                            name="time"
                            value={formData.time}
                            onChange={handleInputChange}
                            className="w-full h-12 border border-[#4185e5] rounded-[10px] px-3 py-2 text-lg font-inter focus:outline-none focus:border-[#1266de] focus:shadow-md transition-all duration-300 hover:border-[#1266de]"
                            required
                        />
                    </div>

                    <div>
                        <label className="text-xl font-black text-black block mb-2">
                            Description (Optional)
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            className="w-full h-24 border border-[#4185e5] rounded-[10px] px-3 py-2 text-lg font-inter focus:outline-none focus:border-[#1266de] focus:shadow-md transition-all duration-300 hover:border-[#1266de] resize-none"
                            placeholder="Enter appointment details"
                        />
                    </div>

                    <div className="flex justify-end gap-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-3 rounded-[40px] text-gray-600 hover:bg-gray-100 transition-all duration-300"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-3 bg-[#1266de] text-white rounded-[40px] hover:bg-[#0f54c4] transition-all duration-300 hover:shadow-lg"
                        >
                            Add Appointment
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
});

export default function AppointmentPage() {
    // Store both generated and user-added tasks by date
    const [tasksByDate, setTasksByDate] = useState({});
    const [timelineData, setTimelineData] = useState([]);
    const [selectedTask, setSelectedTask] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);
    const [hoveredTask, setHoveredTask] = useState(null);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());

    // Helper to get date string (YYYY-MM-DD)
    const getDateString = (date) => date.toISOString().split('T')[0];

    // Generate and save tasks for a specific date if not already generated
    const getOrGenerateTasksForDate = (date) => {
        const dateStr = getDateString(date);
        if (!tasksByDate[dateStr]) {
            const generatedTasks = generateTasksForDate(date).map(task => ({
                ...task,
                isGenerated: true // Mark as generated task
            }));
            setTasksByDate(prev => ({
                ...prev,
                [dateStr]: generatedTasks
            }));
            return generatedTasks;
        }
        return tasksByDate[dateStr];
    };

    // On mount, generate initial tasks for today
    useEffect(() => {
        setIsLoaded(true);
        const todayStr = getDateString(new Date());
        const initialTasks = getOrGenerateTasksForDate(new Date());
        setTimelineData(initialTasks);
    }, []);

    // When selectedDate changes, load or generate tasks for that date
    useEffect(() => {
        const tasks = getOrGenerateTasksForDate(selectedDate);
        setTimelineData(tasks);
    }, [selectedDate]);

    // Handle form submission from modal
    const handleAddTask = (formData) => {
        const dateStr = getDateString(selectedDate);
        const formattedTime = formatTime(formData.time);
        
        const newTask = {
            time: formattedTime,
            status: "pending",
            title: formData.name,
            description: formData.description || `Appointment with ${formData.name}\nScheduled for ${selectedDate.toLocaleDateString()} at ${formattedTime}`,
            isUserAdded: true,
            patientName: formData.name
        };

        // Add new task and sort by time
        const updatedTasks = [...(tasksByDate[dateStr] || []), newTask].sort((a, b) => {
            const timeA = new Date(`01/01/2024 ${a.time}`);
            const timeB = new Date(`01/01/2024 ${b.time}`);
            return timeA - timeB;
        });

        setTasksByDate(prev => ({
            ...prev,
            [dateStr]: updatedTasks
        }));
        setTimelineData(updatedTasks);
        setShowAddModal(false);
    };

    const handleDateSelect = (date) => {
        setSelectedDate(date);
        setSelectedTask(null);
    };

    // Calendar helper functions
    const getDaysInMonth = (date) => {
        return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    };

    const getFirstDayOfMonth = (date) => {
        return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    };

    const handlePrevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
    };

    const formatDate = (date) => {
        return new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(date);
    };

    // Generate calendar days with task indicators
    const generateCalendarDays = () => {
        const daysInMonth = getDaysInMonth(currentDate);
        const firstDay = getFirstDayOfMonth(currentDate);
        const days = [];

        for (let i = 0; i < firstDay; i++) {
            days.push(<span key={`empty-${i}`} className="text-xs text-transparent">0</span>);
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
            const isToday = new Date().toDateString() === date.toDateString();
            const isSelected = selectedDate.toDateString() === date.toDateString();
            const dateStr = getDateString(date);
            const hasUserTasks = tasksByDate[dateStr]?.some(task => task.isUserAdded);

            days.push(
                <span
                    key={day}
                    onClick={() => handleDateSelect(date)}
                    className={`relative text-xs cursor-pointer transition-all duration-300 hover:scale-110 p-2 rounded-full
                        ${isToday ? 'bg-blue-100 text-blue-600' : ''}
                        ${isSelected ? 'bg-blue-600 text-white' : 'hover:text-blue-600'}
                    `}
                >
                    {day}
                    {hasUserTasks && (
                        <span className="absolute left-1/2 -translate-x-1/2 bottom-0 w-1.5 h-1.5 bg-pink-500 rounded-full mt-0.5"></span>
                    )}
                </span>
            );
        }

        return days;
    };

    return (
        <div className="flex min-h-screen bg-[#F4F8FF] relative">
            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                {/* Content */}
                <div className="flex-1 flex gap-6 p-6">
                    {/* Left Main Section */}
                    <div className="flex-1 flex flex-col gap-6">
                        {/* Stats & Illustration */}
                        <div className={`flex gap-6 h-40 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <div className="flex flex-1 gap-4 bg-white/80 backdrop-blur-sm rounded-xl p-4 items-center shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-500 hover:bg-white/90 group">
                                <div className="flex flex-col gap-3 flex-1">
                                    <div className="flex gap-3">
                                        <div className="bg-[#7FD9F7] rounded-xl px-4 py-2 flex flex-col items-center min-w-[120px] transition-all duration-300 hover:scale-105 hover:shadow-lg group-hover:bg-blue-100">
                                            <span className="text-xs text-gray-700 group-hover:text-gray-900">
                                                Selected Date
                                            </span>
                                            <span className="text-lg font-bold group-hover:text-blue-600">
                                                {selectedDate.toLocaleDateString()}
                                            </span>
                                        </div>
                                        <div className="bg-[#7FD9F7] rounded-xl px-4 py-2 flex flex-col items-center min-w-[120px] transition-all duration-300 hover:scale-105 hover:shadow-lg group-hover:bg-blue-100">
                                            <span className="text-xs text-gray-700 group-hover:text-gray-900">
                                                Appointments Today
                                            </span>
                                            <span className="text-lg font-bold group-hover:text-blue-600">
                                                {timelineData.length}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <img src={doctorImg} alt="Doctor" className="h-40 object-contain transition-all duration-500 group-hover:scale-110 group-hover:rotate-3" />
                            </div>
                        </div>

                        {/* Calendar */}
                        <div className={`bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/50 transition-all duration-500 hover:shadow-2xl hover:bg-white/90 group ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <div className="flex justify-between items-center mb-4">
                                <div className="font-semibold text-lg group-hover:text-blue-600 transition-colors duration-300">
                                    {formatDate(currentDate)}
                                </div>
                                <div className="flex gap-2">
                                    <button 
                                        onClick={handlePrevMonth}
                                        className="p-2 rounded-lg hover:bg-gray-100 transition-all duration-300 hover:scale-110 hover:rotate-12"
                                    >
                                        <ChevronLeft className="h-5 w-5" />
                                    </button>
                                    <button 
                                        onClick={handleNextMonth}
                                        className="p-2 rounded-lg hover:bg-gray-100 transition-all duration-300 hover:scale-110 hover:rotate-12"
                                    >
                                        <ChevronRight className="h-5 w-5" />
                                    </button>
                                </div>
                            </div>
                            <div className="grid grid-cols-7 gap-4 mb-4">
                                <span className="text-xs text-gray-500 hover:text-gray-700 transition-colors duration-300">SUN</span>
                                <span className="text-xs text-gray-500 hover:text-gray-700 transition-colors duration-300">MON</span>
                                <span className="text-xs text-gray-500 hover:text-gray-700 transition-colors duration-300">TUE</span>
                                <span className="text-xs text-gray-500 hover:text-gray-700 transition-colors duration-300">WED</span>
                                <span className="text-xs text-gray-500 hover:text-gray-700 transition-colors duration-300">THU</span>
                                <span className="text-xs text-gray-500 hover:text-gray-700 transition-colors duration-300">FRI</span>
                                <span className="text-xs text-gray-500 hover:text-gray-700 transition-colors duration-300">SAT</span>
                            </div>
                            <div className="grid grid-cols-7 gap-4">
                                {generateCalendarDays()}
                            </div>
                        </div>

                        {/* Timeline */}
                        <div className={`bg-white/80 backdrop-blur-sm rounded-xl p-8 shadow-lg border border-white/50 transition-all duration-500 hover:shadow-2xl hover:bg-white/90 group min-h-[450px] flex flex-col justify-start ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <div className="font-semibold mb-6 text-lg group-hover:text-blue-600 transition-colors duration-300">
                                Timeline for {selectedDate.toLocaleDateString()}
                            </div>
                            <div className="flex flex-col gap-6 flex-1">
                                {timelineData.map((item, idx) => (
                                    <TimelineItem
                                        key={idx}
                                        time={item.time}
                                        status={item.status}
                                        title={item.title}
                                        onViewDetails={() => setSelectedTask(item)}
                                        isHovered={hoveredTask === idx}
                                        onHover={() => setHoveredTask(idx)}
                                        onLeave={() => setHoveredTask(null)}
                                    />
                                ))}
                                {timelineData.length === 0 && (
                                    <div className="text-center text-gray-500">
                                        No appointments scheduled for this date
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Section: Add Task & Task Details */}
                    <div className="w-96 flex flex-col gap-6">
                        {/* Add task card */}
                        <div className={`bg-white/80 backdrop-blur-sm rounded-xl p-8 flex flex-col items-center shadow-lg border border-white/50 transition-all duration-500 hover:shadow-2xl hover:bg-white/90 group ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <div className="w-30 h-30 bg-[#E6F0FF] rounded-full flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                                <img src={doctorImg} alt="Add task" className="h-28 object-contain" />
                            </div>
                            <div className="text-center text-lg font-semibold mb-4 group-hover:text-blue-600 transition-colors duration-300">Add task in your schedule now</div>
                            <button 
                                className="bg-blue-600 text-white px-6 py-2 rounded-lg text-base font-semibold transition-all duration-300 hover:bg-blue-700 hover:scale-105 hover:shadow-lg flex items-center gap-2"
                                onClick={() => setShowAddModal(true)}
                            >
                                <Plus className="h-5 w-5" />
                                Add Task
                            </button>
                        </div>

                        {/* Task Details table */}
                        <div className={`bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/50 transition-all duration-500 hover:shadow-2xl hover:bg-white/90 group min-h-[460px] w-full ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <div className="font-semibold mb-4 text-lg group-hover:text-blue-600 transition-colors duration-300">Task details</div>
                            {selectedTask ? (
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                                            selectedTask.status === "complete" 
                                                ? "bg-green-100 text-green-600" 
                                                : selectedTask.status === "pending" 
                                                    ? "bg-yellow-100 text-yellow-600" 
                                                    : "bg-red-100 text-red-600"
                                        }`}>
                                            {selectedTask.status === "complete" ? (
                                                <CheckCircle2 className="h-6 w-6" />
                                            ) : selectedTask.status === "pending" ? (
                                                <Clock4 className="h-6 w-6" />
                                            ) : (
                                                <AlertCircle className="h-6 w-6" />
                                            )}
                                        </div>
                                        <div>
                                            <div className="font-medium text-base group-hover:text-blue-600 transition-colors duration-300">{selectedTask.title}</div>
                                            <div className="text-sm text-gray-500 flex items-center gap-1">
                                                <Clock className="h-4 w-4" />
                                                {selectedTask.time}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-sm text-gray-600 bg-gray-50 p-4 rounded-lg transition-all duration-300 hover:bg-gray-100">
                                        {selectedTask.description}
                                    </div>
                                </div>
                            ) : (
                                <div className="text-gray-400 text-sm flex items-center justify-center h-full">
                                    Select a task to see details
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Add Task Modal */}
            {showAddModal && (
                <AddTaskModal
                    onClose={() => setShowAddModal(false)}
                    onSubmit={handleAddTask}
                    selectedDate={selectedDate}
                />
            )}
        </div>
    );
}

function TimelineItem({ time, status, title, onViewDetails, isHovered, onHover, onLeave }) {
    const getStatusIcon = () => {
        switch (status) {
            case "complete":
                return <CheckCircle2 className="h-5 w-5 text-green-500" />;
            case "pending":
                return <Clock4 className="h-5 w-5 text-yellow-500" />;
            default:
                return <AlertCircle className="h-5 w-5 text-red-500" />;
        }
    };

    return (
        <div 
            className={`flex items-center text-sm group transition-all duration-300 ${
                isHovered ? 'bg-blue-50 scale-[1.02] shadow-lg rounded-lg px-4 py-2' : ''
            }`}
            onMouseEnter={onHover}
            onMouseLeave={onLeave}
        >
            <span className="w-20 text-gray-500 group-hover:text-gray-700 transition-colors duration-300">{time}</span>
            <div className="mx-2 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12">
                {getStatusIcon()}
            </div>
            <span className="flex-1 group-hover:text-blue-600 transition-colors duration-300">{title}</span>
            <button
                className="text-blue-600 hover:text-blue-800 text-xs ml-2 focus:outline-none transition-all duration-300 hover:scale-110"
                onClick={onViewDetails}
            >
                View details
            </button>
        </div>
    );
}