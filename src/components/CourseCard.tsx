import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { Course } from '../types';

interface CourseCardProps {
  key?: string | number;
  course: Course;
  onEnroll: (courseName: string) => void;
  isLightMode?: boolean;

  // New parameters for virtu-classroom integration
  isEnrolled?: boolean;
  onEnterClassroom?: (course: Course) => void;
}

export default function CourseCard({
  course,
  onEnroll,
  isLightMode = false,
  isEnrolled = false,
  onEnterClassroom,
}: CourseCardProps) {
  // Safe dynamic icon rendering helper
  const IconComponent = (Icons as any)[course.icon] || Icons.BookOpen;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-all duration-300 col-span-1 ${
        isEnrolled 
          ? (isLightMode 
              ? 'border-emerald-500/40 bg-emerald-50/5 hover:border-emerald-500 hover:shadow-xl' 
              : 'border-emerald-500/20 bg-slate-900/40 hover:border-emerald-500/40 hover:bg-slate-900 hover:shadow-2xl shadow-[0_0_15px_rgba(16,185,129,0.02)]')
          : (isLightMode
              ? 'border-slate-200 bg-white shadow-xs hover:border-amber-500/40 hover:bg-white hover:shadow-xl'
              : 'border-slate-850 bg-slate-900/60 hover:border-amber-500/30 hover:bg-slate-900 hover:shadow-2xl hover:shadow-amber-500/5')
      }`}
    >
      {/* Decorative colored line at the top of the card on hover */}
      <div className={`absolute top-0 left-0 h-[2.5px] w-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 bg-gradient-to-r ${
        isEnrolled 
          ? 'from-emerald-550 via-teal-400 to-emerald-450' 
          : 'from-amber-500 via-amber-400 to-sky-450'
      }`} />

      {/* Pulsing enrollment indicator at top right */}
      {isEnrolled && (
        <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 text-[9px] font-extrabold text-emerald-500 shadow-sm animate-pulse selection:bg-transparent">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Ardayda Is-qortay (Enrolled)
        </div>
      )}

      <div>
        {/* Course icon wrapper */}
        <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-300 ${
          isEnrolled 
            ? 'bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-500/20'
            : (isLightMode 
                ? 'bg-amber-500/10 text-amber-600 group-hover:bg-amber-500/20' 
                : 'bg-amber-500/10 text-amber-500 group-hover:bg-amber-500/20')
        }`}>
          <IconComponent className="h-5.5 w-5.5 stroke-[2]" />
        </div>

        {/* Level badge */}
        <span className={`mb-1.5 block text-[10px] font-black tracking-widest uppercase ${
          isEnrolled ? 'text-emerald-500' : 'text-amber-500'
        }`}>
          {course.level}
        </span>

        {/* Course title */}
        <h3 className={`font-serif text-lg font-extrabold transition-colors duration-205 ${
          isEnrolled 
            ? 'text-emerald-500' 
            : (isLightMode ? 'text-slate-900 group-hover:text-amber-550' : 'text-white group-hover:text-amber-500')
        }`}>
          {course.title}
        </h3>

        {/* Course description */}
        <p className={`mt-2 text-xs leading-relaxed ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
          {course.description}
        </p>

        {/* Course Syllabus / Modules list tags if defined */}
        {course.syllabus && course.syllabus.length > 0 && (
          <div className="mt-4.5 space-y-2 border-t border-slate-500/10 pt-3.5">
            <span className="text-[9px] font-black uppercase tracking-widest text-amber-500 block">
              Qaybaha Koorsada (Syllabus):
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {course.syllabus.map((item, index) => (
                <div 
                  key={index}
                  className={`text-[10px] font-bold px-2.5 py-1.5 rounded-xl border flex items-center gap-1.5 transition-all ${
                    isLightMode 
                      ? 'bg-slate-50/50 border-slate-150 text-slate-700 hover:bg-slate-100/50' 
                      : 'bg-slate-950/20 border-slate-800/40 text-slate-300 hover:bg-slate-950/40'
                  }`}
                >
                  <span className="text-emerald-500 text-xs shrink-0">✓</span>
                  <span className="truncate">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Visual Progress Telemetry (Bento Data-Viz Feel) */}
        <div className={`mt-4 rounded-2xl border p-3 ${
          isEnrolled
            ? (isLightMode ? 'border-emerald-550/10 bg-emerald-50/10' : 'border-emerald-500/10 bg-slate-950/40')
            : (isLightMode ? 'border-amber-500/10 bg-amber-50/25' : 'border-slate-800/50 bg-slate-950/40')
        }`}>
          <div className="flex items-center justify-between text-[11px] font-bold tracking-tight">
            <span className={`flex items-center gap-1 ${isLightMode ? 'text-slate-750' : 'text-slate-400'}`}>
              <Icons.Layers className={`h-3.5 w-3.5 ${isEnrolled ? 'text-emerald-500' : 'text-amber-500'}`} />
              {course.modulesCount || 0} Modules ({course.lessonsCount || 0} Cashar)
            </span>
            <span className={`font-extrabold font-mono text-[10px] ${isEnrolled ? 'text-emerald-500' : 'text-amber-500'}`}>
              {course.progressPercent || 0}% Qorshaha
            </span>
          </div>

          {/* Segmented bar indicators to give high-tech bento-grid feel */}
          <div className={`grid grid-cols-6 gap-1 w-full h-1.5 mt-2 rounded-full overflow-hidden bg-slate-500/10`}>
            {Array.from({ length: 6 }).map((_, segmentIdx) => {
              const activeSegments = Math.round(((course.progressPercent || 0) / 100) * 6);
              const isActive = segmentIdx < activeSegments;
              return (
                <div 
                  key={segmentIdx} 
                  className={`h-full rounded-full transition-all duration-500 ease-out ${
                    isActive 
                      ? (isEnrolled 
                          ? 'bg-gradient-to-r from-emerald-500 to-teal-400 shadow-[0_0_8px_rgba(16,180,129,0.3)]' 
                          : 'bg-gradient-to-r from-amber-500 to-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.3)]')
                      : 'bg-transparent'
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center justify-between mt-1.5 text-[9px] text-slate-550 font-bold uppercase tracking-wider">
            <span>Bilow</span>
            <span>Gabagabo</span>
          </div>
        </div>
      </div>

      <div>
        {/* Meta details */}
        <div className={`mt-4.5 flex flex-wrap items-center justify-between gap-2 border-t pt-3.5 text-xs ${
          isLightMode ? 'border-slate-100 text-slate-605' : 'border-slate-800/80 text-slate-400'
        }`}>
          <span className="flex items-center gap-1 text-[11px]">
            <Icons.Clock className={`h-3.5 w-3.5 ${isEnrolled ? 'text-emerald-500' : 'text-amber-500'}`} />
            {course.duration}
          </span>
          <span className="flex items-center gap-1 text-[11px]">
            <Icons.Users className="h-3.5 w-3.5 text-sky-500" />
            {course.students} Arday
          </span>
          <span className={`flex items-center gap-1 font-bold text-[11px] ${isEnrolled ? 'text-emerald-500' : 'text-amber-500'}`}>
            <Icons.Star className={`h-3.5 w-3.5 fill-current`} />
            {course.rating.toFixed(1)}
          </span>
        </div>

        {/* Dynamic Context Button (Enroll vs virtual Classroom) */}
        {isEnrolled ? (
          <button
            onClick={() => onEnterClassroom && onEnterClassroom(course)}
            className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-500 hover:bg-emerald-550 hover:text-slate-950 py-2.5 text-xs font-black transition-all duration-205 cursor-pointer shadow-md hover:shadow-emerald-500/10"
          >
            <Icons.GraduationCap className="h-4 w-4 animate-bounce" />
            Geli Fasalka (Classroom) ✦
          </button>
        ) : (
          <button
            onClick={() => onEnroll(course.title)}
            className={`mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-bold transition-all duration-205 cursor-pointer ${
              isLightMode
                ? 'border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-500/45 hover:bg-amber-500 hover:text-slate-950'
                : 'border-slate-800 bg-slate-800/40 text-slate-200 hover:border-amber-500/40 hover:bg-amber-500 hover:text-slate-950'
            }`}
          >
            Isdiiwaangeli Koorsookan
            <Icons.ChevronRight className="h-3 w-3" />
          </button>
        )}
      </div>
    </motion.div>
  );
}
