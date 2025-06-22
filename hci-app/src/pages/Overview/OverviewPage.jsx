import React, { useState, useEffect, useCallback } from 'react';
import { MoreHorizontal, ChevronLeft, ChevronRight, FileText, Heart, Activity, Upload, Download, Edit, Trash2, Plus, X, Eye, Save, RefreshCw, Users, Clock, AlertCircle, CheckCircle, ArrowUpDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Note Modal Component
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
        <div className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50 p-4">
            <div className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl dark:shadow-3xl border border-white/50 dark:border-slate-700/50">
                <div className="flex justify-between items-center p-8 border-b border-gray-200/50 dark:border-gray-700/50 bg-gradient-to-r from-emerald-50/80 to-blue-50/80 dark:from-emerald-900/20 dark:to-blue-900/20">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-gradient-to-r from-emerald-500 to-blue-500 flex items-center justify-center shadow-lg">
                            <FileText className="h-6 w-6 text-white" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">Notes Management</h2>
                            <p className="text-gray-600 dark:text-gray-400">{selectedPatient?.name}</p>
                        </div>
                    </div>
                    <button
                        onClick={handleClose}
                        className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-white/50 dark:hover:bg-slate-700/50 rounded-2xl p-3 transition-all duration-300 hover:scale-110"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div className="p-8 max-h-[70vh] overflow-y-auto">
                    {/* Add New Note Section */}
                    <div className="mb-8 p-6 bg-gradient-to-r from-emerald-50/60 to-blue-50/60 dark:from-emerald-900/20 dark:to-blue-900/20 rounded-2xl border border-emerald-200/50 dark:border-emerald-700/50">
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
                            <Plus className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                            Add New Note
                        </h3>
                        <div className="flex space-x-4">
                            <textarea
                                value={newNote}
                                onChange={(e) => setNewNote(e.target.value)}
                                placeholder="Enter your note here..."
                                className="flex-1 p-4 border border-gray-300/50 dark:border-gray-600/50 rounded-2xl resize-none h-28 focus:ring-2 focus:ring-emerald-500 dark:focus:ring-emerald-400 focus:border-transparent transition-all duration-300 bg-white/80 dark:bg-slate-700/80 backdrop-blur-sm text-gray-900 dark:text-gray-100"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && e.ctrlKey) {
                                        addNote();
                                    }
                                }}
                            />
                            <button
                                onClick={addNote}
                                disabled={!newNote.trim()}
                                className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-blue-500 text-white rounded-2xl hover:from-emerald-600 hover:to-blue-600 transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 font-semibold"
                            >
                                <Plus size={20} />
                                <span>Add Note</span>
                            </button>
                        </div>
                    </div>

                    {/* Notes List */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-6 flex items-center gap-2">
                            <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                            Patient Notes ({(notes[selectedPatient?.id] || []).length})
                        </h3>
                        {(notes[selectedPatient?.id] || []).map((note, index) => (
                            <div key={note.id} className="p-6 bg-white/70 dark:bg-slate-700/70 backdrop-blur-sm rounded-2xl hover:bg-white/90 dark:hover:bg-slate-700/90 transition-all duration-300 hover:shadow-lg border border-gray-200/50 dark:border-gray-600/50 hover:border-gray-300/50 dark:hover:border-gray-500/50 group">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                                        <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                                            {note.author.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <div>
                                            <span className="font-medium text-gray-700 dark:text-gray-300">{note.author}</span>
                                            <span className="text-gray-400 dark:text-gray-500 ml-2">• {note.date}</span>
                                        </div>
                                    </div>
                                    <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <button
                                            onClick={() => handleEditStart(note)}
                                            className="p-2 text-blue-500 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:bg-blue-100/50 dark:hover:bg-blue-900/30 rounded-xl transition-all duration-300 hover:scale-110"
                                        >
                                            <Edit size={16} />
                                        </button>
                                        <button
                                            onClick={() => deleteNote(note.id)}
                                            className="p-2 text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-100/50 dark:hover:bg-red-900/30 rounded-xl transition-all duration-300 hover:scale-110"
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
                                            className="flex-1 p-4 border border-gray-300/50 dark:border-gray-600/50 rounded-2xl resize-none h-28 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent transition-all duration-300 bg-white/80 dark:bg-slate-700/80 text-gray-900 dark:text-gray-100"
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
                                                className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-2xl hover:from-blue-600 hover:to-purple-600 transition-all duration-300 hover:scale-110"
                                            >
                                                <Save size={16} />
                                            </button>
                                            <button
                                                onClick={handleEditCancel}
                                                className="p-3 bg-gray-500 text-white rounded-2xl hover:bg-gray-600 transition-all duration-300 hover:scale-110"
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed bg-gray-50/50 dark:bg-gray-800/50 p-4 rounded-xl">{note.content}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const APPT_REQUESTS_KEY = 'appointmentRequests';

// Helper to generate random appointment requests
const generateRandomRequests = (count = 40) => {
    const names = [
        "Capucino assassino", "Tung Tung Sahur", "Lurii Larila", "Tralalelo Tralala", "Panettone Stallone",
        "Hieu Thu 2", "Son Tung MTP", "David Beckham", "Harry Maguire", "David Beckkham",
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
        const hour = Math.floor(Math.random() * 9) + 8;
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

const MedicalDashboard = ({ setActivePage }) => {
    const navigate = useNavigate();
    const [currentPage, setCurrentPage] = useState(1);
    const [appointmentPage, setAppointmentPage] = useState(1);
    const [patientsPage, setPatientsPage] = useState(1);
    const [hoveredRow, setHoveredRow] = useState(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const [stats, setStats] = useState({});
    const [sortOrder, setSortOrder] = useState('asc'); // 'asc' for nearest first, 'desc' for farthest first

    // Modal states
    const [showPrescriptionModal, setShowPrescriptionModal] = useState(false);
    const [showNoteModal, setShowNoteModal] = useState(false);
    const [selectedPatient, setSelectedPatient] = useState(null);
    const [newNote, setNewNote] = useState('');

    const [prescriptions, setPrescriptions] = useState({});
    const [notes, setNotes] = useState({});

    // Load from localStorage or generate new data
    const [appointmentRequests, setAppointmentRequests] = useState(() => {
        const stored = localStorage.getItem(APPT_REQUESTS_KEY);
        return stored ? JSON.parse(stored) : generateRandomRequests(20);
    });

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    const todayPatients = [
        { 
            name: "Hieu Thu 2", 
            status: "Pending", 
            dob: "12.01.1999", 
            startDate: "01.01.2025", 
            id: "123SDASDAD", 
            note: "📋",
            gender: "Female",
            phone: "+491234567890",
            prescriber: "Dr. Rhymastic Vu Nguyen",
            clinic: "Darmstadt Medical Center",
            endDate: "31.03.2025",
            treatmentType: "General Checkup"
        },
        { 
            name: "Son Tung MTP", 
            status: "On treatment", 
            dob: "15.02.1989", 
            startDate: "19.01.2025", 
            id: "DSSDS12DD", 
            note: "📋",
            gender: "Male",
            phone: "+491234567891",
            prescriber: "Dr. Rhymastic Vu Nguyen",
            clinic: "Darmstadt Medical Center",
            endDate: "30.06.2025",
            treatmentType: "Physical Therapy"
        },
        { 
            name: "David Beckham", 
            status: "Off treatment", 
            dob: "11.11.1998", 
            startDate: "12.08.2025", 
            id: "DASSDD123", 
            note: "📋",
            gender: "Male",
            phone: "+491234567892",
            prescriber: "Dr. Rhymastic Vu Nguyen",
            clinic: "Darmstadt Medical Center",
            endDate: "15.09.2025",
            treatmentType: "Sports Medicine"
        },
        { 
            name: "Harry Maguire", 
            status: "Closed", 
            dob: "10.08.1950", 
            startDate: "12.03.2025", 
            id: "11122233333", 
            note: "📋",
            gender: "Male",
            phone: "+491234567893",
            prescriber: "Dr. Rhymastic Vu Nguyen",
            clinic: "Darmstadt Medical Center",
            endDate: "20.04.2025",
            treatmentType: "Cardiology"
        },
        { 
            name: "David Beckkham", 
            status: "On treatment", 
            dob: "08.10.1590", 
            startDate: "14.05.2025", 
            id: "01836767672", 
            note: "📋",
            gender: "Male",
            phone: "+491234567894",
            prescriber: "Dr. Rhymastic Vu Nguyen",
            clinic: "Darmstadt Medical Center",
            endDate: "30.08.2025",
            treatmentType: "Dermatology"
        },
        { 
            name: "Timothy Chan", 
            status: "On treatment", 
            dob: "10.03.1986", 
            startDate: "11.01.2025", 
            id: "ABC12345561", 
            note: "📋",
            gender: "Male",
            phone: "+491234567895",
            prescriber: "Dr. Rhymastic Vu Nguyen",
            clinic: "Darmstadt Medical Center",
            endDate: "15.07.2025",
            treatmentType: "Neurology"
        },
        { 
            name: "Christiano Ronaldo", 
            status: "On treatment", 
            dob: "03.10.1968", 
            startDate: "22.02.2025", 
            id: "123DSDF345", 
            note: "📋",
            gender: "Male",
            phone: "+491234567896",
            prescriber: "Dr. Rhymastic Vu Nguyen",
            clinic: "Darmstadt Medical Center",
            endDate: "28.05.2025",
            treatmentType: "Orthopedics"
        },
        { 
            name: "Lionel Messi", 
            status: "On treatment", 
            dob: "12.04.1234", 
            startDate: "18.01.2025", 
            id: "11160066666", 
            note: "📋",
            gender: "Male",
            phone: "+491234567897",
            prescriber: "Dr. Rhymastic Vu Nguyen",
            clinic: "Darmstadt Medical Center",
            endDate: "25.06.2025",
            treatmentType: "Pediatrics"
        },
        { 
            name: "Maria Garcia", 
            status: "Pending", 
            dob: "25.07.1992", 
            startDate: "20.01.2025", 
            id: "MARIA2025", 
            note: "📋",
            gender: "Female",
            phone: "+491234567898",
            prescriber: "Dr. Rhymastic Vu Nguyen",
            clinic: "Darmstadt Medical Center",
            endDate: "10.04.2025",
            treatmentType: "Gynecology"
        },
        { 
            name: "John Smith", 
            status: "On treatment", 
            dob: "03.12.1975", 
            startDate: "15.01.2025", 
            id: "JOHN1975", 
            note: "📋",
            gender: "Male",
            phone: "+491234567899",
            prescriber: "Dr. Rhymastic Vu Nguyen",
            clinic: "Darmstadt Medical Center",
            endDate: "20.05.2025",
            treatmentType: "Internal Medicine"
        },
        { 
            name: "Sarah Johnson", 
            status: "On treatment", 
            dob: "18.09.1988", 
            startDate: "10.01.2025", 
            id: "SARAH1988", 
            note: "📋",
            gender: "Female",
            phone: "+491234567800",
            prescriber: "Dr. Rhymastic Vu Nguyen",
            clinic: "Darmstadt Medical Center",
            endDate: "15.06.2025",
            treatmentType: "Psychiatry"
        },
        { 
            name: "Michael Brown", 
            status: "Off treatment", 
            dob: "30.04.1965", 
            startDate: "05.01.2025", 
            id: "MIKE1965", 
            note: "📋",
            gender: "Male",
            phone: "+491234567801",
            prescriber: "Dr. Rhymastic Vu Nguyen",
            clinic: "Darmstadt Medical Center",
            endDate: "25.03.2025",
            treatmentType: "Urology"
        }
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case "Pending": return "bg-gradient-to-r from-orange-100 to-yellow-100 text-orange-700 border border-orange-200";
            case "On treatment": return "bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700 border border-emerald-200";
            case "Off treatment": return "bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 border border-blue-200";
            case "Closed": return "bg-gradient-to-r from-purple-100 to-violet-100 text-purple-700 border border-purple-200";
            default: return "bg-gradient-to-r from-gray-100 to-slate-100 text-gray-700 border border-gray-200";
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
            const newPrescription = {
                id: Date.now(),
                name: file.name,
                date: new Date().toLocaleDateString('de-DE'),
                size: `${Math.round(file.size / 1024)} KB`,
                url: URL.createObjectURL(file)
            };

            setPrescriptions(prev => ({
                ...prev,
                [selectedPatient.id]: [...(prev[selectedPatient.id] || []), newPrescription]
            }));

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
        <div className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50 p-4">
            <div className="bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl dark:shadow-3xl border border-white/50 dark:border-slate-700/50">
                <div className="flex justify-between items-center p-8 border-b border-gray-200/50 dark:border-gray-700/50 bg-gradient-to-r from-purple-50/80 to-pink-50/80 dark:from-purple-900/20 dark:to-pink-900/20">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                            <Activity className="h-6 w-6 text-white" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">Prescription Management</h2>
                            <p className="text-gray-600 dark:text-gray-400">{selectedPatient?.name}</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setShowPrescriptionModal(false)}
                        className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-white/50 dark:hover:bg-slate-700/50 rounded-2xl p-3 transition-all duration-300 hover:scale-110"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div className="p-8 max-h-[70vh] overflow-y-auto">
                    {/* Add New Prescription Section */}
                    <div className="mb-8 p-6 bg-gradient-to-r from-purple-50/60 to-pink-50/60 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl border border-purple-200/50 dark:border-purple-700/50">
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
                            <Plus className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                            Add New Prescription
                        </h3>
                        <div className="flex space-x-4">
                            <textarea
                                value={newPrescription}
                                onChange={(e) => setNewPrescription(e.target.value)}
                                placeholder="Enter prescription details here..."
                                className="flex-1 p-4 border border-gray-300/50 dark:border-gray-600/50 rounded-2xl resize-none h-28 focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-400 focus:border-transparent transition-all duration-300 bg-white/80 dark:bg-slate-700/80 backdrop-blur-sm text-gray-900 dark:text-gray-100"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && e.ctrlKey) {
                                        addPrescription();
                                    }
                                }}
                            />
                            <button
                                onClick={addPrescription}
                                disabled={!newPrescription.trim()}
                                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl hover:from-purple-600 hover:to-pink-600 transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 font-semibold"
                            >
                                <Plus size={20} />
                                <span>Add Prescription</span>
                            </button>
                        </div>
                    </div>

                    {/* Prescriptions List */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-6 flex items-center gap-2">
                            <Activity className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                            Patient Prescriptions ({(prescriptions[selectedPatient?.id] || []).length})
                        </h3>
                        {(prescriptions[selectedPatient?.id] || []).map((prescription, index) => (
                            <div key={prescription.id} className="p-6 bg-white/70 dark:bg-slate-700/70 backdrop-blur-sm rounded-2xl hover:bg-white/90 dark:hover:bg-slate-700/90 transition-all duration-300 hover:shadow-lg border border-gray-200/50 dark:border-gray-600/50 hover:border-gray-300/50 dark:hover:border-gray-500/50 group">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                                        <div className="h-8 w-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold">
                                            {prescription.author.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <div>
                                            <span className="font-medium text-gray-700 dark:text-gray-300">{prescription.author}</span>
                                            <span className="text-gray-400 dark:text-gray-500 ml-2">• {prescription.date}</span>
                                        </div>
                                    </div>
                                    <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <button
                                            onClick={() => handleEditStart(prescription)}
                                            className="p-2 text-purple-500 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 hover:bg-purple-100/50 dark:hover:bg-purple-900/30 rounded-xl transition-all duration-300 hover:scale-110"
                                        >
                                            <Edit size={16} />
                                        </button>
                                        <button
                                            onClick={() => deletePrescription(prescription.id)}
                                            className="p-2 text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-100/50 dark:hover:bg-red-900/30 rounded-xl transition-all duration-300 hover:scale-110"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>

                                {localEditingPrescription === prescription.id ? (
                                    <div className="flex space-x-3">
                                        <textarea
                                            value={editContent}
                                            onChange={(e) => setEditContent(e.target.value)}
                                            className="flex-1 p-4 border border-gray-300/50 dark:border-gray-600/50 rounded-2xl resize-none h-28 focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-400 focus:border-transparent transition-all duration-300 bg-white/80 dark:bg-slate-700/80 text-gray-900 dark:text-gray-100"
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' && e.ctrlKey) {
                                                    handleEditSave(prescription.id);
                                                }
                                                if (e.key === 'Escape') {
                                                    handleEditCancel();
                                                }
                                            }}
                                            autoFocus
                                        />
                                        <div className="flex flex-col space-y-2">
                                            <button
                                                onClick={() => handleEditSave(prescription.id)}
                                                className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl hover:from-purple-600 hover:to-pink-600 transition-all duration-300 hover:scale-110"
                                            >
                                                <Save size={16} />
                                            </button>
                                            <button
                                                onClick={handleEditCancel}
                                                className="p-3 bg-gray-500 text-white rounded-2xl hover:bg-gray-600 transition-all duration-300 hover:scale-110"
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed bg-gray-50/50 dark:bg-gray-800/50 p-4 rounded-xl">{prescription.content}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );

    // Sort function for appointment requests
    const sortAppointmentRequests = (requests, order) => {
        return [...requests].sort((a, b) => {
            // Parse date and time to create Date objects for comparison
            const parseDateTime = (dateStr, timeStr) => {
                const [day, month, year] = dateStr.split('.');
                const [hour, minute] = timeStr.split(':');
                return new Date(year, month - 1, day, hour, minute);
            };

            const dateA = parseDateTime(a.date, a.time);
            const dateB = parseDateTime(b.date, b.time);

            return order === 'asc' ? dateA - dateB : dateB - dateA;
        });
    };

    // Get sorted appointment requests
    const sortedAppointmentRequests = sortAppointmentRequests(appointmentRequests, sortOrder);

    // Toggle sort order
    const handleSortToggle = () => {
        const newOrder = sortOrder === 'asc' ? 'desc' : 'asc';
        setSortOrder(newOrder);
        setAppointmentPage(1); // Reset to first page when sorting
    };

    // Pagination for appointment requests (now using sorted data)
    const REQUESTS_PER_PAGE = 5;
    const MAX_PAGES = 8;
    const totalPages = Math.max(1, Math.min(MAX_PAGES, Math.ceil(sortedAppointmentRequests.length / REQUESTS_PER_PAGE)));
    const pagedRequests = sortedAppointmentRequests.slice((appointmentPage - 1) * REQUESTS_PER_PAGE, appointmentPage * REQUESTS_PER_PAGE);

    // Pagination for today's patients
    const PATIENTS_PER_PAGE = 4; // Show 4 patients per page
    const totalPatientsPages = Math.max(1, Math.ceil(todayPatients.length / PATIENTS_PER_PAGE));
    const pagedPatients = todayPatients.slice((patientsPage - 1) * PATIENTS_PER_PAGE, patientsPage * PATIENTS_PER_PAGE);

    const handleRefreshRequests = () => {
        const newRequests = generateRandomRequests(REQUESTS_PER_PAGE * MAX_PAGES);
        setAppointmentRequests(newRequests);
        setAppointmentPage(1);
        setSortOrder('asc'); // Reset sort order when refreshing
    };

    const handleRemoveAppointmentRequest = (index) => {
        const appointment = sortedAppointmentRequests[index];
        
        // Remove the appointment request from the list and update localStorage immediately
        const updatedRequests = appointmentRequests.filter((_, i) => i !== appointmentRequests.indexOf(appointment));
        localStorage.setItem(APPT_REQUESTS_KEY, JSON.stringify(updatedRequests));
        setAppointmentRequests(updatedRequests);

        // Navigate to appointment page with the appointment data
        navigate('/appointment', {
            state: {
                date: appointment.date,
                time: appointment.time,
                name: appointment.name
            }
        });
    };

    const handleDeleteAppointmentRequest = (index) => {
        const appointment = sortedAppointmentRequests[index];
        
        // Only remove the appointment request from the list without navigation
        const updatedRequests = appointmentRequests.filter((_, i) => i !== appointmentRequests.indexOf(appointment));
        localStorage.setItem(APPT_REQUESTS_KEY, JSON.stringify(updatedRequests));
        setAppointmentRequests(updatedRequests);
    };

    const handlePatientClick = (patient) => {
        // Navigate to patients page with patient data
        navigate('/my-patient', {
            state: {
                patientData: patient
            }
        });
        // Update the active page to "Patients" for sidebar highlighting
        setActivePage('Patients');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/50 to-purple-50/30 dark:from-slate-900 dark:via-slate-800/50 dark:to-slate-900/30 p-6">
            <div className="max-w-7xl mx-auto">

                {/* Main Content Grid */}
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    {/* Doctor Welcome Card */}
                    <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl dark:shadow-2xl border border-white/60 dark:border-slate-700/60 hover:shadow-2xl hover:bg-white/90 dark:hover:bg-slate-800/90 hover:-translate-y-1 transition-all duration-500 group">
                        <div className="flex justify-between items-start mb-6">
                            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">Welcome Doctor</h2>
                            <button className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 hover:rotate-90 transition-all duration-300 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700">
                                <MoreHorizontal size={20} />
                            </button>
                        </div>
                        <div className="flex items-center space-x-6">
                            <div className="flex-1">
                                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors duration-300">Dr. Rhymastic Vu Nguyen</h3>
                                <p className="text-gray-600 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors duration-300 mb-4">Have a wonderful day treating patients!</p>
                                <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-3 py-2 rounded-full w-fit">
                                    <CheckCircle className="h-4 w-4" />
                                    <span>Online & Available</span>
                                </div>
                            </div>
                            <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500 hover:rotate-6 shadow-xl">
                                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white font-bold text-3xl shadow-lg">
                                    👨‍⚕️
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Appointment Requests */}
                    <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl dark:shadow-2xl border border-white/60 dark:border-slate-700/60 hover:shadow-2xl hover:bg-white/90 dark:hover:bg-slate-800/90 hover:-translate-y-1 transition-all duration-500 group">
                        <div className="flex justify-between items-start mb-6">
                            <div className="flex items-center gap-3">
                                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300">Appointment Requests</h2>
                                <button
                                    className="flex items-center justify-center text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-full p-2 transition-all duration-300 hover:scale-110"
                                    title="Refresh Appointment Requests"
                                    onClick={handleRefreshRequests}
                                >
                                    <RefreshCw className="h-5 w-5" />
                                </button>
                                <button
                                    className={`flex items-center justify-center rounded-full p-2 transition-all duration-300 hover:scale-110 ${
                                        sortOrder === 'asc' 
                                            ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30 hover:bg-emerald-200 dark:hover:bg-emerald-800/40' 
                                            : 'text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30 hover:bg-purple-200 dark:hover:bg-purple-800/40'
                                    }`}
                                    title={`Sort by date/time: ${sortOrder === 'asc' ? 'Nearest first' : 'Farthest first'}`}
                                    onClick={handleSortToggle}
                                >
                                    <ArrowUpDown className="h-5 w-5" />
                                </button>
                            </div>
                            <button className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 hover:rotate-90 transition-all duration-300 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700">
                                <MoreHorizontal size={20} />
                            </button>
                        </div>

                        <div className="overflow-hidden rounded-2xl border border-gray-200/50 dark:border-gray-700/50">
                            <table className="w-full">
                                <thead className="bg-gradient-to-r from-gray-50/80 to-blue-50/80 dark:from-gray-800/80 dark:to-blue-900/20 backdrop-blur-sm">
                                <tr>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">Name</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">
                                        Date
                                        <span className="ml-1 text-xs">
                                            {sortOrder === 'asc' ? '↑' : '↓'}
                                        </span>
                                    </th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">
                                        Time
                                        <span className="ml-1 text-xs">
                                            {sortOrder === 'asc' ? '↑' : '↓'}
                                        </span>
                                    </th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">Action</th>
                                </tr>
                                </thead>
                                <tbody className="bg-white/50 dark:bg-slate-700/50 backdrop-blur-sm">
                                {pagedRequests.map((appointment, index) => (
                                    <tr
                                        key={index + (appointmentPage-1)*REQUESTS_PER_PAGE}
                                        className="border-b border-gray-100/50 dark:border-gray-600/50 transition-all duration-500 hover:bg-gradient-to-r hover:from-blue-50/60 hover:to-purple-50/60 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:shadow-lg transform hover:scale-[1.01] group/row"
                                    >
                                        <td className="py-4 px-6 font-semibold text-gray-800 dark:text-gray-200 transition-all duration-300 group-hover/row:text-blue-600 dark:group-hover/row:text-blue-400">{appointment.name}</td>
                                        <td className="py-4 px-6 text-gray-600 dark:text-gray-400 transition-all duration-300 group-hover/row:text-gray-800 dark:group-hover/row:text-gray-200">{appointment.date}</td>
                                        <td className="py-4 px-6 text-gray-600 dark:text-gray-400 transition-all duration-300 group-hover/row:text-gray-800 dark:group-hover/row:text-gray-200">{appointment.time}</td>
                                        <td className="py-4 px-6">
                                            <div className="flex space-x-3">
                                                <button
                                                    className="w-8 h-8 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-500 flex items-center justify-center text-white text-sm transition-all duration-300 hover:scale-125 hover:shadow-lg shadow-emerald-200 font-bold"
                                                    onClick={() => handleRemoveAppointmentRequest(index + (appointmentPage-1)*REQUESTS_PER_PAGE)}
                                                >
                                                    ✓
                                                </button>
                                                <button
                                                    className="w-8 h-8 rounded-2xl bg-gradient-to-r from-red-500 to-pink-500 flex items-center justify-center text-white text-sm transition-all duration-300 hover:scale-125 hover:shadow-lg shadow-red-200 font-bold"
                                                    onClick={() => handleDeleteAppointmentRequest(index + (appointmentPage-1)*REQUESTS_PER_PAGE)}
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

                        {/* Pagination */}
                        <div className="flex justify-center items-center space-x-3 pt-6 border-t border-gray-100/50 dark:border-gray-700/50 mt-6">
                            <button
                                className="flex items-center justify-center w-10 h-10 text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 hover:scale-110 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/30"
                                onClick={() => setAppointmentPage(1)}
                                disabled={appointmentPage === 1}
                            >
                                «
                            </button>
                            <button
                                className="flex items-center justify-center w-10 h-10 text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 hover:scale-110 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/30"
                                onClick={() => setAppointmentPage(Math.max(1, appointmentPage - 1))}
                                disabled={appointmentPage === 1}
                            >
                                ‹
                            </button>

                            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                const pageNum = i + 1;
                                return pageNum === appointmentPage ? (
                                    <span key={pageNum} className="inline-flex items-center justify-center w-12 h-10 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl shadow-lg font-bold">
                                        {pageNum}
                                    </span>
                                ) : (
                                    <button key={pageNum} className="inline-flex items-center justify-center w-12 h-10 hover:bg-gradient-to-r hover:from-blue-100 hover:to-purple-100 dark:hover:from-blue-900/30 dark:hover:to-purple-900/30 rounded-xl transition-all duration-300 hover:scale-110" onClick={() => setAppointmentPage(pageNum)}>
                                        {pageNum}
                                    </button>
                                );
                            })}

                            <button
                                className="flex items-center justify-center w-10 h-10 text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 hover:scale-110 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/30"
                                onClick={() => setAppointmentPage(Math.min(totalPages, appointmentPage + 1))}
                                disabled={appointmentPage === totalPages}
                            >
                                ›
                            </button>
                            <button
                                className="flex items-center justify-center w-10 h-10 text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 hover:scale-110 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/30"
                                onClick={() => setAppointmentPage(totalPages)}
                                disabled={appointmentPage === totalPages}
                            >
                                »
                            </button>
                        </div>
                    </div>
                </div>

                {/* Today Patients Table */}
                <div className={`bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-3xl shadow-xl dark:shadow-2xl border border-white/60 dark:border-slate-700/60 transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} hover:shadow-2xl hover:bg-white/90 dark:hover:bg-slate-800/90 hover:-translate-y-1`}>
                    <div className="flex justify-between items-center p-8 border-b border-gray-100/50 dark:border-gray-700/50">
                        <div className="flex items-center gap-3">
                            <div className="h-12 w-12 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                                <Users className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">Today's Patients</h2>
                                <p className="text-gray-600 dark:text-gray-400 text-sm">{todayPatients.length} patients scheduled • Click any row to view details</p>
                            </div>
                        </div>
                        <button className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 hover:rotate-90 transition-all duration-300 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700">
                            <MoreHorizontal size={20} />
                        </button>
                    </div>

                    <div className="overflow-hidden">
                        <table className="w-full">
                            <thead className="bg-gradient-to-r from-gray-50/80 to-purple-50/80 dark:from-gray-800/80 dark:to-purple-900/20 backdrop-blur-sm">
                            <tr>
                                <th className="text-left py-5 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">Name</th>
                                <th className="text-left py-5 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">Status</th>
                                <th className="text-left py-5 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">DOB</th>
                                <th className="text-left py-5 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">Start Date</th>
                                <th className="text-left py-5 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">ID Number</th>
                                <th className="text-left py-5 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">Notes</th>
                                <th className="text-left py-5 px-6 text-sm font-semibold text-gray-700 dark:text-gray-300">Prescription</th>
                            </tr>
                            </thead>
                            <tbody className="bg-white/50 dark:bg-slate-700/50 backdrop-blur-sm">
                            {pagedPatients.map((patient, index) => (
                                <tr
                                    key={index}
                                    className={`border-b border-gray-100/50 dark:border-gray-600/50 transition-all duration-500 hover:bg-gradient-to-r hover:from-blue-50/60 hover:to-purple-50/60 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 hover:shadow-lg transform hover:scale-[1.005] group/row cursor-pointer ${
                                        hoveredRow === index ? 'bg-gradient-to-r from-blue-50/60 to-purple-50/60 dark:from-blue-900/20 dark:to-purple-900/20 shadow-lg scale-[1.005]' : ''
                                    }`}
                                    onMouseEnter={() => setHoveredRow(index)}
                                    onMouseLeave={() => setHoveredRow(null)}
                                    onClick={() => handlePatientClick(patient)}
                                >
                                    <td className="py-5 px-6 font-semibold text-gray-800 dark:text-gray-200 transition-all duration-300 group-hover/row:text-blue-600 dark:group-hover/row:text-blue-400">{patient.name}</td>
                                    <td className="py-5 px-6">
                                            <span className={`px-4 py-2 rounded-2xl text-sm font-semibold transition-all duration-300 hover:scale-105 hover:shadow-md ${getStatusColor(patient.status)}`}>
                                                {patient.status}
                                            </span>
                                    </td>
                                    <td className="py-5 px-6 text-gray-600 dark:text-gray-400 transition-all duration-300 group-hover/row:text-gray-800 dark:group-hover/row:text-gray-200">{patient.dob}</td>
                                    <td className="py-5 px-6 text-gray-600 dark:text-gray-400 transition-all duration-300 group-hover/row:text-gray-800 dark:group-hover/row:text-gray-200">{patient.startDate}</td>
                                    <td className="py-5 px-6 text-gray-600 dark:text-gray-400 font-mono text-sm transition-all duration-300 group-hover/row:text-blue-600 dark:group-hover/row:text-blue-400 group-hover/row:bg-blue-50/50 dark:group-hover/row:bg-blue-900/30 group-hover/row:rounded-lg group-hover/row:px-3">{patient.id}</td>
                                    <td className="py-5 px-6">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleNoteClick(patient);
                                            }}
                                            className="w-10 h-10 bg-gradient-to-r from-orange-100 to-yellow-100 dark:from-orange-900/30 dark:to-yellow-900/30 rounded-2xl flex items-center justify-center transition-all duration-300 hover:scale-125 hover:shadow-lg hover:from-orange-200 hover:to-yellow-200 dark:hover:from-orange-800/40 dark:hover:to-yellow-800/40 border border-orange-200/50 dark:border-orange-700/50"
                                        >
                                            📋
                                        </button>
                                    </td>
                                    <td className="py-5 px-6">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handlePrescriptionClick(patient);
                                            }}
                                            className="text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 hover:scale-125 p-3 rounded-2xl hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:shadow-md"
                                        >
                                            <FileText size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Table Pagination */}
                    <div className="flex justify-center items-center space-x-3 p-6 border-t border-gray-100/50 dark:border-gray-700/50">
                        <button 
                            className="flex items-center justify-center w-10 h-10 text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 hover:scale-110 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/30"
                            onClick={() => setPatientsPage(1)}
                            disabled={patientsPage === 1}
                        >
                            «
                        </button>
                        <button 
                            className="flex items-center justify-center w-10 h-10 text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 hover:scale-110 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/30"
                            onClick={() => setPatientsPage(Math.max(1, patientsPage - 1))}
                            disabled={patientsPage === 1}
                        >
                            ‹
                        </button>

                        {Array.from({ length: Math.min(5, totalPatientsPages) }, (_, i) => {
                            const pageNum = i + 1;
                            return pageNum === patientsPage ? (
                                <span key={pageNum} className="inline-flex items-center justify-center w-12 h-10 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl shadow-lg font-bold">
                                    {pageNum}
                                </span>
                            ) : (
                                <button key={pageNum} className="inline-flex items-center justify-center w-12 h-10 hover:bg-gradient-to-r hover:from-blue-100 hover:to-purple-100 dark:hover:from-blue-900/30 dark:hover:to-purple-900/30 rounded-xl transition-all duration-300 hover:scale-110" onClick={() => setPatientsPage(pageNum)}>
                                    {pageNum}
                                </button>
                            );
                        })}

                        <button 
                            className="flex items-center justify-center w-10 h-10 text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 hover:scale-110 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/30"
                            onClick={() => setPatientsPage(Math.min(totalPatientsPages, patientsPage + 1))}
                            disabled={patientsPage === totalPatientsPages}
                        >
                            ›
                        </button>
                        <button 
                            className="flex items-center justify-center w-10 h-10 text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 hover:scale-110 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/30"
                            onClick={() => setPatientsPage(totalPatientsPages)}
                            disabled={patientsPage === totalPatientsPages}
                        >
                            »
                        </button>
                    </div>
                </div>

                {/* Floating Action Button */}
                <div className="fixed bottom-8 right-8">
                    <button className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-110 hover:rotate-12 flex items-center justify-center text-white font-bold text-2xl group">
                        <Plus className="h-8 w-8 group-hover:rotate-90 transition-transform duration-300" />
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
            </div>
        </div>
    );
};

export default MedicalDashboard;