import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Course, AssignmentSubmission } from '../types';
import { courses as initialCourses } from '../data';

interface ClassroomModalProps {
  isOpen: boolean;
  onClose: () => void;
  course: Course | null;
  studentName: string;
  studentPhone: string;
  onSubmitAssignment: (courseTitle: string, assignmentText: string, responseBody: string) => void;
  isLightMode?: boolean;
  submissions?: AssignmentSubmission[];
}

export default function ClassroomModal({
  isOpen,
  onClose,
  course,
  studentName,
  studentPhone,
  onSubmitAssignment,
  isLightMode = false,
  submissions = [],
}: ClassroomModalProps) {
  const [answer, setAnswer] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showCertificateView, setShowCertificateView] = useState(false);

  // Persistent self-study state tracker
  const [isVideoCompleted, setIsVideoCompleted] = useState<boolean>(() => {
    if (!course) return false;
    const key = `mac_video_completed_${studentPhone}_${course.id}`;
    return localStorage.getItem(key) === 'true';
  });

  const [isSyllabusRead, setIsSyllabusRead] = useState<boolean>(() => {
    if (!course) return false;
    const key = `mac_syllabus_read_${studentPhone}_${course.id}`;
    return localStorage.getItem(key) === 'true';
  });

  if (!course) return null;

  const currentCourseResources = course.resources || initialCourses.find(c => c.id === course.id)?.resources || [];

  const toggleVideoComplete = () => {
    const nextVal = !isVideoCompleted;
    setIsVideoCompleted(nextVal);
    localStorage.setItem(`mac_video_completed_${studentPhone}_${course.id}`, String(nextVal));
  };

  const toggleSyllabusComplete = () => {
    const nextVal = !isSyllabusRead;
    setIsSyllabusRead(nextVal);
    localStorage.setItem(`mac_syllabus_read_${studentPhone}_${course.id}`, String(nextVal));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!answer.trim()) {
      alert('Fadlan ku qor jawaabtaada sanduukha hoose.');
      return;
    }

    onSubmitAssignment(course.title, course.assignmentText || 'Basic review task', answer.trim());
    setIsSubmitted(true);
    setAnswer('');
    
    // Auto reset submission view success state after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 6000);
  };

  // Eligibility calculation logic:
  // Milestone 1: Dynamic Enrollment (always completed)
  // Milestone 2: Video Lesson Study Tracker
  // Milestone 3: Textbook & PDF Study Tracker
  // Milestone 4: Assignment Submission Status
  const hasAssignment = !!course.assignmentText;
  const hasSubmittedAssignment = submissions.some(
    sub => sub.courseTitle === course.title && 
           (sub.studentPhone === studentPhone || 
            sub.studentName.toLowerCase() === studentName.toLowerCase())
  );
  const assignmentCompleted = !hasAssignment || hasSubmittedAssignment;

  const milestone1 = true;
  const milestone2 = isVideoCompleted;
  const milestone3 = isSyllabusRead;
  const milestone4 = assignmentCompleted;

  let completedCount = 0;
  if (milestone1) completedCount++;
  if (milestone2) completedCount++;
  if (milestone3) completedCount++;
  if (milestone4) completedCount++;

  const completionPercent = Math.round((completedCount / 4) * 100);
  const isEligibleForGraduation = completedCount === 4;

  const IconComponent = (Icons as any)[course.icon] || Icons.BookOpen;

  // Filter student submissions
  const studentSubmissionsAll = submissions.filter(
    sub => sub.studentPhone === studentPhone || 
           sub.studentName.toLowerCase() === studentName.toLowerCase()
  );

  const studentSubmissionsThisCourse = studentSubmissionsAll.filter(
    sub => sub.courseTitle === course.title
  );

  const getUpcomingReminders = (courseTitle: string) => {
    const lowercase = courseTitle.toLowerCase();
    if (lowercase.includes('web') || lowercase.includes('comput') || lowercase.includes('kombiyuutarka')) {
      return [
        {
          topic: 'Bootstrap barbardhigga Tailwind CSS (CSS Layouts, Flexbox, & Grid)',
          time: 'Maanta 8:30 PM (EAT)',
          type: 'Live Lecture & Practice',
          link: 'https://zoom.us'
        },
        {
          topic: 'Kulanka Q&A: Sida loo dhiso responsive UI adiga oo adeegsanaya Tailwind',
          time: 'Axad xigta 5:00 PM (EAT)',
          type: 'Hands-on Session',
          link: 'https://zoom.us'
        }
      ];
    } else if (lowercase.includes('ai') || lowercase.includes('python') || lowercase.includes('science')) {
      return [
        {
          topic: 'Barashada Variables, Loops, iyo Data Types ee Python',
          time: 'Maanta 8:30 PM (EAT)',
          type: 'Interactive Coding Class',
          link: 'https://zoom.us'
        },
        {
          topic: 'Kulanka Q&A: Xallinta su\'aalaha Python & Labada Assignment ee hore',
          time: 'Talaado 4:30 PM (EAT)',
          type: 'Review Workshop',
          link: 'https://zoom.us'
        }
      ];
    } else if (lowercase.includes('algebra') || lowercase.includes('math')) {
      return [
        {
          topic: 'Xallinta Quadratic Equations talaabo-talaabo iyo Formulas',
          time: 'Maanta 8:30 PM (EAT)',
          type: 'Live Math Solve',
          link: 'https://zoom.us'
        },
        {
          topic: 'Fadhiga Q&A: Shuruucda Logarithms-ka iyo tusaalooyin imtixaan',
          time: 'Arbaco 5:00 PM (EAT)',
          type: 'Practice Class',
          link: 'https://zoom.us'
        }
      ];
    } else if (lowercase.includes('english') || lowercase.includes('luqad')) {
      return [
        {
          topic: 'Sida saxda ah loogu dhawaaqo ereyada adag ee English-ka',
          time: 'Maanta 8:30 PM (EAT)',
          type: 'Interactive Speech Practice',
          link: 'https://zoom.us'
        },
        {
          topic: 'Kulanka Q&A: Adeegsiga Present Perfect Tense iyo tusaalooyinka',
          time: 'Khamiis 4:00 PM (EAT)',
          type: 'Grammar Drilling',
          link: 'https://zoom.us'
        }
      ];
    } else {
      return [
        {
          topic: `Cutubka 1aad ee koorsada rasmiga ah ee ${courseTitle}`,
          time: 'Maanta 8:30 PM (EAT)',
          type: 'Live Lecture',
          link: 'https://zoom.us'
        },
        {
          topic: `Fadhi Cilmiyeed: Ka doodista layliyo ku habboon ${courseTitle}`,
          time: 'Asbuuca soo socda 5:00 PM (EAT)',
          type: 'Q&A Discussion',
          link: 'https://zoom.us'
        }
      ];
    }
  };

  const reminders = getUpcomingReminders(course.title);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md select-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className={`relative w-full max-w-4xl h-[90vh] md:h-[80vh] flex flex-col rounded-3xl border shadow-2xl overflow-hidden transition-all duration-300 ${
              isLightMode 
                ? 'bg-white border-slate-200 text-slate-800 shadow-slate-300/30' 
                : 'bg-slate-900 border-slate-800 text-slate-100'
            }`}
          >
            {/* Modal Header */}
            <div className={`p-5 flex items-center justify-between border-b ${
              isLightMode ? 'bg-slate-50 border-slate-205' : 'bg-slate-950/40 border-slate-800/80'
            }`}>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/10">
                  <IconComponent className="h-5.5 w-5.5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className={`font-serif text-sm font-black md:text-base ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                      Fasalka casharka: {course.title}
                    </h3>
                    <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 text-[9px] font-bold text-emerald-500">
                      LIVE
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 font-medium">
                    Ku soo dhawaaw, <span className="text-amber-500 font-bold">{studentName} ({studentPhone})</span>! Halkan kala soco waxbarashadaada.
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className={`rounded-xl p-2 transition-all cursor-pointer ${
                  isLightMode ? 'hover:bg-slate-150 text-slate-500 hover:text-slate-800' : 'hover:bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                <Icons.X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Scrollable Content Body split into left col (learning) and right col (tasks) */}
            <div className="flex-1 overflow-y-auto p-5 md:p-6 grid gap-6 md:grid-cols-5 select-text">
              
              {/* ── STUDENT CLASSROOM DASHBOARD HUB (Assignment Tracker & Live Reminders) ── */}
              <div className={`md:col-span-5 p-5 md:p-6.5 rounded-3xl border flex flex-col gap-4.5 ${
                isLightMode 
                  ? 'bg-slate-50 border-slate-205/85 shadow-[0_2px_12px_rgba(0,0,0,0.02)]' 
                  : 'bg-slate-950/20 border-slate-800/80'
              }`}>
                
                {/* Header & greeting */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-4.5 border-slate-500/10">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 text-amber-500 border border-amber-500/10">
                      <Icons.LayoutDashboard className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className={`text-sm font-black tracking-tight ${
                        isLightMode ? 'text-slate-900' : 'text-white'
                      }`}>
                        Dashboard-ka Ardayda | Student Classroom Center
                      </h4>
                      <p className="text-[10px] text-slate-400 font-medium">
                        Kala soco shaqooyinkii aad dhiibtay iyo ballamaha casharrada live-ka ah ee Mohamed Ali Academy.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="flex h-2 w-2 rounded-full bg-emerald-500 shrink-0 select-none animate-pulse" />
                    <span className="text-[9px] font-mono font-extrabold uppercase tracking-widest text-emerald-500">
                      Boorama, Awdal, Somaliland
                    </span>
                  </div>
                </div>

                {/* Grid details */}
                <div className="grid gap-5 md:grid-cols-2">
                  
                  {/* Left Column: Assignment Submissions Record */}
                  <div className={`p-4 rounded-2xl border flex flex-col gap-3.5 ${
                    isLightMode ? 'bg-white border-slate-150' : 'bg-slate-950/50 border-slate-800/60'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Icons.CheckSquare className="h-4.5 w-4.5 text-amber-500" />
                        <span className={`text-xs font-black uppercase tracking-wide ${
                          isLightMode ? 'text-slate-900' : 'text-slate-200'
                        }`}>
                          Diiwaanka Assignment-yada (Submissions)
                        </span>
                      </div>
                      <span className="rounded-full bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 text-[9px] font-black text-amber-500 font-mono">
                        {studentSubmissionsThisCourse.length} / {studentSubmissionsAll.length} Total
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3.5">
                      <div className={`p-3 rounded-xl border text-center ${
                        isLightMode ? 'bg-slate-50 border-slate-100' : 'bg-slate-900/40 border-slate-800/45'
                      }`}>
                        <span className="block text-[8px] font-extrabold uppercase tracking-widest text-[#94a3b8] mb-1">
                          Koorsookan kaliya
                        </span>
                        <span className={`text-lg font-black font-mono block ${
                          studentSubmissionsThisCourse.length > 0 ? 'text-emerald-500' : 'text-amber-500'
                        }`}>
                          {studentSubmissionsThisCourse.length} la gudbiyay
                        </span>
                        <span className="text-[8px] text-slate-400 font-medium">This course</span>
                      </div>

                      <div className={`p-3 rounded-xl border text-center ${
                        isLightMode ? 'bg-slate-50 border-slate-100' : 'bg-slate-900/40 border-slate-800/45'
                      }`}>
                        <span className="block text-[8px] font-extrabold uppercase tracking-widest text-[#94a3b8] mb-1">
                          Dhammaan koorsooyinka
                        </span>
                        <span className={`text-lg font-black font-mono block ${
                          studentSubmissionsAll.length > 0 ? 'text-emerald-500' : 'text-amber-500'
                        }`}>
                          {studentSubmissionsAll.length} la gudbiyay
                        </span>
                        <span className="text-[8px] text-slate-400 font-medium">Total submissions</span>
                      </div>
                    </div>

                    {/* Brief list of submitted details */}
                    <div>
                      <span className="block text-[9px] font-extrabold uppercase tracking-wide text-slate-400 mb-2">
                        Assignment-yadii aad soo gudbisay:
                      </span>
                      {studentSubmissionsThisCourse.length > 0 ? (
                        <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
                          {studentSubmissionsThisCourse.map((sub, index) => (
                            <div 
                              key={sub.id || index}
                              className={`p-2 rounded-xl border text-[10px] flex items-center justify-between gap-2 ${
                                isLightMode 
                                  ? 'bg-slate-50 border-slate-100 text-slate-700' 
                                  : 'bg-slate-900/20 border-slate-800/50 text-slate-300'
                              }`}
                            >
                              <div className="flex items-center gap-1.5 min-w-0">
                                <Icons.FileCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                                <span className="font-semibold truncate">Jawaabta Assignment-ka</span>
                              </div>
                              <span className="text-[8px] font-mono bg-emerald-500/10 text-emerald-500 px-1.5 py-0.5 rounded-md shrink-0 uppercase font-bold">
                                {sub.date || 'Maanta'} ✓
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className={`p-3 rounded-xl border border-dashed border-amber-500/20 bg-amber-500/[0.01] text-[10px] flex items-center gap-2 ${
                          isLightMode ? 'text-slate-600' : 'text-slate-400'
                        }`}>
                          <Icons.AlertCircle className="h-4 w-4 text-amber-500 shrink-0" />
                          <span>Hadda ma jirto shaqo aad u gudbisay koorsadan. Isticmaal sanduukha midigta ah ee **"Casharka Maanta & Gudbinta"** si aad u dhiibto layligaaga kugu habboon.</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Live Lesson Reminders panel */}
                  <div className={`p-4 rounded-2xl border flex flex-col gap-3.5 ${
                    isLightMode ? 'bg-white border-slate-150' : 'bg-slate-950/50 border-slate-800/60'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Icons.CalendarClock className="h-4.5 w-4.5 text-amber-500" />
                        <span className={`text-xs font-black uppercase tracking-wide ${
                          isLightMode ? 'text-slate-900' : 'text-slate-200'
                        }`}>
                          Ballamaha & Casharrada Live-ka ah (Zoom)
                        </span>
                      </div>
                      <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 text-[9px] font-black text-emerald-500">
                        LIVE SOON
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {reminders.map((rem, idx) => (
                        <div 
                          key={idx}
                          className={`p-3 rounded-xl border transition-all hover:border-amber-500/20 ${
                            isLightMode 
                              ? 'bg-slate-50 hover:bg-slate-100/50 border-slate-100' 
                              : 'bg-slate-900/30 hover:bg-slate-100/5 border-slate-800/40'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2.5 mb-1.5">
                            <span className="text-[8px] font-extrabold uppercase tracking-wide bg-amber-500/10 text-amber-500 border border-amber-500/10 px-1.5 py-0.5 rounded-md">
                              {rem.type}
                            </span>
                            <span className={`text-[8.5px] font-mono font-bold flex items-center gap-1 ${
                              isLightMode ? 'text-slate-600' : 'text-slate-400'
                            }`}>
                              <Icons.Clock className="h-3 w-3 text-amber-500 shrink-0" />
                              {rem.time}
                            </span>
                          </div>
                          
                          <h5 className={`text-[10px] font-extrabold leading-snug mb-2 ${
                            isLightMode ? 'text-slate-805' : 'text-white'
                          }`}>
                            {rem.topic}
                          </h5>

                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[8px] text-slate-500">
                              Zoom & Google Meet integration
                            </span>
                            <a 
                              href={rem.link}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500 text-slate-950 text-[9px] font-black hover:brightness-110 active:scale-95 transition-all cursor-pointer"
                            >
                              <Icons.ExternalLink className="h-2.5 w-2.5" />
                              Ku Biir Zoom-ka
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>

              {/* Left Column: Learning Content (3 cols) */}
              <div className="md:col-span-3 space-y-5">
                
                {/* 1. Video Lesson Player */}
                <div className={`overflow-hidden rounded-2xl border ${
                  isLightMode ? 'border-slate-205 bg-slate-100' : 'border-slate-800 bg-slate-950'
                }`}>
                  <span className="block text-[10px] font-extrabold uppercase tracking-widest text-slate-400 px-4 py-2.5 border-b border-white/5 bg-white/[0.02]">
                    📹 Muqaalka Sharraxaadda Casharka (Lecture Video)
                  </span>

                  {course.videoUrl ? (
                    <div className="relative aspect-video flex items-center justify-center group bg-black">
                      {isPlaying ? (
                        <video 
                          src={course.videoUrl} 
                          controls 
                          autoPlay
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                          <button
                            onClick={() => setIsPlaying(true)}
                            className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-500 text-slate-950 hover:scale-105 active:scale-95 transition-transform shadow-lg shadow-amber-500/20 cursor-pointer"
                          >
                            <Icons.Play className="h-6 w-6 stroke-[2.5] ml-0.5 fill-slate-950" />
                          </button>
                          <span className="text-xs font-black text-slate-350 bg-slate-900/80 px-2.5 py-1 rounded-full border border-slate-800">
                            Guji si uu kugu bilowdo casharku
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="aspect-video flex flex-col items-center justify-center p-6 text-center">
                      <Icons.VideoOff className="h-8 w-8 text-slate-600 mb-2" />
                      <p className="text-xs text-slate-400 font-bold">Ma jiro muqaal duuban oo loo soo galiyay koorsadaan wali.</p>
                      <p className="text-[10px] text-slate-500 max-w-xs mt-1">Maamuluhu hadda ayuu diyaarinayaa casharka kugu habboon.</p>
                    </div>
                  )}
                </div>

                {/* 2. Course Syllabus / Textbook PDF Attachment */}
                <div className={`rounded-2xl border p-4.5 p-4 flex items-center justify-between transition-all ${
                  isLightMode ? 'border-slate-205 bg-slate-50/50' : 'border-slate-800/80 bg-slate-900/20'
                }`}>
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/10 text-sky-550 border border-sky-505/20">
                      <Icons.FileText className="h-6 w-6 text-sky-500" />
                    </div>
                    <div>
                      <h4 className={`text-xs font-black ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                        {course.pdfName || 'Manaajka / Syllabus-ka Koorsada'}
                      </h4>
                      <p className="text-[10px] text-slate-400 font-medium">Buugga rasmiga ah (PDF Document • 4.8 MB)</p>
                    </div>
                  </div>

                  {course.pdfUrl ? (
                    <a 
                      href={course.pdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-500 text-xs font-bold transition-all cursor-pointer"
                    >
                      <Icons.Download className="h-3 w-3" />
                      Furi Buugga
                    </a>
                  ) : (
                    <span className="text-[10px] text-slate-500 italic">No PDF Attached</span>
                  )}
                </div>

                {/* 3. Dedicated Downloadable Resources Section */}
                <div className={`rounded-2xl border p-4.5 ${
                  isLightMode ? 'border-slate-205 bg-slate-50/50' : 'border-slate-800/80 bg-slate-900/10'
                }`}>
                  <h4 className={`text-xs font-black mb-3 flex items-center gap-1.5 ${
                    isLightMode ? 'text-slate-900' : 'text-white'
                  }`}>
                    <Icons.FolderDown className="h-4.5 w-4.5 text-amber-500" />
                    Agabka Waxbarasho ee Dheeraadka ah (Downloads)
                  </h4>

                  {currentCourseResources.length > 0 ? (
                    <div className="space-y-2">
                      {currentCourseResources.map((res, index) => {
                        const isPdf = res.type === 'pdf';
                        const isDoc = res.type === 'docx';
                        const isZip = res.type === 'zip';
                        
                        let ResourceIcon = Icons.FileText;
                        let iconColorClass = 'text-red-500 bg-red-500/10 border-red-500/25';
                        
                        if (isDoc) {
                          ResourceIcon = Icons.FileText;
                          iconColorClass = 'text-blue-500 bg-blue-500/10 border-blue-500/25';
                        } else if (isZip) {
                          ResourceIcon = Icons.Archive;
                          iconColorClass = 'text-purple-500 bg-purple-500/10 border-purple-500/25';
                        } else if (res.type === 'link') {
                          ResourceIcon = Icons.ExternalLink;
                          iconColorClass = 'text-emerald-500 bg-emerald-500/10 border-emerald-500/25';
                        }

                        return (
                          <div 
                            key={index}
                            className={`flex items-center justify-between p-2.5 rounded-xl border transition-all ${
                              isLightMode 
                                ? 'bg-white hover:bg-slate-50/50 border-slate-100' 
                                : 'bg-slate-950/40 hover:bg-slate-150/10 border-slate-800/40'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${iconColorClass}`}>
                                <ResourceIcon className="h-4 w-4" />
                              </div>
                              <div className="min-w-0">
                                <span className={`block font-bold text-[10px] truncate leading-tight ${
                                  isLightMode ? 'text-slate-800 font-extrabold' : 'text-slate-200'
                                }`}>
                                  {res.name}
                                </span>
                                <span className="text-[8px] font-mono tracking-wider font-extrabold uppercase text-slate-500">
                                  {res.type.toUpperCase()} {res.size ? `• ${res.size}` : ''}
                                </span>
                              </div>
                            </div>

                            <a
                              href={res.url}
                              target="_blank"
                              rel="noreferrer"
                              className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border transition-all hover:scale-105 active:scale-95 shrink-0 cursor-pointer ${
                                isLightMode 
                                  ? 'bg-slate-100 hover:bg-slate-200 text-slate-705 border-slate-200' 
                                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                              }`}
                              title="Soo deji"
                            >
                              <Icons.Download className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-4 border border-dashed border-slate-700/40 rounded-xl">
                      <Icons.FolderOpen className="h-5 w-5 mx-auto text-slate-500 mb-1" />
                      <p className="text-[10px] text-slate-450">Koorsadan hadda ma laha dokumentiyo dheeri ah oo la dego.</p>
                    </div>
                  )}
                </div>

                {/* 4. Level Goals List info */}
                <div className="space-y-2">
                  <h4 className="text-[10px] font-black tracking-widest text-slate-450 uppercase text-slate-400">Yoolalka Fasalkaan:</h4>
                  <ul className="text-xs space-y-1.5 text-slate-405">
                    <li className="flex items-start gap-1.5">
                      <Icons.CheckCircle2 className="h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5" />
                      Dhagaysiga iyo fahamka ujeedada casharka sare adigoo jooga Boorama iyo meelkasta.
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Icons.CheckCircle2 className="h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5" />
                      Xallinta iyo shaqo gudbinta assignment kasta si mustaqbalkaagu u kobco.
                    </li>
                  </ul>
                </div>

                {/* 5. Course Syllabus Interactive Visual Guide */}
                {course.syllabus && course.syllabus.length > 0 && (
                  <div className="space-y-3 pt-3.5 border-t border-slate-500/10">
                    <h4 className="text-[10.5px] font-black tracking-widest text-amber-500 uppercase flex items-center gap-1.5">
                      <Icons.BookOpen className="h-4 w-4 text-amber-500" />
                      Manhajka rasmiga ah (Course Syllabus):
                    </h4>
                    <p className="text-[10px] text-slate-400 leading-snug">
                      Dhammaan mawduucyadan hoos ku xusan waxaa ku diyaarsan macallimiin khibrad sare leh:
                    </p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {course.syllabus.map((topic, idx) => (
                        <div 
                          key={idx}
                          className={`p-3 rounded-2xl border text-[11px] font-bold flex items-center gap-2.5 transition-all select-all ${
                            isLightMode 
                              ? 'bg-white border-slate-200 text-slate-800 hover:border-amber-500/30 shadow-xs' 
                              : 'bg-slate-900/40 border-slate-800/40 text-slate-200 hover:border-amber-500/20'
                          }`}
                        >
                          <span className="flex h-5 w-5 rounded-md items-center justify-center bg-amber-500/15 text-amber-500 text-[10px] font-mono font-black border border-amber-500/10 shrink-0">
                            {idx + 1}
                          </span>
                          <span className="truncate">{topic}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>

              {/* Right Column: Interactive Assignment Submission (2 cols) */}
              <div className="md:col-span-2 space-y-4">
                
                {/* ── CERTIFICATE STATUS TRACKING DASHBOARD ── */}
                <div className={`p-4 rounded-2xl border flex flex-col justify-between transition-all duration-300 ${
                  isLightMode ? 'border-slate-200 bg-slate-50/50 shadow-xs' : 'border-slate-800/80 bg-slate-950/40'
                }`}>
                  <div>
                    <h4 className={`font-serif text-xs font-black mb-3 flex items-center gap-1.5 ${
                      isLightMode ? 'text-slate-900' : 'text-white'
                    }`}>
                      <Icons.Award className="h-4.5 w-4.5 text-amber-500" />
                      Diiwaanka Shahaadada & Qalin-jabinta
                    </h4>

                    {/* Progress indicator bar or circular display using Recharts Simple Pie */}
                    <div className="flex items-center gap-3 mb-3.5 rounded-xl p-3 bg-amber-500/[0.03] border border-amber-500/10">
                      <div className="relative flex items-center justify-center h-14 w-14 shrink-0 font-mono">
                        <div className="absolute inset-0 select-none">
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie
                                data={[
                                  { name: 'Completed', value: completionPercent },
                                  { name: 'Remaining', value: 100 - completionPercent }
                                ]}
                                cx="50%"
                                cy="50%"
                                innerRadius={18}
                                outerRadius={25}
                                startAngle={90}
                                endAngle={-270}
                                dataKey="value"
                                stroke="none"
                              >
                                <Cell fill="#f59e0b" />
                                <Cell fill={isLightMode ? '#e2e8f0' : '#1e293b'} />
                              </Pie>
                            </PieChart>
                          </ResponsiveContainer>
                        </div>
                        <span className="relative z-10 text-[10px] font-black tracking-tighter text-amber-500">
                          {completionPercent}%
                        </span>
                      </div>

                      <div className="min-w-0">
                        <span className={`text-[8px] font-black uppercase tracking-widest ${
                          isEligibleForGraduation ? 'text-emerald-500' : 'text-amber-500'
                        }`}>
                          {isEligibleForGraduation ? '★ DIYAAR GAROW' : '● WAAD BARANAYSA'}
                        </span>
                        <h5 className={`text-[11px] font-bold leading-snug truncate ${isLightMode ? 'text-slate-850 font-black' : 'text-slate-200'}`}>
                          {isEligibleForGraduation 
                            ? 'U-qalmo Qalin-jabinta! 🎓' 
                            : 'Fadlan ku dhammaystir qodobbada'}
                        </h5>
                        <p className="text-[9px] text-slate-500 font-medium">
                          {isEligibleForGraduation 
                            ? 'La bax shahaadadaada rasmiga ah' 
                            : `Waxaa kuu dhiman ${4 - completedCount} shuruudood`}
                        </p>
                      </div>
                    </div>

                    {/* Graduation eligibility alert banner */}
                    {isEligibleForGraduation ? (
                      <div className="mb-3.5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3 text-center">
                        <p className="text-[10px] font-bold text-slate-400 leading-snug">
                          🏆 <span className="text-emerald-500 font-extrabold">Hambalyo, {studentName}!</span> Waxaad haysataa 100% dhameystir. Shahaadadaadii rasmiga ahayd way diyaar tahay!
                        </p>
                        <button
                          onClick={() => setShowCertificateView(true)}
                          className="mt-2 w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 py-2 text-[10px] font-extrabold text-slate-950 shadow-md hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer select-none"
                        >
                          <Icons.Award className="h-3.5 w-3.5 fill-slate-950 shrink-0" />
                          Halkan Ka Degso Shahaadada ✦
                        </button>
                      </div>
                    ) : (
                      <div className="mb-3.5 rounded-xl border border-dashed border-slate-700/65 bg-slate-900/10 p-2.5 text-center">
                        <p className="text-[10px] text-slate-400 leading-relaxed font-medium">
                          Sii wad waxbarashadaada. Marka aad dhameystirto dhammaan casharka, manhajka, iyo shaqada waxaad toos u heli doontaa shahaadada gabagabada.
                        </p>
                      </div>
                    )}

                    {/* Checklists */}
                    <div className="space-y-1.5 text-xs">
                      <span className="block text-[8px] font-extrabold uppercase tracking-widest text-slate-500 mb-1">
                        Shuruudaha Qalin-jabinta (Your Milestones):
                      </span>

                      {/* 1. Enrollment */}
                      <div className={`p-2 rounded-xl flex items-center justify-between border ${
                        isLightMode ? 'bg-white border-slate-100' : 'bg-slate-950/40 border-slate-800/60'
                      }`}>
                        <div className="flex items-center gap-2">
                          <Icons.BadgeCheck className="h-4 w-4 text-emerald-500" />
                          <div>
                            <span className={`block font-bold text-[10px] ${isLightMode ? 'text-slate-800' : 'text-slate-300'}`}>Diiwaangelinta Koorsookan</span>
                            <span className="text-[8px] text-slate-400 font-medium">Verified Registration</span>
                          </div>
                        </div>
                        <Icons.CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 fill-emerald-500/10 shrink-0" />
                      </div>

                      {/* 2. Video Study with Toggle Checkbox */}
                      <button
                        onClick={toggleVideoComplete}
                        className={`w-full p-2 rounded-xl flex items-center justify-between border text-left cursor-pointer transition-all ${
                          isVideoCompleted 
                            ? (isLightMode ? 'bg-emerald-50/10 border-emerald-500/20' : 'bg-emerald-950/10 border-emerald-500/20')
                            : (isLightMode ? 'bg-white border-slate-150' : 'bg-slate-950/40 border-slate-800/60')
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Icons.Tv className={`h-4 w-4 ${isVideoCompleted ? 'text-emerald-500' : 'text-slate-500'}`} />
                          <div>
                            <span className={`block font-bold text-[10px] ${
                              isVideoCompleted 
                                ? 'text-emerald-500 font-extrabold' 
                                : (isLightMode ? 'text-slate-700' : 'text-slate-350')
                            }`}>Video-ga Casharka baro</span>
                            <span className="text-[8px] text-slate-400 font-medium font-serif">Guji marka aad daawato</span>
                          </div>
                        </div>
                        {isVideoCompleted ? (
                          <Icons.CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 fill-emerald-500/10 shrink-0" />
                        ) : (
                          <div className="h-3.5 w-3.5 rounded-full border border-slate-600 shrink-0" />
                        )}
                      </button>

                      {/* 3. Textbook Syllabus Read with Toggle Checkbox */}
                      <button
                        onClick={toggleSyllabusComplete}
                        className={`w-full p-2 rounded-xl flex items-center justify-between border text-left cursor-pointer transition-all ${
                          isSyllabusRead 
                            ? (isLightMode ? 'bg-emerald-50/10 border-emerald-500/20' : 'bg-emerald-950/10 border-emerald-500/20')
                            : (isLightMode ? 'bg-white border-slate-150' : 'bg-slate-950/40 border-slate-800/60')
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Icons.BookOpen className={`h-4 w-4 ${isSyllabusRead ? 'text-emerald-500' : 'text-slate-500'}`} />
                          <div>
                            <span className={`block font-bold text-[10px] ${
                              isSyllabusRead 
                                ? 'text-emerald-500 font-extrabold' 
                                : (isLightMode ? 'text-slate-700' : 'text-slate-350')
                            }`}>Manhajka Buugga & PDF</span>
                            <span className="text-[8px] text-slate-400 font-medium font-serif">Guji marka aad akhrisato</span>
                          </div>
                        </div>
                        {isSyllabusRead ? (
                          <Icons.CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 fill-emerald-500/10 shrink-0" />
                        ) : (
                          <div className="h-3.5 w-3.5 rounded-full border border-slate-600 shrink-0" />
                        )}
                      </button>

                      {/* 4. Assignment submission completed indicator */}
                      <div className={`p-2 rounded-xl flex items-center justify-between border ${
                        assignmentCompleted 
                          ? (isLightMode ? 'bg-emerald-50/5 border-emerald-500/25' : 'bg-emerald-950/10 border-emerald-500/20')
                          : (isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-slate-950/10 border-slate-800/60')
                      }`}>
                        <div className="flex items-center gap-2">
                          <Icons.FileText className={`h-4 w-4 ${assignmentCompleted ? 'text-emerald-500' : 'text-slate-500'}`} />
                          <div>
                            <span className={`block font-bold text-[10px] ${
                              assignmentCompleted 
                                ? 'text-emerald-500 font-extrabold' 
                                : (isLightMode ? 'text-slate-500' : 'text-slate-400')
                            }`}>
                              Gudbinta Assignment-iga
                            </span>
                            <span className="text-[8px] text-slate-400 font-serif">
                              {hasAssignment 
                                ? (assignmentCompleted ? 'La soo gudbiyay' : 'Wali lama soo gudbin • Rasmiga')
                                : 'Koorsadu uma baahna Assignment'}
                            </span>
                          </div>
                        </div>
                        {assignmentCompleted ? (
                          <Icons.CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 fill-emerald-500/10 shrink-0" />
                        ) : (
                          <div className="h-3.5 w-3.5 rounded-full border-2 border-dashed border-amber-500 shrink-0 animate-pulse" />
                        )}
                      </div>

                    </div>
                  </div>
                </div>

                {/* ── ASSIGNMENT SUBMISSION FORM CARD ── */}
                <div className={`p-4 rounded-2xl border flex flex-col justify-between ${
                  isLightMode ? 'border-slate-205 bg-slate-50/50' : 'border-slate-800/80 bg-slate-950/40'
                }`}>
                  <div>
                    <h4 className={`font-serif text-xs font-black mb-3 flex items-center gap-1.5 ${
                      isLightMode ? 'text-slate-900' : 'text-white'
                    }`}>
                      <Icons.ClipboardList className="h-4.5 w-4.5 text-amber-500" />
                      Casharka Maanta & Gudbinta
                    </h4>

                    {/* Question description */}
                    {course.assignmentText ? (
                      <div className="rounded-xl bg-amber-500/5 border border-amber-500/10 p-3.5 text-xs text-slate-350 leading-relaxed mb-4">
                        <span className="font-extrabold text-[10px] uppercase text-amber-500 tracking-wider block mb-1">
                          Su'aasha Assignment-iga:
                        </span>
                        <p className={isLightMode ? 'text-slate-705' : 'text-slate-300'}>{course.assignmentText}</p>
                      </div>
                    ) : (
                      <div className="rounded-xl border border-dashed border-slate-700 p-4 text-center text-xs text-slate-500 mb-4">
                        <Icons.Compass className="h-6 w-6 text-slate-600 mx-auto mb-1.5" />
                        Koorsadani hadda uma baahna shaqo gudbin. Waad sii baran kartaa casharrada kale.
                      </div>
                    )}
                  </div>

                  {/* Submission form with states */}
                  {course.assignmentText && (
                    <AnimatePresence mode="wait">
                      {isSubmitted ? (
                        <motion.div
                          key="success"
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          className="text-center p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 my-auto flex flex-col items-center justify-center gap-2"
                        >
                          <Icons.BadgeCheck className="h-10 w-10 text-emerald-500 animate-bounce" />
                          <h5 className="text-xs font-black text-emerald-500 uppercase tracking-wide">Waad soo gudbisay! 🎉</h5>
                          <p className="text-[10px] text-slate-400 max-w-xs">
                            Jawaabtaada si guul leh ayaa loo gaarsiiyay macalinkaaga. Hadda waxaa laga helaa Diiwaanka Maamulka ee hoose.
                          </p>
                        </motion.div>
                      ) : (
                        <motion.form 
                          key="form"
                          onSubmit={handleFormSubmit} 
                          className="space-y-3"
                        >
                          <div>
                            <label className="block text-[9px] font-extrabold uppercase tracking-widest text-slate-500 mb-1.5">
                              Ku qor jawaabtaada halkan hoose (Your Answer):
                            </label>
                            <textarea
                              required
                              value={answer}
                              onChange={(e) => setAnswer(e.target.value)}
                              placeholder="Tusaale: Jawaabta qodobka 1aad dhab ahaantii waa..."
                              rows={4}
                              className={`w-full rounded-xl border p-3 text-xs outline-none focus:border-amber-500 font-mono ${
                                isLightMode 
                                  ? 'border-slate-205 bg-white text-slate-900' 
                                  : 'border-slate-800 bg-slate-900 text-slate-100'
                              }`}
                            />
                          </div>

                          <button
                            type="submit"
                            className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 py-2 text-xs font-extrabold text-slate-950 shadow-md hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer"
                          >
                            U gudbi Macalinka 🚀
                          </button>
                        </motion.form>
                      )}
                    </AnimatePresence>
                  )}
                </div>

              </div>

            </div>
          </motion.div>

          {/* ── CERTIFICATE VISUAL LIGHTBOX OVERLAY ── */}
          <AnimatePresence>
            {showCertificateView && isEligibleForGraduation && (
              <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md select-text">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 30 }}
                  className="relative w-full max-w-2xl bg-white border-8 border-double border-amber-500/60 p-6 sm:p-10 text-slate-900 rounded-3xl shadow-2xl overflow-y-auto max-h-[90vh] text-center font-sans"
                >
                  {/* Decorative corners */}
                  <div className="absolute top-4 left-4 h-6 w-6 border-t-2 border-l-2 border-amber-500/60" />
                  <div className="absolute top-4 right-4 h-6 w-6 border-t-2 border-r-2 border-amber-500/60" />
                  <div className="absolute bottom-4 left-4 h-6 w-6 border-b-2 border-l-2 border-amber-500/60" />
                  <div className="absolute bottom-4 right-4 h-6 w-6 border-b-2 border-r-2 border-amber-500/60" />

                  {/* Close button */}
                  <button 
                    onClick={() => setShowCertificateView(false)}
                    className="absolute top-4 right-4 h-8 w-8 flex items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition cursor-pointer select-none"
                  >
                    <Icons.X className="h-4.5 w-4.5" />
                  </button>

                  {/* Header */}
                  <div className="flex flex-col items-center gap-1.5 mb-6">
                    <Icons.Award className="h-12 w-12 text-amber-500 animate-pulse" />
                    <h2 className="font-serif text-lg font-black text-amber-600 tracking-widest uppercase">
                      Maxamed Cali Academy
                    </h2>
                    <div className="h-[1px] w-36 bg-amber-500/30" />
                    <span className="text-[10px] font-mono tracking-widest text-slate-400 font-bold">BOORAMA • SOMALILAND</span>
                  </div>

                  {/* Certificate Title */}
                  <h1 className="font-serif text-xl sm:text-2xl font-black text-slate-900 uppercase tracking-wide leading-tight">
                    SHAHADO GABAGABO
                  </h1>
                  <p className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400 mt-1">
                    Certificate of Completion
                  </p>

                  <p className="text-xs italic text-slate-500 mt-6 font-serif">
                    Waxaa si weyn oo sharaf leh halkan loogu caddeynayaa in ardayga hoos ku qoran:
                  </p>

                  {/* Student Name */}
                  <h3 className="text-2xl sm:text-3xl font-serif font-black underline decoration-amber-500/50 decoration-wavy text-slate-800 capitalize my-4">
                    {studentName}
                  </h3>

                  <p className="text-xs leading-relaxed text-slate-600 max-w-md mx-auto">
                    Uu si guul leh u dhammeeyey dhammaan manhajkii aqooneed, duubisyadii casharada rasmiga ahaa, iyo dhammaan assignment-yadii imtixaanka ee koorsada loogu talagalay:
                  </p>

                  {/* Course Title */}
                  <div className="my-5 inline-block rounded-2xl bg-amber-50 px-5 py-2.5 border border-amber-200">
                    <h4 className="text-base sm:text-lg font-black text-amber-700">
                      {course.title}
                    </h4>
                    <span className="text-[10px] uppercase font-bold text-amber-600 tracking-widest block mt-0.5">
                      {course.level}
                    </span>
                  </div>

                  {/* Completion Details */}
                  <div className="grid grid-cols-2 gap-4 border-t border-b border-slate-100 py-4 max-w-sm mx-auto text-left text-[11px] font-semibold text-slate-500">
                    <div>
                      <span className="block text-[8px] uppercase text-slate-400 tracking-wider">Date of Issue / Taariikhda:</span>
                      <span className="font-bold text-slate-800">Juun, 2026</span>
                    </div>
                    <div>
                      <span className="block text-[8px] uppercase text-slate-400 tracking-wider">Verification ID / Aqoonsiga:</span>
                      <span className="font-bold font-mono text-slate-800">
                        MAC-{course.id.slice(-4).toUpperCase()}-{studentPhone.replace(/[^0-9]/g, '').slice(-4) || '9999'}
                      </span>
                    </div>
                  </div>

                  {/* Bottom Area */}
                  <div className="flex flex-col sm:flex-row items-center justify-between mt-8 pt-4 gap-6 max-w-md mx-auto">
                    {/* Seal */}
                    <div className="relative h-16 w-16 flex items-center justify-center rounded-full bg-gradient-to-br from-amber-400 via-amber-500 to-yellow-600 p-0.5 shadow-lg border-2 border-white select-none">
                      <div className="h-full w-full rounded-full border border-dashed border-white/50 flex flex-col items-center justify-center text-white">
                        <span className="font-serif font-black text-[7px] uppercase tracking-widest leading-none">OFFICIAL</span>
                        <span className="font-serif font-extrabold text-[7px] uppercase leading-none mt-0.5">SEAL</span>
                      </div>
                    </div>

                    {/* Signature */}
                    <div className="text-center sm:text-right">
                      <span className="font-serif italic text-base block text-sky-700 font-bold select-none" style={{ fontFamily: 'Georgia, serif' }}>
                        Eng. Mohamed Ali
                      </span>
                      <div className="h-[1px] w-28 bg-slate-300 my-1 ml-auto" />
                      <span className="block text-[9px] uppercase tracking-wider text-slate-400 font-bold">Guddoomiyaha Academy-ga</span>
                    </div>
                  </div>

                  {/* Print and Share buttons */}
                  <div className="mt-8 pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-2 justify-center select-none">
                    <button
                      onClick={() => window.print()}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer"
                    >
                      <Icons.Printer className="h-3.5 w-3.5" />
                      Kaydi PDF (Print)
                    </button>
                    <button
                      onClick={() => alert(`Waxaa lagu xaqiijiyay nidaamka digital-ka ah ee Mohamed Ali Academy! Verification ID waa: MAC-${course.id.slice(-4).toUpperCase()}-${studentPhone.replace(/[^0-9]/g, '').slice(-4) || '9999'}`)}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-black transition cursor-pointer"
                    >
                      <Icons.Share2 className="h-3.5 w-3.5" />
                      Xaqiiji Shahaadada
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

        </div>
      )}
    </AnimatePresence>
  );
}
