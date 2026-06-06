import { Course, Teacher, Testimonial, Step } from './types';

export const courses: Course[] = [
  {
    id: 'kombiyuutar',
    title: 'Barashada Kombiyuutarka',
    level: 'Bilowga',
    description: 'Koorsadan dhammaystiran ee barashada aasaaska kombiyuutarka (Basic Computer), nidaamyada ku shaqaynta ee Windows 7 & Windows 10/11, iyo barashada gaarka ah ee barnaamijyada xafiiska Microsoft Word, Excel, PowerPoint, Access, iyo aasaaska Adobe Photoshop si aad u hantido xirfad tignoolaji oo aad u diyaargarowdo shaqo.',
    duration: '8 Asbuuc',
    students: 340,
    rating: 4.9,
    icon: 'Laptop',
    modulesCount: 7,
    lessonsCount: 35,
    progressPercent: 95,
    assignmentText: 'Su\'aal 1: Sharix faraqa u dhexeeya barnaamijka Microsoft Excel (ee loogu talagalay Xisaabinta) iyo Microsoft Access (ee loogu talagalay Database-ka). Ka warran sidoo kale muhiimadda Adobe Photoshop ee naqshadaynta sawirrada?',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    pdfName: 'buugga_aasaaska_kombiyuutarka_mohamed_ali_academy.pdf',
    syllabus: [
      'Basic Computer & General Concepts (Aasaaska Kombiyuutarka)',
      'Windows 7 Overview & Interface (Barashada Windows 7)',
      'Windows 10/11 OS & Settings (Nidaamka casriga ee Windows)',
      'Microsoft Word & Formatting (Qorista waraaqaha & dukumiintiyada)',
      'Microsoft Excel Formulas & Sheets (Xisaabinta & Shaxanka)',
      'Microsoft PowerPoint Presentations (Diyaarinta bandhigyada)',
      'Microsoft Access Databases (Maamulidda Xogaha/Database)',
      'Adobe Photoshop Photo Editing (Naqshadaynta & Tifaftirka Sawirrada)'
    ],
    resources: [
      { name: 'Buugga Barashada Excel (Formulas & Charts)', type: 'pdf', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', size: '1.8 MB' },
      { name: 'Keyboard Shortcuts Cheat Sheet (Windows & Word)', type: 'docx', url: '#', size: '420 KB' },
      { name: 'Photoshop Practical Exercise File', type: 'zip', url: '#', size: '5.4 MB' }
    ]
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    level: 'Dhexdhexaad',
    description: 'HTML, CSS, JavaScript iyo React. Dhis websiteyaasha casriga ah oo professional ah oo aad meel kasta kaga shaqaysan karto.',
    duration: '16 Asbuuc',
    students: 520,
    rating: 4.8,
    icon: 'Globe',
    modulesCount: 12,
    lessonsCount: 48,
    progressPercent: 60,
    resources: [
      { name: 'HTML & CSS Cheat Sheet Handbook', type: 'pdf', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', size: '2.1 MB' },
      { name: 'React Beginner Project Template', type: 'zip', url: '#', size: '12.4 MB' },
      { name: 'Official MDN Reference Docs', type: 'link', url: 'https://developer.mozilla.org' }
    ]
  },
  {
    id: 'ai-python',
    title: 'Xasaabta Gunnada (AI)',
    level: 'Horumarsan',
    description: 'Barashada AI, machine learning, iyo Python. Koorso u qalma dadka xirfad xasaabi ah leh oo horumar xoogan doonaya.',
    duration: '20 Asbuuc',
    students: 180,
    rating: 5.0,
    icon: 'BrainCircuit',
    modulesCount: 15,
    lessonsCount: 60,
    progressPercent: 35,
    resources: [
      { name: 'Python Basics Cheat Sheet', type: 'pdf', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', size: '980 KB' },
      { name: 'Jupyter Machine Learning Notebooks', type: 'zip', url: '#', size: '18.7 MB' }
    ]
  },
  {
    id: 'ganacsi',
    title: 'Xisaabta Ganacsiga',
    level: 'Bilowga',
    description: 'Accounting, xisaabinta ganacsiga, iyo QuickBooks. U diyaar garoobi shaqo xisaab ah ama maamulida saxda ah ee ganacsigaaga.',
    duration: '10 Asbuuc',
    students: 290,
    rating: 4.7,
    icon: 'BarChart3',
    modulesCount: 8,
    lessonsCount: 32,
    progressPercent: 90,
    resources: [
      { name: 'QuickBooks Somaliland Invoice Template', type: 'docx', url: '#', size: '1.1 MB' },
      { name: 'Basic Double Entry Ledger Guide', type: 'pdf', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', size: '1.8 MB' }
    ]
  },
  {
    id: 'english',
    title: 'Luqadda Ingiriisiga',
    level: 'Dhammaan Heerarka',
    description: 'Heer A1 ilaa C1. Waxbarasho luqad oo dhammaystiran — akhrinta, qorista, iyo hadlista si wanaagsan oo aad iskugu kalsoonaan karto.',
    duration: '24 Asbuuc',
    students: 670,
    rating: 4.9,
    icon: 'MessageSquareQuote',
    modulesCount: 18,
    lessonsCount: 72,
    progressPercent: 50,
    resources: [
      { name: 'English Grammar & Tenses Workbook', type: 'pdf', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', size: '3.4 MB' },
      { name: 'Pronunciation Audio Reference Pack', type: 'zip', url: '#', size: '34.2 MB' }
    ]
  },
  {
    id: 'mobile-dev',
    title: 'Mobile App Development',
    level: 'Dhexdhexaad',
    description: 'Dhis apps Android iyo iOS adoo isticmaalaya Flutter iyo React Native. Awood u yeelo inaad suuqgeysato fikradahaaga oo aad u samaysid arday kale.',
    duration: '18 Asbuuc',
    students: 210,
    rating: 4.8,
    icon: 'Smartphone',
    status: 'hot',
    modulesCount: 14,
    lessonsCount: 56,
    progressPercent: 20,
    resources: [
      { name: 'Flutter Environment Setup Guide', type: 'pdf', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', size: '1.4 MB' }
    ]
  },
  {
    id: 'form1-science',
    title: 'Chemistry & Physics - Form 1',
    level: 'Form 1',
    description: 'Aasaaska Kimisteriga iyo Fiisigiska ee fasalka kowaad ee dugsiga sare. Waxaa ku jira tijaabooyin cilmiyeed oo lagu sharraxayo atom-ka iyo awoodda.',
    duration: '12 Asbuuc',
    students: 180,
    rating: 4.9,
    icon: 'BrainCircuit',
    modulesCount: 8,
    lessonsCount: 32,
    progressPercent: 100,
    videoUrl: 'https://media.w3schools.com/2020/04/vienna.mp4',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    pdfName: 'chemistry_physics_basics_form1.pdf',
    assignmentText: 'Su\'aal 1: Maxay ku kala duwan yihiin isku-jira (mixture) iyo isku-dhis (compound)? Labadaas mid kasta ka bixi saddex tusaale oo dabiici ah.',
    resources: [
      { name: 'Form 1 Chemistry Periodic Table', type: 'pdf', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', size: '2.5 MB' },
      { name: 'Physics Newton Laws Summary', type: 'docx', url: '#', size: '640 KB' },
      { name: 'Laboratory Safety Practices', type: 'pdf', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', size: '890 KB' }
    ]
  },
  {
    id: 'form2-algebra',
    title: 'Mathematics & Equations - Form 2',
    level: 'Form 2',
    description: 'Xisaabta algebra iyo isleegyada fasalka labaad ee dugsiga sare. Baro sida loo xalliyo quadratic equations iyo logarithms si fudud.',
    duration: '12 Asbuuc',
    students: 195,
    rating: 4.85,
    icon: 'BarChart3',
    modulesCount: 10,
    lessonsCount: 40,
    progressPercent: 100,
    videoUrl: 'https://media.w3schools.com/2020/04/vienna.mp4',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    pdfName: 'algebra_and_logarithms_form2.pdf',
    assignmentText: 'Su\'aal 1: Adeegso qaaciddada guud ee Quadratic Formula si aad u xalliso isleeg-tan: 2x² + 5x - 3 = 0. Soo saar talaabo kasta.',
    resources: [
      { name: 'Form 2 Algebra Cheat Sheets', type: 'pdf', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', size: '1.2 MB' },
      { name: 'Logarithm and Exponent Rules Doc', type: 'docx', url: '#', size: '540 KB' }
    ]
  },
  {
    id: 'form3-biology',
    title: 'Biology (Cell & Genetics) - Form 3',
    level: 'Form 3',
    description: 'Barashada unugyada, hidda-sideyaasha iyo habka wareegga dhiigga ee noolaha. Koorso gaar u ah fasalka saddexaad dugsiga sare ee Borama & Awdal.',
    duration: '12 Asbuuc',
    students: 220,
    rating: 4.92,
    icon: 'Globe',
    modulesCount: 9,
    lessonsCount: 36,
    progressPercent: 100,
    videoUrl: 'https://media.w3schools.com/2020/04/vienna.mp4',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    pdfName: 'biology_genetic_cells_form3.pdf',
    assignmentText: 'Su\'aal 1: Sharix faraqa u dhexeeya unugyada Dhirta (Plant Cells) iyo unugyada Xayawaanka (Animal Cells). Xus ugu yaraan 4 xubnood oo unug ah.',
    resources: [
      { name: 'Plant vs Animal Cell Diagrams', type: 'pdf', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', size: '4.8 MB' },
      { name: 'Genetics Mendelian Laws Notes', type: 'pdf', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', size: '1.7 MB' }
    ]
  },
  {
    id: 'form4-history',
    title: 'Somaliland History & Civics - Form 4',
    level: 'Form 4',
    description: 'Taariikhda dalka, dawlad-wanaagga, iyo koboca bulshada Soomaaliyeed. Baro shirarkii dib-u-heshiisiinta dalka gaar ahaan kii Xalane iyo shirkii taariikhiga ahaa ee Boorama.',
    duration: '10 Asbuuc',
    students: 250,
    rating: 4.98,
    icon: 'MessageSquareQuote',
    modulesCount: 7,
    lessonsCount: 28,
    progressPercent: 100,
    videoUrl: 'https://media.w3schools.com/2020/04/vienna.mp4',
    pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    pdfName: 'somaliland_history_civics_form4.pdf',
    assignmentText: 'Su\'aal 1: Sharix taariikhda iyo natiijada ka dhalatay shirkii nabadeynta ee Boorama sannadkii 1993, iyo saamayntii uu ku yeeshay dhismaha Somaliland.',
    resources: [
      { name: 'Boorama Conference 1993 Historical Document', type: 'pdf', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', size: '5.2 MB' },
      { name: 'Somaliland Constitution Summary', type: 'pdf', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', size: '1.1 MB' }
    ]
  }
];

export const steps: Step[] = [
  {
    id: 'step1',
    num: '01',
    title: 'Isdiiwaangeli',
    description: 'Geli macluumaadkaaga aasaasiga ah — magacaaga, email-ka, iyo taleefanka. Bilaash buuxa bixinta shaqada.'
  },
  {
    id: 'step2',
    num: '02',
    title: 'Dooro Koorsadaada',
    description: 'Fiiri dalabka koorsooyin ballaaran kuna dooro mid ku haboon heerkaaga iyo yoolkaaga dambe.'
  },
  {
    id: 'step3',
    num: '03',
    title: 'Bilow Barashada',
    description: 'Gal fasalada nool (live) ama arag fiidiyowyada dib u dhigay. Waxad baranaysaa meel kasta oo aad joogto.'
  },
  {
    id: 'step4',
    num: '04',
    title: 'Hel Shahaadada',
    description: 'Dhameystir koorsadaada oo hel shahaado rasmi ah oo lagu aqoonsan yahay ganacsiyada iyo shirkadaha.'
  }
];

export const teachers: Teacher[] = [
  {
    id: 't1',
    name: 'Maxamed Cali Xasan',
    role: 'Aasaasaha & Macallin Horudhac',
    bio: '15 sano khibrad xirfada teknolojiyada. Hore u macallimiyay jaamacadaha Mogadishu iyo Nairobi.',
    avatarSymbol: '👨‍💼'
  },
  {
    id: 't2',
    name: 'Xaawo Maxamed',
    role: 'Web Development Lead',
    bio: 'Software engineer Google ka shaqeysay. Khibrad web development ah oo 8 sano ah.',
    avatarSymbol: '👩‍💻'
  },
  {
    id: 't3',
    name: 'Cabdullaahi Yuusuf',
    role: 'AI & Data Science',
    bio: 'PhD xasaabta gunnada. Cilmi-baaris laga daabacay joornaalada caalamiga ah ee dalka iyo dibaddisaba.',
    avatarSymbol: '👨‍🔬'
  },
  {
    id: 't4',
    name: 'Fadumo Nuur',
    role: 'Macallinada Ingiriisiga',
    bio: 'IELTS certified instructor. 10 sano waxbarasho luqad oo caalamiga ah oo ay soo martay.',
    avatarSymbol: '👩‍🏫'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 'test1',
    name: 'Cumar Sheekh',
    text: '"Maxamed Cali Academy ayaa isbedeshay noloshaydii oo dhan. Web developer baan hadda ahay, shaqadana waan hely!"',
    course: 'Web Development',
    avatarSymbol: '😊',
    rating: 5
  },
  {
    id: 'test2',
    name: 'Saynab Axmed',
    text: '"Heer Ingiriisigaygu aad bay u horumaray. Imtixaanka IELTS-ka 7.5 baan ka helay lixdan cisho kadib!"',
    course: 'Luqadda Ingiriisiga',
    avatarSymbol: '🙋‍♀️',
    rating: 5
  },
  {
    id: 'test3',
    name: 'Ibraahim Daahir',
    text: '"Macallimiin aad u xirfadleh, qaabka barashada oo fudud, iyo sida loogu kaalmeeyay dhammaan waxbarashada — waayo-aragnimo aan la mid ahayn."',
    course: 'AI & Kombiyuutar',
    avatarSymbol: '🧑',
    rating: 5
  }
];
