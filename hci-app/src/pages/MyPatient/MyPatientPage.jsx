import {
    Calendar, Hash, User, Venus, Phone, MoreHorizontal, FileText, Building, Clock, Flag, Heart, Download, X, MessageSquare, Star, ChevronRight, Search, Bell, Upload
} from "lucide-react";
import { useState, useRef } from "react";

export default function MyPatientDashboard() {
    const [files, setFiles] = useState([
        { id: 1, name: 'Medical records.pdf' },
        { id: 2, name: 'Insurance.pdf' }
    ]);
    const fileInputRef = useRef(null);

    const handleDownload = (fileName) => {
        // Create a temporary link element
        const link = document.createElement('a');
        link.href = `#`; // Replace with actual file URL when available
        link.download = fileName;
        
        // Append to body, click, and remove
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleRemove = (fileId) => {
        setFiles(files.filter(file => file.id !== fileId));
    };

    const handleUpload = (event) => {
        const uploadedFiles = Array.from(event.target.files);
        const newFiles = uploadedFiles.map((file, index) => ({
            id: files.length + index + 1,
            name: file.name
        }));
        setFiles([...files, ...newFiles]);
    };

    return (
        <div className="flex min-h-screen w-full bg-[#f6f8fc]">
            {/* Sidebar */}
            <aside className="hidden w-64 flex-col border-r bg-white p-4 md:flex">
                <div className="flex items-center gap-2 mb-8">
                    <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                        {/* Replace with your logo */}
                        <User className="h-6 w-6 text-blue-600" />
                    </div>
                    <h1 className="text-xl font-semibold">Doctor</h1>
                </div>
                <nav className="flex flex-col gap-2">
                    <a href="#" className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-500 hover:bg-gray-100">
                        <Clock className="h-4 w-4" /> Overview
                    </a>
                    <a href="#" className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-500 hover:bg-gray-100">
                        <FileText className="h-4 w-4" /> Appointment
                    </a>
                    <a href="#" className="flex items-center gap-3 rounded-lg bg-blue-100 px-3 py-2 text-blue-600">
                        <User className="h-4 w-4" /> My Patients
                    </a>
                    <a href="#" className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-500 hover:bg-gray-100">
                        <Heart className="h-4 w-4" /> Medicine
                    </a>
                    <a href="#" className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-500 hover:bg-gray-100">
                        <MessageSquare className="h-4 w-4" /> Messenger
                    </a>
                </nav>
            </aside>

            {/* Main Content */}
            <div className="flex flex-col flex-1">
                {/* Header */}
                <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-white px-4 md:px-6">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-500">
                        <button className="p-2 rounded hover:bg-gray-100"><User className="h-4 w-4" /></button>
                        <button className="p-2 rounded hover:bg-gray-100"><Star className="h-4 w-4" /></button>
                        <span className="flex items-center gap-2">
              Dashboard <ChevronRight className="h-4 w-4" /> My Patients
            </span>
                    </div>
                    <div className="flex flex-1 items-center justify-end gap-4">
                        <div className="relative w-full max-w-sm">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input type="search" placeholder="Search" className="pl-10 py-2 border rounded w-full" />
                        </div>
                        <button className="p-2 rounded hover:bg-gray-100"><Phone className="h-5 w-5" /></button>
                        <button className="p-2 rounded hover:bg-gray-100"><Bell className="h-5 w-5" /></button>
                        <button className="p-2 rounded hover:bg-gray-100"><User className="h-5 w-5" /></button>
                    </div>
                </header>

                {/* Dashboard Grid */}
                <main className="flex-1 p-4 md:p-6 lg:p-8">
                    <div className="grid gap-6 md:grid-cols-2">
                        {/* Patient Info Card */}
                        <div className="bg-white rounded-2xl p-6 shadow border">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="font-bold text-xl">Son Tung MTP</h2>
                                <div className="flex items-center gap-2">
                                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">On treatment</span>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4 mb-2">
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 flex items-center justify-center rounded-full bg-blue-100"><Calendar className="h-5 w-5 text-blue-600" /></div>
                                    <div>
                                        <div className="text-xs text-gray-500">DOB</div>
                                        <div className="font-bold underline">15/12/1989</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 flex items-center justify-center rounded-full bg-blue-100"><Hash className="h-5 w-5 text-blue-600" /></div>
                                    <div>
                                        <div className="text-xs text-gray-500">ID Number</div>
                                        <div className="font-bold underline">12345678</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 flex items-center justify-center rounded-full bg-blue-100"><User className="h-5 w-5 text-blue-600" /></div>
                                    <div>
                                        <div className="text-xs text-gray-500">Age</div>
                                        <div className="font-bold">44</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 flex items-center justify-center rounded-full bg-blue-100"><Venus className="h-5 w-5 text-blue-600" /></div>
                                    <div>
                                        <div className="text-xs text-gray-500">Gender</div>
                                        <div className="font-bold underline">Male</div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 mt-2">
                                <div className="h-10 w-10 flex items-center justify-center rounded-full bg-blue-100"><Phone className="h-5 w-5 text-blue-600" /></div>
                                <div>
                                    <div className="text-xs text-gray-500">Phone</div>
                                    <div className="font-bold underline text-blue-700">+4912345674848</div>
                                </div>
                            </div>
                        </div>

                        {/* Order Details Card */}
                        <div className="bg-white rounded-2xl p-6 shadow border">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="font-bold text-xl">Order details</h2>
                            </div>
                            <div className="grid grid-cols-2 gap-4 mb-2">
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 flex items-center justify-center rounded-full bg-blue-100"><FileText className="h-5 w-5 text-blue-600" /></div>
                                    <div>
                                        <div className="text-xs text-gray-500">Prescriber</div>
                                        <div className="font-bold underline text-blue-700">Dr. Johnny Sin</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 flex items-center justify-center rounded-full bg-blue-100"><Building className="h-5 w-5 text-blue-600" /></div>
                                    <div>
                                        <div className="text-xs text-gray-500">Clinic</div>
                                        <div className="font-bold underline text-blue-700">Darmstadt Clinic</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 flex items-center justify-center rounded-full bg-blue-100"><Clock className="h-5 w-5 text-blue-600" /></div>
                                    <div>
                                        <div className="text-xs text-gray-500">Start treatment</div>
                                        <div className="font-bold underline">01/01/2024</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 flex items-center justify-center rounded-full bg-blue-100"><Flag className="h-5 w-5 text-blue-600" /></div>
                                    <div>
                                        <div className="text-xs text-gray-500">End treatment</div>
                                        <div className="font-bold underline">01/06/2024</div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 mt-2">
                                <div className="h-10 w-10 flex items-center justify-center rounded-full bg-blue-100"><Heart className="h-5 w-5 text-blue-600" /></div>
                                <div>
                                    <div className="text-xs text-gray-500">Type of treatment</div>
                                    <div className="font-bold underline text-blue-700">Chemotherapy</div>
                                </div>
                            </div>
                        </div>

                        {/* Treatment Journey Card */}
                        <div className="bg-white rounded-2xl p-6 shadow border">
                            <h2 className="font-bold text-xl mb-4 underline">Treatment Journey</h2>
                            <div className="flex flex-row items-start">
                                {/* Timeline (line + icons) */}
                                <div className="relative flex flex-col items-center pt-3" style={{width: '56px', minHeight: '320px'}}>
                                    {/* Vertical line */}
                                    <div className="absolute left-1/2 top-0 -translate-x-1/2 h-full w-0.5 bg-blue-300 z-0" style={{borderRadius: '2px'}} />
                                    {/* Icon 1 */}
                                    <div className="flex-1 flex items-center">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 z-10">
                                            <Calendar className="h-7 w-7 text-blue-600" />
                                        </div>
                                    </div>
                                    {/* Arrow 1 */}
                                    <div className="z-20 my-0.5">
                                        <svg width="12" height="24" viewBox="0 0 12 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6 0V20" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 4"/>
                                            <path d="M2 16L6 20L10 16" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </div>
                                    {/* Icon 2 */}
                                    <div className="flex-1 flex items-center">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 z-10">
                                            <Clock className="h-7 w-7 text-blue-600" />
                                        </div>
                                    </div>
                                    {/* Arrow 2 */}
                                    <div className="z-20 my-0.5">
                                        <svg width="12" height="24" viewBox="0 0 12 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6 0V20" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 4"/>
                                            <path d="M2 16L6 20L10 16" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </div>
                                    {/* Icon 3 */}
                                    <div className="flex-1 flex items-center">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 z-10">
                                            <Flag className="h-7 w-7 text-blue-600" />
                                        </div>
                                    </div>
                                </div>
                                {/* Content boxes */}
                                <div className="flex flex-col gap-6 ml-4 flex-1">
                                    <div className="flex flex-row items-center min-h-[80px]">
                                        <div className="rounded-xl bg-blue-50 p-6 w-full">
                                            <div className="text-lg font-semibold">Prescription Submitted:</div>
                                            <div className="font-bold underline text-lg">01/06/2024</div>
                                        </div>
                                    </div>
                                    <div className="flex flex-row items-center min-h-[80px]">
                                        <div className="rounded-xl bg-blue-50 p-6 w-full">
                                            <div className="text-lg font-semibold">Treatment Start:</div>
                                            <div className="font-bold underline text-lg">14/06/2024</div>
                                        </div>
                                    </div>
                                    <div className="flex flex-row items-center min-h-[80px]">
                                        <div className="rounded-xl bg-blue-50 p-6 w-full">
                                            <div className="text-lg font-semibold">Treatment End:</div>
                                            <div className="font-bold underline text-lg">11/02/2025</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Uploaded Files Card */}
                        <div className="bg-white rounded-2xl p-6 shadow border">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="font-bold text-xl">Uploaded files</h2>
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
                                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                                    >
                                        <Upload className="h-5 w-5" />
                                        <span>Upload Files</span>
                                    </button>
                                </div>
                            </div>
                            <div className="space-y-3">
                                {files.map(file => (
                                    <div key={file.id} className="flex items-center justify-between rounded-lg bg-blue-50 p-3">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-100">
                                                <FileText className="h-5 w-5 text-blue-600" />
                                            </div>
                                            <a href="#" className="font-medium text-blue-600 underline">{file.name}</a>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <button 
                                                className="text-gray-500 hover:text-blue-600"
                                                onClick={() => handleDownload(file.name)}
                                            >
                                                <Download className="h-5 w-5" />
                                            </button>
                                            <button 
                                                className="text-gray-500 hover:text-red-600"
                                                onClick={() => handleRemove(file.id)}
                                            >
                                                <X className="h-5 w-5" />
                                            </button>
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