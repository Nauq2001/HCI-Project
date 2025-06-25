import {
    Calendar, Hash, User, Phone, MoreHorizontal, FileText, Building, Clock, Flag, Heart, Download, X, MessageSquare, Star, ChevronRight, Search, Bell, Upload, UserCheck
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function MyPatientPage() {
    const location = useLocation();
    const patientData = location.state?.patientData;

    // Default patient data if none is passed
    const defaultPatient = {
        name: "Son Tung MTP",
        status: "On treatment",
        dob: "15.02.1989",
        startDate: "19.01.2025",
        id: "DSSDS12DD",
        age: "35",
        gender: "Male",
        phone: "+4912345674848",
        prescriber: "Dr. Johnny Sin",
        clinic: "Darmstadt Clinic",
        endDate: "01.06.2024",
        treatmentType: "Chemotherapy"
    };

    // Use passed patient data or default data
    const patient = patientData || defaultPatient;

    // Calculate age from DOB
    const calculateAge = (dob) => {
        if (!dob) return patient.age;
        const [day, month, year] = dob.split('.');
        const birthDate = new Date(year, month - 1, day);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    };

    // Generate treatment journey based on patient
    const generateTreatmentJourney = (patient) => {
        const baseDate = new Date(patient.startDate.split('.').reverse().join('-'));
        
        // Generate different journey steps based on treatment type
        const journeySteps = [];
        
        switch (patient.treatmentType) {
            case "Chemotherapy":
                journeySteps.push(
                    { title: "Initial Consultation", date: new Date(baseDate.getTime() - 7 * 24 * 60 * 60 * 1000) },
                    { title: "Treatment Start", date: baseDate },
                    { title: "First Cycle Complete", date: new Date(baseDate.getTime() + 21 * 24 * 60 * 60 * 1000) },
                    { title: "Treatment End", date: new Date(patient.endDate.split('.').reverse().join('-')) }
                );
                break;
            case "Physical Therapy":
                journeySteps.push(
                    { title: "Assessment", date: new Date(baseDate.getTime() - 3 * 24 * 60 * 60 * 1000) },
                    { title: "Treatment Start", date: baseDate },
                    { title: "Progress Review", date: new Date(baseDate.getTime() + 14 * 24 * 60 * 60 * 1000) },
                    { title: "Treatment End", date: new Date(patient.endDate.split('.').reverse().join('-')) }
                );
                break;
            case "Sports Medicine":
                journeySteps.push(
                    { title: "Injury Assessment", date: new Date(baseDate.getTime() - 5 * 24 * 60 * 60 * 1000) },
                    { title: "Treatment Start", date: baseDate },
                    { title: "Rehabilitation", date: new Date(baseDate.getTime() + 30 * 24 * 60 * 60 * 1000) },
                    { title: "Recovery Complete", date: new Date(patient.endDate.split('.').reverse().join('-')) }
                );
                break;
            case "Cardiology":
                journeySteps.push(
                    { title: "Cardiac Assessment", date: new Date(baseDate.getTime() - 10 * 24 * 60 * 60 * 1000) },
                    { title: "Treatment Start", date: baseDate },
                    { title: "Monitoring Period", date: new Date(baseDate.getTime() + 60 * 24 * 60 * 60 * 1000) },
                    { title: "Treatment End", date: new Date(patient.endDate.split('.').reverse().join('-')) }
                );
                break;
            case "Dermatology":
                journeySteps.push(
                    { title: "Skin Assessment", date: new Date(baseDate.getTime() - 2 * 24 * 60 * 60 * 1000) },
                    { title: "Treatment Start", date: baseDate },
                    { title: "Follow-up", date: new Date(baseDate.getTime() + 21 * 24 * 60 * 60 * 1000) },
                    { title: "Treatment End", date: new Date(patient.endDate.split('.').reverse().join('-')) }
                );
                break;
            case "Neurology":
                journeySteps.push(
                    { title: "Neurological Exam", date: new Date(baseDate.getTime() - 14 * 24 * 60 * 60 * 1000) },
                    { title: "Treatment Start", date: baseDate },
                    { title: "Progress Evaluation", date: new Date(baseDate.getTime() + 45 * 24 * 60 * 60 * 1000) },
                    { title: "Treatment End", date: new Date(patient.endDate.split('.').reverse().join('-')) }
                );
                break;
            case "Orthopedics":
                journeySteps.push(
                    { title: "Bone Assessment", date: new Date(baseDate.getTime() - 7 * 24 * 60 * 60 * 1000) },
                    { title: "Treatment Start", date: baseDate },
                    { title: "Physical Therapy", date: new Date(baseDate.getTime() + 35 * 24 * 60 * 60 * 1000) },
                    { title: "Recovery Complete", date: new Date(patient.endDate.split('.').reverse().join('-')) }
                );
                break;
            case "Pediatrics":
                journeySteps.push(
                    { title: "Child Assessment", date: new Date(baseDate.getTime() - 3 * 24 * 60 * 60 * 1000) },
                    { title: "Treatment Start", date: baseDate },
                    { title: "Growth Monitoring", date: new Date(baseDate.getTime() + 28 * 24 * 60 * 60 * 1000) },
                    { title: "Treatment End", date: new Date(patient.endDate.split('.').reverse().join('-')) }
                );
                break;
            case "Gynecology":
                journeySteps.push(
                    { title: "Initial Consultation", date: new Date(baseDate.getTime() - 5 * 24 * 60 * 60 * 1000) },
                    { title: "Treatment Start", date: baseDate },
                    { title: "Follow-up Visit", date: new Date(baseDate.getTime() + 21 * 24 * 60 * 60 * 1000) },
                    { title: "Treatment End", date: new Date(patient.endDate.split('.').reverse().join('-')) }
                );
                break;
            case "Internal Medicine":
                journeySteps.push(
                    { title: "Medical Assessment", date: new Date(baseDate.getTime() - 7 * 24 * 60 * 60 * 1000) },
                    { title: "Treatment Start", date: baseDate },
                    { title: "Health Monitoring", date: new Date(baseDate.getTime() + 42 * 24 * 60 * 60 * 1000) },
                    { title: "Treatment End", date: new Date(patient.endDate.split('.').reverse().join('-')) }
                );
                break;
            case "Psychiatry":
                journeySteps.push(
                    { title: "Mental Health Assessment", date: new Date(baseDate.getTime() - 10 * 24 * 60 * 60 * 1000) },
                    { title: "Treatment Start", date: baseDate },
                    { title: "Therapy Session", date: new Date(baseDate.getTime() + 14 * 24 * 60 * 60 * 1000) },
                    { title: "Treatment End", date: new Date(patient.endDate.split('.').reverse().join('-')) }
                );
                break;
            case "Urology":
                journeySteps.push(
                    { title: "Urological Exam", date: new Date(baseDate.getTime() - 5 * 24 * 60 * 60 * 1000) },
                    { title: "Treatment Start", date: baseDate },
                    { title: "Follow-up Check", date: new Date(baseDate.getTime() + 30 * 24 * 60 * 60 * 1000) },
                    { title: "Treatment End", date: new Date(patient.endDate.split('.').reverse().join('-')) }
                );
                break;
            default:
                journeySteps.push(
                    { title: "Initial Consultation", date: new Date(baseDate.getTime() - 7 * 24 * 60 * 60 * 1000) },
                    { title: "Treatment Start", date: baseDate },
                    { title: "Progress Review", date: new Date(baseDate.getTime() + 21 * 24 * 60 * 60 * 1000) },
                    { title: "Treatment End", date: new Date(patient.endDate.split('.').reverse().join('-')) }
                );
        }

        return journeySteps.map(step => ({
            ...step,
            date: step.date.toLocaleDateString('de-DE')
        }));
    };

    // Generate files based on patient
    const generatePatientFiles = (patient) => {
        let idCounter = Date.now();
        const baseFiles = [
            { id: ++idCounter, name: 'Medical records.pdf' },
            { id: ++idCounter, name: 'Insurance.pdf' }
        ];

        // Add treatment-specific files
        const treatmentFiles = [];
        
        switch (patient.treatmentType) {
            case "Chemotherapy":
                treatmentFiles.push(
                    { id: ++idCounter, name: 'Chemotherapy Protocol.pdf' },
                    { id: ++idCounter, name: 'Blood Test Results.pdf' },
                    { id: ++idCounter, name: 'Treatment Schedule.pdf' }
                );
                break;
            case "Physical Therapy":
                treatmentFiles.push(
                    { id: ++idCounter, name: 'Physical Assessment.pdf' },
                    { id: ++idCounter, name: 'Exercise Plan.pdf' },
                    { id: ++idCounter, name: 'Progress Report.pdf' }
                );
                break;
            case "Sports Medicine":
                treatmentFiles.push(
                    { id: ++idCounter, name: 'Injury Report.pdf' },
                    { id: ++idCounter, name: 'Rehabilitation Plan.pdf' },
                    { id: ++idCounter, name: 'Recovery Timeline.pdf' }
                );
                break;
            case "Cardiology":
                treatmentFiles.push(
                    { id: ++idCounter, name: 'ECG Results.pdf' },
                    { id: ++idCounter, name: 'Cardiac Assessment.pdf' },
                    { id: ++idCounter, name: 'Heart Monitoring Data.pdf' }
                );
                break;
            case "Dermatology":
                treatmentFiles.push(
                    { id: ++idCounter, name: 'Skin Analysis.pdf' },
                    { id: ++idCounter, name: 'Treatment Plan.pdf' },
                    { id: ++idCounter, name: 'Before-After Photos.pdf' }
                );
                break;
            case "Neurology":
                treatmentFiles.push(
                    { id: ++idCounter, name: 'Neurological Exam.pdf' },
                    { id: ++idCounter, name: 'Brain Scan Results.pdf' },
                    { id: ++idCounter, name: 'Treatment Protocol.pdf' }
                );
                break;
            case "Orthopedics":
                treatmentFiles.push(
                    { id: ++idCounter, name: 'X-Ray Results.pdf' },
                    { id: ++idCounter, name: 'Surgical Report.pdf' },
                    { id: ++idCounter, name: 'Physical Therapy Plan.pdf' }
                );
                break;
            case "Pediatrics":
                treatmentFiles.push(
                    { id: ++idCounter, name: 'Growth Chart.pdf' },
                    { id: ++idCounter, name: 'Vaccination Record.pdf' },
                    { id: ++idCounter, name: 'Development Assessment.pdf' }
                );
                break;
            case "Gynecology":
                treatmentFiles.push(
                    { id: ++idCounter, name: 'Gynecological Exam.pdf' },
                    { id: ++idCounter, name: 'Ultrasound Results.pdf' },
                    { id: ++idCounter, name: 'Treatment Plan.pdf' }
                );
                break;
            case "Internal Medicine":
                treatmentFiles.push(
                    { id: ++idCounter, name: 'Medical History.pdf' },
                    { id: ++idCounter, name: 'Lab Results.pdf' },
                    { id: ++idCounter, name: 'Treatment Protocol.pdf' }
                );
                break;
            case "Psychiatry":
                treatmentFiles.push(
                    { id: ++idCounter, name: 'Psychological Assessment.pdf' },
                    { id: ++idCounter, name: 'Therapy Notes.pdf' },
                    { id: ++idCounter, name: 'Medication Plan.pdf' }
                );
                break;
            case "Urology":
                treatmentFiles.push(
                    { id: ++idCounter, name: 'Urological Exam.pdf' },
                    { id: ++idCounter, name: 'Test Results.pdf' },
                    { id: ++idCounter, name: 'Treatment Plan.pdf' }
                );
                break;
            default:
                treatmentFiles.push(
                    { id: ++idCounter, name: 'Treatment Plan.pdf' },
                    { id: ++idCounter, name: 'Medical Report.pdf' },
                    { id: ++idCounter, name: 'Follow-up Schedule.pdf' }
                );
        }

        return [...baseFiles, ...treatmentFiles];
    };

    const [files, setFiles] = useState(() => generatePatientFiles(patient));
    const [isLoaded, setIsLoaded] = useState(false);
    const [hoveredFile, setHoveredFile] = useState(null);
    const [uploadingFiles, setUploadingFiles] = useState(new Set());
    const [selectedFiles, setSelectedFiles] = useState([]);
    const [deletedDefaultFiles, setDeletedDefaultFiles] = useState(new Set());
    const fileInputRef = useRef(null);
    const lastPatientRef = useRef(null);

    // Update files when patient changes
    useEffect(() => {
        // Only update if patient has actually changed
        if (lastPatientRef.current !== patient.id) {
            lastPatientRef.current = patient.id;
            
            const newDefaultFiles = generatePatientFiles(patient);
            // Filter out files that user has deleted
            const filteredDefaultFiles = newDefaultFiles.filter(file => !deletedDefaultFiles.has(file.name));
            
            // Preserve any uploaded files
            const uploadedFiles = files.filter(file => file.isUploaded);
            
            // Combine filtered default files with uploaded files
            setFiles([...filteredDefaultFiles, ...uploadedFiles]);
        }
    }, [patient.id, deletedDefaultFiles]);

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    const handleUpload = (event) => {
        const uploadedFiles = Array.from(event.target.files);
        
        console.log('Files selected for upload:', uploadedFiles);
        
        if (uploadedFiles.length === 0) return;
        
        // Immediately show selected files
        const immediateFiles = uploadedFiles.map((file, index) => ({
            id: Date.now() + index,
            name: file.name,
            isUploaded: false,
            isProcessing: true,
            type: file.type,
            size: file.size
        }));
        
        setSelectedFiles(immediateFiles);
        
        // Add files to uploading state
        const uploadingFileIds = immediateFiles.map(file => file.id);
        setUploadingFiles(prev => new Set([...prev, ...uploadingFileIds]));
        
        uploadedFiles.forEach((file, index) => {
            const fileId = Date.now() + index;
            const reader = new FileReader();
            
            reader.onload = (e) => {
                console.log('File loaded successfully:', file.name);
                const newFile = {
                    id: fileId,
                    name: file.name,
                    isUploaded: true,
                    isProcessing: false,
                    content: e.target.result, // Store the file content as data URL
                    type: file.type,
                    size: file.size
                };
                
                console.log('Adding new file to state:', newFile);
                setFiles(prevFiles => {
                    const newFiles = [...prevFiles, newFile];
                    console.log('Updated files state:', newFiles);
                    return newFiles;
                });
                
                // Remove from selected files
                setSelectedFiles(prev => prev.filter(f => f.id !== fileId));
                
                // Remove from uploading state
                setUploadingFiles(prev => {
                    const newSet = new Set(prev);
                    newSet.delete(fileId);
                    return newSet;
                });
            };
            
            reader.onerror = () => {
                console.error('Error reading file:', file.name);
                // Remove from selected files on error
                setSelectedFiles(prev => prev.filter(f => f.id !== fileId));
                // Remove from uploading state on error
                setUploadingFiles(prev => {
                    const newSet = new Set(prev);
                    newSet.delete(fileId);
                    return newSet;
                });
            };
            
            // Use readAsDataURL to handle all file types (text, images, PDFs, etc.)
            reader.readAsDataURL(file);
        });
        
        // Reset file input
        event.target.value = '';
    };

    const handleDownload = (fileName, fileId) => {
        // Find the file in the files array
        const file = files.find(f => f.id === fileId);
        
        if (file && file.isUploaded && file.content) {
            // Handle data URL format for uploaded files
            if (file.content.startsWith('data:')) {
                // Extract the base64 data from the data URL
                const base64Data = file.content.split(',')[1];
                const binaryData = atob(base64Data);
                const bytes = new Uint8Array(binaryData.length);
                for (let i = 0; i < binaryData.length; i++) {
                    bytes[i] = binaryData.charCodeAt(i);
                }
                
                const blob = new Blob([bytes], { type: file.type || 'application/octet-stream' });
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = file.name;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(url);
            } else {
                // Fallback for text content
                const blob = new Blob([file.content], { type: file.type || 'text/plain; charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = file.name;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(url);
            }
        } else {
            // Generate content for system files (non-uploaded files)
            let fileContent = generateFileContent(fileName, patient);
            const downloadFileName = fileName.replace(/\.(pdf|doc|docx)$/i, '.txt');
            
            const blob = new Blob([fileContent], { type: 'text/plain; charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = downloadFileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        }
    };

    // Generate file content
    const generateFileContent = (fileName, patient) => {
        const today = new Date().toLocaleDateString('de-DE');
        
        if (fileName.includes('Medical records')) {
            return `MEDICAL RECORDS
Patient: ${patient.name}
ID: ${patient.id}
Date: ${today}

PERSONAL INFORMATION:
- Name: ${patient.name}
- Date of Birth: ${patient.dob}
- Gender: ${patient.gender}
- Phone: ${patient.phone}
- Age: ${calculateAge(patient.dob)} years

TREATMENT INFORMATION:
- Treatment Type: ${patient.treatmentType}
- Prescriber: ${patient.prescriber}
- Clinic: ${patient.clinic}
- Start Date: ${patient.startDate}
- End Date: ${patient.endDate}
- Status: ${patient.status}

MEDICAL HISTORY:
Patient has been under treatment for ${patient.treatmentType.toLowerCase()}. 
Regular monitoring and follow-up appointments scheduled.
All vital signs within normal range.`;
        }
        
        if (fileName.includes('Insurance')) {
            return `INSURANCE INFORMATION
Patient: ${patient.name}
ID: ${patient.id}
Date: ${today}

INSURANCE DETAILS:
- Insurance Provider: HealthCare Plus
- Policy Number: HC-${patient.id}
- Coverage Type: Comprehensive Medical
- Valid Until: 31.12.2025

COVERED SERVICES:
- ${patient.treatmentType} treatment
- Regular check-ups
- Laboratory tests
- Prescription medications`;
        }
        
        if (fileName.includes('Protocol') || fileName.includes('Plan') || fileName.includes('Assessment')) {
            return `${fileName.toUpperCase().replace('.pdf', '')}
Patient: ${patient.name}
Treatment: ${patient.treatmentType}
Date: ${today}

TREATMENT DETAILS:
- Treatment Type: ${patient.treatmentType}
- Prescriber: ${patient.prescriber}
- Clinic: ${patient.clinic}
- Start Date: ${patient.startDate}
- End Date: ${patient.endDate}

SPECIFIC INFORMATION:
This document contains detailed information about the ${patient.treatmentType.toLowerCase()} treatment plan for ${patient.name}.

For complete details, please consult with your healthcare provider.`;
        }
        
        return `TREATMENT DOCUMENT
Patient: ${patient.name}
File: ${fileName}
Date: ${today}

This document contains treatment information for ${patient.name}.
Treatment type: ${patient.treatmentType}
Prescriber: ${patient.prescriber}
Clinic: ${patient.clinic}`;
    };

    const handleRemove = (fileId) => {
        console.log('Removing file with ID:', fileId);
        console.log('Current files:', files);
        
        // Find the file being removed
        const fileToRemove = files.find(file => file.id === fileId);
        
        // If it's a default file (not uploaded), ask for confirmation
        if (fileToRemove && !fileToRemove.isUploaded) {
            const isConfirmed = window.confirm(`Are you sure you want to delete "${fileToRemove.name}"? This is a system file and will be removed from this patient's records.`);
            if (!isConfirmed) {
                return;
            }
        }
        
        setFiles(prevFiles => {
            const newFiles = prevFiles.filter(file => file.id !== fileId);
            console.log('Files after removal:', newFiles);
            return newFiles;
        });
        
        // If it's a default file (not uploaded), track it as deleted
        if (fileToRemove && !fileToRemove.isUploaded) {
            setDeletedDefaultFiles(prev => new Set([...prev, fileToRemove.name]));
        }
    };

    return (
        <div className="flex min-h-screen w-full bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 dark:from-slate-900 dark:via-slate-800/30 dark:to-slate-900/50">
            {/* Main Content */}
            <div className="flex flex-col flex-1">
                {/* Dashboard Grid */}
                <main className="flex-1 p-4 md:p-6 lg:p-8">
                    <div className="grid gap-8 md:grid-cols-2">
                        {/* Patient Info Card */}
                        <div className={`bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl dark:shadow-2xl border border-white/60 dark:border-slate-700/60 transition-all duration-700 hover:shadow-2xl hover:bg-white/95 dark:hover:bg-slate-800/95 hover:-translate-y-1 group ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="font-bold text-2xl text-gray-800 dark:text-gray-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">{patient.name}</h2>
                                <div className="flex items-center gap-2">
                                    <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl">{patient.status}</span>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-6 mb-4">
                                <div className="flex items-center gap-4 group/item">
                                    <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-800/30 transition-all duration-300 group-hover/item:scale-110 group-hover/item:shadow-lg">
                                        <Calendar className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">DOB</div>
                                        <div className="font-bold text-gray-800 dark:text-gray-200 group-hover/item:text-blue-600 dark:group-hover/item:text-blue-400 transition-colors duration-300">{patient.dob}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 group/item">
                                    <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900/30 dark:to-purple-800/30 transition-all duration-300 group-hover/item:scale-110 group-hover/item:shadow-lg">
                                        <Hash className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">ID Number</div>
                                        <div className="font-bold text-gray-800 dark:text-gray-200 group-hover/item:text-purple-600 dark:group-hover/item:text-purple-400 transition-colors duration-300">{patient.id}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 group/item">
                                    <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-900/30 dark:to-orange-800/30 transition-all duration-300 group-hover/item:scale-110 group-hover/item:shadow-lg">
                                        <User className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Age</div>
                                        <div className="font-bold text-gray-800 dark:text-gray-200 group-hover/item:text-orange-600 dark:group-hover/item:text-orange-400 transition-colors duration-300">{calculateAge(patient.dob)}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 group/item">
                                    <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-pink-100 to-pink-200 dark:from-pink-900/30 dark:to-pink-800/30 transition-all duration-300 group-hover/item:scale-110 group-hover/item:shadow-lg">
                                        <UserCheck className="h-6 w-6 text-pink-600 dark:text-pink-400" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Gender</div>
                                        <div className="font-bold text-gray-800 dark:text-gray-200 group-hover/item:text-pink-600 dark:group-hover/item:text-pink-400 transition-colors duration-300">{patient.gender}</div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 mt-4 group/item">
                                <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-green-100 to-green-200 dark:from-green-900/30 dark:to-green-800/30 transition-all duration-300 group-hover/item:scale-110 group-hover/item:shadow-lg">
                                    <Phone className="h-6 w-6 text-green-600 dark:text-green-400" />
                                </div>
                                <div>
                                    <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Phone</div>
                                    <div className="font-bold text-blue-700 dark:text-blue-400 group-hover/item:text-green-600 dark:group-hover/item:text-green-400 transition-colors duration-300">{patient.phone}</div>
                                </div>
                            </div>
                        </div>

                        {/* Order Details Card */}
                        <div className={`bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/60 transition-all duration-700 hover:shadow-2xl hover:bg-white/95 hover:-translate-y-1 group ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="font-bold text-2xl text-gray-800 group-hover:text-blue-600 transition-colors duration-300">Order details</h2>
                            </div>
                            <div className="grid grid-cols-2 gap-6 mb-4">
                                <div className="flex items-center gap-4 group/item">
                                    <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-100 to-indigo-200 transition-all duration-300 group-hover/item:scale-110 group-hover/item:shadow-lg">
                                        <FileText className="h-6 w-6 text-indigo-600" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 font-medium">Prescriber</div>
                                        <div className="font-bold text-blue-700 group-hover/item:text-indigo-600 transition-colors duration-300">{patient.prescriber}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 group/item">
                                    <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-teal-100 to-teal-200 transition-all duration-300 group-hover/item:scale-110 group-hover/item:shadow-lg">
                                        <Building className="h-6 w-6 text-teal-600" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 font-medium">Clinic</div>
                                        <div className="font-bold text-blue-700 group-hover/item:text-teal-600 transition-colors duration-300">{patient.clinic}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 group/item">
                                    <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-emerald-200 transition-all duration-300 group-hover/item:scale-110 group-hover/item:shadow-lg">
                                        <Clock className="h-6 w-6 text-emerald-600" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 font-medium">Start treatment</div>
                                        <div className="font-bold text-gray-800 group-hover/item:text-emerald-600 transition-colors duration-300">{patient.startDate}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 group/item">
                                    <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-red-100 to-red-200 transition-all duration-300 group-hover/item:scale-110 group-hover/item:shadow-lg">
                                        <Flag className="h-6 w-6 text-red-600" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 font-medium">End treatment</div>
                                        <div className="font-bold text-gray-800 group-hover/item:text-red-600 transition-colors duration-300">{patient.endDate}</div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 mt-4 p-4 rounded-2xl bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-200">
                                <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-pink-200 to-rose-200 transition-all duration-300 group-hover/item:scale-110 group-hover/item:shadow-lg">
                                    <Heart className="h-6 w-6 text-pink-600" />
                                </div>
                                <div>
                                    <div className="text-sm text-gray-500 font-medium">Type of treatment</div>
                                    <div className="font-bold text-pink-700 text-lg">{patient.treatmentType}</div>
                                </div>
                            </div>
                        </div>

                        {/* Treatment Journey Card */}
                        <div className={`bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/60 transition-all duration-700 hover:shadow-2xl hover:bg-white/95 hover:-translate-y-1 group ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <h2 className="font-bold text-2xl mb-6 text-gray-800 group-hover:text-blue-600 transition-colors duration-300">Treatment Journey</h2>
                            <div className="flex flex-row items-start">
                                {/* Timeline (line + icons) */}
                                <div className="relative flex flex-col items-center pt-3" style={{width: '64px', minHeight: `${generateTreatmentJourney(patient).length * 100 + 80}px`}}>
                                    {/* Vertical line */}
                                    <div className="absolute left-1/2 top-0 -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-300 via-purple-300 to-pink-300 z-0 rounded-full transition-all duration-300 group-hover:from-blue-400 group-hover:via-purple-400 group-hover:to-pink-400" />

                                    {/* Timeline Steps */}
                                    {generateTreatmentJourney(patient).map((step, index) => {
                                        const colors = [
                                            'from-emerald-400 to-teal-500',
                                            'from-blue-400 to-purple-500',
                                            'from-purple-400 to-pink-500',
                                            'from-pink-400 to-rose-500'
                                        ];
                                        const colorClass = colors[index % colors.length];
                                        
                                        return (
                                            <div key={index} className="flex h-25 items-center justify-center" style={{marginTop: index === 0 ? '0' : '32px'}}>
                                                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${colorClass} z-10 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl`}>
                                                    <Calendar className="h-7 w-7 text-white" />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Content boxes */}
                                <div className="flex flex-col gap-6 ml-6 flex-1">
                                    {generateTreatmentJourney(patient).map((step, index) => {
                                        const colors = [
                                            'from-emerald-50 to-teal-50 border-emerald-200 text-emerald-700 hover:from-emerald-100 hover:to-teal-100',
                                            'from-blue-50 to-purple-50 border-blue-200 text-blue-700 hover:from-blue-100 hover:to-purple-100',
                                            'from-purple-50 to-pink-50 border-purple-200 text-purple-700 hover:from-purple-100 hover:to-pink-100',
                                            'from-pink-50 to-rose-50 border-pink-200 text-pink-700 hover:from-pink-100 hover:to-rose-100'
                                        ];
                                        const colorClass = colors[index % colors.length];
                                        
                                        return (
                                            <div key={index} className="flex flex-row items-center min-h-[80px]">
                                                <div className={`rounded-2xl bg-gradient-to-r ${colorClass} p-6 w-full border transition-all duration-300 hover:shadow-lg hover:scale-[1.02]`}>
                                                    <div className={`text-lg font-semibold transition-colors duration-300`}>{step.title}</div>
                                                    <div className="font-bold text-xl mt-1">{step.date}</div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Uploaded Files Card */}
                        <div className={`bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/60 transition-all duration-700 hover:shadow-2xl hover:bg-white/95 hover:-translate-y-1 group ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="font-bold text-2xl text-gray-800 group-hover:text-blue-600 transition-colors duration-300">Uploaded files</h2>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={handleUpload}
                                        className="hidden"
                                        multiple
                                    />
                                    <button
                                        onClick={() => fileInputRef.current?.click()}
                                        disabled={uploadingFiles.size > 0 || selectedFiles.length > 0}
                                        className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                                            uploadingFiles.size > 0 || selectedFiles.length > 0
                                                ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                                                : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 hover:scale-105 hover:shadow-xl'
                                        }`}
                                    >
                                        {uploadingFiles.size > 0 || selectedFiles.length > 0 ? (
                                            <>
                                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                                <span>Processing...</span>
                                            </>
                                        ) : (
                                            <>
                                                <Upload className="h-5 w-5" />
                                                <span>Upload Files</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                            <div className="space-y-4">
                                {/* Show selected files that are being processed */}
                                {selectedFiles.map(file => (
                                    <div
                                        key={file.id}
                                        className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-yellow-50 to-orange-50 p-5 border border-yellow-300 transition-all duration-300"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-100 to-orange-200">
                                                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-orange-600"></div>
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="font-semibold text-gray-800">{file.name}</span>
                                                <span className="text-xs text-orange-600 font-medium">⏳ Processing...</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                
                                {/* Show main files */}
                                {files.map(file => (
                                    <div
                                        key={file.id}
                                        className={`flex items-center justify-between rounded-2xl bg-gradient-to-r from-gray-50 to-blue-50 p-5 border border-gray-200 transition-all duration-300 hover:from-blue-50 hover:to-purple-50 hover:shadow-lg hover:scale-[1.02] hover:border-blue-300 ${
                                            hoveredFile === file.id ? 'from-blue-50 to-purple-50 shadow-lg scale-[1.02] border-blue-300' : ''
                                        } ${file.isUploaded ? 'border-green-300 bg-gradient-to-r from-green-50 to-emerald-50' : ''} ${
                                            uploadingFiles.has(file.id) ? 'border-yellow-300 bg-gradient-to-r from-yellow-50 to-orange-50' : ''
                                        }`}
                                        onMouseEnter={() => setHoveredFile(file.id)}
                                        onMouseLeave={() => setHoveredFile(null)}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg ${
                                                uploadingFiles.has(file.id)
                                                    ? 'bg-gradient-to-br from-yellow-100 to-orange-200'
                                                    : file.isUploaded 
                                                        ? 'bg-gradient-to-br from-green-100 to-emerald-200' 
                                                        : 'bg-gradient-to-br from-violet-100 to-purple-200'
                                            }`}>
                                                {uploadingFiles.has(file.id) ? (
                                                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-orange-600"></div>
                                                ) : (
                                                    <FileText className={`h-6 w-6 ${
                                                        file.isUploaded ? 'text-green-600' : 'text-violet-600'
                                                    }`} />
                                                )}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="font-semibold text-gray-800 hover:text-blue-600 transition-colors duration-300">{file.name}</span>
                                                {uploadingFiles.has(file.id) ? (
                                                    <span className="text-xs text-orange-600 font-medium">⏳ Uploading...</span>
                                                ) : file.isUploaded ? (
                                                    <span className="text-xs text-green-600 font-medium">✓ Uploaded</span>
                                                ) : (
                                                    <span className="text-xs text-violet-600 font-medium">System File</span>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            {!uploadingFiles.has(file.id) && (
                                                <>
                                                    <button
                                                        className="p-2 rounded-xl text-gray-500 hover:text-blue-600 hover:bg-blue-100 transition-all duration-300 hover:scale-110"
                                                        onClick={() => handleDownload(file.name, file.id)}
                                                        title="Download file"
                                                    >
                                                        <Download className="h-5 w-5" />
                                                    </button>
                                                    <button
                                                        className={`p-2 rounded-xl transition-all duration-300 hover:scale-110 ${
                                                            file.isUploaded 
                                                                ? 'text-gray-500 hover:text-red-600 hover:bg-red-100' 
                                                                : 'text-red-500 hover:text-red-700 hover:bg-red-100 border border-red-200'
                                                        }`}
                                                        onClick={() => handleRemove(file.id)}
                                                        title={file.isUploaded ? "Delete uploaded file" : "Delete system file"}
                                                    >
                                                        <X className="h-5 w-5" />
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}