import {
    Calendar, Hash, User, Venus, Phone, MoreHorizontal, FileText, Building, Clock, Flag, Heart, Download, X, MessageSquare, Star, ChevronRight, Search, Bell
} from "lucide-react";

export default function MyPatientDashboard() {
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
                                    <button className="p-1 rounded hover:bg-gray-100"><MoreHorizontal className="h-5 w-5" /></button>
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
                                <button className="p-1 rounded hover:bg-gray-100"><MoreHorizontal className="h-5 w-5" /></button>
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
                            <h2 className="font-bold text-xl mb-4">Treatment Journey</h2>
                            <div className="relative pl-6">
                                {/* Timeline item 1 */}
                                <div className="relative flex items-start gap-4 mb-4">
                                    <div className="z-10 flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                                        <Calendar className="h-5 w-5 text-blue-600" />
                                    </div>
                                    <div className="flex-1 rounded-lg bg-blue-50 p-3">
                                        <div className="text-sm text-gray-600">Prescription Submitted:</div>
                                        <div className="font-medium underline">01/06/2024</div>
                                    </div>
                                </div>
                                {/* Timeline item 2 */}
                                <div className="absolute left-[19px] top-[56px] h-4 w-0.5 border-l-2 border-dashed border-blue-300" />
                                <div className="relative flex items-start gap-4 mb-4">
                                    <div className="z-10 flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                                        <Clock className="h-5 w-5 text-blue-600" />
                                    </div>
                                    <div className="flex-1 rounded-lg bg-blue-50 p-3">
                                        <div className="text-sm text-gray-600">Treatment Start:</div>
                                        <div className="font-medium underline">14/06/2024</div>
                                    </div>
                                </div>
                                {/* Timeline item 3 */}
                                <div className="absolute left-[19px] top-[120px] h-4 w-0.5 border-l-2 border-dashed border-blue-300" />
                                <div className="relative flex items-start gap-4">
                                    <div className="z-10 flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                                        <Flag className="h-5 w-5 text-blue-600" />
                                    </div>
                                    <div className="flex-1 rounded-lg bg-blue-50 p-3">
                                        <div className="text-sm text-gray-600">Treatment End:</div>
                                        <div className="font-medium underline">11/02/2025</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Uploaded Files Card */}
                        <div className="bg-white rounded-2xl p-6 shadow border">
                            <h2 className="font-bold text-xl mb-4">Uploaded files</h2>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between rounded-lg bg-blue-50 p-3">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-100">
                                            <FileText className="h-5 w-5 text-blue-600" />
                                        </div>
                                        <a href="#" className="font-medium text-blue-600 underline">Medical records.pdf</a>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button className="text-gray-500 hover:text-blue-600"><Download className="h-5 w-5" /></button>
                                        <button className="text-gray-500 hover:text-red-600"><X className="h-5 w-5" /></button>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between rounded-lg bg-blue-50 p-3">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-100">
                                            <FileText className="h-5 w-5 text-blue-600" />
                                        </div>
                                        <a href="#" className="font-medium text-blue-600 underline">Insurance.pdf</a>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button className="text-gray-500 hover:text-blue-600"><Download className="h-5 w-5" /></button>
                                        <button className="text-gray-500 hover:text-red-600"><X className="h-5 w-5" /></button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}