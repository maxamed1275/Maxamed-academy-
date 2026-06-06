import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { Registration, Course, AssignmentSubmission } from '../types';

interface AdminPanelProps {
  registrations: Registration[];
  onDelete: (id: string) => void;
  onClearAll: () => void;
  isLightMode?: boolean;

  // New Course persistence props
  courses: Course[];
  onAddCourse: (course: Course) => void;
  onDeleteCourse: (id: string) => void;

  // Assignment submissions
  submissions: AssignmentSubmission[];
  onClearSubmissions?: () => void;
}

export default function AdminPanel({
  registrations,
  onDelete,
  onClearAll,
  isLightMode = false,
  courses,
  onAddCourse,
  onDeleteCourse,
  submissions = [],
  onClearSubmissions,
}: AdminPanelProps) {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<'students' | 'courses' | 'assignments'>('students');

  // Search & Filter (Students Tab)
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCourse, setFilterCourse] = useState('');

  // Course Creator States
  const [newCourseTitle, setNewCourseTitle] = useState('');
  const [newCourseLevel, setNewCourseLevel] = useState<'Bilowga' | 'Dhexdhexaad' | 'Horumarsan' | 'Dhammaan Heerarka' | 'Form 1' | 'Form 2' | 'Form 3' | 'Form 4'>('Bilowga');
  const [newCourseDesc, setNewCourseDesc] = useState('');
  const [newCourseDuration, setNewCourseDuration] = useState('8 Asbuuc');
  const [newCourseLessons, setNewCourseLessons] = useState(24);
  const [newCourseIcon, setNewCourseIcon] = useState('BookOpen');

  // Video attachment attributes
  const [videoLink, setVideoLink] = useState('');
  const [isVideoUploading, setIsVideoUploading] = useState(false);
  const [uploadedVideoName, setUploadedVideoName] = useState('');
  const [uploadedVideoSize, setUploadedVideoSize] = useState('');

  // PDF attachment attributes
  const [pdfLink, setPdfLink] = useState('');
  const [isPdfUploading, setIsPdfUploading] = useState(false);
  const [uploadedPdfName, setUploadedPdfName] = useState('');
  const [uploadedPdfSize, setUploadedPdfSize] = useState('');

  // Assignment sheet attributes
  const [assignmentText, setAssignmentText] = useState('');

  // Extract unique courses registered
  const uniqueCourses = Array.from(new Set(registrations.map(r => r.course)));

  // Filter registrations
  const filteredRegs = registrations.filter(r => {
    const matchesSearch = r.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          r.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          r.phone.includes(searchQuery);
    const matchesCourse = filterCourse ? r.course === filterCourse : true;
    return matchesSearch && matchesCourse;
  });

  // Handle Simulated Video Upload
  const handleSimulateVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsVideoUploading(true);
    setUploadedVideoName(file.name);
    // Format size
    const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
    setUploadedVideoSize(`${sizeMB} MB`);

    // Simulate completion
    setTimeout(() => {
      setIsVideoUploading(false);
      setVideoLink(`https://media.w3schools.com/2020/04/vienna.mp4`); // Default real MP4 fallback for preview
    }, 1200);
  };

  // Handle Simulated PDF Upload
  const handleSimulatePdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsPdfUploading(true);
    setUploadedPdfName(file.name);
    // Format size
    const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
    setUploadedPdfSize(`${sizeMB} MB`);

    // Simulate completion
    setTimeout(() => {
      setIsPdfUploading(false);
      setPdfLink(`https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf`); // Default sample template
    }, 1200);
  };

  // Handle Submitting Course Form
  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newCourseTitle.trim()) {
      alert('Fadlan qor magaca koorsada/fasalka.');
      return;
    }
    if (!newCourseDesc.trim()) {
      alert('Fadlan ku dar sharraxaad koorsada.');
      return;
    }

    const createdCourse: Course = {
      id: 'course_' + Math.random().toString(36).substr(2, 9),
      title: newCourseTitle.trim(),
      level: newCourseLevel,
      description: newCourseDesc.trim(),
      duration: newCourseDuration,
      students: 0,
      rating: 5.0,
      icon: newCourseIcon,
      modulesCount: Math.ceil(newCourseLessons / 4),
      lessonsCount: newCourseLessons,
      progressPercent: 100,
      videoUrl: videoLink || undefined,
      pdfUrl: pdfLink || undefined,
      pdfName: uploadedPdfName || (pdfLink ? 'la_so_galiyay_document.pdf' : undefined),
      assignmentText: assignmentText.trim() || undefined,
    };

    onAddCourse(createdCourse);

    // Reset Form
    setNewCourseTitle('');
    setNewCourseLevel('Bilowga');
    setNewCourseDesc('');
    setNewCourseDuration('8 Asbuuc');
    setNewCourseLessons(24);
    setNewCourseIcon('BookOpen');
    setVideoLink('');
    setUploadedVideoName('');
    setUploadedVideoSize('');
    setPdfLink('');
    setUploadedPdfName('');
    setUploadedPdfSize('');
    setAssignmentText('');

    alert('Koorsada si guul leh ayaa loo soo kiciyey! Ardaydu hadda way dooran karaan.');
  };

  return (
    <div className={`rounded-3xl border p-6 backdrop-blur-xl shadow-xl transition-all duration-300 ${
      isLightMode 
        ? 'border-slate-200 bg-white shadow-slate-100/50 text-slate-950' 
        : 'border-slate-800 bg-slate-900/60 text-slate-100'
    }`}>
      {/* Admin Title Banner */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b pb-6 border-slate-200/10">
        <div>
          <h3 className={`flex items-center gap-2 font-serif text-xl font-black ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
            <Icons.Layers className="h-5.5 w-5.5 text-amber-500" />
            Maamulka Sare & Diiwaanka
          </h3>
          <p className={`text-xs ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
            Goobta maamulista koorsooyinka, aqbalidda fasallada Dugsiga Sare, iyo xaqiijinta casharrada iyo assignment-yada.
          </p>
        </div>

        {/* Dynamic quick stats info */}
        <div className="flex gap-2 text-[11px] font-bold">
          <div className="rounded-lg bg-amber-500/10 px-2.5 py-1 text-amber-500 border border-amber-500/10">
            {courses.length} Koorso / Fasal
          </div>
          <div className="rounded-lg bg-sky-500/10 px-2.5 py-1 text-sky-500 border border-sky-500/10">
            {registrations.length} Arday
          </div>
        </div>
      </div>

      {/* Admin Navigation Tab Buttons */}
      <div className="flex border-b border-slate-200/10 mb-6 mt-4 gap-1 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab('students')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'students'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/10'
              : (isLightMode ? 'text-slate-600 hover:bg-slate-100' : 'text-slate-400 hover:bg-white/5')
          }`}
        >
          <Icons.Users className="h-4 w-4" />
          Ardayda Is-qortay ({registrations.length})
        </button>

        <button
          onClick={() => setActiveTab('courses')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'courses'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/10'
              : (isLightMode ? 'text-slate-600 hover:bg-slate-100' : 'text-slate-400 hover:bg-white/5')
          }`}
        >
          <Icons.PlusCircle className="h-4 w-4" />
          Mawduucyada & Soo-gelinta ({courses.length})
        </button>

        <button
          onClick={() => setActiveTab('assignments')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'assignments'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/10'
              : (isLightMode ? 'text-slate-600 hover:bg-slate-100' : 'text-slate-400 hover:bg-white/5')
          }`}
        >
          <Icons.FileText className="h-4 w-4" />
          Submissions ee Assignment ({submissions.length})
        </button>
      </div>

      <AnimatePresence mode="wait">
        {/* TAB 1: STUDENTS DIRECTORY */}
        {activeTab === 'students' && (
          <motion.div
            key="students"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="space-y-4"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-transparent pb-2">
              <span className={`text-xs font-bold leading-none ${isLightMode ? 'text-slate-800' : 'text-slate-300'}`}>
                Ardayda ku diiwaangashan barta:
              </span>
              {registrations.length > 0 && (
                <button
                  onClick={onClearAll}
                  className="flex items-center gap-1.5 self-start rounded-xl border border-rose-500/20 bg-rose-500/5 px-3 py-1.5 text-xs font-bold text-rose-500 transition hover:bg-rose-500/15 hover:border-rose-500/30 cursor-pointer"
                >
                  <Icons.Trash2 className="h-3.5 w-3.5" />
                  Nadiifi Dhamaan
                </button>
              )}
            </div>

            {registrations.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className={`mb-3 flex h-12 w-12 items-center justify-center rounded-full text-slate-500 border ${
                  isLightMode ? 'bg-slate-50 border-slate-200 text-slate-400' : 'bg-slate-950 border-slate-800 text-slate-500'
                }`}>
                  <Icons.UserMinus className="h-6 w-6" />
                </div>
                <p className={`text-sm ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>Ma jiro arday weli is-diiwaangeliyey.</p>
                <button 
                  onClick={() => alert('Fadlan iska diiwaangeli qaybta sare ee foomka si aad u tijaabiso!')}
                  className="mt-3 text-xs text-amber-500 font-bold hover:underline cursor-pointer"
                >
                  Rung foomka is-diiwaangelinta hoose ku saabsan
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Controls: Search and Filter */}
                <div className="flex flex-col gap-3 sm:flex-row">
                  {/* Search Input */}
                  <div className="relative flex-1">
                    <Icons.Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-450 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Ku raadi magac, email ama teleefon..."
                      className={`w-full rounded-xl border py-2.5 px-4 pl-10 text-xs outline-none focus:border-amber-500 ${
                        isLightMode
                          ? 'border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400'
                          : 'border-slate-800 bg-slate-950/60 text-slate-250 placeholder-slate-600'
                      }`}
                    />
                  </div>

                  {/* Course Filter Dropdown */}
                  <div className="relative min-w-[180px]">
                    <Icons.Filter className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <select
                      value={filterCourse}
                      onChange={(e) => setFilterCourse(e.target.value)}
                      className={`w-full cursor-pointer appearance-none rounded-xl border py-2.5 pr-8 pl-9 text-xs outline-none focus:border-amber-500 ${
                        isLightMode
                          ? 'border-slate-200 bg-slate-50 text-slate-800'
                          : 'border-slate-800 bg-slate-950/60 text-slate-200'
                      }`}
                    >
                      <option value="" className={isLightMode ? 'bg-white text-slate-600' : 'bg-slate-950'}>Dhammaan Koorsooyinka</option>
                      {uniqueCourses.map(c => (
                        <option key={c} value={c} className={isLightMode ? 'bg-white text-slate-850' : 'bg-slate-950'}>{c}</option>
                      ))}
                    </select>
                    <Icons.ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>

                {/* Table / Cards List */}
                <div className={`overflow-x-auto rounded-2xl border ${isLightMode ? 'border-slate-200 bg-slate-50/50' : 'border-slate-800 bg-slate-950/30'}`}>
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className={`border-b uppercase tracking-wider font-bold ${
                        isLightMode 
                          ? 'border-slate-200 bg-slate-100 text-slate-600' 
                          : 'border-slate-800 bg-slate-950/60 text-slate-400'
                      }`}>
                        <th className="p-4">Ardayga (Student)</th>
                        <th className="p-4">Fasalka/Koorsada (Course)</th>
                        <th className="p-4">Malaaga/WhatsApp-ka</th>
                        <th className="p-4">Is-diiwaangeliyey (Date)</th>
                        <th className="p-4 text-right">Tirtir</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y ${isLightMode ? 'divide-slate-200 text-slate-800' : 'divide-slate-800/60 text-slate-200'}`}>
                      {filteredRegs.map((reg) => (
                        <tr
                          key={reg.id}
                          className={`transition-colors ${isLightMode ? 'hover:bg-slate-100/40' : 'hover:bg-slate-900/30'}`}
                        >
                          {/* Name with initials badge */}
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold border ${
                                isLightMode 
                                  ? 'bg-amber-500/10 text-amber-600 border-amber-500/20' 
                                  : 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                              }`}>
                                {reg.fullName.slice(0, 2).toUpperCase()}
                              </div>
                              <div>
                                <div className={`font-bold ${isLightMode ? 'text-slate-900' : 'text-white'}`}>{reg.fullName}</div>
                                <div className="text-[10px] text-slate-550 italic">E-mail: {reg.email}</div>
                              </div>
                            </div>
                          </td>

                          {/* Course item */}
                          <td className="p-4">
                            <div className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold ${
                              isLightMode 
                                ? 'border-amber-500/20 bg-amber-50 text-amber-700' 
                                : 'border-slate-800 bg-slate-900/80 text-amber-400'
                            }`}>
                              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                              {reg.course}
                            </div>
                          </td>

                          {/* Contact card */}
                          <td className="p-4 select-all">
                            <div className="flex flex-col gap-1">
                              <span className={`inline-flex items-center gap-1 font-mono font-bold ${isLightMode ? 'text-slate-705' : 'text-slate-205'}`}>
                                <Icons.Phone className="h-3.5 w-3.5 text-emerald-500" />
                                {reg.phone}
                              </span>
                              <a 
                                href={`https://wa.me/${reg.phone.replace(/[^0-9]/g, '')}`} 
                                target="_blank" 
                                rel="noreferrer"
                                className="text-[10px] font-bold text-sky-500 hover:underline flex items-center gap-0.5"
                              >
                                <Icons.MessageCircle className="h-2.5 w-2.5 text-sky-500" />
                                Kala hadal WhatsApp-ka
                              </a>
                            </div>
                          </td>

                          {/* Registration Date */}
                          <td className={`p-4 ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
                            {new Date(reg.date).toLocaleDateString('so', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </td>

                          {/* Actions */}
                          <td className="p-4 text-right">
                            <button
                              onClick={() => onDelete(reg.id)}
                              className="rounded-lg p-2 text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                              title="Tirtir ardayga"
                            >
                              <Icons.Trash2 className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {filteredRegs.length === 0 && (
                        <tr>
                          <td colSpan={5} className="p-8 text-center text-xs text-slate-500">
                            Maba guuleysan inaad hesho arday buuxisa shuruudahan raadinta.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* TAB 2: COURSE CONTENT MANAGER (Upload / Create Courses) */}
        {activeTab === 'courses' && (
          <motion.div
            key="courses"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="grid gap-6 md:grid-cols-3"
          >
            {/* Left Col: Upload/Create course form */}
            <div className={`md:col-span-1 border p-5 rounded-2xl ${
              isLightMode ? 'border-slate-200 bg-slate-50/60' : 'border-slate-800 bg-slate-950/40'
            }`}>
              <h4 className={`font-serif text-sm font-black mb-4 flex items-center gap-1.5 ${
                isLightMode ? 'text-slate-900' : 'text-white'
              }`}>
                <Icons.UploadCloud className="h-4 w-4 text-amber-500" />
                Soo Gali Koorso / Fasal Cusub
              </h4>

              <form onSubmit={handleCreateCourse} className="space-y-4">
                {/* Title */}
                <div>
                  <label className="mb-1 block text-[10px] font-bold tracking-wider text-slate-500 uppercase">Magaca Koorsada / Fasalka</label>
                  <input
                    type="text"
                    required
                    value={newCourseTitle}
                    onChange={(e) => setNewCourseTitle(e.target.value)}
                    placeholder="Tusaale: Form 3 (Dugsi Sare)"
                    className={`w-full rounded-xl border py-2 px-3 text-xs outline-none focus:border-amber-500 ${
                      isLightMode 
                        ? 'border-slate-250 bg-white text-slate-900' 
                        : 'border-slate-800 bg-slate-900 text-slate-100'
                    }`}
                  />
                </div>

                {/* Level selection (supports school Grades dynamically as asked) */}
                <div>
                  <label className="mb-1 block text-[10px] font-bold tracking-wider text-slate-500 uppercase">Heerka Waxbarasho</label>
                  <select
                    value={newCourseLevel}
                    onChange={(e: any) => setNewCourseLevel(e.target.value)}
                    className={`w-full cursor-pointer rounded-xl border py-2 px-3 text-xs outline-none focus:border-amber-500 ${
                      isLightMode 
                        ? 'border-slate-250 bg-white text-slate-900' 
                        : 'border-slate-800 bg-slate-900 text-slate-100'
                    }`}
                  >
                    <option value="Bilowga">Bilowga (Beg-Level)</option>
                    <option value="Dhexdhexaad">Dhexdhexaad (Int-Level)</option>
                    <option value="Horumarsan">Horumarsan (Adv-Level)</option>
                    <option value="Dhammaan Heerarka">Dhammaan Heerarka</option>
                    <option value="Form 1">Secondary - Form 1</option>
                    <option value="Form 2">Secondary - Form 2</option>
                    <option value="Form 3">Secondary - Form 3</option>
                    <option value="Form 4">Secondary - Form 4</option>
                  </select>
                </div>

                {/* Duration */}
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="mb-1 block text-[10px] font-bold tracking-wider text-slate-500 uppercase">Casharrada</label>
                    <input
                      type="number"
                      value={newCourseLessons}
                      onChange={(e) => setNewCourseLessons(Number(e.target.value))}
                      className={`w-full rounded-xl border py-2 px-3 text-xs outline-none focus:border-amber-500 ${
                        isLightMode 
                          ? 'border-slate-250 bg-white text-slate-900' 
                          : 'border-slate-800 bg-slate-900 text-slate-100'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[10px] font-bold tracking-wider text-slate-500 uppercase">Muddada</label>
                    <input
                      type="text"
                      value={newCourseDuration}
                      onChange={(e) => setNewCourseDuration(e.target.value)}
                      placeholder="e.g. 12 Asbuuc"
                      className={`w-full rounded-xl border py-2 px-3 text-xs outline-none focus:border-amber-500 ${
                        isLightMode 
                          ? 'border-slate-250 bg-white text-slate-900' 
                          : 'border-slate-800 bg-slate-900 text-slate-100'
                      }`}
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="mb-1 block text-[10px] font-bold tracking-wider text-slate-500 uppercase">Sharaxaad Kooban</label>
                  <textarea
                    required
                    value={newCourseDesc}
                    onChange={(e) => setNewCourseDesc(e.target.value)}
                    placeholder="Qor sharaxaad kooban oo koorsada dhiiri galisa..."
                    rows={2}
                    className={`w-full rounded-xl border py-2 px-3 text-xs outline-none focus:border-amber-500 ${
                      isLightMode 
                        ? 'border-slate-250 bg-white text-slate-900' 
                        : 'border-slate-800 bg-slate-900 text-slate-100'
                    }`}
                  />
                </div>

                {/* VIDEO UPLOADER INTEGRATION */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-[10px] font-bold tracking-wider text-slate-500 uppercase">Muqaalka casharka (Video Lesson)</label>
                    <span className="text-[9px] text-amber-500 font-extrabold">MP4 / Youtube / File</span>
                  </div>
                  
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={videoLink}
                      onChange={(e) => setVideoLink(e.target.value)}
                      placeholder="Geli link-ga fiidiyaha ama barnaamijka..."
                      className={`w-full rounded-xl border py-2 px-3 text-[11px] outline-none ${
                        isLightMode 
                          ? 'border-slate-250 bg-white text-slate-900' 
                          : 'border-slate-800 bg-slate-900 text-slate-100'
                      }`}
                    />

                    {/* Integrated Simulated File Dropzone as mandated */}
                    <div className="relative border border-dashed border-slate-500/30 rounded-xl p-3 text-center hover:bg-amber-500/5 transition cursor-pointer">
                      <input 
                        type="file" 
                        accept="video/*" 
                        className="absolute inset-0 opacity-0 cursor-pointer" 
                        onChange={handleSimulateVideoUpload}
                      />
                      <div className="flex flex-col items-center justify-center gap-1.5">
                        <Icons.Video className="h-5 w-5 text-amber-500" />
                        <span className="text-[10px] font-bold text-slate-400">
                          {uploadedVideoName ? `${uploadedVideoName} (${uploadedVideoSize})` : 'Soo jiid video ama guji si aad u dooratid'}
                        </span>
                      </div>
                      
                      {isVideoUploading && (
                        <div className="absolute inset-0 bg-slate-950/80 rounded-xl flex flex-col items-center justify-center gap-1.5 p-3">
                          <Icons.Loader className="h-4 w-4 animate-spin text-amber-500" />
                          <span className="text-[9px] text-amber-500 font-bold">Soo galinta video-ga...</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* PDF SYLLABUS UPLOADER INTEGRATION */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-[10px] font-bold tracking-wider text-slate-500 uppercase">Casharka PDF (Syllabus/Book)</label>
                    <span className="text-[9px] text-sky-500 font-extrabold">Document PDF</span>
                  </div>

                  <div className="space-y-2">
                    <input
                      type="text"
                      value={pdfLink}
                      onChange={(e) => setPdfLink(e.target.value)}
                      placeholder="Geli link-ga buugga ama PDF-ka..."
                      className={`w-full rounded-xl border py-2 px-3 text-[11px] outline-none ${
                        isLightMode 
                          ? 'border-slate-250 bg-white text-slate-900' 
                          : 'border-slate-800 bg-slate-900 text-slate-100'
                      }`}
                    />

                    <div className="relative border border-dashed border-slate-500/30 rounded-xl p-3 text-center hover:bg-sky-500/5 transition cursor-pointer">
                      <input 
                        type="file" 
                        accept="application/pdf" 
                        className="absolute inset-0 opacity-0 cursor-pointer" 
                        onChange={handleSimulatePdfUpload}
                      />
                      <div className="flex flex-col items-center justify-center gap-1.5">
                        <Icons.FileText className="h-5 w-5 text-sky-500" />
                        <span className="text-[10px] font-bold text-slate-400">
                          {uploadedPdfName ? `${uploadedPdfName} (${uploadedPdfSize})` : 'Soo jiid PDF ama guji si aad u dooratid'}
                        </span>
                      </div>

                      {isPdfUploading && (
                        <div className="absolute inset-0 bg-slate-950/80 rounded-xl flex flex-col items-center justify-center gap-1.5 p-3">
                          <Icons.Loader className="h-4 w-4 animate-spin text-sky-500" />
                          <span className="text-[9px] text-sky-500 font-bold">Soo galinta PDF-ka...</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* ASSIGNMENT ATTACHMENT AREA */}
                <div>
                  <label className="mb-1 block text-[10px] font-bold tracking-wider text-slate-500 uppercase">U Diyaarinta Assignment (Questions)</label>
                  <textarea
                    value={assignmentText}
                    onChange={(e) => setAssignmentText(e.target.value)}
                    placeholder="Qor su'aalaha ama dallabka shaqo ee ardaygu soo gudbinaayo dhowaan..."
                    rows={2}
                    className={`w-full rounded-xl border py-2 px-3 text-xs outline-none focus:border-amber-500 ${
                      isLightMode 
                        ? 'border-slate-250 bg-white text-slate-900' 
                        : 'border-slate-800 bg-slate-900 text-slate-100'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 py-2.5 text-xs font-black text-slate-950 shadow-md transition hover:brightness-115 cursor-pointer"
                >
                  Xaqiiji & Keydi Koorsada ✦
                </button>
              </form>
            </div>

            {/* Right Col: Course listing & management */}
            <div className="md:col-span-2 space-y-4">
              <span className={`text-xs font-bold block ${isLightMode ? 'text-slate-800' : 'text-slate-300'}`}>
                Dhamaan Koorsooyinka hadda furan ({courses.length}):
              </span>

              <div className="grid gap-3 sm:grid-cols-2">
                {courses.map((course) => {
                  const Icon = (Icons as any)[course.icon] || Icons.BookOpen;
                  return (
                    <div 
                      key={course.id}
                      className={`relative flex flex-col justify-between border p-4.5 rounded-2xl p-4 transition-all ${
                        isLightMode 
                          ? 'border-slate-205 bg-slate-50/50 text-slate-900' 
                          : 'border-slate-800 bg-slate-900/30 text-slate-105'
                      }`}
                    >
                      <button
                        onClick={() => {
                          if (window.confirm(`Ma hubtaa inaad rabto inaad tirtirto koorsada "${course.title}"?`)) {
                            onDeleteCourse(course.id);
                          }
                        }}
                        className="absolute top-3 right-3 text-rose-500 hover:bg-rose-500/10 p-1.5 rounded-lg transition-transform"
                        title="Tirtir koorsadaan"
                      >
                        <Icons.Trash2 className="h-3.5 w-3.5" />
                      </button>

                      <div>
                        {/* Course metadata display with badge info */}
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/10">
                            <Icon className="h-4.5 w-4.5" />
                          </div>
                          <div>
                            <h5 className="text-xs font-black">{course.title}</h5>
                            <span className="text-[10px] font-bold text-amber-500">{course.level}</span>
                          </div>
                        </div>

                        <p className={`text-[11px] leading-relaxed line-clamp-2 ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
                          {course.description}
                        </p>

                        {/* Attachments feedback tags */}
                        <div className="flex flex-wrap gap-1.5 mt-3 pt-2.5 border-t border-slate-200/5">
                          {course.videoUrl ? (
                            <span className="inline-flex items-center gap-1 rounded bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 text-[9px] font-bold text-emerald-500">
                              <Icons.Video className="h-2.5 w-2.5" /> Video Lesson
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded bg-slate-500/10 px-1.5 py-0.5 text-[9px] font-medium text-slate-400">Dim Video</span>
                          )}

                          {course.pdfUrl ? (
                            <span className="inline-flex items-center gap-1 rounded bg-sky-500/10 border border-sky-500/20 px-1.5 py-0.5 text-[9px] font-bold text-sky-500" title={course.pdfName}>
                              <Icons.FileText className="h-2.5 w-2.5" /> PDF Book
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded bg-slate-500/10 px-1.5 py-0.5 text-[9px] font-medium text-slate-400">Dim PDF</span>
                          )}

                          {course.assignmentText ? (
                            <span className="inline-flex items-center gap-1 rounded bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 text-[9px] font-bold text-amber-500">
                              <Icons.ListTodo className="h-2.5 w-2.5" /> Has Assignment
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded bg-slate-500/10 px-1.5 py-0.5 text-[9px] font-medium text-slate-400">No Assignment</span>
                          )}
                        </div>
                      </div>

                      <div className="text-[10px] text-slate-500 mt-3 pt-1 text-right italic font-mono uppercase">
                        {course.duration} | {course.lessonsCount} lessons
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 3: ASSIGNMENT SUBMISSIONS REVIEW PANEL */}
        {activeTab === 'assignments' && (
          <motion.div
            key="assignments"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between pb-2">
              <span className={`text-xs font-bold ${isLightMode ? 'text-slate-800' : 'text-slate-300'}`}>
                Ardayda casharrada iyo assignment-yada soo gudbiyey:
              </span>
              {submissions.length > 0 && onClearSubmissions && (
                <button
                  onClick={() => {
                    if (window.confirm('Ma hubbaa inaad tirtirto dhammaan gudbinnada assignment-yada?')) {
                      onClearSubmissions();
                    }
                  }}
                  className="flex items-center gap-1 rounded-xl border border-rose-500/20 bg-rose-500/5 px-2.5 py-1 text-xs font-bold text-rose-500 hover:bg-rose-500/10"
                >
                  Clear All Submissions
                </button>
              )}
            </div>

            {submissions.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center border border-dashed border-slate-550/20 rounded-2xl">
                <Icons.ListTodo className="h-8 w-8 text-slate-600 mb-2" />
                <p className="text-xs text-slate-400">Wali ma jiraan arday soo dirtay assignment.</p>
                <p className="text-[11px] text-slate-500 mt-1 max-w-sm">Si aad u tijaabiso, iska diiwaangeli koorso ka dibna gudbi jaawaabta Assignment-iga ee casharka furan!</p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {submissions.map((sub) => (
                  <div 
                    key={sub.id}
                    className={`border p-5 rounded-2xl relative transition-all duration-300 ${
                      isLightMode 
                        ? 'border-slate-200 bg-slate-50' 
                        : 'border-slate-850 bg-slate-950/50'
                    }`}
                  >
                    <span className="absolute top-4 right-4 font-mono text-[9px] text-slate-550">
                      {new Date(sub.date).toLocaleDateString('so')}
                    </span>

                    <div className="pb-3 border-b border-slate-100/10">
                      <h5 className="font-extrabold text-xs text-amber-500">{sub.courseTitle}</h5>
                      <span className="text-[10px] font-bold flex items-center gap-1 text-slate-400 mt-1">
                        <Icons.User className="h-3 w-3 text-sky-500" />
                        {sub.studentName} ({sub.studentPhone})
                      </span>
                    </div>

                    <div className="mt-3.5 space-y-3 text-xs">
                      {/* Assignment Question Sheet */}
                      <div className="rounded-xl bg-amber-500/5 p-3 border border-amber-500/10">
                        <span className="font-bold text-[10px] text-amber-500 uppercase tracking-widest block mb-1">Su'aashii Assignment-iga:</span>
                        <p className="italic text-slate-400">{sub.assignmentText}</p>
                      </div>

                      {/* Student's answer Response */}
                      <div className="rounded-xl bg-sky-500/5 p-3 border border-sky-500/10">
                        <span className="font-bold text-[10px] text-sky-500 uppercase tracking-widest block mb-1">Jawaabta Ardayga:</span>
                        <p className="font-mono text-[11px] text-slate-200 leading-relaxed whitespace-pre-wrap">{sub.responseBody}</p>
                      </div>

                      {/* Direct WhatsApp Message for Grading / Feedback */}
                      <a
                        href={`https://wa.me/${sub.studentPhone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Asc ${sub.studentName}! Waxaan soo eegay assignment-igaaga ee koorsada "${sub.courseTitle}". Jawaabtaadu waa mid...`)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 py-2 text-[11px] font-black text-emerald-500 hover:bg-emerald-500/10 transition-colors"
                      >
                        <Icons.MessageCircle className="h-3.5 w-3.5" />
                        Kala Hadal Fasiraadda WhatsApp
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
