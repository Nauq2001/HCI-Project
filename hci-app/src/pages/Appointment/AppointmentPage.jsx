import React, { useState, useEffect, memo } from "react";
import { Calendar, Clock, Plus, X, ChevronLeft, ChevronRight, CheckCircle2, AlertCircle, Clock4, User, FileText, Sparkles } from "lucide-react";
import { useLocation } from 'react-router-dom';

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
        <div className="fixed inset-0 backdrop-blur-lg flex items-center justify-center z-50 p-4">
            <div className="absolute inset-0" onClick={onClose}></div>
            <div
                className="relative bg-white/95 backdrop-blur-xl rounded-3xl p-8 w-full max-w-lg mx-4 shadow-2xl transform transition-all duration-500 scale-100 hover:scale-[1.02] border border-white/20"
                onClick={e => e.stopPropagation()}
            >
                {/* Decorative elements */}
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full animate-pulse"></div>
                <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-gradient-to-r from-pink-400 to-orange-400 rounded-full animate-pulse delay-300"></div>

                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110">
                        <Calendar className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
                        Add New Appointment
                    </h2>
                    <p className="text-lg font-medium text-gray-500">
                        {selectedDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="group">
                        <label className="text-lg font-semibold text-gray-700 block mb-3 flex items-center gap-2">
                            <User className="w-5 h-5 text-blue-500" />
                            Patient Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full h-14 border-2 border-blue-200 rounded-2xl px-4 py-3 text-lg font-medium focus:outline-none focus:border-blue-500 focus:shadow-lg transition-all duration-300 hover:border-blue-300 bg-white/50 backdrop-blur-sm"
                            placeholder="Enter patient name"
                            required
                        />
                    </div>

                    <div className="group">
                        <label className="text-lg font-semibold text-gray-700 block mb-3 flex items-center gap-2">
                            <Clock className="w-5 h-5 text-green-500" />
                            Appointment Time
                        </label>
                        <input
                            type="time"
                            name="time"
                            value={formData.time}
                            onChange={handleInputChange}
                            className="w-full h-14 border-2 border-blue-200 rounded-2xl px-4 py-3 text-lg font-medium focus:outline-none focus:border-blue-500 focus:shadow-lg transition-all duration-300 hover:border-blue-300 bg-white/50 backdrop-blur-sm"
                            required
                        />
                    </div>

                    <div className="group">
                        <label className="text-lg font-semibold text-gray-700 block mb-3 flex items-center gap-2">
                            <FileText className="w-5 h-5 text-purple-500" />
                            Description (Optional)
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            className="w-full h-28 border-2 border-blue-200 rounded-2xl px-4 py-3 text-lg font-medium focus:outline-none focus:border-blue-500 focus:shadow-lg transition-all duration-300 hover:border-blue-300 resize-none bg-white/50 backdrop-blur-sm"
                            placeholder="Enter appointment details"
                        />
                    </div>

                    <div className="flex justify-end gap-4 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-8 py-3 rounded-2xl text-gray-600 hover:bg-gray-100 transition-all duration-300 font-medium border border-gray-200 hover:border-gray-300 hover:scale-105"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-2xl hover:from-blue-600 hover:to-purple-600 transition-all duration-300 hover:shadow-xl font-medium hover:scale-105 flex items-center gap-2"
                        >
                            <Plus className="w-5 h-5" />
                            Add Appointment
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
});

export default function AppointmentPage({ setActivePage }) {
    const location = useLocation();
    const TASKS_STORAGE_KEY = 'appointmentTasks';
    
    // Store both generated and user-added tasks by date
    const [tasksByDate, setTasksByDate] = useState(() => {
        const stored = localStorage.getItem(TASKS_STORAGE_KEY);
        return stored ? JSON.parse(stored) : {};
    });
    const [timelineData, setTimelineData] = useState([]);
    const [selectedTask, setSelectedTask] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);
    const [hoveredTask, setHoveredTask] = useState(null);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());

    // Helper to get date string (YYYY-MM-DD)
    const getDateString = (date) => date.toISOString().split('T')[0];

    // Parse date from DD.MM.YYYY or similar
    const parseDateString = (str) => {
        if (!str) return new Date();
        const [day, month, year] = str.split(/[./-]/);
        return new Date(`${year}-${month}-${day}`);
    };

    // Save tasks to localStorage whenever tasksByDate changes
    useEffect(() => {
        localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasksByDate));
    }, [tasksByDate]);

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

    // On mount, check for navigation state
    useEffect(() => {
        if (location.state && location.state.date && location.state.time) {
            if (setActivePage) setActivePage('Appointment');
            const navDate = parseDateString(location.state.date);
            setCurrentDate(navDate);
            setSelectedDate(navDate);
            
            // Process the navigation state immediately
            const dateStr = getDateString(navDate);
            const formattedTime = formatTime(location.state.time);
            
            setTasksByDate(prev => {
                // Always generate base tasks for the date if not present
                let baseTasks = prev[dateStr] && prev[dateStr].some(t => t.isGenerated)
                    ? prev[dateStr].filter(t => t.isGenerated)
                    : generateTasksForDate(navDate).map(task => ({ ...task, isGenerated: true }));
                
                // Check if the patient task already exists
                let patientTask = prev[dateStr]?.find(
                    t => t.time.replace(/\s/g, '') === formattedTime.replace(/\s/g, '') && t.patientName === location.state.name
                );
                
                let allTasks = [...baseTasks];
                
                if (!patientTask) {
                    // Create new patient task
                    patientTask = {
                        time: formattedTime,
                        status: "pending",
                        title: `Appointment for ${location.state.name}`,
                        description: `Appointment for ${location.state.name} on ${navDate.toLocaleDateString()} at ${formattedTime}`,
                        isUserAdded: true,
                        patientName: location.state.name
                    };
                    allTasks.push(patientTask);
                } else {
                    // Patient task exists, make sure it's included
                    if (!allTasks.includes(patientTask)) {
                        allTasks.push(patientTask);
                    }
                }
                
                // Remove duplicates by time+patientName
                allTasks = allTasks.filter((task, idx, arr) =>
                    arr.findIndex(t => t.time === task.time && t.patientName === task.patientName) === idx
                );
                
                // Sort by time
                allTasks = allTasks.sort((a, b) => {
                    const timeA = new Date(`01/01/2024 ${a.time}`);
                    const timeB = new Date(`01/01/2024 ${b.time}`);
                    return timeA - timeB;
                });
                
                // Update timeline data and select the patient task
                setTimeout(() => {
                    setTimelineData(allTasks);
                    setSelectedTask(patientTask);
                }, 50);
                
                return { ...prev, [dateStr]: allTasks };
            });
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleMarkComplete = (taskToUpdate) => {
        const dateStr = getDateString(selectedDate);
        const updatedTasks = tasksByDate[dateStr].map(task =>
            task === taskToUpdate
                ? { ...task, status: "complete" }
                : task
        );

        setTasksByDate(prev => ({
            ...prev,
            [dateStr]: updatedTasks
        }));
        setTimelineData(updatedTasks);

        // Update selectedTask if it's the one being marked complete
        if (selectedTask === taskToUpdate) {
            setSelectedTask({ ...taskToUpdate, status: "complete" });
        }
    };

    const handleEditTask = (taskToEdit) => {
        // For now, just show an alert. You can implement edit modal later
        alert(`Edit functionality for "${taskToEdit.title}" - Coming soon!`);
    };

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
            const taskCount = tasksByDate[dateStr]?.length || 0;

            days.push(
                <div
                    key={day}
                    onClick={() => handleDateSelect(date)}
                    className={`relative text-sm cursor-pointer transition-all duration-300 hover:scale-110 p-3 rounded-xl flex flex-col items-center justify-center h-12 w-12 group
                        ${isToday ? 'bg-gradient-to-r from-blue-400 to-blue-500 text-white shadow-lg' : ''}
                        ${isSelected && !isToday ? 'bg-gradient-to-r from-purple-400 to-purple-500 text-white shadow-lg' : ''}
                        ${!isSelected && !isToday ? 'hover:bg-gradient-to-r hover:from-blue-100 hover:to-purple-100 hover:text-blue-600' : ''}
                    `}
                >
                    <span className="font-medium">{day}</span>
                    {hasUserTasks && (
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-pink-400 to-red-400 rounded-full animate-pulse"></div>
                    )}
                    {taskCount > 0 && (
                        <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 text-xs opacity-70">
                            {taskCount > 3 ? '3+' : '•'.repeat(taskCount)}
                        </div>
                    )}
                </div>
            );
        }

        return days;
    };

    const getStatsForDate = () => {
        const completed = timelineData.filter(task => task.status === "complete").length;
        const pending = timelineData.filter(task => task.status === "pending").length;
        const occupied = timelineData.filter(task => task.status === "occupies").length;

        return { completed, pending, occupied, total: timelineData.length };
    };

    const stats = getStatsForDate();

    return (
        <div className="min-h-screen bg-[#F4F8FF] overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-4 -left-4 w-72 h-72 bg-gradient-to-r from-blue-300/30 to-purple-300/30 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute -bottom-4 -right-4 w-96 h-96 bg-gradient-to-r from-pink-300/30 to-orange-300/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 left-1/4 w-48 h-48 bg-gradient-to-r from-green-300/20 to-blue-300/20 rounded-full blur-3xl animate-pulse delay-500"></div>
            </div>

            <div className="relative z-10 flex min-h-screen">
                {/* Main Content */}
                <div className="flex-1 flex flex-col">
                    {/* Header with Welcome */}
                    <div className={`p-6 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}`}>
                        <div className="bg-white/40 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/20">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent flex items-center gap-3">
                                        <Sparkles className="w-8 h-8 text-purple-500" />
                                        Appointment Dashboard
                                    </h1>
                                    <p className="text-gray-600 mt-2">Manage your daily appointments with ease</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-gray-500">Today</p>
                                    <p className="text-xl font-bold text-gray-800">{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 flex gap-6 p-6 pt-0">
                        {/* Left Main Section */}
                        <div className="flex-1 flex flex-col gap-6">
                            {/* Stats Cards */}
                            <div className={`grid grid-cols-4 gap-4 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                                <div className="bg-white/40 backdrop-blur-xl rounded-2xl p-4 shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 hover:scale-105 group">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm text-gray-600 mb-1">Total</p>
                                            <p className="text-2xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">{stats.total}</p>
                                        </div>
                                        <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-blue-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                            <Calendar className="w-5 h-5 text-white" />
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white/40 backdrop-blur-xl rounded-2xl p-4 shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 hover:scale-105 group">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm text-gray-600 mb-1">Completed</p>
                                            <p className="text-2xl font-bold text-gray-800 group-hover:text-green-600 transition-colors duration-300">{stats.completed}</p>
                                        </div>
                                        <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-green-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                            <CheckCircle2 className="w-5 h-5 text-white" />
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white/40 backdrop-blur-xl rounded-2xl p-4 shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 hover:scale-105 group">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm text-gray-600 mb-1">Pending</p>
                                            <p className="text-2xl font-bold text-gray-800 group-hover:text-yellow-600 transition-colors duration-300">{stats.pending}</p>
                                        </div>
                                        <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                            <Clock4 className="w-5 h-5 text-white" />
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white/40 backdrop-blur-xl rounded-2xl p-4 shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 hover:scale-105 group">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm text-gray-600 mb-1">Occupied</p>
                                            <p className="text-2xl font-bold text-gray-800 group-hover:text-red-600 transition-colors duration-300">{stats.occupied}</p>
                                        </div>
                                        <div className="w-10 h-10 bg-gradient-to-r from-red-400 to-red-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                            <AlertCircle className="w-5 h-5 text-white" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Calendar */}
                            <div className={`bg-white/40 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/20 transition-all duration-500 hover:shadow-2xl group ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                                <div className="flex justify-between items-center mb-6">
                                    <div className="font-bold text-xl bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
                                        {formatDate(currentDate)}
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={handlePrevMonth}
                                            className="p-3 rounded-xl bg-white/50 hover:bg-white/80 transition-all duration-300 hover:scale-110 hover:shadow-lg border border-white/20"
                                        >
                                            <ChevronLeft className="h-5 w-5 text-gray-600" />
                                        </button>
                                        <button
                                            onClick={handleNextMonth}
                                            className="p-3 rounded-xl bg-white/50 hover:bg-white/80 transition-all duration-300 hover:scale-110 hover:shadow-lg border border-white/20"
                                        >
                                            <ChevronRight className="h-5 w-5 text-gray-600" />
                                        </button>
                                    </div>
                                </div>
                                <div className="grid grid-cols-7 gap-4 mb-4">
                                    {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(day => (
                                        <span key={day} className="text-sm font-semibold text-gray-500 text-center hover:text-gray-700 transition-colors duration-300">{day}</span>
                                    ))}
                                </div>
                                <div className="grid grid-cols-7 gap-4">
                                    {generateCalendarDays()}
                                </div>
                            </div>

                            {/* Timeline */}
                            <div className={`bg-white/40 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/20 transition-all duration-500 hover:shadow-2xl group min-h-[450px] flex flex-col justify-start ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                                <div className="font-bold mb-6 text-xl bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300 flex items-center gap-3">
                                    <Clock className="w-6 h-6 text-blue-500" />
                                    Timeline for {selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                </div>
                                <div className="flex flex-col gap-4 flex-1">
                                    {timelineData.map((item, idx) => (
                                        <TimelineItem
                                            key={idx}
                                            time={item.time}
                                            status={item.status}
                                            title={item.title}
                                            patientName={item.patientName}
                                            onViewDetails={() => setSelectedTask(item)}
                                            isHovered={hoveredTask === idx}
                                            onHover={() => setHoveredTask(idx)}
                                            onLeave={() => setHoveredTask(null)}
                                        />
                                    ))}
                                    {timelineData.length === 0 && (
                                        <div className="text-center text-gray-400 py-12 flex flex-col items-center gap-4">
                                            <Calendar className="w-16 h-16 text-gray-300" />
                                            <p className="text-lg">No appointments scheduled for this date</p>
                                            <button
                                                onClick={() => setShowAddModal(true)}
                                                className="text-blue-500 hover:text-blue-600 transition-colors duration-300 font-medium"
                                            >
                                                Add your first appointment
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Right Section: Add Task & Task Details */}
                        <div className="w-96 flex flex-col gap-6">
                            {/* Add task card */}
                            <div className={`bg-white/40 backdrop-blur-xl rounded-3xl p-8 flex flex-col items-center shadow-xl border border-white/20 transition-all duration-500 hover:shadow-2xl group ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                                <div className="w-32 h-32 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 relative overflow-hidden">
                                    {/* Animated background */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                                    <Plus className="h-16 w-16 text-blue-500 group-hover:text-white transition-colors duration-300 relative z-10" />
                                </div>
                                <div className="text-center text-xl font-bold mb-6 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
                                    Add New Appointment
                                </div>
                                <button
                                    className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-4 rounded-2xl text-lg font-semibold transition-all duration-300 hover:from-blue-600 hover:to-purple-600 hover:scale-105 hover:shadow-xl flex items-center gap-3"
                                    onClick={() => setShowAddModal(true)}
                                >
                                    <Plus className="h-6 w-6" />
                                    Add Appointment
                                </button>
                            </div>

                            {/* Task Details */}
                            <div className={`bg-white/40 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/20 transition-all duration-500 hover:shadow-2xl group min-h-[460px] w-full ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                                <div className="font-bold mb-6 text-xl bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300 flex items-center gap-3">
                                    <FileText className="w-6 h-6 text-purple-500" />
                                    Appointment Details
                                </div>
                                {selectedTask ? (
                                    <div className="space-y-6">
                                        <div className="flex items-center gap-4 p-4 bg-white/50 rounded-2xl border border-white/30">
                                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                                                selectedTask.status === "complete"
                                                    ? "bg-gradient-to-r from-green-400 to-green-500 text-white shadow-lg"
                                                    : selectedTask.status === "pending"
                                                        ? "bg-gradient-to-r from-yellow-400 to-yellow-500 text-white shadow-lg"
                                                        : "bg-gradient-to-r from-red-400 to-red-500 text-white shadow-lg"
                                            }`}>
                                                {selectedTask.status === "complete" ? (
                                                    <CheckCircle2 className="h-7 w-7" />
                                                ) : selectedTask.status === "pending" ? (
                                                    <Clock4 className="h-7 w-7" />
                                                ) : (
                                                    <AlertCircle className="h-7 w-7" />
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <div className="font-semibold text-lg text-gray-800 group-hover:text-blue-600 transition-colors duration-300">{selectedTask.title}</div>
                                                <div className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                                                    <Clock className="h-4 w-4" />
                                                    {selectedTask.time}
                                                </div>
                                                {selectedTask.patientName && (
                                                    <div className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                                                        <User className="h-4 w-4" />
                                                        {selectedTask.patientName}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="p-4 bg-white/50 rounded-2xl border border-white/30">
                                            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                                                <FileText className="w-4 h-4 text-gray-600" />
                                                Description
                                            </h4>
                                            <div className="text-sm text-gray-600 bg-white/50 p-4 rounded-xl border border-white/30 transition-all duration-300 hover:bg-white/70 whitespace-pre-line">
                                                {selectedTask.description}
                                            </div>
                                        </div>

                                        <div className="flex gap-3">
                                            {selectedTask.status !== "complete" && (
                                                <button
                                                    onClick={() => handleMarkComplete(selectedTask)}
                                                    className="flex-1 bg-gradient-to-r from-green-400 to-green-500 text-white py-3 rounded-xl font-medium transition-all duration-300 hover:from-green-500 hover:to-green-600 hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2"
                                                >
                                                    <CheckCircle2 className="w-5 h-5" />
                                                    Mark Complete
                                                </button>
                                            )}
                                            {selectedTask.status === "complete" && (
                                                <div className="flex-1 bg-gradient-to-r from-green-100 to-green-200 text-green-700 py-3 rounded-xl font-medium flex items-center justify-center gap-2 border border-green-300">
                                                    <CheckCircle2 className="w-5 h-5" />
                                                    Completed
                                                </div>
                                            )}
                                            <button
                                                onClick={() => handleEditTask(selectedTask)}
                                                className="flex-1 bg-gradient-to-r from-blue-400 to-blue-500 text-white py-3 rounded-xl font-medium transition-all duration-300 hover:from-blue-500 hover:to-blue-600 hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2"
                                            >
                                                <FileText className="w-5 h-5" />
                                                Edit
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="text-gray-400 text-center flex items-center justify-center h-full flex-col gap-4">
                                        <div className="w-20 h-20 bg-gray-100/50 rounded-full flex items-center justify-center">
                                            <FileText className="w-10 h-10 text-gray-300" />
                                        </div>
                                        <div>
                                            <p className="text-lg font-medium">No appointment selected</p>
                                            <p className="text-sm">Click on a timeline item to see details</p>
                                        </div>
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
        </div>
    );
}

function TimelineItem({ time, status, title, patientName, onViewDetails, isHovered, onHover, onLeave }) {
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

    const getStatusColor = () => {
        switch (status) {
            case "complete":
                return "from-green-400/20 to-green-500/20 border-green-200";
            case "pending":
                return "from-yellow-400/20 to-yellow-500/20 border-yellow-200";
            default:
                return "from-red-400/20 to-red-500/20 border-red-200";
        }
    };

    return (
        <div
            className={`flex items-center p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                isHovered
                    ? `bg-gradient-to-r ${getStatusColor()} scale-[1.02] shadow-lg`
                    : 'bg-white/30 border-white/40 hover:bg-white/50'
            }`}
            onMouseEnter={onHover}
            onMouseLeave={onLeave}
            onClick={onViewDetails}
        >
            <div className="flex items-center gap-4 flex-1">
                <div className="text-sm font-semibold text-gray-600 min-w-[80px] bg-white/50 px-3 py-2 rounded-xl">
                    {time}
                </div>
                <div className="transition-all duration-300 group-hover:scale-110">
                    {getStatusIcon()}
                </div>
                <div className="flex-1">
                    <div className="font-medium text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                        {title}
                    </div>
                    {patientName && (
                        <div className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                            <User className="w-3 h-3" />
                            {patientName}
                        </div>
                    )}
                </div>
            </div>
            <button className="text-blue-500 hover:text-blue-600 text-sm font-medium px-4 py-2 rounded-xl bg-white/50 hover:bg-white/70 transition-all duration-300 hover:scale-105">
                View Details
            </button>
        </div>
    );
}