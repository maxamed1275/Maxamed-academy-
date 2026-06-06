import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { Course } from '../types';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { fullName: string; email: string; phone: string; course: string }) => void;
  courses: Course[];
  preselectedCourse: string;
  isLightMode?: boolean;
  language?: 'so' | 'en';
}

export default function RegistrationModal({
  isOpen,
  onClose,
  onSubmit,
  courses,
  preselectedCourse,
  isLightMode = false,
  language = 'so',
}: RegistrationModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState('');
  const [error, setError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState<{ fullName: string; email: string; phone: string; course: string } | null>(null);

  // Sync preselected course
  useEffect(() => {
    if (preselectedCourse) {
      setCourse(preselectedCourse);
    } else {
      setCourse('');
    }
  }, [preselectedCourse, isOpen]);

  // Reset success state on modal open
  useEffect(() => {
    if (isOpen) {
      setIsSuccess(false);
      setSubmittedInfo(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim()) {
      setError(language === 'en' ? 'Please enter your full name.' : 'Fadlan qor magacaaga oo buuxa.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError(language === 'en' ? 'Please enter a valid email address.' : 'Fadlan qor email sax ah.');
      return;
    }
    if (!phone.trim()) {
      setError(language === 'en' ? 'Please enter your phone number.' : 'Fadlan geli nambarkaaga taleefanka.');
      return;
    }
    if (!course) {
      setError(language === 'en' ? 'Please select your desired course.' : 'Fadlan dooro koorsada aad rabto.');
      return;
    }

    const info = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      course,
    };

    onSubmit(info);
    setSubmittedInfo(info);
    setIsSuccess(true);

    // Reset input fields
    setFullName('');
    setEmail('');
    setPhone('');
  };

  // Generate WhatsApp message parameters
  const getWhatsAppUrl = () => {
    if (!submittedInfo) return '#';
    const text = language === 'en'
      ? `Hello Mohamed Ali Academy! I am a student who wants to confirm my enrollment:\n\n👤 Name: ${submittedInfo.fullName}\n📧 Email: ${submittedInfo.email}\n📞 Phone: ${submittedInfo.phone}\n📚 Course/Grade: ${submittedInfo.course}\n📍 Location: Borama, Awdal, Somaliland (Xalane area)\n\nPlease guide me through the next steps on WhatsApp!`
      : `Asc Maxamed Cali Academy! Waxaan ahay arday raba in uu xaqiijiyo is-diiwaangelintiisa:\n\n👤 Magaca: ${submittedInfo.fullName}\n📧 Email: ${submittedInfo.email}\n📞 Teleefanka: ${submittedInfo.phone}\n📚 Koorsada/Fasalka: ${submittedInfo.course}\n📍 Goobta: Borama, Awdal, Somaliland (Xalane area)\n\nFadlan igala raac tallaabooyinka xiga ee WhatsApp-ka!`;
    return `https://wa.me/252634455563?text=${encodeURIComponent(text)}`;
  };

  // Standard Form Classes that are always selectable even if not explicitly defined in the courses list
  const standardFormClasses = [
    { id: 'form1', title: 'Form 1 (Dugsi Sare)', level: 'Form 1' },
    { id: 'form2', title: 'Form 2 (Dugsi Sare)', level: 'Form 2' },
    { id: 'form3', title: 'Form 3 (Dugsi Sare)', level: 'Form 3' },
    { id: 'form4', title: 'Form 4 (Dugsi Sare)', level: 'Form 4' },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        />

        {/* Modal body container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.3, type: 'spring', bounce: 0.15 }}
          className={`relative z-10 w-full max-w-md overflow-hidden rounded-3xl border p-6 shadow-2xl transition-all duration-300 sm:p-8 ${
            isLightMode 
              ? 'border-slate-200 bg-white shadow-slate-200/80 text-slate-900' 
              : 'border-slate-800 bg-slate-900 glow-amber text-slate-100'
          }`}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className={`absolute top-4 right-4 rounded-lg p-1.5 transition-colors ${
              isLightMode 
                ? 'text-slate-400 hover:bg-slate-100 hover:text-slate-900' 
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <Icons.X className="h-5 w-5" />
          </button>

          {!isSuccess ? (
            <>
              {/* Heading */}
              <div className="mb-6">
                <h2 className={`font-serif text-2xl font-black ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                  {language === 'en' ? 'Join the Academy' : 'Ku Biir Academiyaha'} <span className="text-amber-500">✦</span>
                </h2>
                <p className={`mt-1 text-xs ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
                  {language === 'en' 
                    ? 'Fill the form below to register today. High-quality education is ready for you!' 
                    : 'Buuxi foomka hoose si aad isu diiwaan geliso maanta. Waxbarasho heerkeedu sareeyo ayaa kuu diyaar ah!'}
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="flex items-center gap-2 rounded-xl bg-rose-500/10 p-3 text-xs text-rose-400 border border-rose-500/20">
                    <Icons.AlertTriangle className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Name */}
                <div>
                  <label className={`mb-1.5 block text-xs font-bold ${isLightMode ? 'text-slate-700' : 'text-slate-400'}`}>
                    {language === 'en' ? 'Full Name' : 'Magacaaga Buuxa (Full Name)'}
                  </label>
                  <div className="relative">
                    <Icons.User className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={language === 'en' ? 'Enter your name...' : 'Geli magacaaga...'}
                      className={`w-full rounded-xl border py-2.5 pr-4 pl-10 text-sm outline-none transition-all focus:border-amber-500 ${
                        isLightMode 
                          ? 'border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:bg-white' 
                          : 'border-slate-800 bg-slate-950/60 text-slate-200 placeholder-slate-600 focus:bg-slate-950'
                      }`}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className={`mb-1.5 block text-xs font-bold ${isLightMode ? 'text-slate-700' : 'text-slate-400'}`}>
                    {language === 'en' ? 'Email Address' : 'Email-kaaga (Email Address)'}
                  </label>
                  <div className="relative">
                    <Icons.Mail className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={`w-full rounded-xl border py-2.5 pr-4 pl-10 text-sm outline-none transition-all focus:border-amber-500 ${
                        isLightMode 
                          ? 'border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:bg-white' 
                          : 'border-slate-800 bg-slate-950/60 text-slate-200 placeholder-slate-600 focus:bg-slate-950'
                      }`}
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className={`mb-1.5 block text-xs font-bold ${isLightMode ? 'text-slate-700' : 'text-slate-400'}`}>
                    {language === 'en' ? 'Phone Number' : 'Taleefankaaga (Phone Number)'}
                  </label>
                  <div className="relative">
                    <Icons.Phone className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+252 63..."
                      className={`w-full rounded-xl border py-2.5 pr-4 pl-10 text-sm outline-none transition-all focus:border-amber-500 ${
                        isLightMode 
                          ? 'border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:bg-white' 
                          : 'border-slate-800 bg-slate-950/60 text-slate-200 placeholder-slate-600 focus:bg-slate-950'
                      }`}
                    />
                  </div>
                </div>

                {/* Course Select */}
                <div>
                  <label className={`mb-1.5 block text-xs font-bold ${isLightMode ? 'text-slate-700' : 'text-slate-400'}`}>
                    {language === 'en' ? 'Select Course or Grade Level' : 'Dooro Koorsada ama Fasalka (Select Course or Form Grade)'}
                  </label>
                  <div className="relative">
                    <Icons.BookOpen className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    <select
                      value={course}
                      onChange={(e) => setCourse(e.target.value)}
                      className={`w-full cursor-pointer appearance-none rounded-xl border py-2.5 pr-10 pl-10 text-sm outline-none transition-all focus:border-amber-500 ${
                        isLightMode 
                          ? 'border-slate-200 bg-slate-50 text-slate-900 focus:bg-white' 
                          : 'border-slate-800 bg-slate-950/60 text-slate-200 focus:bg-slate-950'
                      }`}
                    >
                      <option value="" className={isLightMode ? 'bg-white text-slate-400' : 'bg-slate-950 text-slate-500'}>
                        {language === 'en' ? '— Select course / grade —' : '— Dooro koorso / fasal —'}
                      </option>
                      
                      <optgroup label={language === 'en' ? 'High School Classes' : 'Fasallada Dugsiga Sare'} className="text-amber-500 font-bold bg-slate-900 text-xs">
                        {standardFormClasses.map((f) => (
                          <option key={f.id} value={f.title} className={isLightMode ? 'bg-white text-slate-900' : 'bg-slate-950 text-slate-200'}>
                            {f.title}
                          </option>
                        ))}
                      </optgroup>

                      <optgroup label={language === 'en' ? 'Technology & Languages' : 'Koorsooyinka Teknolojiyada & Luqadaha'} className="text-sky-500 font-bold bg-slate-900 text-xs">
                        {courses.filter(c => !c.level.startsWith('Form')).map((c) => (
                          <option key={c.id} value={c.title} className={isLightMode ? 'bg-white text-slate-900' : 'bg-slate-950 text-slate-200'}>
                            {c.title} ({c.level})
                          </option>
                        ))}
                      </optgroup>
                    </select>
                    <Icons.ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className={`flex-1 rounded-xl border py-2.5 text-sm font-semibold transition-all ${
                      isLightMode 
                        ? 'border-slate-200 bg-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900' 
                        : 'border-slate-800 bg-transparent text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    {language === 'en' ? 'Cancel' : 'Jooji'}
                  </button>
                  <button
                    type="submit"
                    className="flex-[2] rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/10 transition-all duration-200 hover:brightness-110 active:scale-95 cursor-pointer"
                  >
                    {language === 'en' ? 'Register Now ✦' : 'Isdiiwaangeli ✦'}
                  </button>
                </div>
              </form>
            </>
          ) : (
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-4"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500">
                <Icons.CheckCircle className="h-8 w-8 text-emerald-500" />
              </div>

              <h2 className={`font-serif text-2xl font-black ${isLightMode ? 'text-slate-950' : 'text-white'}`}>
                {language === 'en' ? 'Registration Successful! 🎉' : 'Is-diiwaangelintu Way Guuleysatay! 🎉'}
              </h2>
              
              <p className={`mt-3 text-xs leading-relaxed max-w-sm mx-auto ${isLightMode ? 'text-slate-700' : 'text-slate-400'}`}>
                {language === 'en'
                  ? 'Your information has been securely saved in the system. Please click the button below to send verification via WhatsApp to the admin.'
                  : 'Xogtaada si badbaado leh ayaa loogu keydiyay nidaamka. Fadlan u dir fariintaan xaqiijinta WhatsApp-ka maamulaha si lagugu daro fasallada si dhakhso ah.'}
              </p>

              {/* Receipt Visual Mockup */}
              {submittedInfo && (
                <div className={`my-5 rounded-2xl border text-left p-4 text-xs space-y-2.5 ${
                  isLightMode ? 'border-slate-200 bg-slate-50 text-slate-800' : 'border-slate-850 bg-slate-950/80 text-slate-200'
                }`}>
                  <div className="flex items-center justify-between border-b pb-1.5 border-slate-200/10">
                    <span className="font-extrabold text-[10px] tracking-wider uppercase text-amber-500">
                      {language === 'en' ? 'ENROLLMENT APPLICATION' : 'CODSI DEEQAHA'}
                    </span>
                    <span className="text-[10px] text-slate-500">{new Date().toLocaleDateString(language === 'en' ? 'en-US' : 'so')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">{language === 'en' ? 'Name:' : 'Magaca:'}</span>
                    <span className="font-bold">{submittedInfo.fullName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">{language === 'en' ? 'Class/Course:' : 'Fasalka/Koorsada:'}</span>
                    <span className="font-bold text-amber-500">{submittedInfo.course}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">{language === 'en' ? 'Phone:' : 'Teleefanka:'}</span>
                    <span className="font-mono font-bold">{submittedInfo.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">{language === 'en' ? 'Official Location:' : 'Goobta rasmiga ah:'}</span>
                    <span className="text-right font-medium text-slate-500">{language === 'en' ? 'Borama, Awdal, Somaliland' : 'Xalane, Borama, Awdal'}</span>
                  </div>
                </div>
              )}

              {/* ACTION LINKS */}
              <div className="flex flex-col gap-3 pt-3">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 py-3 text-sm font-bold text-white shadow-xl shadow-emerald-500/10 transition-all duration-200 hover:brightness-110 active:scale-95 cursor-pointer decoration-none"
                >
                  <Icons.MessageSquareQuote className="h-4.5 w-4.5 fill-white" />
                  {language === 'en' ? 'Send WhatsApp to Admin' : 'U Dir WhatsApp-ka Maamulaha'}
                </a>

                <button
                  onClick={onClose}
                  className={`w-full rounded-xl border py-2.5 text-xs font-semibold transition-all ${
                    isLightMode 
                      ? 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200' 
                      : 'border-slate-850 bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  {language === 'en' ? 'Excellent, thank you!' : 'Macaan, waad ku mahadsantahay'}
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
