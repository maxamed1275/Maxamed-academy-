import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { Course, Teacher, Testimonial, Step, Registration, AssignmentSubmission } from './types';
import { courses as initialCourses, teachers, steps, testimonials as initialTestimonials } from './data';
import CourseCard from './components/CourseCard';
import RegistrationModal from './components/RegistrationModal';
import AdminPanel from './components/AdminPanel';
import ClassroomModal from './components/ClassroomModal';

const translations = {
  so: {
    // Nav & Header
    courses: "Koorsooyin",
    method: "Habka",
    teachers: "Macallimiin",
    reviews: "Faallooyinka",
    faq: "Su'aalaha",
    record: "Diiwaanka",
    startNow: "Bilow Hadda",
    enrollFree: "Isdiiwaangeli Bilaash",
    
    // Theme tooltips
    nightMode: "U badal Habka Habeenka",
    dayMode: "U badal Habka Maalinta",
    
    // Hero
    heroBadge: "Academiyaha #1 Soomaaliyeed ee Teknoolojiyada",
    heroTitlePart1: "Barashada ku ",
    heroTitlePart2: "Horumar",
    heroTitlePart3: "Mustaqbalkaaga Cusub",
    heroSubtitle: "Maxamed Cali Academy waxay ku siinaysaa waxbarasho aad u tayo leh oo online & offline ah si aad ugu guulaysato xirfad, shaqo abuuris, iyo dhisidda shirkadaada gaarka ah.",
    heroCtasButton: "Isdiiwaangeli — Bilaash buuxa",
    heroViewCourses: "Arag Koorsooyinka",
    
    // Stats
    statGraduates: "Arday Qalin-jabisay",
    statCourses: "Maaddooyin Muhiim ah",
    statSatisfaction: "Ku Qanacsanaanta",
    statExperts: "Khubaro Fasallada",

    // Filters
    filterLabel: "Heerka Koorsada: ",
    filterAll: "Dhammaan",
    filterBeginner: "Bilowga",
    filterIntermediate: "Dhexdhexaad",
    filterAdvanced: "Horumarsan",
    filterAllLevels: "Dhammaan Heerarka",

    // Headings
    coursesHeadline: "Koorsooyinka aan Bixino",
    coursesSubtitle: "Eeg liiska koorsooyinka rasmiga ah oo dooro midka aad rabto inaad noloshaada iyo mustaqbalkaaga ku dhisto.",
    howItWorksHeadline: "Habka Waxbarashada Madal-keena",
    howItWorksSubtitle: "Waa talaabooyin fudud oo loogu talagalay arday kasta oo doonaya inuu xirfad dhab ah barto si hufan.",
    teachersHeadline: "Khubaro & Macallimiin Sharafeeyayaal ah",
    teachersSubtitle: "Macallimiin khibrad balaadhan iyo aqoon durugsan u leh maddooyinka ay dhigayaan.",
    reviewsHeadline: "Faallooyinka & Guulaha Ardaydeena",
    reviewsSubtitle: "Akhri waxa ay ardayda naga kaalmaysay ku saabsan tayada duruustayada.",
    addReview: "Ku dar Faalladaada",
    faqHeadline: "Su'aalaha Badanaa Layna Waydiiyo",
    faqSubtitle: "Halkan ka hel jawaab kugu habboon oo ku saabsan casharada ama nidaamka iskaashi."
  },
  en: {
    // Nav & Header
    courses: "Courses",
    method: "How It Works",
    teachers: "Teachers",
    reviews: "Reviews",
    faq: "FAQs",
    record: "Enrollments",
    startNow: "Start Now",
    enrollFree: "Enroll Free",
    
    // Theme tooltips
    nightMode: "Switch to Night Mode",
    dayMode: "Switch to Day Mode",
    
    // Hero
    heroBadge: "The #1 Somali Academy for Technology",
    heroTitlePart1: "Accelerate your ",
    heroTitlePart2: "Learning",
    heroTitlePart3: "Shape Your Future",
    heroSubtitle: "Mohamed Ali Academy provides high-quality online & offline education to build your path to career success, job creation, and startup launching.",
    heroCtasButton: "Enroll Now — 100% Free",
    heroViewCourses: "View Courses",
    
    // Stats
    statGraduates: "Graduated Students",
    statCourses: "Key Subjects",
    statSatisfaction: "Satisfaction Rate",
    statExperts: "Expert Instructors",

    // Filters
    filterLabel: "Course Level: ",
    filterAll: "All",
    filterBeginner: "Beginner",
    filterIntermediate: "Intermediate",
    filterAdvanced: "Advanced",
    filterAllLevels: "All Levels",

    // Headings
    coursesHeadline: "Courses We Offer",
    coursesSubtitle: "Explore our official courses and select the one that helps build your life and professional career.",
    howItWorksHeadline: "Our Educational Methodology",
    howItWorksSubtitle: "Simple, easy, and sequential steps designed for every student who wants to master practical skills efficiently.",
    teachersHeadline: "Expert & Honorable Instructors",
    teachersSubtitle: "Our teachers have extensive field experience and advanced knowledge in the subjects they teach.",
    reviewsHeadline: "Reviews & Student Success Stories",
    reviewsSubtitle: "Read what our previous students have achieved and what they say about our educational quality.",
    addReview: "Add Your Review",
    faqHeadline: "Frequently Asked Questions",
    faqSubtitle: "Find detailed answers about our courses, platforms, or payment processes."
  }
};

export default function App() {
  // Theme State
  const [isLightMode, setIsLightMode] = useState(false);
  
  // Language State - 'so' (Somali) default, 'en' (English) alternative
  const [language, setLanguage] = useState<'so' | 'en'>('so');

  // Load theme and language from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('mac_academy_theme');
    if (savedTheme === 'light') {
      setIsLightMode(true);
    }
    const savedLang = localStorage.getItem('mac_academy_language');
    if (savedLang === 'en' || savedLang === 'so') {
      setLanguage(savedLang as 'so' | 'en');
    }
  }, []);

  const toggleLanguage = () => {
    const nextLang = language === 'so' ? 'en' : 'so';
    setLanguage(nextLang);
    localStorage.setItem('mac_academy_language', nextLang);
    showToast(
      nextLang === 'en' ? 'Language Switched' : 'Luqadda waa la badalay',
      nextLang === 'en' ? 'Interface is now configured to English' : 'Hadda waxaa loo badalay Luqadda Soomaaliga',
      'info'
    );
  };

  const toggleTheme = () => {
    const nextVal = !isLightMode;
    setIsLightMode(nextVal);
    localStorage.setItem('mac_academy_theme', nextVal ? 'light' : 'dark');
  };

  // Sync HTML class/style with mode
  useEffect(() => {
    if (isLightMode) {
      document.documentElement.classList.add('light-mode-active');
      document.documentElement.style.backgroundColor = '#f8fafc';
    } else {
      document.documentElement.classList.remove('light-mode-active');
      document.documentElement.style.backgroundColor = '#020617';
    }
  }, [isLightMode]);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [preselectedCourse, setPreselectedCourse] = useState('');

  // Mobile Menu State
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Database LocalStorage States
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [coursesList, setCoursesList] = useState<Course[]>([]);
  const [submissions, setSubmissions] = useState<AssignmentSubmission[]>([]);

  // Interactive Filter for Courses
  const [selectedLevelFilter, setSelectedLevelFilter] = useState<string>('Dhammaan');

  // FAQ interactive state
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // New testimonial form state
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewCourse, setNewReviewCourse] = useState('');
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewAvatar, setNewReviewAvatar] = useState('😊');
  const [testimonialSuccessMsg, setTestimonialSuccessMsg] = useState(false);

  // Toast State
  const [toast, setToast] = useState<{ show: boolean; title: string; message: string; type: 'success' | 'info' | 'error' }>({
    show: false,
    title: '',
    message: '',
    type: 'success',
  });

  // Load database from localStorage on mount
  useEffect(() => {
    const savedRegs = localStorage.getItem('mac_academy_registrations');
    if (savedRegs) {
      try {
        setRegistrations(JSON.parse(savedRegs));
      } catch (err) {
        console.error('Error parsing registrations', err);
      }
    }

    const savedReviews = localStorage.getItem('mac_academy_testimonials');
    if (savedReviews) {
      try {
        setTestimonials(JSON.parse(savedReviews));
      } catch (err) {
        console.error('Error parsing testimonials', err);
      }
    } else {
      setTestimonials(initialTestimonials);
      localStorage.setItem('mac_academy_testimonials', JSON.stringify(initialTestimonials));
    }

    // Load dynamic courses
    const savedCourses = localStorage.getItem('mac_academy_courses');
    if (savedCourses) {
      try {
        setCoursesList(JSON.parse(savedCourses));
      } catch (err) {
        setCoursesList(initialCourses);
      }
    } else {
      setCoursesList(initialCourses);
      localStorage.setItem('mac_academy_courses', JSON.stringify(initialCourses));
    }

    // Load submissions
    const savedSubmissions = localStorage.getItem('mac_academy_submissions');
    if (savedSubmissions) {
      try {
        setSubmissions(JSON.parse(savedSubmissions));
      } catch (err) {
        console.error('Error parsing submissions', err);
      }
    }
  }, []);

  // Save registrations helper
  const saveRegs = (regs: Registration[]) => {
    setRegistrations(regs);
    localStorage.setItem('mac_academy_registrations', JSON.stringify(regs));
  };

  // Trigger Toast Alert
  const showToast = (title: string, message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ show: true, title, message, type });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 4500);
  };

  // Handle new enrollment submission
  const handleEnrollment = (data: { fullName: string; email: string; phone: string; course: string }) => {
    const newReg: Registration = {
      id: 'reg_' + Math.random().toString(36).substr(2, 9),
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      course: data.course,
      date: new Date().toISOString(),
    };

    const updated = [newReg, ...registrations];
    saveRegs(updated);
    setIsModalOpen(false);

    showToast(
      'Waad ku guuleysatay! 🎉',
      `Waad ku mahadsantahay is-diiwaangelintaada. Haddaba, waxaa kuu furmaya WhatsApp si aad u xaqiijiso is-qoristaada!`,
      'success'
    );

    // Pre-formatted WhatsApp communication details
    const formattedDate = new Date().toLocaleDateString('so-SO', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const rawMessage = `*MAXAMED CALI ACADEMY* 📚✨\n_Is-diiwaangelin Cusub / New Enrollment Confirmation_\n\n👤 *Magaca (Name):* ${data.fullName}\n📧 *E-mail-ka (Email):* ${data.email || 'Ma jiro'}\n📞 *Telefoonka (Phone):* ${data.phone}\n📖 *Koorsada la doortay:* ${data.course}\n📅 *Taariikhda (Date):* ${formattedDate}\n\n_Fadlan iiga hawlgeli koorsadayda rasmiga ah! Waad mahadsan tahay._`;
    const whatsappUrl = `https://wa.me/252634455563?text=${encodeURIComponent(rawMessage)}`;

    // Automatically navigate/open WhatsApp after a brief 1.25-second delay to allow the user to read the success alert
    setTimeout(() => {
      try {
        const opened = window.open(whatsappUrl, '_blank');
        if (!opened) {
          window.location.href = whatsappUrl;
        }
      } catch (e) {
        window.location.href = whatsappUrl;
      }
    }, 1250);
  };

  // Quick enroll button helper from course card
  const handleQuickEnroll = (courseName: string) => {
    setPreselectedCourse(courseName);
    setIsModalOpen(true);
  };

  // General "Join Now" trigger
  const handleGeneralJoin = () => {
    setPreselectedCourse('');
    setIsModalOpen(true);
  };

  // Delete registration
  const handleDeleteRegistration = (id: string) => {
    const updated = registrations.filter((r) => r.id !== id);
    saveRegs(updated);
    showToast('Waa la tirtiray', 'Xogta ardayga waa laga saaray diiwaanka.', 'info');
  };

  // Clear all registrations
  const handleClearAllRegistrations = () => {
    if (window.confirm('Ma hubtaa inaad rabto inaad tirtirto dhammaan diiwaanka is-qorista?')) {
      saveRegs([]);
      showToast('Waa la nadiifiyey', 'Dhammaan diiwaankii waa la eberyeeyey.', 'info');
    }
  };

  // Dynamic Course and Assignment States & Handling
  const [activeClassroomCourse, setActiveClassroomCourse] = useState<Course | null>(null);
  const [isClassroomOpen, setIsClassroomOpen] = useState(false);

  const handleAddCourse = (newCourse: Course) => {
    const updated = [newCourse, ...coursesList];
    setCoursesList(updated);
    localStorage.setItem('mac_academy_courses', JSON.stringify(updated));
    showToast('Koorso Cusub 📚', `Koorsada "${newCourse.title}" waa lagu daray liiska rasmiga ah.`, 'success');
  };

  const handleDeleteCourse = (id: string) => {
    const updated = coursesList.filter((c) => c.id !== id);
    setCoursesList(updated);
    localStorage.setItem('mac_academy_courses', JSON.stringify(updated));
    showToast('Koorso waa la tirtiray', 'Koorsada waa laga reebay liiska.', 'info');
  };

  const handleClearSubmissions = () => {
    setSubmissions([]);
    localStorage.removeItem('mac_academy_submissions');
    showToast('Waa la nadiifiyey', 'Dhammaan shaqooyinkii la gudbiyey waa la eberyeeyey.', 'info');
  };

  const handleEnterClassroom = (course: Course) => {
    setActiveClassroomCourse(course);
    setIsClassroomOpen(true);
  };

  const handleSubmitAssignmentBody = (courseTitle: string, assignmentText: string, responseBody: string) => {
    const matchReg = registrations.find(r => r.course === courseTitle);
    const studentName = matchReg ? matchReg.fullName : 'Arday Cilmi-doon ah';
    const studentPhone = matchReg ? matchReg.phone : '+252 63 4455563';

    const newSub: AssignmentSubmission = {
      id: 'sub_' + Math.random().toString(36).substr(2, 9),
      studentName,
      studentPhone,
      courseTitle,
      assignmentText,
      responseBody,
      date: new Date().toISOString()
    };

    const updated = [newSub, ...submissions];
    setSubmissions(updated);
    localStorage.setItem('mac_academy_submissions', JSON.stringify(updated));

    showToast('Assignment Guul ku dhacay! 🚀', `Shaqadaadii koorsada "${courseTitle}" waa la gaarsiiyay macalinka rasmiga ah.`, 'success');
  };

  // Handle submitting a review/testimonial
  const handleAddTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewText.trim() || !newReviewCourse) {
      showToast('Foom qabyo ah', 'Fadlan buuxi magacaaga, koorsada, iyo faalladaada.', 'error');
      return;
    }

    const testItem: Testimonial = {
      id: 'test_' + Math.random().toString(36).substr(2, 9),
      name: newReviewName.trim(),
      text: `"${newReviewText.trim()}"`,
      course: newReviewCourse,
      avatarSymbol: newReviewAvatar,
      rating: newReviewRating,
    };

    const updated = [testItem, ...testimonials];
    setTestimonials(updated);
    localStorage.setItem('mac_academy_testimonials', JSON.stringify(updated));

    // Clear form
    setNewReviewName('');
    setNewReviewText('');
    setNewReviewCourse('');
    setNewReviewRating(5);
    setTestimonialSuccessMsg(true);

    showToast('Faallo cusub 🌟', 'Waad ku mahadsantahay dhiirigelintaada! Faalladaada waa la soo bandhigay.', 'success');

    setTimeout(() => {
      setTestimonialSuccessMsg(false);
    }, 6000);
  };

  // Filter levels options
  const levels = ['Dhammaan', 'Bilowga', 'Dhexdhexaad', 'Horumarsan', 'Form 1', 'Form 2', 'Form 3', 'Form 4'];

  // Filter courses based on selection
  const filteredCourses = selectedLevelFilter === 'Dhammaan'
    ? coursesList
    : coursesList.filter(c => c.level === selectedLevelFilter);

  // FAQs Data
  const faqs = [
    {
      q: 'Fasallada ma waxay u baxaan qaab Online ah mise Offline?',
      a: 'Maxamed Cali Academy waxay bixisaa labadaba! Waxaad ku baran kartaa online adigoo jooga gurigaaga (Live Zoom classes & duubitaan), ama waxaad imaan kartaa xaruntayada ku taal magaalada Boorama iyo xarunta weyn ee Muqdisho si aad isugu soo dhiibto fasallada.'
    },
    {
      q: 'Miyaan helayaa Shahaado marka aan koorsada dhameeyo?',
      a: 'Haa, arday kasta oo dhameysta ugu yaraan 85% casharrada oo soo guda-geliya assignment-yada iyo imtixaannada kama dambaysta ah, waxaa la siinayaa shahaadada rasmiga ah.'
    },
    {
      q: 'Sidee ayaan ula xiriiri karaa Macalinka haddii aan dhibaato la kulmo?',
      a: 'Waxaad si toos ah ulaxiriiri kartaa maamulka iska leh lambarka kor ku xusan ee +252 63 4455563 oo ku yaal magaalada Boorama, ama waxaad ku soo kalatiri kartaa badhanka xiriirka ee WhatsApp-ka.'
    },
    {
      q: 'Sidee loo bixiyaa lacagta casharrada?',
      a: 'Diiwaangelinta koowaad waa bilaash (Free Trial)! Lacagaha koorsooyinka waxaa lagu bixin karaa habka fudud ee mobile-ka (Zaad: 063-4455563) dhammaadka bisha marka koorsada loo dhameeyo.'
    }
  ];

  return (
    <div className={`min-h-screen ${isLightMode ? 'bg-[#f8fafc] text-slate-800' : 'bg-[#020617] text-slate-100'} font-sans antialiased overflow-x-hidden transition-colors duration-300`}>
      
      {/* ── BACKGROUND AMBIENT GLOWS ── */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className={`absolute top-[-10%] left-[-10%] h-[600px] w-[600px] rounded-full blur-[130px] glow-amber transition-all duration-300 ${isLightMode ? 'bg-amber-500/2 opacity-30' : 'bg-amber-500/5'}`} />
        <div className={`absolute bottom-[15%] right-[-10%] h-[650px] w-[650px] rounded-full blur-[140px] glow-blue transition-all duration-300 ${isLightMode ? 'bg-sky-500/2 opacity-20' : 'bg-sky-500/5'}`} />
      </div>

      {/* ── HEADER & NAVIGATION ── */}
      <header className={`sticky top-0 z-40 w-full border-b transition-colors duration-300 ${isLightMode ? 'border-slate-200 bg-white/90 shadow-[0_1px_3px_rgba(15,23,42,0.03)]' : 'border-slate-900 bg-[#020617]/85'} backdrop-blur-xl`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 text-xl font-black font-serif tracking-tight text-amber-500 hover:text-amber-400 transition">
            <Icons.GraduationCap className="h-7 w-7 stroke-[1.8] text-amber-500" />
            <span>
              Maxamed Cali{' '}
              <span className={`font-sans font-extrabold text-xs border px-2 py-0.5 rounded-full ml-1 select-none transition-colors duration-300 ${
                isLightMode ? 'bg-slate-100 border-slate-200 text-slate-800' : 'bg-slate-800 border-slate-700 text-slate-100'
              }`}>
                ACADEMY
              </span>
            </span>
          </a>

          {/* Navigation links - Desktop */}
          <nav className="hidden items-center gap-8 md:flex">
            <a href="#courses" className={`text-sm font-bold transition hover:text-amber-500 ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>Koorsooyin</a>
            <a href="#howworks" className={`text-sm font-bold transition hover:text-amber-500 ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>Habka</a>
            <a href="#teachers" className={`text-sm font-bold transition hover:text-amber-500 ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>Macallimiin</a>
            <a href="#reviews" className={`text-sm font-bold transition hover:text-amber-500 ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>Faallooyinka</a>
            <a href="#faq" className={`text-sm font-bold transition hover:text-amber-500 ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>Su'aalaha</a>
            
            {registrations.length > 0 && (
              <a href="#admin" className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border transition duration-305 ${
                isLightMode ? 'bg-amber-500/10 border-amber-500/30 text-amber-700 hover:bg-amber-500/20' : 'bg-amber-500/10 border-amber-500/20 text-amber-400 hover:bg-amber-500/20'
              }`}>
                <Icons.Database className="h-3 w-3" />
                Diiwaanka ({registrations.length})
              </a>
            )}
          </nav>

          {/* Action Call for Desktop */}
          <div className="hidden items-center gap-4 md:flex">
            {/* Theme Switcher Button */}
            <button
              onClick={toggleTheme}
              className={`rounded-xl p-2.5 border transition-all duration-200 cursor-pointer ${
                isLightMode
                  ? 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  : 'border-slate-800 bg-slate-900/40 text-slate-400 hover:bg-slate-900 hover:text-amber-400'
              }`}
              title={isLightMode ? "U badal Habka Habeenka" : "U badal Habka Maalinta"}
            >
              {isLightMode ? (
                <Icons.Moon className="h-4.5 w-4.5 stroke-[2]" />
              ) : (
                <Icons.Sun className="h-4.5 w-4.5 stroke-[2] text-amber-500" />
              )}
            </button>

            <button
              onClick={handleGeneralJoin}
              className="rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-md shadow-amber-500/10 transition duration-200 hover:brightness-110 active:scale-95 cursor-pointer"
            >
              Bilow Hadda
            </button>
          </div>

          {/* Mobile Right Container */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              className={`rounded-xl p-2.5 border transition-all duration-200 cursor-pointer ${
                isLightMode
                  ? 'border-slate-200 bg-slate-50 text-slate-700'
                  : 'border-slate-800 bg-slate-900/40 text-slate-400 hover:bg-slate-900'
              }`}
              title={isLightMode ? "Habka Habeenka" : "Habka Maalinta"}
            >
              {isLightMode ? <Icons.Moon className="h-4.5 w-4.5" /> : <Icons.Sun className="h-4.5 w-4.5 text-amber-500" />}
            </button>

            {/* Hamburger Trigger - Mobile */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`rounded-xl p-1.5 transition md:hidden border ${
                isLightMode
                  ? 'border-slate-200 text-slate-655 hover:bg-slate-100 text-slate-805'
                  : 'border-slate-900 text-slate-400 hover:bg-slate-900 hover:text-white'
              }`}
            >
              {isMobileMenuOpen ? <Icons.X className="h-6 w-6" /> : <Icons.Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className={`border-t px-6 py-4 md:hidden transition-colors duration-300 ${isLightMode ? 'border-slate-200 bg-white' : 'border-slate-900 bg-slate-950'}`}
            >
              <div className="flex flex-col gap-4">
                <a
                  href="#courses"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-sm font-bold hover:text-amber-500 ${isLightMode ? 'text-slate-700' : 'text-slate-400'}`}
                >
                  Koorsooyin
                </a>
                <a
                  href="#howworks"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-sm font-bold hover:text-amber-500 ${isLightMode ? 'text-slate-700' : 'text-slate-400'}`}
                >
                  Habka
                </a>
                <a
                  href="#teachers"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-sm font-bold hover:text-amber-500 ${isLightMode ? 'text-slate-700' : 'text-slate-400'}`}
                >
                  Macallimiin
                </a>
                <a
                  href="#reviews"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-sm font-bold hover:text-amber-500 ${isLightMode ? 'text-slate-700' : 'text-slate-400'}`}
                >
                  Faallooyinka
                </a>
                <a
                  href="#faq"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-sm font-bold hover:text-amber-500 ${isLightMode ? 'text-slate-700' : 'text-slate-400'}`}
                >
                  Su'aalaha
                </a>

                {registrations.length > 0 && (
                  <a
                    href="#admin"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex w-fit items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold border transition-colors duration-300 ${
                      isLightMode 
                        ? 'bg-amber-500/10 border-amber-500/30 text-amber-700' 
                        : 'bg-amber-500/10 border-amber-500/25 text-amber-400'
                    }`}
                  >
                    <Icons.Database className="h-3.5 w-3.5" />
                    Diiwaanka Ardayda ({registrations.length})
                  </a>
                )}

                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    handleGeneralJoin();
                  }}
                  className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 py-2.5 text-center text-sm font-bold text-slate-950 cursor-pointer"
                >
                  Isdiiwaangeli Bilaash
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── HERO SECTION ── */}
      <section className="relative overflow-hidden pt-12 pb-20 md:py-28 lg:py-36">
        
        {/* Subtle grid background pattern */}
        <div 
          className="absolute inset-0 bg-[linear-gradient(rgba(245,158,11,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(245,158,11,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" 
          style={{ maskImage: 'radial-gradient(circle at 50% 50%, black, transparent 80%)', WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black, transparent 80%)' }}
        />

        <div className="relative mx-auto max-w-5xl px-6 text-center">
          
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-black tracking-widest uppercase text-amber-400 shadow-inner"
          >
            <Icons.Sparkles className="h-3.5 w-3.5 text-amber-500" />
            Academiyaha #1 Soomaaliyeed ee Teknoolojiyada
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className={`mt-6 font-serif text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl ${isLightMode ? 'text-slate-950 font-black' : 'text-white'}`}
          >
            Barashada ku <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-amber-400 to-sky-400">
              Horumar
              <span className="absolute bottom-1 left-0 h-1 w-full bg-gradient-to-r from-amber-500 to-transparent rounded" />
            </span>
            <br />
            Mustaqbalkaaga Cusub
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className={`mx-auto mt-6 max-w-2xl text-base leading-relaxed sm:text-lg md:text-xl transition-colors duration-300 ${isLightMode ? 'text-slate-700' : 'text-slate-400'}`}
          >
            Maxamed Cali Academy waxay ku siinaysaa waxbarasho aad u tayo leh oo online & offline ah si aad ugu guulaysato xirfad, shaqo abuuris, iyo dhisidda shirkadaada gaarka ah.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-8 flex flex-wrap justify-center gap-4"
          >
            <button
              onClick={handleGeneralJoin}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-8 py-4 text-base font-extrabold text-slate-950 shadow-2xl shadow-amber-500/15 transition duration-200 hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              Isdiiwaangeli — Bilaash buuxa
              <Icons.Plus className="h-5 w-5 text-slate-950" />
            </button>
            <a
              href="#courses"
              className={`flex items-center gap-2 rounded-xl border px-8 py-4 text-base font-bold transition duration-200 ${
                isLightMode 
                  ? 'border-slate-205 border-slate-200 bg-white text-slate-750 hover:bg-slate-50 hover:text-slate-950' 
                  : 'border-slate-800 bg-slate-900/60 text-slate-200 hover:border-amber-500/40 hover:bg-slate-900'
              }`}
            >
              Arag Koorsooyinka
              <Icons.ArrowDown className="h-4 w-4 text-slate-400" />
            </a>
          </motion.div>

          {/* Trust points and counters */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className={`mt-16 grid grid-cols-2 gap-4 rounded-3xl border p-6 backdrop-blur-md sm:grid-cols-4 sm:p-8 transition-colors duration-300 ${
              isLightMode 
                ? 'border-slate-200 bg-white/70 shadow-sm' 
                : 'border-slate-800 bg-slate-900/40'
            }`}
          >
            <div>
              <div className="font-serif text-3xl font-black text-amber-500 sm:text-4xl">2,400+</div>
              <div className={`mt-1 text-[10px] uppercase tracking-wider font-extrabold ${isLightMode ? 'text-slate-500' : 'text-slate-500'}`}>Arday Qalin-jabisay</div>
            </div>
            <div className={`border-l pl-2 sm:pl-4 transition-colors ${isLightMode ? 'border-slate-200' : 'border-slate-800/80'}`}>
              <div className="font-serif text-3xl font-black text-amber-500 sm:text-4xl">6</div>
              <div className={`mt-1 text-[10px] uppercase tracking-wider font-extrabold ${isLightMode ? 'text-slate-500' : 'text-slate-500'}`}>Maaddooyin Muhiim ah</div>
            </div>
            <div className={`border-l pl-2 sm:pl-4 col-span-1 transition-colors ${isLightMode ? 'border-slate-200' : 'border-slate-800/80'}`}>
              <div className="font-serif text-3xl font-black text-amber-500 sm:text-4xl">96%</div>
              <div className={`mt-1 text-[10px] uppercase tracking-wider font-extrabold ${isLightMode ? 'text-slate-500' : 'text-slate-500'}`}>Ku Qanacsanaanta</div>
            </div>
            <div className={`border-l pl-2 sm:pl-4 transition-colors ${isLightMode ? 'border-slate-200' : 'border-slate-800/80'}`}>
              <div className="font-serif text-3xl font-black text-amber-500 sm:text-4xl">12</div>
              <div className={`mt-1 text-[10px] uppercase tracking-wider font-extrabold ${isLightMode ? 'text-slate-500' : 'text-slate-500'}`}>Khubaro Fasallada</div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ── HEERKA DHAHDA: COURSES SHOWCASE ── */}
      <section className={`border-y py-16 md:py-24 transition-colors duration-300 ${
        isLightMode 
          ? 'bg-slate-50/50 border-slate-200' 
          : 'bg-slate-950/40 border-slate-900'
      }`} id="courses">
        <div className="mx-auto max-w-7xl px-6">
          
          <div className={`flex flex-col items-start justify-between gap-6 border-b pb-10 md:flex-row md:items-end ${isLightMode ? 'border-slate-200' : 'border-slate-900'}`}>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-[10px] font-black tracking-widest uppercase text-amber-500">
                📖 Koorsooyin Casri ah
              </span>
              <h2 className={`mt-4 font-serif text-3xl font-extrabold sm:text-4xl ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
                Waxbarasho Aad u Ballaaran 📚
              </h2>
              <p className={`mt-2 max-w-md text-xs leading-relaxed ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
                Koorsooyinkeena ku baxa Afka hooyo waxaa loo qaabeeyey hab cilmiyeed casri ah si kor loogu qaado fahamka ardayga.
              </p>
            </div>

            {/* Filter buttons */}
            <div className="flex flex-wrap gap-1.5 md:self-end">
              {levels.map((level) => (
                <button
                  key={level}
                  onClick={() => setSelectedLevelFilter(level)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                    selectedLevelFilter === level
                      ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/15'
                      : (isLightMode 
                          ? 'border border-slate-200 bg-white text-slate-600 hover:border-amber-400 hover:text-amber-600 shadow-xs' 
                          : 'border border-slate-800 bg-slate-900/30 text-slate-400 hover:border-amber-500/30 hover:text-white')
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Courses Grid */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onEnroll={handleQuickEnroll}
                  isLightMode={isLightMode}
                  isEnrolled={registrations.some(r => r.course === course.title)}
                  onEnterClassroom={handleEnterClassroom}
                />
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* ── "SIDA UU U SHAQEEYO" SECTION ── */}
      <section className="py-16 md:py-24" id="howworks">
        <div className="mx-auto max-w-4xl px-6">
          
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-[10px] font-black tracking-widest uppercase text-amber-500">
              🔄 Habka Barashada
            </span>
            <h2 className={`mt-4 font-serif text-3xl font-extrabold sm:text-4xl ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
              Sida ay u Shaqayso Academiyahu
            </h2>
            <p className={`mx-auto mt-2 max-w-lg text-xs transition-colors duration-300 ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
              Kaliya afar tallaabo oo fudud ayaad ku bilaabi kartaa barashada naqshada kugu habboon.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {steps.map((st, idx) => (
              <motion.div
                key={st.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`flex gap-4 rounded-3xl border p-6 shadow-md backdrop-blur-md transition-all duration-300 ${
                  isLightMode 
                    ? 'border-slate-200 bg-white hover:border-amber-500/30' 
                    : 'border-slate-800 bg-slate-900/40 hover:border-amber-500/20'
                }`}
              >
                <div className={`font-serif text-4xl font-black select-none ${isLightMode ? 'text-amber-500/30' : 'text-amber-500/20'}`}>{st.num}</div>
                <div>
                  <h4 className={`text-sm font-bold ${isLightMode ? 'text-slate-900 font-extrabold' : 'text-white'}`}>{st.title}</h4>
                  <p className={`mt-2 text-xs leading-relaxed ${isLightMode ? 'text-slate-650 text-slate-600' : 'text-slate-400'}`}>{st.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ── TEACHERS SECTION ── */}
      <section className={`border-y py-16 md:py-24 transition-colors duration-300 ${
        isLightMode 
          ? 'bg-slate-50/50 border-slate-200' 
          : 'bg-slate-950/40 border-slate-900'
      }`} id="teachers">
        <div className="mx-auto max-w-5xl px-6">
          
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-[10px] font-black tracking-widest uppercase text-amber-500">
              👨‍🏫 Macallimiinta Sharafta leh
            </span>
            <h2 className={`mt-4 font-serif text-3xl font-extrabold sm:text-4xl ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
              Kooxda Macallimiinta Aqoonta weyn leh
            </h2>
            <p className={`mx-auto mt-2 max-w-md text-xs transition-colors duration-300 ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
              Barayaashayadu waa khubaro khibrad gaar ah u leh arrimaha ay barayaan ardayda, kana soo shaqeeyay shirkado caalami ah.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teachers.map((teacher, idx) => (
              <motion.div
                key={teacher.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`group rounded-3xl border p-5 text-center transition-all duration-300 cursor-default ${
                  isLightMode 
                    ? 'border-slate-200 bg-white hover:border-amber-500/25 hover:shadow-lg' 
                    : 'border-slate-800 bg-slate-900/40 hover:border-amber-500/25 hover:bg-slate-900 hover:shadow-lg hover:shadow-amber-500/5'
                }`}
              >
                <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full text-2xl border transition-all duration-300 ${
                  isLightMode 
                    ? 'bg-amber-500/5 border-slate-200' 
                    : 'bg-gradient-to-tr from-amber-500/10 to-sky-500/10 border-slate-800 shadow-inner group-hover:scale-105'
                }`}>
                  {teacher.avatarSymbol}
                </div>
                <h4 className={`mt-4 font-serif text-base font-bold ${isLightMode ? 'text-slate-900' : 'text-white'}`}>{teacher.name}</h4>
                <div className="mt-1 text-xs font-semibold text-amber-500">{teacher.role}</div>
                <p className={`mt-3 text-xs leading-relaxed ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>{teacher.bio}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ── TESTIMONIALS SECTION (WITH INTERACTIVE FEEDBACK) ── */}
      <section className="py-16 md:py-24" id="reviews">
        <div className="mx-auto max-w-6xl px-6">
          
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-[10px] font-black tracking-widest uppercase text-amber-500">
              💬 Ra'yiga Macaamiisha
            </span>
            <h2 className={`mt-4 font-serif text-3xl font-extrabold sm:text-4xl ${isLightMode ? 'text-slate-900 font-extrabold' : 'text-white'}`}>
              Ardaydayadu Maxay Yiraahdeen
            </h2>
            <p className={`mx-auto mt-2 max-w-md text-xs transition-colors duration-300 ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
              Guusha ardaydayadu waa dhiirigelinteena. Halkan kaga bogo qaar ka mid ah faallooyinkooda ama adiguba qor dhiirigelin!
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            
            {/* Reviews display grid */}
            <div className="lg:col-span-2 space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
              <div className="grid gap-4 sm:grid-cols-2">
                <AnimatePresence initial={false}>
                  {testimonials.map((test) => (
                    <motion.div
                      key={test.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className={`rounded-3xl border p-5 shadow-xs flex flex-col justify-between transition-all duration-300 ${
                        isLightMode 
                          ? 'border-slate-205 border-slate-200 bg-white hover:border-amber-500/20 shadow-sm shadow-slate-100/40' 
                          : 'border-slate-800 bg-slate-900/40 hover:border-amber-500/10'
                      }`}
                    >
                      <div>
                        {/* Rating stars */}
                        <div className="flex gap-0.5 text-amber-500 mb-3">
                          {Array.from({ length: test.rating }).map((_, i) => (
                            <Icons.Star key={i} className="h-3 w-3 fill-amber-500 stroke-none" />
                          ))}
                        </div>
                        <p className={`text-xs italic leading-relaxed text-left ${isLightMode ? 'text-slate-700' : 'text-slate-200'}`}>
                          {test.text}
                        </p>
                      </div>

                      <div className={`mt-4 flex items-center gap-3 border-t pt-3 ${isLightMode ? 'border-slate-100' : 'border-slate-800/60'}`}>
                        <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm border ${
                          isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-slate-950 border-slate-800'
                        }`}>
                          {test.avatarSymbol}
                        </div>
                        <div className="text-left">
                          <h5 className={`text-xs font-bold ${isLightMode ? 'text-slate-900' : 'text-white'}`}>{test.name}</h5>
                          <span className="text-[10px] text-amber-500 font-bold">{test.course}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Interactive Review writer box */}
            <div className={`rounded-3xl border p-6 shadow-md transition-all duration-300 ${
              isLightMode 
                ? 'border-slate-200 bg-white shadow-sm' 
                : 'border-slate-800 bg-slate-900/60 shadow-amber-500/2'
            }`}>
              <h4 className="flex items-center gap-2 font-serif text-lg font-black text-amber-500">
                <Icons.MessageSquareQuote className="h-5 w-5 text-amber-500" />
                Oo reeb ra'yigaaga ✦
              </h4>
              <p className={`mt-1 text-xs ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
                Wax ma ka baratay academy-da? Fadlan nala wadaag khibradaada si aad u dhiirigeliso ardayda kale!
              </p>

              <form onSubmit={handleAddTestimonial} className="mt-6 space-y-3.5 text-left">
                
                {/* Reviewer Name */}
                <div>
                  <label className={`mb-1 block text-[10px] uppercase tracking-wider font-bold ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}> Magacaaga kugu qoran </label>
                  <input
                    type="text"
                    value={newReviewName}
                    onChange={(e) => setNewReviewName(e.target.value)}
                    placeholder="Tusaale: Nuux Cabdi"
                    className={`w-full rounded-xl border px-3 py-2 text-xs outline-none focus:border-amber-500 ${
                      isLightMode 
                        ? 'border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:bg-white' 
                        : 'border-slate-800 bg-slate-955/60 bg-slate-955 bg-slate-950/60 text-slate-200 placeholder-slate-600 focus:bg-slate-950'
                    }`}
                  />
                </div>

                {/* Reviewer Course select */}
                <div>
                  <label className={`mb-1 block text-[10px] uppercase tracking-wider font-bold ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}> Koorsadii aad baratay </label>
                  <select
                    value={newReviewCourse}
                    onChange={(e) => setNewReviewCourse(e.target.value)}
                    className={`w-full cursor-pointer rounded-xl border px-3 py-2 text-xs outline-none focus:border-amber-500 ${
                      isLightMode 
                        ? 'border-slate-200 bg-slate-50 text-slate-800 focus:bg-white' 
                        : 'border-slate-800 bg-slate-950/60 text-slate-200 focus:bg-slate-950'
                    }`}
                  >
                    <option value="" className={isLightMode ? 'bg-white text-slate-400' : 'bg-slate-950 text-slate-500'}>Dooro koorsadaada...</option>
                    {coursesList.map(c => (
                      <option key={c.id} value={c.title} className={isLightMode ? 'bg-white text-slate-805' : 'bg-slate-950'}>{c.title}</option>
                    ))}
                    <option value="Maaddo kale" className={isLightMode ? 'bg-white text-slate-805' : 'bg-slate-950'}>Maaddo kale</option>
                  </select>
                </div>

                {/* Stars and avatar symbol selection */}
                <div className="grid grid-cols-2 gap-3">
                  {/* Rating Selector */}
                  <div>
                    <label className={`mb-1 block text-[10px] uppercase tracking-wider font-bold ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}> Qiimeynta (Stars) </label>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setNewReviewRating(star)}
                          className="text-amber-500 transition hover:scale-110 cursor-pointer"
                        >
                          <Icons.Star
                            className={`h-4.5 w-4.5 ${
                              star <= newReviewRating ? 'fill-amber-500 text-amber-500' : (isLightMode ? 'text-slate-350' : 'text-slate-700')
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Emoji selector */}
                  <div>
                    <label className={`mb-1 block text-[10px] uppercase tracking-wider font-bold ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}> Dooro Avatar </label>
                    <div className="flex gap-1">
                      {['😊', '🙋‍♀️', '🧑', '😎', '🎓'].map((emoji) => (
                        <button
                          type="button"
                          key={emoji}
                          onClick={() => setNewReviewAvatar(emoji)}
                          className={`flex h-6 w-6 items-center justify-center rounded-lg text-xs transition-all cursor-pointer ${
                            newReviewAvatar === emoji 
                              ? 'bg-amber-500 text-slate-950 font-bold' 
                              : (isLightMode 
                                  ? 'bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-700' 
                                  : 'bg-slate-950 border border-slate-800 hover:bg-slate-900 text-slate-300')
                          }`}
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Review Text comment */}
                <div>
                  <label className={`mb-1 block text-[10px] uppercase tracking-wider font-bold ${isLightMode ? 'text-slate-650' : 'text-slate-400'}`}> Faalladaada (Review) </label>
                  <textarea
                    rows={3}
                    value={newReviewText}
                    onChange={(e) => setNewReviewText(e.target.value)}
                    placeholder="Ku qor halkan dhiirigelintaada ama khibradaada..."
                    className={`w-full rounded-xl border p-3 text-xs outline-none resize-none ${
                      isLightMode 
                        ? 'border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:bg-white' 
                        : 'border-slate-800 bg-slate-950/60 text-slate-200 placeholder-slate-600 focus:bg-slate-950'
                    }`}
                  />
                </div>

                {/* Success feedback inside card */}
                {testimonialSuccessMsg && (
                  <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 p-2 text-center text-[10px] text-amber-400 font-bold">
                    Ra'yigaaga waa la diwaan geliyey! Waad ku mahadsantahay.
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 py-2.5 text-xs font-extrabold text-slate-950 shadow-sm transition hover:brightness-110 cursor-pointer"
                >
                  Qor Faallo ✦
                </button>
              </form>
            </div>

          </div>

        </div>
      </section>

      {/* ── INTERACTIVE FAQ SECTION ── */}
      <section className={`border-y py-16 md:py-24 transition-colors duration-300 ${
        isLightMode 
          ? 'bg-slate-50/50 border-slate-200' 
          : 'bg-slate-950/40 border-slate-900'
      }`} id="faq">
        <div className="mx-auto max-w-3xl px-6">
          
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-[10px] font-black tracking-widest uppercase text-amber-500">
              ❓ Su'aalo Badanaa la weydiiyo
            </span>
            <h2 className={`mt-4 font-serif text-3xl font-extrabold ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
              Wax ka baro Arrimaha inta badan la is-weydiiyo
            </h2>
            <p className={`mx-auto mt-2 max-w-md text-xs transition-colors duration-300 ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
              Halkan waxaad uga jawaabi kartaa su'aalaha caadiga ah ee ardaydu qabaan ka hor intaanay is-diiwaangelin.
            </p>
          </div>

          <div className="mt-10 space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isLightMode 
                      ? 'border-slate-200 bg-white hover:border-amber-400 hover:bg-slate-50/40 shadow-xs' 
                      : 'border-slate-800 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/80'
                  }`}
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className={`flex w-full items-center justify-between p-5 text-left text-sm font-bold cursor-pointer transition-colors ${
                      isLightMode ? 'text-slate-805 text-slate-800' : 'text-slate-200'
                    }`}
                  >
                    <span>{faq.q}</span>
                    <Icons.ChevronDown
                      className={`h-4 w-4 text-amber-500 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className={`border-t p-5 text-xs leading-relaxed transition-all duration-300 ${
                          isLightMode 
                            ? 'border-slate-100 bg-slate-50/50 text-slate-655 text-slate-700' 
                            : 'border-slate-800/80 bg-slate-950/45 text-slate-400'
                        }`}>
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ── LOCAL DATABASE / ADMIN SECTION (For live client interactivity validation) ── */}
      <section className={`py-16 md:py-24 transition-colors duration-300 ${isLightMode ? 'bg-slate-100/50' : 'bg-[#020617]'}`} id="admin">
        <div className="mx-auto max-w-5xl px-6">
          <AdminPanel
            registrations={registrations}
            onDelete={handleDeleteRegistration}
            onClearAll={handleClearAllRegistrations}
            isLightMode={isLightMode}
            courses={coursesList}
            onAddCourse={handleAddCourse}
            onDeleteCourse={handleDeleteCourse}
            submissions={submissions}
            onClearSubmissions={handleClearSubmissions}
          />
        </div>
      </section>

      {/* ── CALL TO ACTION BANNER ── */}
      <section className={`relative overflow-hidden border-y py-20 text-center transition-all duration-300 ${
        isLightMode 
          ? 'border-slate-200 bg-white' 
          : 'border-slate-900 bg-gradient-to-b from-transparent to-slate-900/40'
      }`}>
        <div className="mx-auto max-w-4xl px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-[10px] font-black tracking-widest uppercase text-amber-500">🚀 Maanta Bilaaba</span>
          <h2 className={`mt-4 font-serif text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl ${isLightMode ? 'text-slate-950 font-black' : 'text-white'}`}>
            Ku dhiso mustaqbal barwaaqo ah adigoo gurigaaga jooga
          </h2>
          <p className={`mx-auto mt-4 max-w-lg text-xs leading-relaxed ${isLightMode ? 'text-slate-650 text-slate-600' : 'text-slate-400'}`}>
            Ku biir kumaan arday oo maanta hormood u ah barashada tiknoolojiyada. Qiimuhu waa mid aad u jaban, tayaduna waa tii ugu dambaysay!
          </p>
          <div className="mt-8 flex justify-center">
            <button
              onClick={handleGeneralJoin}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-10 py-4 text-base font-extrabold text-slate-950 shadow-xl shadow-amber-500/10 hover:brightness-110 cursor-pointer"
            >
              Diiwaangeli Hadda — Waa Bilaash
              <Icons.Sparkles className="h-4 w-4 text-slate-950" />
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER STYLE ── */}
      <footer className={`border-t py-12 text-xs transition-colors duration-300 ${
        isLightMode 
          ? 'border-slate-200 bg-[#f1f5f9] text-slate-600' 
          : 'border-slate-900 bg-[#020617] text-slate-400'
      }`}>
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
            
            {/* Column 1: Brand */}
            <div className="space-y-4">
              <a href="#" className="flex items-center gap-2 text-base font-black font-serif text-amber-500 hover:text-amber-400 transition">
                <Icons.GraduationCap className="h-6 w-6 text-amber-500" />
                <span>Maxamed Cali Academy</span>
              </a>
              <p className={`leading-relaxed ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
                Academiyaha ugu wanaagsan ee dalka ee aad ka baran karto cilmiga softweerka, barashada mashiinka, qaabaynta websiteyada iyo kobcinta ganacasiyada yaryar.
              </p>
            </div>

            {/* Column 2: Courses */}
            <div>
              <h4 className={`font-bold mb-4 ${isLightMode ? 'text-slate-900' : 'text-white'}`}>Koorsooyinka ugu muhiimsan</h4>
              <ul className={`space-y-2 ${isLightMode ? 'text-slate-605' : 'text-slate-400'}`}>
                <li><a href="#courses" className="hover:text-amber-500 transition">Web Development</a></li>
                <li><a href="#courses" className="hover:text-amber-500 transition">Machine Learning & AI</a></li>
                <li><a href="#courses" className="hover:text-amber-500 transition">Luqadda Ingiriisiga</a></li>
                <li><a href="#courses" className="hover:text-amber-500 transition">Barashada Kombiyuutarka</a></li>
              </ul>
            </div>

            {/* Column 3: Quick Links */}
            <div>
              <h4 className={`font-bold mb-4 ${isLightMode ? 'text-slate-900' : 'text-white'}`}>Ururka/Links</h4>
              <ul className={`space-y-2 ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
                <li><a href="#howworks" className="hover:text-amber-500 transition">Sidee u shaqaysaa</a></li>
                <li><a href="#teachers" className="hover:text-amber-500 transition">Macallimiinta</a></li>
                <li><a href="#reviews" className="hover:text-amber-500 transition">Qoraalada ardayda</a></li>
                <li><a href="#faq" className="hover:text-amber-500 transition">FAQ / Sallaan</a></li>
              </ul>
            </div>

            {/* Column 4: Contact links */}
            <div>
              <h4 className={`font-bold mb-4 ${isLightMode ? 'text-slate-900' : 'text-white'}`}>Xiriirka & Cinwaanka</h4>
              <ul className={`space-y-2.5 ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
                <li className="flex items-center gap-2">
                  <Icons.Mail className="h-4 w-4 text-sky-400" />
                  <span>info@maxamedcali.academy</span>
                </li>
                <li className="flex items-center gap-2">
                  <Icons.Phone className="h-4 w-4 text-amber-500" />
                  <span>063-4455563</span>
                </li>
                <li className="flex items-center gap-2">
                  <Icons.MapPin className="h-4 w-4 text-amber-500" />
                  <span>Boorama, Awdal, Somaliland - Area Xalane, Fooldhaqa</span>
                </li>
              </ul>
            </div>
          </div>

          <div className={`mt-12 flex flex-col items-center justify-between gap-4 border-t pt-6 sm:flex-row text-[11px] ${
            isLightMode ? 'border-slate-200 text-slate-500' : 'border-slate-900 text-slate-500'
          }`}>
            <p>© {new Date().getFullYear()} Maxamed Cali Academy. Xuquuqda oo dhan waa dhawran yihiin.</p>
            <p className="flex items-center gap-1 text-amber-500 font-bold">
              <span>Dhisidda Shakhsiyadda & Mustaqbalka Berri 🌟</span>
            </p>
          </div>
        </div>
      </footer>

      {/* ── FLOATING ACTION BUTTONS (REGISTER & WHATSAPP CHAT) ── */}
      <div className="fixed bottom-6 right-6 z-30 flex flex-col gap-3">
        {/* Floating Register Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleGeneralJoin}
          className="flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 shadow-2xl shadow-amber-500/20 cursor-pointer group relative"
          title={language === 'en' ? "Register Now" : "Isdiiwaangeli Hadda"}
        >
          <Icons.UserPlus className="h-5 w-5 text-slate-950" />
          {/* Custom tooltip sliding-hover label */}
          <span className="absolute right-14 opacity-0 group-hover:opacity-100 transition-all duration-200 bg-slate-900 border border-slate-800 text-white text-[10px] font-black tracking-wider px-2.5 py-1.5 rounded-lg whitespace-nowrap shadow-xl">
            {language === 'en' ? "REGISTER" : "IS-DIIWAANGELI"}
          </span>
        </motion.button>

        {/* Floating WhatsApp Direct Chat Button */}
        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href={`https://wa.me/252634455563?text=${encodeURIComponent(
            language === 'en'
              ? 'Hello Mohamed Ali Academy! I am interested in inquiring about your upcoming courses.'
              : 'Asc Maxamed Cali Academy! Waxaan rabaa in aan wax ka ogaado koorsooyinka aad bixisaaan.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-2xl shadow-emerald-500/20 cursor-pointer group relative hover:from-emerald-400 hover:to-teal-400"
          title={language === 'en' ? "Chat with Us" : "Nala hadal (WhatsApp)"}
        >
          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <Icons.MessageCircle className="h-5.5 w-5.5 text-white" />
          {/* Custom tooltip sliding-hover label */}
          <span className="absolute right-14 opacity-0 group-hover:opacity-100 transition-all duration-200 bg-slate-900 border border-slate-800 text-white text-[10px] font-black tracking-wider px-2.5 py-1.5 rounded-lg whitespace-nowrap shadow-xl">
            {language === 'en' ? "CHAT WITH US" : "NALA SOO XIRIIR"}
          </span>
        </motion.a>
      </div>

      {/* ── ENTRY REGISTRATION FORM MODAL ── */}
      <RegistrationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleEnrollment}
        courses={coursesList}
        preselectedCourse={preselectedCourse}
        isLightMode={isLightMode}
        language={language}
      />

      {/* ── STUDENT VIRTUAL CLASSROOM MODAL ── */}
      <ClassroomModal
        isOpen={isClassroomOpen}
        onClose={() => setIsClassroomOpen(false)}
        course={activeClassroomCourse}
        studentName={
          activeClassroomCourse 
            ? (registrations.find(r => r.course === activeClassroomCourse.title)?.fullName || 'Ardayga Koorsada') 
            : 'Ardayga Koorsada'
        }
        studentPhone={
          activeClassroomCourse 
            ? (registrations.find(r => r.course === activeClassroomCourse.title)?.phone || '+252 63 4455563') 
            : '+252 63 4455563'
        }
        onSubmitAssignment={handleSubmitAssignmentBody}
        isLightMode={isLightMode}
        submissions={submissions}
      />

      {/* ── TOAST CONTAINER ── */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: 30, x: 50 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className={`fixed bottom-6 left-6 md:left-auto md:right-6 z-50 flex max-w-sm gap-3 rounded-2xl border p-4 shadow-xl ${
              isLightMode 
                ? 'border-slate-200 bg-white text-slate-800 shadow-[0_10px_30px_rgba(0,0,0,0.06)]' 
                : 'border-slate-800 bg-slate-900 text-white'
            }`}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
              {toast.type === 'success' ? (
                <Icons.CheckCircle2 className="h-5 w-5" />
              ) : toast.type === 'error' ? (
                <Icons.AlertTriangle className="h-5 w-5 text-rose-400" />
              ) : (
                <Icons.Info className="h-5 w-5 text-sky-400" />
              )}
            </div>
            <div>
              <h5 className={`text-xs font-bold ${isLightMode ? 'text-slate-900' : 'text-white'}`}>{toast.title}</h5>
              <p className={`mt-1 text-[11px] leading-normal ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>{toast.message}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
