import { useState, useEffect } from 'react';
import jsPDF from 'jspdf';

const TEMPLATES = {
  simple: 'Simple Receipt',
  grocery: 'Grocery Style',
  professional: 'Professional Invoice'
};

const MedicinePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMedicines, setSelectedMedicines] = useState({});
  const [prescriptionNotes, setPrescriptionNotes] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);
  const [template, setTemplate] = useState('simple');

  const [patientInfo, setPatientInfo] = useState({
    name: '',
    dob: '',
    age: '',
    idNumber: '',
    gender: '',
    medicalCondition: ''
  });

  const medicines = [
    'Acetaminophen 500mg', 'Ibuprofen 200mg', 'Amoxicillin 500mg', 'Aspirin 81mg',
    'Metformin 500mg', 'Lisinopril 10mg', 'Atorvastatin 20mg', 'Omeprazole 20mg',
    'Levothyroxine 50mcg', 'Simvastatin 20mg', 'Amlodipine 5mg', 'Metoprolol 50mg',
    'Losartan 50mg', 'Prednisone 10mg', 'Gabapentin 300mg', 'Sertraline 50mg',
    'Zolpidem 10mg', 'Azithromycin 250mg', 'Ciprofloxacin 500mg', 'Clindamycin 300mg',
    'Doxycycline 100mg', 'Fluoxetine 20mg', 'Warfarin 5mg', 'Hydrochlorothiazide 25mg',
    'Furosemide 40mg', 'Pantoprazole 40mg', 'Montelukast 10mg', 'Alprazolam 0.5mg',
    'Trazodone 50mg', 'Prednisone 5mg', 'Methotrexate 15mg', 'Cyclobenzaprine 10mg',
    'Tramadol 50mg', 'Oxycodone/APAP 5/325mg', 'Insulin Glargine', 'Insulin Aspart',
    'Enalapril 5mg', 'Rosuvastatin 10mg', 'Levocetirizine 5mg', 'Clopidogrel 75mg',
    'Fentanyl 10mg'
  ];

  useEffect(() => { setIsLoaded(true); }, []);
  const filteredMedicines = medicines.filter(med =>
      med.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleQuantityChange = (medicine, event) => {
    const qty = parseInt(event.target.value, 10);
    setSelectedMedicines(prev => {
      if (qty === 0) {
        const { [medicine]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [medicine]: qty };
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

  const handleExport = () => {
    const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: [80, 300] });
    let y = 5;
    doc.setFontSize(template === 'professional' ? 16 : 14);
    doc.text(TEMPLATES[template], 40, y, { align: 'center' }); y += 8;

    if (template === 'grocery') {
      doc.setFontSize(10);
      doc.text('Store: PharmaPlus', 10, y); y += 5;
      doc.text('Tel: 123-456-7890', 10, y); y += 6;
      doc.text('------------------------------', 10, y); y += 6;
    }

    doc.setFontSize(10);
    ['name','dob','age','idNumber','gender','medicalCondition'].forEach(field => {
      const label = field === 'dob' ? 'DOB' : field.charAt(0).toUpperCase() + field.slice(1);
      doc.text(`${label}: ${patientInfo[field]}`, 10, y); y += 5;
    }); y += 4;

    doc.setFontSize(12);
    doc.text('Medicines:', 10, y); y += 6;
    doc.setFontSize(10);
    Object.entries(selectedMedicines).forEach(([med,qty], idx) => {
      if (template === 'grocery') {
        doc.text(med, 10, y);
        doc.text(qty.toString(), 70, y, { align: 'right' });
      } else {
        doc.text(`${idx+1}. ${med} x${qty}`, 10, y);
      }
      y += 5;
    });

    if (prescriptionNotes) {
      y += 4;
      doc.setFontSize(12);
      doc.text('Notes:', 10, y); y += 6;
      doc.setFontSize(10);
      const lines = doc.splitTextToSize(prescriptionNotes, template === 'grocery' ? 60 : 70);
      doc.text(lines, 10, y);
    }

    if (template === 'professional') {
      y += 8;
      doc.setFontSize(8);
      doc.text('Thank you for choosing our clinic.', 10, y);
    }

    doc.save(`${patientInfo.name.replace(/\s+/g,'_')}_${template}.pdf`);
  };

  return (
      <div className="min-h-screen bg-[F4F8FF] p-6">
        <div className="flex space-x-4 mb-4">
          <label className="font-semibold">Template:</label>
          <select value={template} onChange={e => setTemplate(e.target.value)} className="px-2 py-1 border rounded">
            {Object.entries(TEMPLATES).map(([key,label]) => (
                <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Medicine List */}
          <section className={`bg-white rounded-lg shadow-lg p-6 flex flex-col transition-opacity animate-fade-in-up ${isLoaded?'opacity-100':'opacity-0'}`}>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold transition-colors hover:text-blue-600">Medicine List</h2>
              <input
                  type="text"
                  placeholder="Search medicines..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="px-3 py-2 border rounded-lg focus:ring transition duration-200 ease-in-out focus:scale-105"
              />
            </div>
            <div className="overflow-y-auto" style={{ maxHeight: '475px' }}>
              {filteredMedicines.map((med, idx) => (
                  <div key={med} className="flex justify-between items-center p-2 bg-gray-50 rounded hover:bg-gray-100 transition-transform transform hover:scale-102 animate-slide-in-left" style={{ animationDelay: `${idx*50}ms` }}>
                    <span className="transition-colors hover:text-blue-600">{idx+1}. {med}</span>
                    <select
                        value={selectedMedicines[med]||0}
                        onChange={e => handleQuantityChange(med, e)}
                        className="px-2 py-1 border rounded transition duration-150 ease-in-out focus:scale-105"
                    >{Array.from({ length: 11 }, (_, i) => <option key={i} value={i}>{i}</option>)}</select>
                  </div>
              ))}
              {filteredMedicines.length===0 && <p className="text-gray-500">No medicines found.</p>}
            </div>
          </section>

          {/* Patient Info & Prescription */}
          <section className="space-y-6">
            <div className="bg-white rounded-lg shadow-lg p-6 transition-shadow hover:shadow-2xl animate-fade-in-up" style={{ animationDelay:'200ms' }}>
              <h2 className="text-xl font-semibold mb-4 transition-colors hover:text-purple-600">Patient Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: 'name', label: 'Name', type: 'text', placeholder: 'Enter patient name...' },
                  { key: 'dob', label: 'Date of Birth', type: 'date' },
                  { key: 'idNumber', label: 'ID Number', type: 'text', placeholder: 'Enter ID number...' },
                  { key: 'gender', label: 'Gender', type: 'select' },
                  { key: 'medicalCondition', label: 'Medical Condition', type: 'text', placeholder: 'Enter medical condition...' },
                  { key: 'age', label: 'Age', type: 'text', placeholder: 'Enter age...' }
                ].map((field, i) => (
                  <div key={field.key} className="flex flex-col transition-opacity hover:opacity-90 animate-slide-in-right" style={{ animationDelay:`${200+i*50}ms` }}>
                    <label className="mb-1">{field.label}</label>
                    {field.type === 'date' ? (
                      <input
                        type="date"
                        value={patientInfo.dob}
                        onChange={handlePatientChange('dob')}
                        className="px-3 py-2 border rounded transition duration-200 ease-in-out focus:scale-105 placeholder:opacity-50"
                      />
                    ) : field.type === 'select' ? (
                      <select
                        value={patientInfo.gender}
                        onChange={handlePatientChange('gender')}
                        className="px-3 py-2 border rounded transition duration-200 ease-in-out focus:scale-105"
                      >
                        <option value="">Select gender...</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    ) : (
                      <input
                        type="text"
                        value={patientInfo[field.key]}
                        onChange={handlePatientChange(field.key)}
                        placeholder={field.placeholder}
                        className="px-3 py-2 border rounded transition duration-200 ease-in-out focus:scale-105 placeholder:opacity-50"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
            {/* Add Medical Condition input (editable) */}
            {/* Add Age input (editable) */}
            <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col transition-transform transform hover:-translate-y-1 animate-fade-in-up" style={{ animationDelay:'600ms' }}>
              <h2 className="text-xl font-semibold mb-4">Prescription</h2>
              <div className="flex-1 overflow-auto space-y-2 mb-4 max-h-40">
                {Object.entries(selectedMedicines).filter(([_,q])=>q>0).map(([m,q],i)=>(
                  <div key={m} className="flex justify-between p-2 bg-gray-50 rounded transition-colors hover:bg-blue-50 animate-slide-in-left" style={{ animationDelay:`${600+i*50}ms` }}>
                    <span>{i+1}. {m}</span><span className="font-medium">x{q}</span>
                  </div>
                ))}
              </div>
              <textarea value={prescriptionNotes} onChange={e=>setPrescriptionNotes(e.target.value)} rows={3} placeholder="Add notes..." className="px-3 py-2 border rounded mb-4 transition-shadow focus:shadow-inner animate-slide-in-right" style={{ animationDelay:'800ms' }}/>
              <button onClick={handleExport} className="self-end px-4 py-2 bg-blue-600 text-white rounded transition-transform transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-300 animate-float" style={{ animationDelay:'1s' }}>
                Download PDF
              </button>
            </div>
          </section>
        </div>

        <style jsx>{`
        @keyframes fade-in-up { from { opacity:0; transform:translateY(20px);} to {opacity:1;transform:translateY(0);} }
        .animate-fade-in-up { animation: fade-in-up 0.6s ease-out forwards; opacity:0; }
        @keyframes slide-in-left { from { opacity:0; transform:translateX(-20px);} to { opacity:1; transform:translateX(0);} }
        .animate-slide-in-left { animation: slide-in-left 0.5s ease-out forwards; opacity:0; }
        @keyframes slide-in-right { from { opacity:0; transform:translateX(20px);} to { opacity:1; transform:translateX(0);} }
        .animate-slide-in-right { animation: slide-in-right 0.5s ease-out forwards; opacity:0; }
        @keyframes float { 0%,100%{transform:translateY(0);}50%{transform:translateY(-5px);} }
        .animate-float { animation: float 3s ease-in-out infinite; }
      `}</style>
      </div>
  );
};

export default MedicinePage;