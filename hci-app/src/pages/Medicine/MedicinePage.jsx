import { useState, useEffect } from 'react';
import { Search, Download, User, Calendar, FileText, Pill, Plus, Minus, Eye, Settings, Sparkles, Heart, Activity } from 'lucide-react';
import jsPDF from 'jspdf';

const TEMPLATES = {
  simple: { name: 'Simple Receipt', icon: '📄', color: 'from-blue-400 to-blue-500' },
  grocery: { name: 'Grocery Style', icon: '🛒', color: 'from-green-400 to-green-500' },
  professional: { name: 'Professional Invoice', icon: '🏢', color: 'from-purple-400 to-purple-500' }
};

const MedicinePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMedicines, setSelectedMedicines] = useState({});
  const [prescriptionNotes, setPrescriptionNotes] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);
  const [template, setTemplate] = useState('simple');
  const [showPreview, setShowPreview] = useState(false);

  const [patientInfo, setPatientInfo] = useState({
    name: 'Patient Name',
    dob: '1980-01-01',
    age: '44',
    idNumber: '12345678',
    gender: 'Male',
    medicalCondition: 'Cancer'
  });

  const medicines = [
    { name: 'Acetaminophen 500mg', category: 'Pain Relief', price: 12.50 },
    { name: 'Ibuprofen 200mg', category: 'Pain Relief', price: 8.75 },
    { name: 'Amoxicillin 500mg', category: 'Antibiotic', price: 15.30 },
    { name: 'Aspirin 81mg', category: 'Pain Relief', price: 6.20 },
    { name: 'Metformin 500mg', category: 'Diabetes', price: 22.40 },
    { name: 'Lisinopril 10mg', category: 'Blood Pressure', price: 18.90 },
    { name: 'Atorvastatin 20mg', category: 'Cholesterol', price: 25.60 },
    { name: 'Omeprazole 20mg', category: 'Stomach', price: 14.80 },
    { name: 'Levothyroxine 50mcg', category: 'Thyroid', price: 20.30 },
    { name: 'Simvastatin 20mg', category: 'Cholesterol', price: 23.70 },
    { name: 'Amlodipine 5mg', category: 'Blood Pressure', price: 16.45 },
    { name: 'Metoprolol 50mg', category: 'Heart', price: 19.20 },
    { name: 'Losartan 50mg', category: 'Blood Pressure', price: 21.80 },
    { name: 'Prednisone 10mg', category: 'Anti-inflammatory', price: 11.90 },
    { name: 'Gabapentin 300mg', category: 'Nerve Pain', price: 28.50 },
    { name: 'Sertraline 50mg', category: 'Antidepressant', price: 24.30 },
    { name: 'Zolpidem 10mg', category: 'Sleep Aid', price: 17.60 },
    { name: 'Azithromycin 250mg', category: 'Antibiotic', price: 32.40 },
    { name: 'Ciprofloxacin 500mg', category: 'Antibiotic', price: 26.70 },
    { name: 'Clindamycin 300mg', category: 'Antibiotic', price: 29.80 }
  ];

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  const filteredMedicines = medicines.filter(med =>
      med.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      med.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleQuantityChange = (medicine, change) => {
    setSelectedMedicines(prev => {
      const currentQty = prev[medicine.name] || 0;
      const newQty = Math.max(0, currentQty + change);

      if (newQty === 0) {
        const { [medicine.name]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [medicine.name]: newQty };
    });
  };

  const handlePatientChange = field => e => {
    const value = e.target.value;
    setPatientInfo(prev => ({ ...prev, [field]: value }));
    if (field === 'dob') {
      const birth = new Date(value);
      const years = Math.floor((Date.now() - birth.getTime()) / (1000 * 60 * 60 * 24 * 365));
      setPatientInfo(prev => ({ ...prev, age: years.toString() }));
    }
  };

  const getTotalCost = () => {
    return Object.entries(selectedMedicines).reduce((total, [medName, qty]) => {
      const medicine = medicines.find(m => m.name === medName);
      return total + (medicine ? medicine.price * qty : 0);
    }, 0);
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'Pain Relief': '💊',
      'Antibiotic': '🦠',
      'Diabetes': '🩸',
      'Blood Pressure': '❤️',
      'Cholesterol': '🧬',
      'Stomach': '🫁',
      'Thyroid': '🔬',
      'Heart': '💗',
      'Anti-inflammatory': '🌿',
      'Nerve Pain': '⚡',
      'Antidepressant': '🧠',
      'Sleep Aid': '😴'
    };
    return icons[category] || '💊';
  };

  const handleExport = () => {
    const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: [80, 300] });
    let y = 10;

    // Header
    doc.setFontSize(template === 'professional' ? 16 : 14);
    doc.setFont(undefined, 'bold');
    doc.text(TEMPLATES[template].name, 40, y, { align: 'center' });
    y += 10;

    if (template === 'grocery') {
      doc.setFontSize(10);
      doc.setFont(undefined, 'normal');
      doc.text('Store: PharmaPlus', 10, y); y += 5;
      doc.text('Tel: 123-456-7890', 10, y); y += 5;
      doc.text('Date: ' + new Date().toLocaleDateString(), 10, y); y += 6;
      doc.text('================================', 10, y); y += 6;
    }

    // Patient Info
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.text('PATIENT INFORMATION', 10, y); y += 6;
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');

    const patientFields = [
      { key: 'name', label: 'Name' },
      { key: 'dob', label: 'DOB' },
      { key: 'age', label: 'Age' },
      { key: 'idNumber', label: 'ID' },
      { key: 'gender', label: 'Gender' },
      { key: 'medicalCondition', label: 'Condition' }
    ];

    patientFields.forEach(field => {
      doc.text(`${field.label}: ${patientInfo[field.key]}`, 10, y);
      y += 4;
    });
    y += 4;

    // Medicines
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.text('PRESCRIBED MEDICINES', 10, y); y += 6;
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');

    let totalCost = 0;
    Object.entries(selectedMedicines).forEach(([medName, qty], idx) => {
      const medicine = medicines.find(m => m.name === medName);
      const cost = medicine ? medicine.price * qty : 0;
      totalCost += cost;

      if (template === 'grocery') {
        doc.text(`${idx + 1}. ${medName}`, 10, y);
        doc.text(`x${qty}`, 50, y);
        doc.text(`€${cost.toFixed(2)}`, 70, y, { align: 'right' });
      } else {
        doc.text(`${idx + 1}. ${medName} x${qty}`, 10, y);
        if (template === 'professional') {
          doc.text(`€${cost.toFixed(2)}`, 70, y, { align: 'right' });
        }
      }
      y += 5;
    });

    // Total
    if (template === 'grocery' || template === 'professional') {
      y += 3;
      doc.text('--------------------------------', 10, y); y += 4;
      doc.setFont(undefined, 'bold');
      doc.text(`TOTAL: €${totalCost.toFixed(2)}`, 70, y, { align: 'right' }); y += 6;
      doc.setFont(undefined, 'normal');
    }

    // Notes
    if (prescriptionNotes) {
      y += 4;
      doc.setFontSize(12);
      doc.setFont(undefined, 'bold');
      doc.text('NOTES:', 10, y); y += 6;
      doc.setFontSize(10);
      doc.setFont(undefined, 'normal');
      const lines = doc.splitTextToSize(prescriptionNotes, 70);
      doc.text(lines, 10, y);
      y += lines.length * 4;
    }

    // Footer
    if (template === 'professional') {
      y += 8;
      doc.setFontSize(8);
      doc.text('Thank you for choosing our clinic.', 40, y, { align: 'center' }); y += 4;
      doc.text('Follow dosage instructions carefully.', 40, y, { align: 'center' });
    }

    doc.save(`${patientInfo.name.replace(/\s+/g,'_')}_prescription_${template}.pdf`);
  };

  const selectedCount = Object.values(selectedMedicines).reduce((sum, qty) => sum + qty, 0);

  return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-4 -left-4 w-72 h-72 bg-gradient-to-r from-blue-300/20 to-purple-300/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-4 -right-4 w-96 h-96 bg-gradient-to-r from-pink-300/20 to-orange-300/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/4 w-48 h-48 bg-gradient-to-r from-green-300/15 to-blue-300/15 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        <div className="relative z-10 p-6">
          {/* Header */}
          <div className={`mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}`}>
            <div className="bg-white/40 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/20">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent flex items-center gap-3">
                    <Pill className="w-8 h-8 text-purple-500" />
                    Medicine Prescription
                  </h1>
                  <p className="text-gray-600 mt-2">Create and manage patient prescriptions</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Selected Medicines</p>
                    <p className="text-2xl font-bold text-purple-600">{selectedCount}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Total Cost</p>
                    <p className="text-2xl font-bold text-green-600">€{getTotalCost().toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Template Selection */}
          <div className={`mb-6 transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="bg-white/40 backdrop-blur-xl rounded-2xl p-4 shadow-lg border border-white/20">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Settings className="w-5 h-5 text-gray-600" />
                  <label className="font-semibold text-gray-700">PDF Template:</label>
                </div>
                <div className="flex gap-3">
                  {Object.entries(TEMPLATES).map(([key, template]) => (
                      <button
                          key={key}
                          onClick={() => setTemplate(key)}
                          className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 hover:scale-105 ${
                              template === key
                                  ? `bg-gradient-to-r ${template.color} text-white shadow-lg`
                                  : 'bg-white/50 text-gray-700 hover:bg-white/70'
                          }`}
                      >
                        <span className="text-lg">{template.icon}</span>
                        <span className="font-medium">{template.name}</span>
                      </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Medicine List */}
            <div className="xl:col-span-2">
              <div className={`bg-white/40 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 transition-all duration-1000 delay-300 hover:shadow-2xl ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                <div className="p-6 border-b border-white/20">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent flex items-center gap-3">
                      <Heart className="w-6 h-6 text-red-500" />
                      Available Medicines
                    </h2>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                          type="text"
                          placeholder="Search medicines or categories..."
                          value={searchQuery}
                          onChange={e => setSearchQuery(e.target.value)}
                          className="pl-10 pr-4 py-3 w-80 bg-white/50 border border-white/30 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 hover:bg-white/70"
                      />
                    </div>
                  </div>
                </div>

                <div className="p-6 max-h-[600px] overflow-y-auto custom-scrollbar">
                  <div className="space-y-3">
                    {filteredMedicines.map((medicine, idx) => (
                        <div
                            key={medicine.name}
                            className="group bg-white/50 backdrop-blur-sm rounded-2xl p-4 border border-white/30 transition-all duration-300 hover:bg-white/70 hover:shadow-lg hover:scale-[1.02]"
                            style={{ animationDelay: `${idx * 50}ms` }}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 flex-1">
                              <div className="w-12 h-12 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                                {getCategoryIcon(medicine.category)}
                              </div>
                              <div className="flex-1">
                                <h3 className="font-semibold text-gray-800 group-hover:text-purple-600 transition-colors duration-300">
                                  {medicine.name}
                                </h3>
                                <div className="flex items-center gap-3 mt-1">
                              <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-lg">
                                {medicine.category}
                              </span>
                                  <span className="text-sm font-semibold text-green-600">
                                €{medicine.price.toFixed(2)}
                              </span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-3">
                              {selectedMedicines[medicine.name] > 0 && (
                                  <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-lg font-semibold">
                              x{selectedMedicines[medicine.name]}
                            </span>
                              )}
                              <div className="flex items-center gap-2">
                                <button
                                    onClick={() => handleQuantityChange(medicine, -1)}
                                    disabled={!selectedMedicines[medicine.name]}
                                    className="w-8 h-8 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                                >
                                  <Minus className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={() => handleQuantityChange(medicine, 1)}
                                    className="w-8 h-8 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-all duration-300 hover:scale-110 flex items-center justify-center"
                                >
                                  <Plus className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                    ))}

                    {filteredMedicines.length === 0 && (
                        <div className="text-center py-12 text-gray-500">
                          <Pill className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                          <p className="text-lg">No medicines found matching your search</p>
                        </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Patient Info & Prescription */}
            <div className="space-y-6">
              {/* Patient Information */}
              <div className={`bg-white/40 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 transition-all duration-1000 delay-500 hover:shadow-2xl ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                <div className="p-6">
                  <h2 className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6 flex items-center gap-3">
                    <User className="w-6 h-6 text-blue-500" />
                    Patient Information
                  </h2>

                  <div className="space-y-4">
                    {[
                      { key: 'name', label: 'Full Name', icon: User, type: 'text' },
                      { key: 'dob', label: 'Date of Birth', icon: Calendar, type: 'date' },
                      { key: 'idNumber', label: 'ID Number', icon: FileText, type: 'text' },
                      { key: 'medicalCondition', label: 'Medical Condition', icon: Activity, type: 'text' }
                    ].map((field, idx) => (
                        <div key={field.key} className="group">
                          <label className="flex items-center gap-2 mb-2 text-sm font-semibold text-gray-700">
                            <field.icon className="w-4 h-4 text-purple-500" />
                            {field.label}
                          </label>
                          <input
                              type={field.type}
                              value={patientInfo[field.key]}
                              onChange={handlePatientChange(field.key)}
                              className="w-full px-4 py-3 bg-white/50 border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 hover:bg-white/70"
                          />
                        </div>
                    ))}

                    <div className="grid grid-cols-2 gap-4">
                      <div className="group">
                        <label className="flex items-center gap-2 mb-2 text-sm font-semibold text-gray-700">
                          <User className="w-4 h-4 text-purple-500" />
                          Gender
                        </label>
                        <select
                            value={patientInfo.gender}
                            onChange={handlePatientChange('gender')}
                            className="w-full px-4 py-3 bg-white/50 border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 hover:bg-white/70"
                        >
                          <option>Male</option>
                          <option>Female</option>
                          <option>Other</option>
                        </select>
                      </div>

                      <div className="group">
                        <label className="flex items-center gap-2 mb-2 text-sm font-semibold text-gray-700">
                          <Calendar className="w-4 h-4 text-purple-500" />
                          Age
                        </label>
                        <input
                            type="text"
                            value={patientInfo.age}
                            readOnly
                            className="w-full px-4 py-3 bg-gray-100/50 border border-white/30 rounded-xl text-gray-600"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Prescription Summary */}
              <div className={`bg-white/40 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 transition-all duration-1000 delay-700 hover:shadow-2xl ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                <div className="p-6">
                  <h2 className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6 flex items-center gap-3">
                    <FileText className="w-6 h-6 text-green-500" />
                    Prescription Summary
                  </h2>

                  <div className="space-y-3 mb-6 max-h-60 overflow-y-auto custom-scrollbar">
                    {Object.entries(selectedMedicines).filter(([_, qty]) => qty > 0).map(([medName, qty], idx) => {
                      const medicine = medicines.find(m => m.name === medName);
                      const cost = medicine ? medicine.price * qty : 0;

                      return (
                          <div key={medName} className="flex items-center justify-between p-3 bg-white/50 rounded-xl border border-white/30 group hover:bg-white/70 transition-all duration-300">
                            <div className="flex items-center gap-3 flex-1">
                          <span className="w-6 h-6 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-sm font-bold">
                            {idx + 1}
                          </span>
                              <div className="flex-1">
                                <p className="font-medium text-gray-800 group-hover:text-purple-600 transition-colors duration-300">
                                  {medName}
                                </p>
                                <p className="text-sm text-gray-500">
                                  €{medicine?.price.toFixed(2)} each
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-purple-600">x{qty}</p>
                              <p className="text-sm text-green-600 font-semibold">
                                €{cost.toFixed(2)}
                              </p>
                            </div>
                          </div>
                      );
                    })}

                    {Object.keys(selectedMedicines).filter(med => selectedMedicines[med] > 0).length === 0 && (
                        <div className="text-center py-8 text-gray-400">
                          <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                          <p>No medicines selected yet</p>
                        </div>
                    )}
                  </div>

                  {/* Total Cost */}
                  {getTotalCost() > 0 && (
                      <div className="border-t border-white/30 pt-4 mb-6">
                        <div className="flex justify-between items-center text-lg font-bold">
                          <span className="text-gray-700">Total Cost:</span>
                          <span className="text-green-600">€{getTotalCost().toFixed(2)}</span>
                        </div>
                      </div>
                  )}

                  <div className="mb-6">
                    <label className="flex items-center gap-2 mb-3 text-sm font-semibold text-gray-700">
                      <FileText className="w-4 h-4 text-purple-500" />
                      Prescription Notes
                    </label>
                    <textarea
                        value={prescriptionNotes}
                        onChange={e => setPrescriptionNotes(e.target.value)}
                        rows={4}
                        placeholder="Add dosage instructions, warnings, or additional notes..."
                        className="w-full px-4 py-3 bg-white/50 border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 hover:bg-white/70 resize-none"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                        onClick={() => setShowPreview(!showPreview)}
                        className="flex-1 bg-gradient-to-r from-blue-400 to-blue-500 text-white py-3 rounded-2xl font-semibold transition-all duration-300 hover:from-blue-500 hover:to-blue-600 hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2"
                    >
                      <Eye className="w-5 h-5" />
                      Preview
                    </button>
                    <button
                        onClick={handleExport}
                        disabled={Object.keys(selectedMedicines).filter(med => selectedMedicines[med] > 0).length === 0}
                        className="flex-1 bg-gradient-to-r from-green-400 to-green-500 text-white py-3 rounded-2xl font-semibold transition-all duration-300 hover:from-green-500 hover:to-green-600 hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                      <Download className="w-5 h-5" />
                      Download PDF
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Custom Scrollbar Styles */}
        <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(147, 51, 234, 0.3);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(147, 51, 234, 0.5);
        }
      `}</style>
      </div>
  );
};

export default MedicinePage;