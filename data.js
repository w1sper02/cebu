/* ============================================================
   EDIT THIS PART ONLY. Everything on the page comes from here.
   Put your pictures in the "images" folder next to index.html.
   YOUR PROFILE PHOTO: set SITE.photo below (example: "images/me.jpg").
   COMPANY PHOTOS, two ways (use either one):
     1) Easy way: name files images/<folder>-1.jpg, -2.jpg, -3.jpg
     2) Any names, any count, any type (.jpg .jpeg .png .webp): add a
        photos list to the company, for example
        photos: ["images/mariosoft-lobby.jpg", "images/team.png"]
   Missing photos show an animated illustration instead.
   ============================================================ */
const SITE = {
  name: "Pakiwag Harris",   // your name
  photo: "images/harris.jpg",   // your profile photo (leave "" to hide)
  course: "BS Information Technology, 3rd Year",
  school: "Holy Cross of Davao College",
  tourTitle: "Educational Tour: Cebu IT Companies",
  tourDates: "November 25-27, 2026",
  location: "Cebu City, Philippines",
  intro: "I visited six technology companies in Cebu to see how IT work happens outside the classroom. This portfolio collects my certificates, photos, and journal from the trip."
};

const COMPANIES = [
  { name: "Mariosoft Solutions", icon: "code", folder: "mariosoft", type: "Software solutions", site: "https://mariosoftsolutions.ph/",
    photos: ["images/mario 1.jpg", "images/mario 2.jpg", "images/mario 3.jpg"],
    about: " software company based in Lapu-Lapu City, Cebu, founded in the early 2010s. It builds simple, reliable, and affordable business software such as sales and inventory accounting, water refilling station, and document management systems. It serves clients in retail, hospitality, and distribution, and offers customer support and training. Its vision is to empower every entrepreneur to achieve more.",
    learned: "I learned that good software starts with understanding what the client really needs, and that teamwork between developers, designers, and testers matters as much as coding skills." },
  { name: "Cubework", icon: "box", folder: "cubework", type: "Workspace and logistics", site: "https://cubeworks.com.ph/",
    photos: ["images/cube 1.jpeg", "images/cube 2.jpg", "images/cube 3.jpg"],
    about: "A flexible workspace company that rents warehouse space, private offices, coworking desks, and parking on short, flexible terms instead of long leases. This lets businesses scale their space up or down as they grow. It started in California, USA, and its spaces are built for startups, e-commerce sellers, and growing companies.",
    learned: "I learned that effective workspace management can significantly improve productivity and collaboration among team members." },
  { name: "Rivan IT", icon: "net", folder: "rivan", type: "IT training center", site: "https://www.facebook.com/rivanitcebu/",
    photos: ["images/rivan 1.jpg", "images/rivan 2.jpg", "images/rivan 3.jpg"],
    about: "An IT training center in Cebu offering bootcamp-style courses such as CCNA, CCNP, VoIP, Windows, and Linux. It regularly welcomes student groups on educational tours.",
    learned: "I learned that certifications like CCNA and CCNP are a practical way to prove networking skills, and that hands-on practice with real equipment builds confidence." },
  { name: "Mata Technologies Inc.", icon: "cam", folder: "mata", type: "Virtual tours and 360° maps", site: "https://www.mata.ph/",
    photos: ["images/mata 1.jpg", "images/mata 2.jpg", "images/mata 3.jpg"],
    about: "A Google Street View-Trusted Photographer since 2019. It makes virtual tours for real estate in the Philippines and virtual reality maps of tourist destinations.",
    learned: "I learned that 360° photography and virtual tours are a real business that combines cameras with software, and that technology lets people see places they cannot visit in person." },
  { name: "Sansan Global Development Center", icon: "cloud", folder: "sansan", type: "Cloud software development", site: "https://www.corp-sansan.com",
    photos: ["images/sansan 1.jpeg", "images/sansan 2.jpg", "images/sansan 3.jpg"],
    about: "The Cebu development center of Sansan, a Japanese cloud software company. The Cebu team plans and builds product features for overseas markets. Sansan is known for the Eight business card app and the Bill One invoice tool.",
    learned: "I learned that software teams in the Philippines can build products used by customers abroad, and that clear communication across cultures is as important as technical skill." },
  { name: "PAGASA", icon: "sky", folder: "pagasa", type: "Government weather agency", site: "https://www.pagasa.dost.gov.ph",
    photos: ["images/pag 1.jpeg", "images/pag 2.jpg", "images/pag 3.jpg"],
    about: "The Philippine Atmospheric, Geophysical and Astronomical Services Administration, the government agency under DOST responsible for weather forecasts, typhoon tracking, flood warnings, and climate and astronomical services.",
    learned: "I learned that accurate forecasts depend on data, instruments, and technology working together, and that IT supports public safety by helping warn people before typhoons and floods." }
];
const PHOTOS_PER_COMPANY = 3;   // used only when a company has no photos list

const JOURNAL = [
  { title: "Day 1: ", date: "November 25, 2026", text: "I was excited and a little nervous before leaving for Cebu. In class we study networking, programming, and databases, but I wanted to see how these skills are used in real workplaces. I hoped to learn what companies look for in IT graduates and to get ideas about my own career path. I packed my notebook and made a list of questions to ask."  
  , text: "Our first stop was Mariosoft Solutions, a software company based in Lapu-Lapu City. We learned that it builds simple and affordable business software, such as sales and inventory, water refilling station, and document management systems. I liked that their goal is to help small entrepreneurs succeed. It showed me that useful software does not have to be complicated; it has to solve a real problem for the customer At Cubework, we learned about flexible workspace. Instead of signing a long lease, a business can rent warehouse space, an office, or a desk for a short time and grow when it needs more room. This was new to me because I had only thought about IT companies as offices full of computers. I realized that a good workspace and good planning help every business, including tech startups." },
  { title: "Day 2:", date: "November 26, 2026", text: "Rivan IT is a training center that teaches IT courses such as CCNA, CCNP, VoIP, Windows, and Linux. The visit made me think about certifications. A diploma shows what we studied, but a certification proves a specific skill that employers can trust. What I took away is that hands-on practice with real equipment is the best way to build confidence, and I want to start practicing more outside of class  Mata Technologies makes virtual tours and 360-degree maps, and it has been a Google Street View-Trusted Photographer since 2019. I was surprised that photography and software work together so closely. A virtual tour lets people explore a hotel, a house, or a tourist spot from their phone. This showed me that IT is not only about code and networks; creativity matters too.." },
  { title: "Day 3:", date: "November 27, 2026", text: "Sansan is a Japanese cloud software company, and its Cebu center helps build product features for customers in other countries. What I noticed is that Filipino developers are doing work at an international level, right here in Cebu. It also taught me that communication is as important as technical skill, because the team works with colleagues from different cultures. This visit made me want to improve my English and teamwork PAGASA is the government agency responsible for weather forecasts, typhoon tracking, and flood warnings. I learned that forecasts depend on data from instruments, satellites, and computers working together. This made me see IT in a new way: technology can help save lives by warning people before a typhoon arrives. It was the visit that made me feel proud that our field can serve the public." }
];
const CERTIFICATES = [
  { file: "images/11.jpeg", caption: "Certificate of Participation" },
  
];
const GALLERY = [
  { file: "picture/1.jpeg", caption: "" },
  { file: "picture/4.jpeg", caption: "" },
  { file: "picture/2.jpeg", caption: "" },
  { file: "picture/3.jpeg", caption: "" },
  { file: "picture/5.jpeg", caption: "" },
  { file: "picture/6.jpeg", caption: "" },
  { file: "picture/7.jpeg", caption: "" },
  { file: "picture/8.jpeg", caption: "" },
  
];
/* ================== END OF THE PART YOU EDIT ================== */