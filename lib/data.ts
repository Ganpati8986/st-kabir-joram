/**
 * ALL SITE CONTENT LIVES HERE.
 * Everything below is sample content. Replace names, numbers, dates and photos before launch.
 * Photos: put files in /public/images and set `src: "/images/xyz.jpg"`. Empty `src` shows a placeholder.
 */

export const school = {
  name: "St. Kabir Seminary",
  short: "St. Kabir",
  tagline: "Learn, Grow, Lead",
  city: "Joram",
  state: "Jharkhand",
  phone: "+91 98311 77574",
  email: "stkabirseminaryjoram@gmail.com",
  address: "Kutra Road, Joram, Thethaitanger, Simdega, Jharkhand, 835226",
  logo: "/images/logo.png",
  hours: "Mon–Sat, 8:00 am – 3:00 pm",
  mapQuery: "Joram, Thethaitanger, Simdega, Jharkhand 835226",
  heroImage: "", // e.g. "/images/campus.jpg"
  principal: {
    name: "Archana Gupta",
    role: "Principal",
    // photo: "/images/kabir-pri.png", // e.g. "/images/principal.jpg"
    // Sample message. Replace with the principal's own words.
    message: [
      "Dear Parents and Students, welcome to St. Kabir Seminary! I believe that every child has unique abilities and unlimited potential. Our goal is to create a learning environment where students grow academically, develop good values, and build confidence.",
      "We encourage curiosity, creativity, discipline, and respect through quality teaching and a variety of activities. Our dedicated teachers work closely with parents to support every student's overall development.",
      "Together, let us make learning meaningful and inspire every child to achieve their dreams."
    ],
  },
};

export type MenuItem = { label: string; href: string; children?: { label: string; href: string }[] };

// export const menu: MenuItem[] = [
//   { label: "Home", href: "/" },
//   {
//     label: "About Us",
//     href: "/about-us",
//     children: [
//       { label: "About Us", href: "/about-us" },
//       { label: "Principal's Desk", href: "/about-us#principals-desk" },
//       { label: "Co-Curricular", href: "/co-curricular" },
//       { label: "Our History", href: "/our-history" },
//       { label: "Achievements", href: "/achievements" },
//       { label: "Images", href: "/images" },
//     ],
//   },
//   { label: "The School", href: "/the-school" },
//   {
//     label: "Academic",
//     href: "/apply-for-admission",
//     children: [
//       { label: "Apply for Admission", href: "/apply-for-admission" },
//       { label: "Exam Calendar", href: "/exam-calendar" },
//       { label: "Academic Calendar", href: "/academic-calendar" },
//     ],
//   },
//   { label: "Notice Board", href: "/notice-board" },
//   {
//     label: "Gallery",
//     href: "/gallery/photos",
//     children: [
//       { label: "Photos", href: "/gallery/photos" },
//       { label: "Videos", href: "/gallery/videos" },
//     ],
//   },
// ];


export const menu: MenuItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about-us",
    children: [
      { label: "About Us", href: "/about-us" },
      { label: "Principal's Desk", href: "/about-us#principals-desk" },
      { label: "Co-Curricular", href: "/co-curricular" },
      { label: "Our History", href: "/our-history" },
    ],
  },
  { label: "The School", href: "/the-school" },
  { label: "Notice Board", href: "/notice-board" },
  { label: "Achievements", href: "/achievements" },
  { label: "Gallery", href: "/gallery/photos" },
];
export const marquee = [
  "Board results above 95%",
  "State-level science exhibition winners",
  "Inter-school sports champions",
  "Olympiad medallists",
  "Annual cultural fest",
  "Smart classrooms in every wing",
];

export const stats = [
  { value: 1500, suffix: "+", label: "Students enrolled" },
  { value: 25, suffix: "+", label: "Qualified teachers" },
  { value: 15, suffix: "", label: "Years of service" },
  { value: 98, suffix: "%", label: "Board exam pass rate" },
];

export const academics = [
  { title: "Pre-Primary", range: "Nursery to UKG", text: "Play-based learning, early language and number sense, and a gentle start to school life." },
  { title: "Primary", range: "Class I to V", text: "Strong reading, writing and maths foundations with activity-led science and art." },
  { title: "Middle School", range: "Class VI to VIII", text: "Subject specialists, lab work, projects and the first steps in public speaking." },
  { title: "Secondary", range: "Class IX to X", text: "Focused board preparation with regular tests, doubt sessions and career guidance." },
];

export const why = [
  { title: "Teachers who know every child", text: "Small sections and class teachers who track progress, not just marks." },
  { title: "Values in daily routine", text: "Honesty, respect and service show up in assemblies, community drives and how we treat each other." },
  { title: "Learning beyond textbooks", text: "Labs, library, sports, music and clubs run through the week, not as an afterthought." },
  { title: "Safe, supervised campus", text: "CCTV, verified transport staff and a clear visitor policy." },
  { title: "Parents in the loop", text: "Regular PTMs, a monthly newsletter and a notice board you can check any time." },
];

export const facilities = [
  { title: "Science laboratories", text: "Separate physics, chemistry and biology labs with hands-on practicals.", image: "/images/sc1.png" },
  { title: "Computer lab", text: "Modern systems and coding lessons from middle school.", image: "/images/kabir-cmp.png" },
  { title: "Library and reading room", text: "A quiet space with books, magazines and weekly reading periods.", image: "/images/sc2.png" },
  { title: "Playground and sports", text: "Cricket, football, athletics and indoor games with trained coaches.", image: "/images/kabir1.png" },
  // { title: "Smart classrooms", text: "Projector-enabled rooms that bring concepts to life.", image: "/images/kabir5.png" },
  { title: "Transport", text: "GPS-tracked buses covering the town and nearby villages.", image: "/images/kabir-bus.png" },
];

export type Notice = { id: number; date: string; category: string; title: string; body: string; file?: string };
export const noticeCategories = ["Academic", "Exam", "Event", "Holiday", "Admission"];
export const notices: Notice[] = [
  { id: 1, date: "2026-12-05", category: "Admission", title: "Admissions open for the 2027–28 session", body: "Registration for Nursery to Class IX is open. Collect the form from the office or apply online." },
  // { id: 2, date: "2026-12-05", category: "Admission", title: "Admissions open for the 2027–28 session", body: "Registration for Nursery to Class IX is open. Collect the form from the office or apply online." },
  // { id: 3, date: "2026-12-05", category: "Admission", title: "Admissions open for the 2027–28 session", body: "Registration for Nursery to Class IX is open. Collect the form from the office or apply online." },
  // { id: 2, date: "2026-12-02", category: "Exam", title: "Half-yearly exam date sheet released", body: "Classes VI to X will follow the published schedule. Students must carry their admit cards." },
 {
  id: 3,
  date: "2026-12-22",
  category: "Event",
  title: "Christmas Carnival",
  body: "Our school is organizing a Christmas Carnival with exciting activities, fun games, festive celebrations, and special performances for students."
},
  // { id: 4, date: "2026-11-20", category: "Holiday", title: "School closed for winter break", body: "School will remain closed during the winter break and reopen on the announced date." },
  // { id: 5, date: "2026-11-12", category: "Academic", title: "Parent-teacher meeting this Saturday", body: "Parents of Classes I to VIII are requested to meet class teachers between 9:00 am and 12:00 pm." },
  { id: 6, date: "2026-11-03", category: "Academic", title: "Fee payment reminder", body: "Please clear the second-term fee before the due date to avoid a late charge." },
];

export const testimonials = [
  { quote: "My daughter walks in each morning excited. Her teachers know her strengths and push her where she needs it.", name: "Parent", role: "Class V" },
  { quote: "The school gave me confidence to speak on stage and the discipline to finish what I start.", name: "Alumnus", role: "Batch of 2019" },
  { quote: "Communication is clear and quick. We always know what is happening in class and what is expected at home.", name: "Parent", role: "Class VIII" },
];

export const admissionSteps = [
  { title: "Enquire", text: "Fill the enquiry form or visit the school office." },
  { title: "Collect and submit the form", text: "Submit the filled form with the documents listed below." },
  { title: "Interaction and assessment", text: "A short, friendly interaction. Older students take a basic written assessment." },
  { title: "Offer of admission", text: "Selected students receive an offer letter with the fee details." },
  { title: "Confirm your seat", text: "Pay the admission fee and complete the formalities." },
];
export const admissionDocs = [
  "Birth certificate (copy)",
  "Transfer certificate from the previous school (Class II and above)",
  "Previous year's report card",
  "Aadhaar card of the student and parent",
  "4 passport-size photographs",
];

export const faqs = [
  { q: "Which classes does the school offer?", a: "We run classes from Nursery to Class X. Update this answer with your board and medium details." },
  { q: "What is the admission process?", a: "Submit the enquiry form, collect the admission form, attend a short interaction and confirm your seat on selection. Details are on the Apply for Admission page." },
  { q: "Is school transport available?", a: "Yes. Buses cover the town and nearby villages. Routes and fees are shared at the time of admission." },
  { q: "How can I check notices and the calendar?", a: "Visit the Notice Board, Exam Calendar and Academic Calendar pages. They are updated as soon as the school issues a circular." },
  { q: "How do I contact the school office?", a: "Call during office hours or use the contact details at the bottom of this page." },
];

export type ContentPage = {
  title: string;
  description: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
  itemsHeading?: string;
  items?: { title: string; text: string }[];
  itemsStyle?: "grid" | "list";
};

export const contentPages: Record<string, ContentPage> = {
  "about-us": {
    title: "About Us",
    description: "Our mission, vision and the values that guide everything we do.",
    intro: "We are a school built on honesty, care and service. Everything else follows from them.",
    sections: [
      { heading: "Our mission", body: ["To give every child a strong academic base, a sound character and the confidence to serve their community.", "We believe good teaching is patient, specific and kind."] },
      { heading: "Our vision", body: ["Students who think for themselves, speak honestly and act with compassion, wherever life takes them."] },
    ],
    itemsHeading: "Our values",
    itemsStyle: "list",
    items: [
      { title: "Honesty", text: "Truth in work and word, and the courage to ask questions." },
      { title: "Care", text: "Respect for classmates, teachers and the world around us." },
      { title: "Service", text: "Using what we learn to help others, starting with our own neighbourhood." },
    ],
  },
  "co-curricular": {
    title: "Co-Curricular",
    description: "Sports, arts, clubs and activities beyond the classroom.",
    intro: "Learning does not stop at the bell. These activities build teamwork, creativity and resilience.",
    sections: [{ heading: "Beyond the classroom", body: ["Every student takes part in at least one activity each term. Clubs meet weekly and showcase their work at school events."] }],
    itemsHeading: "What we offer",
    itemsStyle: "grid",
    items: [
      { title: "Sports and athletics", text: "Cricket, football, kabaddi, athletics and yoga with trained coaches." },
      { title: "Music and dance", text: "Vocal, instrumental and classical and folk dance for all age groups." },
      { title: "Art and craft", text: "Drawing, painting and craft exhibitions through the year." },
      { title: "Science and maths club", text: "Experiments, quizzes and exhibitions that make concepts click." },
      { title: "Debate and public speaking", text: "Building confident speakers in English and Hindi." },
      { title: "Scouts and community service", text: "Cleanliness drives, tree plantation and outreach programmes." },
    ],
  },
  "our-history": {
    title: "Our History",
    description: "How the school began and how it has grown.",
    intro: "From a handful of classrooms to a full campus, our story is one of steady, community-led growth.",
    sections: [{ heading: "A short story", body: ["Replace this with the founding story of the school: who started it, why, and what the first years were like."] }],
    itemsHeading: "Milestones",
    itemsStyle: "list",
    items: [
      { title: "The beginning", text: "The school opens its doors with its first batch of students and teachers." },
      { title: "Growing together", text: "New classrooms, labs and a library are added as enrolment grows." },
      { title: "First board batch", text: "Our first Class X batch appears for the board examination." },
      { title: "Today", text: "A full campus serving families across the town and nearby villages." },
    ],
  },
  achievements: {
    title: "Achievements",
    description: "Academic, sports and cultural achievements of our students.",
    intro: "We are proud of the results, and prouder of the effort behind them.",
    sections: [{ heading: "Celebrating our students", body: ["Add toppers, medal winners and notable alumni here. Keep each entry short: name, achievement, year."] }],
    itemsHeading: "Highlights",
    itemsStyle: "list",
    items: [
      { title: "Board examination results", text: "Consistently high pass percentage with many first divisions and distinctions." },
      { title: "Science and maths olympiads", text: "Medals and certificates at zonal and national levels." },
      { title: "Sports", text: "District and state-level medals in athletics and team games." },
      { title: "Cultural events", text: "Prizes in inter-school music, dance, art and debate competitions." },
    ],
  },
  "the-school": {
    title: "The School",
    description: "Campus, facilities, medium of instruction and school life.",
    intro: "A safe, well-equipped campus where children feel at home from the first day.",
    sections: [
      { heading: "Campus", body: ["Describe the campus: classrooms, labs, library, playground, assembly area and green spaces."] },
      { heading: "A day at school", body: ["School runs from morning assembly to the afternoon sports hour. Lessons, activities and reading time are balanced through the day."] },
    ],
    itemsHeading: "Facilities",
    itemsStyle: "grid",
    items: [
      { title: "Science laboratories", text: "Physics, chemistry and biology labs for practical learning." },
      { title: "Computer lab", text: "Modern systems with supervised access." },
      { title: "Library", text: "Thousands of books across subjects and reading levels." },
      { title: "Playground", text: "Open grounds for cricket, football and athletics." },
    ],
  },
};


export type PhotoItem = { src: string; alt: string; category: string };
export const photoCategories = ["Campus", "Events", "Sports", "Classroom"];
export const photos: PhotoItem[] = [
  { src: "/images/kabir1.png", alt: "Main school building", category: "Campus" },
  { src: "/images/kabir2.png", alt: "Annual Day performance", category: "Events" },
  { src: "/images/kabir3.png", alt: "Football match on the school ground", category: "Sports" },
  { src: "/images/sc2.png", alt: "Students in the science lab", category: "Classroom" },
  { src: "/images/kabir5.png", alt: "Morning assembly", category: "Campus" },
  { src: "/images/kabir3.png", alt: "Independence Day celebration", category: "Events" },
  { src: "/images/sc.png", alt: "Athletics meet", category: "Sports" },
  { src: "/images/sc1.png", alt: "Library reading hour", category: "Classroom" },
  // { src: "/images/sc2.png", alt: "School garden", category: "Campus" },
  // { src: "/images/kabir3.png", alt: "Cultural fest", category: "Events" },
  // { src: "/images/kabir3.png", alt: "Kabaddi practice", category: "Sports" },
  // { src: "/images/kabir3.png", alt: "Smart class lesson", category: "Classroom" },
];

/** youtubeId: paste only the video ID, e.g. "dQw4w9WgXcQ" */
export const videos = [
  { title: "School tour", youtubeId: "" },
  { title: "Annual Day highlights", youtubeId: "" },
  { title: "Sports Day", youtubeId: "" },
  { title: "Student voices", youtubeId: "" },
];

export const examCalendar = [
  { exam: "Unit Test 1", classes: "I to X", dates: "July", notes: "Syllabus shared by class teachers" },
  { exam: "Half-Yearly Examination", classes: "I to X", dates: "September", notes: "Date sheet on the Notice Board" },
  { exam: "Unit Test 2", classes: "I to X", dates: "November", notes: "Syllabus shared by class teachers" },
  { exam: "Pre-Board Examination", classes: "X", dates: "January", notes: "Full syllabus" },
  { exam: "Annual Examination", classes: "I to IX", dates: "February to March", notes: "Date sheet on the Notice Board" },
];

export const academicCalendar = [
  { month: "April", event: "New session begins, admissions and orientation" },
  { month: "May to June", event: "Summer vacation" },
  { month: "July", event: "Unit Test 1, investiture ceremony" },
  { month: "August", event: "Independence Day, inter-house competitions" },
  { month: "September", event: "Half-yearly examination, Teachers' Day" },
  { month: "October", event: "Festival break, sports week" },
  { month: "November", event: "Unit Test 2, Children's Day" },
  { month: "December", event: "Annual Day, winter break" },
  { month: "January", event: "Republic Day, pre-board examination" },
  { month: "February to March", event: "Annual examination, result day" },
];

export const slides = [
  { image: "/images/kabir1.png", title: "Welcome to St. Kabir Seminary", text: "A caring school in Joram, Simdega, where every child is known by name.", href: "/about-us" },
  { image: "/images/kabir2.png", title: "Learning beyond the classroom", text: "Sports, music, art and clubs run through the week, not just on special days.", href: "/co-curricular" },
  { image: "/images/kabir3.png", title: "A campus built for learning", text: "Science labs, a library, smart classrooms and open playgrounds.", href: "/the-school" },
  { image: "/images/kabir4.png", title: "Moments that matter", text: "Annual Day, sports meets and celebrations, from our gallery.", href: "/gallery/photos" },
];

export const categoryColors: Record<string, string> = {
  Admission: "#16A085",
  Exam: "#C62828",
  Event: "#8E44AD",
  Holiday: "#E67E22",
  Academic: "#0B4DA2",
};

export const leaders = [
  {
    key: "principal",
    tab: "Principal",
    name: school.principal.name,
    role: "Principal",
    // photo: school.principal.photo,
    about: "",
    message: school.principal.message,
  },
  {
    key: "director",
    tab: "Director",
    name: "Pushpakant Sah",
    role: "Director",
    // photo: "/images/kabir-dir.png",

    about: "",
    message: [
      "Dear Parents and Students, it is my pleasure to welcome you to St. Kabir Seminary. We believe that education is the key to building a bright future and shaping responsible individuals with knowledge, confidence, and strong moral values.",
      "Our aim is to provide a supportive and disciplined learning environment where every child gets the opportunity to explore their talents, develop new skills, and achieve their full potential.",
      "With the dedication of our teachers and the support of parents, we strive to make every student's educational journey meaningful and successful. Together, let us build a brighter future."
    ],
  },
];
