import React, { useState } from 'react';
import { FileText, User, Phone, Award, Shield, Upload, CheckCircle } from 'lucide-react';

export const ApplicantForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    address: '',
    stateOfOrigin: '',
    lga: '',
    nin: '',
    jambScore: '',
    preferredCourse: '',
    previousSchool: '',
    qualification: '',
    emergencyContact: '',
    emergencyPhone: ''
  });

  const [documents, setDocuments] = useState({
    birthCertificate: null,
    waecResult: null,
    jambResult: null,
    passportPhoto: null,
    medicalReport: null
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target;
    if (files && files[0]) {
      setDocuments(prev => ({ ...prev, [name]: files[0] }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData, documents);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white p-8 lg:p-12 rounded-[40px] border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32 opacity-50"></div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-police-blue text-white text-[9px] font-black uppercase tracking-[0.3em] rounded-full mb-4">
            <FileText className="w-3 h-3 text-police-gold" /> Admission Application
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-black text-police-blue mb-4 tracking-tighter">13th Regular Course Application</h1>
          <p className="text-slate-500 max-w-xl text-lg font-medium leading-relaxed">Apply for admission into the prestigious Nigeria Police Academy. Fill out all required information carefully.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Personal Information */}
        <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
          <h3 className="font-bold text-xl text-police-blue mb-8 flex items-center">
            <User className="w-6 h-6 mr-3" />
            Personal Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">First Name *</label>
              <input
                type="text"
                name="firstName"
                required
                value={formData.firstName}
                onChange={handleInputChange}
                className="w-full pl-4 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all"
                placeholder="Enter your first name"
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Last Name *</label>
              <input
                type="text"
                name="lastName"
                required
                value={formData.lastName}
                onChange={handleInputChange}
                className="w-full pl-4 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all"
                placeholder="Enter your last name"
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Email Address *</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                className="w-full pl-4 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all"
                placeholder="your.email@example.com"
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Phone Number *</label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full pl-4 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all"
                placeholder="08012345678"
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Date of Birth *</label>
              <input
                type="date"
                name="dateOfBirth"
                required
                value={formData.dateOfBirth}
                onChange={handleInputChange}
                className="w-full pl-4 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all"
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">State of Origin *</label>
              <select
                name="stateOfOrigin"
                required
                value={formData.stateOfOrigin}
                onChange={handleInputChange}
                className="w-full pl-4 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all"
              >
                <option value="">Select State</option>
                <option value="Abia">Abia</option>
                <option value="Adamawa">Adamawa</option>
                <option value="Akwa Ibom">Akwa Ibom</option>
                <option value="Anambra">Anambra</option>
                <option value="Bauchi">Bauchi</option>
                <option value="Bayelsa">Bayelsa</option>
                <option value="Benue">Benue</option>
                <option value="Borno">Borno</option>
                <option value="Cross River">Cross River</option>
                <option value="Delta">Delta</option>
                <option value="Ebonyi">Ebonyi</option>
                <option value="Edo">Edo</option>
                <option value="Ekiti">Ekiti</option>
                <option value="Enugu">Enugu</option>
                <option value="FCT">Federal Capital Territory</option>
                <option value="Gombe">Gombe</option>
                <option value="Imo">Imo</option>
                <option value="Jigawa">Jigawa</option>
                <option value="Kaduna">Kaduna</option>
                <option value="Kano">Kano</option>
                <option value="Katsina">Katsina</option>
                <option value="Kebbi">Kebbi</option>
                <option value="Kogi">Kogi</option>
                <option value="Kwara">Kwara</option>
                <option value="Lagos">Lagos</option>
                <option value="Nasarawa">Nasarawa</option>
                <option value="Niger">Niger</option>
                <option value="Ogun">Ogun</option>
                <option value="Ondo">Ondo</option>
                <option value="Osun">Osun</option>
                <option value="Oyo">Oyo</option>
                <option value="Plateau">Plateau</option>
                <option value="Rivers">Rivers</option>
                <option value="Sokoto">Sokoto</option>
                <option value="Taraba">Taraba</option>
                <option value="Yobe">Yobe</option>
                <option value="Zamfara">Zamfara</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">LGA *</label>
              <input
                type="text"
                name="lga"
                required
                value={formData.lga}
                onChange={handleInputChange}
                className="w-full pl-4 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all"
                placeholder="Local Government Area"
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">NIN *</label>
              <input
                type="text"
                name="nin"
                required
                value={formData.nin}
                onChange={handleInputChange}
                className="w-full pl-4 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all"
                placeholder="National Identification Number"
              />
            </div>
          </div>
          <div className="mt-6">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Residential Address *</label>
            <textarea
              name="address"
              required
              value={formData.address}
              onChange={handleInputChange}
              rows={3}
              className="w-full pl-4 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all"
              placeholder="Enter your complete residential address"
            />
          </div>
        </div>

        {/* Academic Information */}
        <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
          <h3 className="font-bold text-xl text-police-blue mb-8 flex items-center">
            <Award className="w-6 h-6 mr-3" />
            Academic Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">JAMB Score *</label>
              <input
                type="number"
                name="jambScore"
                required
                min="0"
                max="400"
                value={formData.jambScore}
                onChange={handleInputChange}
                className="w-full pl-4 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all"
                placeholder="Enter JAMB score"
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Preferred Course *</label>
              <select
                name="preferredCourse"
                required
                value={formData.preferredCourse}
                onChange={handleInputChange}
                className="w-full pl-4 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all"
              >
                <option value="">Select Course</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Law">Law</option>
                <option value="Police Professional Studies">Police Professional Studies</option>
                <option value="Criminology">Criminology</option>
                <option value="Forensic Science">Forensic Science</option>
                <option value="International Relations">International Relations</option>
                <option value="Psychology">Psychology</option>
                <option value="Sociology">Sociology</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Previous School *</label>
              <input
                type="text"
                name="previousSchool"
                required
                value={formData.previousSchool}
                onChange={handleInputChange}
                className="w-full pl-4 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all"
                placeholder="Name of your secondary school"
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Qualification *</label>
              <select
                name="qualification"
                required
                value={formData.qualification}
                onChange={handleInputChange}
                className="w-full pl-4 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all"
              >
                <option value="">Select Qualification</option>
                <option value="WAEC">WAEC</option>
                <option value="NECO">NECO</option>
                <option value="GCE">GCE</option>
                <option value="NABTEB">NABTEB</option>
              </select>
            </div>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
          <h3 className="font-bold text-xl text-police-blue mb-8 flex items-center">
            <Phone className="w-6 h-6 mr-3" />
            Emergency Contact
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Emergency Contact Name *</label>
              <input
                type="text"
                name="emergencyContact"
                required
                value={formData.emergencyContact}
                onChange={handleInputChange}
                className="w-full pl-4 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all"
                placeholder="Full name of emergency contact"
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Emergency Contact Phone *</label>
              <input
                type="tel"
                name="emergencyPhone"
                required
                value={formData.emergencyPhone}
                onChange={handleInputChange}
                className="w-full pl-4 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-police-blue transition-all"
                placeholder="08012345678"
              />
            </div>
          </div>
        </div>

        {/* Document Upload */}
        <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
          <h3 className="font-bold text-xl text-police-blue mb-8 flex items-center">
            <Upload className="w-6 h-6 mr-3" />
            Required Documents
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { key: 'birthCertificate', label: 'Birth Certificate *', accept: '.pdf,.jpg,.png' },
              { key: 'waecResult', label: 'WAEC/NECO Result *', accept: '.pdf,.jpg,.png' },
              { key: 'jambResult', label: 'JAMB Result *', accept: '.pdf,.jpg,.png' },
              { key: 'passportPhoto', label: 'Passport Photograph *', accept: '.jpg,.png' },
              { key: 'medicalReport', label: 'Medical Report *', accept: '.pdf,.jpg,.png' }
            ].map((doc) => (
              <div key={doc.key}>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">{doc.label}</label>
                <div className="relative">
                  <input
                    type="file"
                    name={doc.key}
                    accept={doc.accept}
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="flex items-center gap-3 p-4 bg-slate-50 border border-slate-100 rounded-2xl hover:bg-slate-100 transition-all cursor-pointer">
                    <Upload className="w-5 h-5 text-slate-400" />
                    <span className="text-slate-600">
                      {documents[doc.key as keyof typeof documents] ? (documents[doc.key as keyof typeof documents] as unknown as File).name : 'Choose file...'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <div className="bg-police-blue p-8 rounded-[40px] shadow-2xl text-white text-center">
          <Shield className="w-12 h-12 text-police-gold mx-auto mb-6" />
          <h4 className="text-xl font-bold mb-4">Ready to Submit Your Application?</h4>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            By submitting this application, you confirm that all information provided is accurate and complete.
            You will receive a confirmation email with your application tracking number.
          </p>
          <button
            type="submit"
            className="px-12 py-4 bg-white text-police-blue font-black text-[12px] uppercase tracking-widest rounded-2xl hover:bg-police-gold transition-colors flex items-center gap-3 mx-auto"
          >
            <CheckCircle className="w-5 h-5" />
            Submit Application
          </button>
        </div>
      </form>
    </div>
  );
};