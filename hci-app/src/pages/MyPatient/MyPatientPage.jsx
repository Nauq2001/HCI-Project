import {
    Calendar, Hash, User, Phone, MoreHorizontal, FileText, Building, Clock, Flag, Heart, Download, X, MessageSquare, Star, ChevronRight, Search, Bell, Upload, UserCheck
} from "lucide-react";
import { useState, useRef, useEffect } from "react";

export default function MyPatientPage() {
    const [files, setFiles] = useState([
        { id: 1, name: 'Medical records.pdf' },
        { id: 2, name: 'Insurance.pdf' }
    ]);
    const [isLoaded, setIsLoaded] = useState(false);
    const [hoveredFile, setHoveredFile] = useState(null);
    const fileInputRef = useRef(null);

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    const handleDownload = (fileName) => {
        const link = document.createElement('a');
        link.href = `#`;
        link.download = fileName;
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
        <div className="flex min-h-screen w-full bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50">
            {/* Main Content */}
            <div className="flex flex-col flex-1">
                {/* Dashboard Grid */}
                <main className="flex-1 p-4 md:p-6 lg:p-8">
                    <div className="grid gap-8 md:grid-cols-2">
                        {/* Patient Info Card */}
                        <div className={`bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/60 transition-all duration-700 hover:shadow-2xl hover:bg-white/95 hover:-translate-y-1 group ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="font-bold text-2xl text-gray-800 group-hover:text-blue-600 transition-colors duration-300">Son Tung MTP</h2>
                                <div className="flex items-center gap-2">
                                    <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl">On treatment</span>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-6 mb-4">
                                <div className="flex items-center gap-4 group/item">
                                    <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-blue-200 transition-all duration-300 group-hover/item:scale-110 group-hover/item:shadow-lg">
                                        <Calendar className="h-6 w-6 text-blue-600" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 font-medium">DOB</div>
                                        <div className="font-bold text-gray-800 group-hover/item:text-blue-600 transition-colors duration-300">15/12/1989</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 group/item">
                                    <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-purple-100 to-purple-200 transition-all duration-300 group-hover/item:scale-110 group-hover/item:shadow-lg">
                                        <Hash className="h-6 w-6 text-purple-600" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 font-medium">ID Number</div>
                                        <div className="font-bold text-gray-800 group-hover/item:text-purple-600 transition-colors duration-300">12345678</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 group/item">
                                    <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-orange-100 to-orange-200 transition-all duration-300 group-hover/item:scale-110 group-hover/item:shadow-lg">
                                        <User className="h-6 w-6 text-orange-600" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 font-medium">Age</div>
                                        <div className="font-bold text-gray-800 group-hover/item:text-orange-600 transition-colors duration-300">35</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 group/item">
                                    <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-pink-100 to-pink-200 transition-all duration-300 group-hover/item:scale-110 group-hover/item:shadow-lg">
                                        <UserCheck className="h-6 w-6 text-pink-600" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 font-medium">Gender</div>
                                        <div className="font-bold text-gray-800 group-hover/item:text-pink-600 transition-colors duration-300">Male</div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 mt-4 group/item">
                                <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-green-100 to-green-200 transition-all duration-300 group-hover/item:scale-110 group-hover/item:shadow-lg">
                                    <Phone className="h-6 w-6 text-green-600" />
                                </div>
                                <div>
                                    <div className="text-sm text-gray-500 font-medium">Phone</div>
                                    <div className="font-bold text-blue-700 group-hover/item:text-green-600 transition-colors duration-300">+4912345674848</div>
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
                                        <div className="font-bold text-blue-700 group-hover/item:text-indigo-600 transition-colors duration-300">Dr. Johnny Sin</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 group/item">
                                    <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-teal-100 to-teal-200 transition-all duration-300 group-hover/item:scale-110 group-hover/item:shadow-lg">
                                        <Building className="h-6 w-6 text-teal-600" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 font-medium">Clinic</div>
                                        <div className="font-bold text-blue-700 group-hover/item:text-teal-600 transition-colors duration-300">Darmstadt Clinic</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 group/item">
                                    <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-emerald-200 transition-all duration-300 group-hover/item:scale-110 group-hover/item:shadow-lg">
                                        <Clock className="h-6 w-6 text-emerald-600" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 font-medium">Start treatment</div>
                                        <div className="font-bold text-gray-800 group-hover/item:text-emerald-600 transition-colors duration-300">01/01/2024</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 group/item">
                                    <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-red-100 to-red-200 transition-all duration-300 group-hover/item:scale-110 group-hover/item:shadow-lg">
                                        <Flag className="h-6 w-6 text-red-600" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500 font-medium">End treatment</div>
                                        <div className="font-bold text-gray-800 group-hover/item:text-red-600 transition-colors duration-300">01/06/2024</div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 mt-4 p-4 rounded-2xl bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-200">
                                <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-pink-200 to-rose-200 transition-all duration-300 group-hover/item:scale-110 group-hover/item:shadow-lg">
                                    <Heart className="h-6 w-6 text-pink-600" />
                                </div>
                                <div>
                                    <div className="text-sm text-gray-500 font-medium">Type of treatment</div>
                                    <div className="font-bold text-pink-700 text-lg">Chemotherapy</div>
                                </div>
                            </div>
                        </div>

                        {/* Treatment Journey Card */}
                        <div className={`bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/60 transition-all duration-700 hover:shadow-2xl hover:bg-white/95 hover:-translate-y-1 group ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <h2 className="font-bold text-2xl mb-6 text-gray-800 group-hover:text-blue-600 transition-colors duration-300">Treatment Journey</h2>
                            <div className="flex flex-row items-start">
                                {/* Timeline (line + icons) */}
                                <div className="relative flex flex-col items-center pt-3" style={{width: '64px', minHeight: '360px'}}>
                                    {/* Vertical line */}
                                    <div className="absolute left-1/2 top-0 -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-300 via-purple-300 to-pink-300 z-0 rounded-full transition-all duration-300 group-hover:from-blue-400 group-hover:via-purple-400 group-hover:to-pink-400" />

                                    {/* Timeline Steps */}
                                    <div className="flex-1 flex items-center">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 z-10 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl">
                                            <Calendar className="h-7 w-7 text-white" />
                                        </div>
                                    </div>

                                    <div className="flex-1 flex items-center">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-400 to-purple-500 z-10 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl">
                                            <Clock className="h-7 w-7 text-white" />
                                        </div>
                                    </div>

                                    <div className="flex-1 flex items-center">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-400 to-pink-500 z-10 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl">
                                            <Flag className="h-7 w-7 text-white" />
                                        </div>
                                    </div>
                                </div>

                                {/* Content boxes */}
                                <div className="flex flex-col gap-8 ml-6 flex-1">
                                    <div className="flex flex-row items-center min-h-[100px]">
                                        <div className="rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 p-6 w-full border border-emerald-200 transition-all duration-300 hover:from-emerald-100 hover:to-teal-100 hover:shadow-lg hover:scale-[1.02]">
                                            <div className="text-lg font-semibold text-emerald-700 group-hover:text-emerald-800 transition-colors duration-300">Prescription Submitted</div>
                                            <div className="font-bold text-emerald-800 text-xl mt-1">01/06/2024</div>
                                        </div>
                                    </div>
                                    <div className="flex flex-row items-center min-h-[100px]">
                                        <div className="rounded-2xl bg-gradient-to-r from-blue-50 to-purple-50 p-6 w-full border border-blue-200 transition-all duration-300 hover:from-blue-100 hover:to-purple-100 hover:shadow-lg hover:scale-[1.02]">
                                            <div className="text-lg font-semibold text-blue-700 group-hover:text-blue-800 transition-colors duration-300">Treatment Start</div>
                                            <div className="font-bold text-blue-800 text-xl mt-1">14/06/2024</div>
                                        </div>
                                    </div>
                                    <div className="flex flex-row items-center min-h-[100px]">
                                        <div className="rounded-2xl bg-gradient-to-r from-purple-50 to-pink-50 p-6 w-full border border-purple-200 transition-all duration-300 hover:from-purple-100 hover:to-pink-100 hover:shadow-lg hover:scale-[1.02]">
                                            <div className="text-lg font-semibold text-purple-700 group-hover:text-purple-800 transition-colors duration-300">Treatment End</div>
                                            <div className="font-bold text-purple-800 text-xl mt-1">11/02/2025</div>
                                        </div>
                                    </div>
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
                                        className="flex items-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-2xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 hover:scale-105 hover:shadow-xl font-semibold"
                                    >
                                        <Upload className="h-5 w-5" />
                                        <span>Upload Files</span>
                                    </button>
                                </div>
                            </div>
                            <div className="space-y-4">
                                {files.map(file => (
                                    <div
                                        key={file.id}
                                        className={`flex items-center justify-between rounded-2xl bg-gradient-to-r from-gray-50 to-blue-50 p-5 border border-gray-200 transition-all duration-300 hover:from-blue-50 hover:to-purple-50 hover:shadow-lg hover:scale-[1.02] hover:border-blue-300 ${
                                            hoveredFile === file.id ? 'from-blue-50 to-purple-50 shadow-lg scale-[1.02] border-blue-300' : ''
                                        }`}
                                        onMouseEnter={() => setHoveredFile(file.id)}
                                        onMouseLeave={() => setHoveredFile(null)}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-100 to-purple-200 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg">
                                                <FileText className="h-6 w-6 text-violet-600" />
                                            </div>
                                            <a href="#" className="font-semibold text-gray-800 hover:text-blue-600 transition-colors duration-300">{file.name}</a>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <button
                                                className="p-2 rounded-xl text-gray-500 hover:text-blue-600 hover:bg-blue-100 transition-all duration-300 hover:scale-110"
                                                onClick={() => handleDownload(file.name)}
                                            >
                                                <Download className="h-5 w-5" />
                                            </button>
                                            <button
                                                className="p-2 rounded-xl text-gray-500 hover:text-red-600 hover:bg-red-100 transition-all duration-300 hover:scale-110"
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