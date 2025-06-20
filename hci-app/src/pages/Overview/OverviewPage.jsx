import React, { useState, useEffect, useCallback } from 'react';
import { MoreHorizontal, ChevronLeft, ChevronRight, FileText, Heart, Activity, Upload, Download, Edit, Trash2, Plus, X, Eye, Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Note Modal Component - moved outside to prevent re-creation
const NoteModal = ({
                       isOpen,
                       onClose,
                       selectedPatient,
                       notes,
                       setNotes,
                       newNote,
                       setNewNote
                   }) => {
    const [localEditingNote, setLocalEditingNote] = useState(null);
    const [editContent, setEditContent] = useState('');

    const addNote = useCallback(() => {
        if (newNote.trim() && selectedPatient) {
            const note = {
                id: Date.now(),
                content: newNote,
                date: new Date().toLocaleDateString('de-DE'),
                author: "Dr. Nguyen"
            };

            setNotes(prev => ({
                ...prev,
                [selectedPatient.id]: [...(prev[selectedPatient.id] || []), note]
            }));
            setNewNote('');
        }
    }, [newNote, selectedPatient, setNotes, setNewNote]);

    const updateNote = useCallback((noteId, newContent) => {
        if (selectedPatient) {
            setNotes(prev => ({
                ...prev,
                [selectedPatient.id]: prev[selectedPatient.id].map(note =>
                    note.id === noteId ? { ...note, content: newContent } : note
                )
            }));
        }
    }, [selectedPatient, setNotes]);

    const deleteNote = useCallback((noteId) => {
        if (selectedPatient) {
            setNotes(prev => ({
                ...prev,
                [selectedPatient.id]: prev[selectedPatient.id].filter(n => n.id !== noteId)
            }));
        }
    }, [selectedPatient, setNotes]);

    const handleEditStart = (note) => {
        setLocalEditingNote(note.id);
        setEditContent(note.content);
    };

    const handleEditSave = (noteId) => {
        updateNote(noteId, editContent);
        setLocalEditingNote(null);
        setEditContent('');
    };

    const handleEditCancel = () => {
        setLocalEditingNote(null);
        setEditContent('');
    };

    const handleClose = () => {
        setLocalEditingNote(null);
        setEditContent('');
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 backdrop-blur-md flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
                <div className="flex justify-between items-center p-6 border-b border-gray-200 bg-gradient-to-r from-green-50 to-blue-50">
                    <h2 className="text-2xl font-bold text-gray-800">Notes Management - {selectedPatient?.name}</h2>
                    <button
                        onClick={handleClose}
                        className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full p-2 transition-all duration-300"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div className="p-6 max-h-[70vh] overflow-y-auto">
                    {/* Add New Note Section */}
                    <div className="mb-6 p-4 bg-green-50 rounded-xl border border-green-200">
                        <h3 className="text-lg font-semibold text-gray-800 mb-3">Add New Note</h3>
                        <div className="flex space-x-3">
                            <textarea
                                value={newNote}
                                onChange={(e) => setNewNote(e.target.value)}
                                placeholder="Enter your note here..."
                                className="flex-1 p-3 border border-gray-300 rounded-lg resize-none h-24 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && e.ctrlKey) {
                                        addNote();
                                    }
                                }}
                            />
                            <button
                                onClick={addNote}
                                disabled={!newNote.trim()}
                                className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all duration-300 hover:scale-105 flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                            >
                                <Plus size={20} />
                                <span>Add</span>
                            </button>
                        </div>
                    </div>

                    {/* Notes List */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">Patient Notes</h3>
                        {(notes[selectedPatient?.id] || []).map((note) => (
                            <div key={note.id} className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all duration-300 hover:shadow-md">
                                <div className="flex justify-between items-start mb-3">
                                    <div className="text-sm text-gray-500">
                                        <span className="font-medium">{note.author}</span> • {note.date}
                                    </div>
                                    <div className="flex space-x-2">
                                        <button
                                            onClick={() => handleEditStart(note)}
                                            className="p-1 text-blue-500 hover:text-blue-700 hover:bg-blue-100 rounded transition-all duration-300"
                                        >
                                            <Edit size={16} />
                                        </button>
                                        <button
                                            onClick={() => deleteNote(note.id)}
                                            className="p-1 text-red-500 hover:text-red-700 hover:bg-red-100 rounded transition-all duration-300"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>

                                {localEditingNote === note.id ? (
                                    <div className="flex space-x-3">
                                        <textarea
                                            value={editContent}
                                            onChange={(e) => setEditContent(e.target.value)}
                                            className="flex-1 p-3 border border-gray-300 rounded-lg resize-none h-24 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' && e.ctrlKey) {
                                                    handleEditSave(note.id);
                                                }
                                                if (e.key === 'Escape') {
                                                    handleEditCancel();
                                                }
                                            }}
                                            autoFocus
                                        />
                                        <div className="flex flex-col space-y-2">
                                            <button
                                                onClick={() => handleEditSave(note.id)}
                                                className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all duration-300"
                                            >
                                                <Save size={16} />
                                            </button>
                                            <button
                                                onClick={handleEditCancel}
                                                className="p-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-all duration-300"
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <p className="text-gray-700 leading-relaxed">{note.content}</p>
                                )}
                            </div>
                        ))}

                        {(!notes[selectedPatient?.id] || notes[selectedPatient?.id].length === 0) && (
                            <div className="text-center py-8 text-gray-500">
                                <FileText size={48} className="mx-auto mb-4 opacity-50" />
                                <p>No notes found for this patient</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const APPT_REQUESTS_KEY = 'appointmentRequests';

const defaultRequests = [
    { name: "Capucino assassino", date: "01.01.2025", time: "14:00", approved: true },
    { name: "Tung Tung Sahur", date: "03.01.2025", time: "11:00", approved: false },
    { name: "Lurii Larila", date: "05.03.2026", time: "12:00", approved: true },
    { name: "Tralalelo Tralala", date: "04.07.2025", time: "15:00", approved: false },
    { name: "Panettone Stallone", date: "30.11.2025", time: "15:45", approved: true }
];

// Helper to generate random appointment requests
const generateRandomRequests = (count = 40) => {
    const names = [
        "Capucino assassino", "Tung Tung Sahur", "Lurii Larila", "Tralalelo Tralala", "Panettone Stallone",
        "Hieu Thu 2", "Son Tung MTP", "David Beckham", "Harry Maguire", "David  Beckkham",
        "Timothy Chan", "Christiano Ronaldo", "Lionel Messi", "Nguyen Van A", "Tran Thi B",
        "Le Quang C", "Pham Duy D", "Hoang Minh E", "Nguyen Van F", "Tran Thi G"
    ];
    const getRandomName = () => names[Math.floor(Math.random() * names.length)];
    const getRandomDate = () => {
        const start = new Date(2025, 0, 1);
        const end = new Date(2026, 11, 31);
        const d = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
        return d.toLocaleDateString('de-DE');
    };
    const getRandomTime = () => {
        const hour = Math.floor(Math.random() * 9) + 8; // 8-16
        const min = Math.random() < 0.5 ? '00' : '30';
        return `${hour.toString().padStart(2, '0')}:${min}`;
    };
    const getRandomApproved = () => Math.random() < 0.5;
    return Array.from({ length: count }, () => ({
        name: getRandomName(),
        date: getRandomDate(),
        time: getRandomTime(),
        approved: getRandomApproved()
    }));
};

const MedicalDashboard = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [appointmentPage, setAppointmentPage] = useState(1);
    const [hoveredRow, setHoveredRow] = useState(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const [stats, setStats] = useState({ totalPatients: 0, onTreatment: 0, pending: 0 });

    // Modal states
    const [showPrescriptionModal, setShowPrescriptionModal] = useState(false);
    const [showNoteModal, setShowNoteModal] = useState(false);
    const [selectedPatient, setSelectedPatient] = useState(null);
    const [newNote, setNewNote] = useState('');

    // Sample data for prescriptions and notes
    const [prescriptions, setPrescriptions] = useState({});

    const [notes, setNotes] = useState({});

    const navigate = useNavigate();

    // Load from localStorage or use empty array
    const [appointmentRequests, setAppointmentRequests] = useState(() => {
        const stored = localStorage.getItem(APPT_REQUESTS_KEY);
        return stored ? JSON.parse(stored) : [];
    });

    // Reload appointmentRequests from localStorage on visibility change or popstate
    useEffect(() => {
        const reloadRequests = () => {
            const stored = localStorage.getItem(APPT_REQUESTS_KEY);
            setAppointmentRequests(stored ? JSON.parse(stored) : []);
        };
        window.addEventListener('visibilitychange', reloadRequests);
        window.addEventListener('popstate', reloadRequests);
        return () => {
            window.removeEventListener('visibilitychange', reloadRequests);
            window.removeEventListener('popstate', reloadRequests);
        };
    }, []);

    useEffect(() => {
        setIsLoaded(true);
        const interval = setInterval(() => {
            setStats(prev => ({
                totalPatients: Math.min(prev.totalPatients + 1, 8),
                onTreatment: Math.min(prev.onTreatment + 1, 5),
                pending: Math.min(prev.pending + 1, 1)
            }));
        }, 100);

        setTimeout(() => clearInterval(interval), 800);
        return () => clearInterval(interval);
    }, []);

    // Save to localStorage on change
    useEffect(() => {
        localStorage.setItem(APPT_REQUESTS_KEY, JSON.stringify(appointmentRequests));
    }, [appointmentRequests]);

    const todayPatients = [
        { name: "Hieu Thu 2", status: "Pending", dob: "12.01.1999", startDate: "01.01.2025", id: "123SDASDAD", note: "📋" },
        { name: "Son Tung MTP", status: "On treatment", dob: "15.02.1989", startDate: "19.01.2025", id: "DSSDS12DD", note: "📋" },
        { name: "David Beckham", status: "Off treatment", dob: "11.11.1998", startDate: "12.08.2025", id: "DASSDD123", note: "📋" },
        { name: "Harry Maguire", status: "Closed", dob: "10.08.1950", startDate: "12.03.2025", id: "11122233333", note: "📋" },
        { name: "David  Beckkham", status: "On treatment", dob: "08.10.1590", startDate: "14.05.2025", id: "01836767672", note: "📋" },
        { name: "Timothy Chan", status: "On treatment", dob: "10.03.1986", startDate: "11.01.2025", id: "ABC12345561", note: "📋" },
        { name: "Christiano Ronaldo", status: "On treatment", dob: "03.10.1968", startDate: "22.02.2025", id: "123DSDF345", note: "📋" },
        { name: "Lionel Messi", status: "On treatment", dob: "12.04.1234", startDate: "18.01.2025", id: "11160066666", note: "📋" }
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case "Pending": return "bg-orange-100 text-orange-600";
            case "On treatment": return "bg-green-100 text-green-600";
            case "Off treatment": return "bg-blue-100 text-blue-600";
            case "Closed": return "bg-purple-100 text-purple-600";
            default: return "bg-gray-100 text-gray-600";
        }
    };

    const handlePrescriptionClick = (patient) => {
        setSelectedPatient(patient);
        setShowPrescriptionModal(true);
    };

    const handleNoteClick = (patient) => {
        setSelectedPatient(patient);
        setShowNoteModal(true);
    };

    const handleFileUpload = (event) => {
        const file = event.target.files[0];
        if (file && file.type === 'application/pdf') {
            // Create a new prescription object
            const newPrescription = {
                id: Date.now(),
                name: file.name,
                date: new Date().toLocaleDateString('de-DE'),
                size: `${Math.round(file.size / 1024)} KB`,
                url: URL.createObjectURL(file)
            };

            // Add to prescriptions
            setPrescriptions(prev => ({
                ...prev,
                [selectedPatient.id]: [...(prev[selectedPatient.id] || []), newPrescription]
            }));

            // Reset the file input
            event.target.value = '';
        } else if (file && file.type !== 'application/pdf') {
            alert('Please upload only PDF files');
            event.target.value = '';
        }
    };

    const deletePrescription = (prescriptionId) => {
        setPrescriptions(prev => ({
            ...prev,
            [selectedPatient.id]: prev[selectedPatient.id].filter(p => p.id !== prescriptionId)
        }));
    };

    // Prescription Modal Component
    const PrescriptionModal = () => (
        <div className="fixed inset-0 backdrop-blur-md flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
                <div className="flex justify-between items-center p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
                    <h2 className="text-2xl font-bold text-gray-800">Prescription Management - {selectedPatient?.name}</h2>
                    <button
                        onClick={() => setShowPrescriptionModal(false)}
                        className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full p-2 transition-all duration-300"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div className="p-6 max-h-[70vh] overflow-y-auto">
                    {/* Upload Section */}
                    <div className="mb-6 p-4 border-2 border-dashed border-blue-300 rounded-xl bg-blue-50 hover:bg-blue-100 transition-all duration-300">
                        <div className="text-center">
                            <Upload className="mx-auto mb-4 text-blue-500" size={48} />
                            <p className="text-lg font-semibold text-gray-700 mb-2">Upload New Prescription</p>
                            <p className="text-gray-500 mb-4">Drag & drop PDF files or click to browse</p>
                            <input
                                type="file"
                                accept=".pdf"
                                onChange={handleFileUpload}
                                className="hidden"
                                id={`prescription-upload-${selectedPatient?.id}`}
                                key={`prescription-upload-${selectedPatient?.id}-${Date.now()}`}
                            />
                            <label
                                htmlFor={`prescription-upload-${selectedPatient?.id}`}
                                className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 cursor-pointer transition-all duration-300 hover:scale-105 inline-block"
                            >
                                Choose PDF File
                            </label>
                        </div>
                    </div>

                    {/* Prescriptions List */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">Saved Prescriptions</h3>
                        {(prescriptions[selectedPatient?.id] || []).map((prescription) => (
                            <div key={prescription.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all duration-300 hover:shadow-md">
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                                        <FileText className="text-red-600" size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-800">{prescription.name}</h4>
                                        <p className="text-sm text-gray-500">Date: {prescription.date} • Size: {prescription.size}</p>
                                    </div>
                                </div>
                                <div className="flex space-x-2">
                                    <button
                                        onClick={() => window.open(prescription.url, '_blank')}
                                        className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all duration-300 hover:scale-110"
                                    >
                                        <Eye size={16} />
                                    </button>
                                    <button
                                        onClick={() => {
                                            const link = document.createElement('a');
                                            link.href = prescription.url;
                                            link.download = prescription.name;
                                            link.click();
                                        }}
                                        className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all duration-300 hover:scale-110"
                                    >
                                        <Download size={16} />
                                    </button>
                                    <button
                                        onClick={() => deletePrescription(prescription.id)}
                                        className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all duration-300 hover:scale-110"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}

                        {(!prescriptions[selectedPatient?.id] || prescriptions[selectedPatient?.id].length === 0) && (
                            <div className="text-center py-8 text-gray-500">
                                <FileText size={48} className="mx-auto mb-4 opacity-50" />
                                <p>No prescriptions found for this patient</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );

    // Updated removal logic to accept callback
    const handleRemoveAppointmentRequest = (index, callback) => {
        setAppointmentRequests(prev => {
            const updated = prev.filter((_, i) => i !== index);
            localStorage.setItem(APPT_REQUESTS_KEY, JSON.stringify(updated));
            if (callback) callback();
            return updated;
        });
    };

    // Pagination state for appointment requests
    const REQUESTS_PER_PAGE = 5;
    const MAX_PAGES = 8;
    const totalPages = Math.max(1, Math.min(MAX_PAGES, Math.ceil(appointmentRequests.length / REQUESTS_PER_PAGE)));
    const pagedRequests = appointmentRequests.slice((appointmentPage - 1) * REQUESTS_PER_PAGE, appointmentPage * REQUESTS_PER_PAGE);

    // Refresh button handler
    const handleRefreshRequests = () => {
        const newRequests = generateRandomRequests(REQUESTS_PER_PAGE * MAX_PAGES);
        setAppointmentRequests(newRequests);
        setAppointmentPage(1);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br bg-[F4F8FF] p-6">
            <div className="max-w-7xl mx-auto">
                {/* Top Section */}
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    {/* Doctor Welcome Card */}
                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-500 hover:bg-white/90 group">
                        <div className="flex justify-between items-start mb-4">
                            <h2 className="text-xl font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">Doctor</h2>
                            <button className="text-gray-400 hover:text-gray-600 hover:rotate-90 transition-all duration-300">
                                <MoreHorizontal size={20} />
                            </button>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="flex-1">
                                <h3 className="text-lg font-medium text-gray-800 mb-2 group-hover:text-blue-700 transition-colors duration-300">Welcome Dr. Rhymastic Vu Nguyen !!!</h3>
                                <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">Have a nice day!</p>
                            </div>
                            <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500 hover:rotate-6 shadow-lg">
                                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-400 rounded-lg flex items-center justify-center text-white font-bold text-xl animate-pulse">
                                    👨‍⚕️
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Appointment Requests */}
                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-500 hover:bg-white/90 group">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-2">
                                <h2 className="text-xl font-semibold text-gray-800 group-hover:text-purple-600 transition-colors duration-300">Appointment Request</h2>
                                <button
                                    className="flex items-center justify-center text-gray-400 hover:text-blue-600 hover:bg-blue-100 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-200"
                                    title="Refresh Appointment Requests"
                                    onClick={handleRefreshRequests}
                                    style={{ height: 36, width: 36, minWidth: 36, minHeight: 36 }}
                                >
                                    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-refresh-cw transition-transform duration-300" style={{ display: 'block' }}><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.13-3.36L23 10M1 14l5.36 5.36A9 9 0 0 0 20.49 15"></path></svg>
                                </button>
                            </div>
                            <button className="text-gray-400 hover:text-gray-600 hover:rotate-90 transition-all duration-300">
                                <MoreHorizontal size={20} />
                            </button>
                        </div>

                        {/* Appointment Requests Table Layout */}
                        <div className="overflow-x-hidden">
                            <table className="w-full">
                                <thead className="bg-gradient-to-r from-gray-50 to-blue-50">
                                    <tr>
                                        <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Name</th>
                                        <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Date</th>
                                        <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Time</th>
                                        <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {pagedRequests.map((appointment, index) => (
                                        <tr
                                            key={index + (appointmentPage-1)*REQUESTS_PER_PAGE}
                                            className={`border-b border-gray-50 transition-all duration-500 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:shadow-xl transform hover:scale-[1.02] hover:translate-x-2 hover:border-l-4 hover:border-l-blue-500 animate-fade-in-up`}
                                            style={{
                                                animationDelay: `${index * 100}ms`,
                                                animationFillMode: 'both'
                                            }}
                                        >
                                            <td className="py-4 px-6 font-medium text-gray-800 transition-all duration-300 hover:text-blue-600 hover:font-semibold">{appointment.name}</td>
                                            <td className="py-4 px-6 text-gray-600 transition-all duration-300 hover:text-gray-800 hover:font-medium">{appointment.date}</td>
                                            <td className="py-4 px-6 text-gray-600 transition-all duration-300 hover:text-gray-800 hover:font-medium">{appointment.time}</td>
                                            <td className="py-4 px-6">
                                                <div className="flex space-x-2">
                                                    <button className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-white text-xs transition-all duration-300 hover:scale-125 hover:rotate-12 shadow-lg hover:shadow-green-300 hover:bg-green-600"
                                                        onClick={() => {
                                                            handleRemoveAppointmentRequest(index + (appointmentPage-1)*REQUESTS_PER_PAGE, () => {
                                                                navigate('/appointment', {
                                                                    state: {
                                                                        date: appointment.date,
                                                                        time: appointment.time,
                                                                        name: appointment.name
                                                                    }
                                                                });
                                                            });
                                                        }}
                                                    >
                                                        ✓
                                                    </button>
                                                    <button className="w-6 h-6 rounded-full bg-red-500 flex items-center justify-center text-white text-xs transition-all duration-300 hover:scale-125 hover:rotate-12 shadow-lg hover:shadow-red-300"
                                                        onClick={() => handleRemoveAppointmentRequest(index + (appointmentPage-1)*REQUESTS_PER_PAGE)}
                                                    >
                                                        ✕
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination Controls for Appointment Requests */}
                        <div className="flex justify-center items-center space-x-2 p-4 text-sm border-t border-gray-100 mt-4">
                            <button
                                className="flex items-center justify-center w-8 h-8 text-base text-gray-400 hover:text-blue-600 transition-all duration-300 hover:scale-125 rounded"
                                onClick={() => setAppointmentPage(1)}
                                disabled={appointmentPage === 1}
                            >«</button>
                            <button
                                className="flex items-center justify-center w-8 h-8 text-base text-gray-400 hover:text-blue-600 transition-all duration-300 hover:scale-125 rounded"
                                onClick={() => setAppointmentPage(Math.max(1, appointmentPage - 1))}
                                disabled={appointmentPage === 1}
                            >‹</button>
                            {(() => {
                                const pages = [];
                                if (totalPages <= 5) {
                                    for (let i = 1; i <= totalPages; i++) {
                                        if (i === appointmentPage) {
                                            pages.push(<span key={i} className="inline-flex items-center justify-center w-10 h-8 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 font-bold">{i}</span>);
                                        } else {
                                            pages.push(<button key={i} className="inline-flex items-center justify-center w-10 h-8 hover:bg-gradient-to-r hover:from-blue-100 hover:to-purple-100 rounded-lg cursor-pointer transition-all duration-300 hover:scale-110" onClick={() => setAppointmentPage(i)}>{i}</button>);
                                        }
                                    }
                                } else {
                                    if (appointmentPage > 2) {
                                        pages.push(<button key={1} className="inline-flex items-center justify-center w-10 h-8 hover:bg-gradient-to-r hover:from-blue-100 hover:to-purple-100 rounded-lg cursor-pointer transition-all duration-300 hover:scale-110" onClick={() => setAppointmentPage(1)}>1</button>);
                                    }
                                    if (appointmentPage > 3) {
                                        pages.push(<span key="start-ellipsis" className="px-2 py-1">...</span>);
                                    }
                                    for (let i = Math.max(1, appointmentPage - 1); i <= Math.min(totalPages, appointmentPage + 1); i++) {
                                        if (i === appointmentPage) {
                                            pages.push(<span key={i} className="inline-flex items-center justify-center w-10 h-8 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 font-bold">{i}</span>);
                                        } else {
                                            pages.push(<button key={i} className="inline-flex items-center justify-center w-10 h-8 hover:bg-gradient-to-r hover:from-blue-100 hover:to-purple-100 rounded-lg cursor-pointer transition-all duration-300 hover:scale-110" onClick={() => setAppointmentPage(i)}>{i}</button>);
                                        }
                                    }
                                    if (appointmentPage < totalPages - 2) {
                                        pages.push(<span key="end-ellipsis" className="px-2 py-1">...</span>);
                                    }
                                    if (appointmentPage < totalPages - 1) {
                                        pages.push(<button key={totalPages} className="inline-flex items-center justify-center w-10 h-8 hover:bg-gradient-to-r hover:from-blue-100 hover:to-purple-100 rounded-lg cursor-pointer transition-all duration-300 hover:scale-110" onClick={() => setAppointmentPage(totalPages)}>{totalPages}</button>);
                                    }
                                }
                                return pages;
                            })()}
                            <button
                                className="flex items-center justify-center w-8 h-8 text-base text-gray-400 hover:text-blue-600 transition-all duration-300 hover:scale-125 rounded"
                                onClick={() => setAppointmentPage(Math.min(totalPages, appointmentPage + 1))}
                                disabled={appointmentPage === totalPages}
                            >›</button>
                            <button
                                className="flex items-center justify-center w-8 h-8 text-base text-gray-400 hover:text-blue-600 transition-all duration-300 hover:scale-125 rounded"
                                onClick={() => setAppointmentPage(totalPages)}
                                disabled={appointmentPage === totalPages}
                            >»</button>
                        </div>
                    </div>
                </div>

                {/* Today Patients Table */}
                <div className={`bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} hover:shadow-2xl hover:bg-white/90`}>
                    <div className="flex justify-between items-center p-6 border-b border-gray-100">
                        <h2 className="text-xl font-semibold text-gray-800">Today Patients</h2>
                        <button className="text-gray-400 hover:text-gray-600 hover:rotate-90 transition-all duration-300">
                            <MoreHorizontal size={20} />
                        </button>
                    </div>

                    <div className="overflow-x-hidden">
                        <table className="w-full">
                            <thead className="bg-gradient-to-r from-gray-50 to-blue-50">
                            <tr>
                                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Name</th>
                                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Status</th>
                                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">DOB</th>
                                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Start Date</th>
                                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">ID number</th>
                                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Note</th>
                                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Last prescription</th>
                            </tr>
                            </thead>
                            <tbody>
                            {todayPatients.map((patient, index) => (
                                <tr
                                    key={index}
                                    className={`border-b border-gray-50 transition-all duration-500 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:shadow-xl transform hover:scale-[1.02] hover:translate-x-2 hover:border-l-4 hover:border-l-blue-500 ${
                                        hoveredRow === index ? 'bg-gradient-to-r from-blue-50 to-purple-50 shadow-xl scale-[1.005] translate-x-2 border-l-2 border-l-blue-400' : ''
                                    } animate-fade-in-up`}
                                    onMouseEnter={() => setHoveredRow(index)}
                                    onMouseLeave={() => setHoveredRow(null)}
                                    style={{
                                        animationDelay: `${index * 100}ms`,
                                        animationFillMode: 'both'
                                    }}
                                >
                                    <td className="py-4 px-6 font-medium text-gray-800 transition-all duration-300 hover:text-blue-600 hover:font-semibold">{patient.name}</td>
                                    <td className="py-4 px-6">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-current/30 ${getStatusColor(patient.status)}`}>
                                            {patient.status}
                                        </span>
                                    </td>
                                    <td className="py-4 px-6 text-gray-600 transition-all duration-300 hover:text-gray-800 hover:font-medium">{patient.dob}</td>
                                    <td className="py-4 px-6 text-gray-600 transition-all duration-300 hover:text-gray-800 hover:font-medium">{patient.startDate}</td>
                                    <td className="py-4 px-6 text-gray-600 font-mono text-sm transition-all duration-300 hover:text-blue-600 hover:font-bold hover:bg-blue-50 hover:rounded-lg hover:px-2">{patient.id}</td>
                                    <td className="py-4 px-6">
                                        <button
                                            onClick={() => handleNoteClick(patient)}
                                            className="w-8 h-8 bg-gradient-to-br from-orange-100 to-orange-200 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-125 hover:rotate-12 hover:shadow-lg cursor-pointer hover:from-orange-200 hover:to-orange-300 hover:shadow-orange-300/50"
                                        >
                                            📋
                                        </button>
                                    </td>
                                    <td className="py-4 px-6">
                                        <button
                                            onClick={() => handlePrescriptionClick(patient)}
                                            className="text-gray-400 hover:text-blue-600 transition-all duration-300 hover:scale-125 hover:rotate-12 p-2 rounded-lg hover:bg-blue-50 hover:shadow-md"
                                        >
                                            <FileText size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Table Pagination */}
                    <div className="flex justify-center items-center space-x-2 p-4 text-sm border-t border-gray-100">
                        <button className="text-gray-400 hover:text-blue-600 transition-all duration-300 hover:scale-125 p-1 rounded">«</button>
                        <button className="text-gray-400 hover:text-blue-600 transition-all duration-300 hover:scale-125 p-1 rounded">‹</button>
                        <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110">1</span>
                        <span className="px-3 py-1 hover:bg-gradient-to-r hover:from-blue-100 hover:to-purple-100 rounded-lg cursor-pointer transition-all duration-300 hover:scale-110">2</span>
                        <span className="px-2 py-1">...</span>
                        <span className="px-3 py-1 hover:bg-gradient-to-r hover:from-blue-100 hover:to-purple-100 rounded-lg cursor-pointer transition-all duration-300 hover:scale-110">8</span>
                        <button className="text-gray-400 hover:text-blue-600 transition-all duration-300 hover:scale-125 p-1 rounded">›</button>
                        <button className="text-gray-400 hover:text-blue-600 transition-all duration-300 hover:scale-125 p-1 rounded">»</button>
                    </div>
                </div>

                {/* Floating Action Button */}
                <div className="fixed bottom-8 right-8">
                    <button className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-110 hover:rotate-12 flex items-center justify-center text-white font-bold text-2xl animate-bounce hover:animate-none">
                        +
                    </button>
                </div>

                {/* Modals */}
                {showPrescriptionModal && <PrescriptionModal />}
                <NoteModal
                    isOpen={showNoteModal}
                    onClose={() => setShowNoteModal(false)}
                    selectedPatient={selectedPatient}
                    notes={notes}
                    setNotes={setNotes}
                    newNote={newNote}
                    setNewNote={setNewNote}
                />

                {/* CSS Animations */}
                <style jsx>{`
                    @keyframes fade-in-up {
                        from {
                            opacity: 0;
                            transform: translateY(6px);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }

                    .animate-fade-in-up {
                        animation: fade-in-up 0.3s cubic-bezier(0.4,0,0.2,1) forwards;
                        opacity: 0;
                    }

                    @keyframes slide-in-left {
                        from {
                            opacity: 0;
                            transform: translateX(-12px);
                        }
                        to {
                            opacity: 1;
                            transform: translateX(0);
                        }
                    }

                    @keyframes slide-in-right {
                        from {
                            opacity: 0;
                            transform: translateX(12px);
                        }
                        to {
                            opacity: 1;
                            transform: translateX(0);
                        }
                    }

                    .animate-slide-in-left {
                        animation: slide-in-left 0.3s cubic-bezier(0.4,0,0.2,1) forwards;
                    }

                    .animate-slide-in-right {
                        animation: slide-in-right 0.3s cubic-bezier(0.4,0,0.2,1) forwards;
                    }

                    @keyframes float {
                        0%, 100% {
                            transform: translateY(0px);
                        }
                        50% {
                            transform: translateY(-10px);
                        }
                    }

                    .animate-float {
                        animation: float 3s ease-in-out infinite;
                    }

                    .refresh-spin:hover .lucide-refresh-cw {
                        animation: spin 0.7s linear;
                    }
                    @keyframes spin {
                        100% { transform: rotate(360deg); }
                    }
                `}</style>
            </div>
        </div>
    );
};

export default MedicalDashboard;