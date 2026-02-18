import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Convo from "../assets/eventimages/Convo.jpg";
import Freshers from "../assets/eventimages/Freshers.jpg";
import Graduation from "../assets/eventimages/Graduation.jpg";
import Hackathon from "../assets/eventimages/Hackathon.jpg";
import Health from "../assets/eventimages/Health camp.jpg";
import Mahotsav from "../assets/eventimages/Mahotsav.jpg";
import Movie from "../assets/eventimages/Movie club.jpg";
import Nss from "../assets/eventimages/NSS.jpg";
import Sports from "../assets/eventimages/Sports.jpg";
import Technical from "../assets/eventimages/Technical.png";
import Award from "../assets/eventimages/Award.jpg";
import Women from "../assets/eventimages/Womens.jpg";
import Symposium from "../assets/eventimages/Symposium.png";
import Sportsm from "../assets/eventimages/Sports.avif";
import Hackathonm from "../assets/eventimages/Hackathon.webp";
import Dance from "../assets/eventimages/Dance.jpg";
import Awards from "../assets/eventimages/Awards.webp";
import Technicalp from "../assets/eventimages/Technicalp.jpeg";


export default function Event() {
    const navigate = useNavigate();
    const [selectedEvent, setSelectedEvent] = useState(null);
    const presentRef = useRef(null);
    const pastRef = useRef(null);
    const futureRef = useRef(null);

    useEffect(() => {
        document.documentElement.style.scrollBehavior = "smooth";
    }, []);

    const eventsData = {
        present: [
            { id: 1, name: "Mahotsav", image: Mahotsav, description: "Vignan Mahotsav 2025 – A Grand Youth Festival", detailedDescription: "Vignan Mahotsav is one of the most awaited cultural and technical festivals at Vignan University. The event brings together students from various disciplines, offering a platform to showcase their talents in arts, music, dance, and technical competitions. With esteemed guests and industry leaders gracing the occasion, Mahotsav fosters creativity, innovation, and leadership among students." },
            { id: 2, name: "Freshers Day", image: Freshers, description: "Engineer’s Day & Fresher’s Celebration", detailedDescription: "Celebrating Engineer’s Day on September 15, Vignan University pays tribute to great engineers who shaped modern technology. The event also coincides with the Fresher’s Day celebration, welcoming new students with cultural performances, dance, and interactive sessions. It aims to create a vibrant student community and motivate young engineers to contribute to society." },
            { id: 3, name: "NSS", image: Health, description: "NSS Health Camp – Serving the Community", detailedDescription: "As part of its social responsibility, Vignan University organizes National Service Scheme (NSS) activities, including health camps. The health camp provides free medical check-ups and consultations, benefiting underprivileged communities. This initiative promotes a spirit of service and encourages students to actively participate in community welfare." },
            { id: 10, name: "Technical Symposium", image: Symposium, description: "Annual Tech Meet for Innovators",  detailedDescription: "The Annual Tech Meet for Innovators is a dynamic platform designed to bring together creative minds, tech enthusiasts, and industry experts. This event provides an opportunity for students to showcase their innovative projects, engage in technical competitions, and collaborate on groundbreaking ideas. With interactive workshops, insightful keynote sessions, and hands-on exhibits, the meet aims to inspire innovation, foster teamwork, and promote technological advancements across various disciplines." },
            { id: 11, name: "Sports Meet", image: Sportsm, description: "Inter-University Sports Championship",  detailedDescription: "The Sports Meet is an exhilarating event that unites athletes from various disciplines to compete, collaborate, and celebrate the spirit of sportsmanship. With a wide range of track and field events, team sports, and individual challenges, the meet encourages participants to showcase their physical endurance, skill, and determination. It fosters teamwork, leadership, and a healthy competitive spirit, creating memorable moments for both players and spectators alike."},


        ],
        past: [
            { id: 4, name: "Prestigious Convocation Ceremony", image: Convo, description: "Prestigious Convocation Ceremony", detailedDescription: "The convocation ceremony at Vignan University was a momentous occasion, marking the academic achievements of graduating students. Dressed in elegant academic regalia, students were conferred their degrees in the presence of distinguished guests, faculty members, and proud families. The event was graced by key dignitaries who delivered inspiring speeches, encouraging students to excel in their future endeavors. The atmosphere was filled with pride and accomplishment as students stepped forward to receive their certificates, symbolizing years of dedication and hard work." },
            { id: 5, name: "Prize Distribution", image: Award, description: "Award Distribution for Outstanding Achievements", detailedDescription: "Another significant highlight was the award distribution ceremony, where meritorious students were honored for their excellence in academics, research, and extracurricular activities. The recipients were presented with medals and certificates in recognition of their dedication and perseverance. Faculty members and university leaders applauded the efforts of these bright minds, motivating others to strive for greatness. The celebration not only acknowledged student achievements but also reflected the university’s commitment to fostering talent and innovation." },
            { id: 6, name: "Cultural Night", image: Movie, description: "Electrifying Cultural Night with Celebrity Guests", detailedDescription: "Beyond academics, Vignan University provided an unforgettable cultural extravaganza featuring renowned celebrities. The campus was abuzz with energy as students gathered under a beautifully lit venue to witness spectacular performances. A-list actors and entertainers joined the event, taking selfies with the excited audience and creating a lively atmosphere. The night was filled with music, dance, and celebration, showcasing the university’s vibrant student life. The star-studded evening brought together the entire university community, making it a truly memorable experience." },
            { id: 12, name: "Hackathon 2024", image: Hackathonm, description: "Coding Marathon for Problem Solvers",  detailedDescription: "A Hackathon is an intense and collaborative coding event where developers, designers, and tech enthusiasts come together to create innovative solutions within a limited timeframe. Participants brainstorm, design, and build projects that address real-world problems, often incorporating cutting-edge technologies like AI, blockchain, or web development. Hackathons promote teamwork, creativity, and problem-solving skills, offering a great platform for participants to showcase their technical expertise and innovative ideas." },
            { id: 13, name: "Dance Battle", image: Dance, description:  "University-Wide Dance Competition",  detailedDescription: "The Dance Battle is an electrifying competition where dancers showcase their talent, creativity, and energy on stage. Participants perform stunning choreography, freestyle moves, and powerful expressions to impress the judges and audience. Whether it's hip-hop, contemporary, or classical, this event is a perfect platform for dancers to unleash their skills and battle for the ultimate victory. Get ready for an exciting showdown filled with rhythm, passion, and unforgettable performances!" },
        ],
        Upcoming: [
            { id: 7, name: "Guest Lecture", image: Technical, description: "In-House Summer Training on ABAQUS (3D Modeling of Structures)", detailedDescription: "The Department of Computer Engineering at VFSTR organized a four-day In-House Summer Training on ABAQUS (3D Modeling of Structures) on 25th & 26th May 2019. This hands-on training was designed to enhance students' technical knowledge and practical skills in structural modeling. The program was inaugurated by Ms. B. Rajeswari (Ph.D.), Research Associate, NIT Warangal, and Dr. N. Ruben, HoD, Civil Engineering Department." },
            { id: 8, name: "Women's Day", image: Women, description: "Celebrating the Spirit of Womanhood at VFSTR", detailedDescription: "On 8th March, VFSTR proudly celebrated International Women’s Day at the Sangamam Seminar Hall. This event recognized the immense contributions and strength of women in society. Faculty members and students participated enthusiastically, highlighting the significance of women’s empowerment and equality." },
            { id: 9, name: "Gaming Convention", image: Sports, description: "The ultimate gaming experience.", detailedDescription: "Get ready to experience the thrill of virtual battles and high-intensity competition at Vignan University's Gaming Event! Whether you're a casual gamer or a hardcore enthusiast, this event promises an action-packed arena filled with the most popular esports titles. Compete against the best, showcase your gaming prowess, and seize the chance to claim ultimate glory. With exciting challenges, team battles, and thrilling prizes, this is the perfect opportunity to test your skills and make unforgettable gaming memories. Join us and be part of the ultimate gaming revolution at Vignan!" },
            { id: 14, name: "AI & Robotics Workshop", image: Technicalp, description: "Exploring the Future of AI and Robotics",  detailedDescription: "The AI & Robotics Workshop is an immersive learning experience designed for tech enthusiasts, students, and innovators eager to explore the world of Artificial Intelligence and Robotics. This workshop covers key concepts such as machine learning, computer vision, and robotic automation. Participants will engage in hands-on activities, build intelligent systems, and develop working prototypes using cutting-edge technologies. Whether you're a beginner or an experienced coder, this workshop offers valuable insights and practical skills to enhance your knowledge in the rapidly evolving field of AI and Robotics." },
            { id: 15, name: "Entrepreneurship Summit",  image: Awards, description: "A Platform for Aspiring Entrepreneurs",  detailedDescription: "The Entrepreneurship Summit is a dynamic platform that brings together aspiring entrepreneurs, industry leaders, and successful startup founders to foster innovation and business growth. This summit features interactive sessions, keynote speeches, and panel discussions covering topics such as startup strategies, fundraising, and market trends. Participants will gain valuable insights, network with mentors, and explore opportunities to transform ideas into successful ventures. The event aims to inspire and empower future business leaders by providing the tools and guidance needed to excel in the entrepreneurial world."},
        ]


    };

    const sliderSettings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        responsive: [
            {
                breakpoint: 1024,
                settings: { slidesToShow: 2, slidesToScroll: 1 },
            },
            {
                breakpoint: 768,
                settings: { slidesToShow: 1, slidesToScroll: 1 },
            },
        ],
    };

    const scrollToSection = (ref) => {
        ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <div className="min-h-screen bg-gradient-to-r from-blue-50 to-blue-100 text-gray-800 overflow-hidden">
            {/* University Information Section */}
            <div className="mt-2 p-6 bg-blue-200 text-center text-gray-800 shadow-lg w-3/4 mx-auto rounded-lg">
                <h2 className="text-lg font-bold">Vigna University</h2>
                <p className="text-sm">Vigna University supports events for unleashing talent in students. We host various events like UEAC, SAC, and department-specific programs to inspire and promote student excellence.</p>
            </div>
            
            {/* Common Register Button */}
            <div className="flex justify-end pr-6">
                <button onClick={() => navigate('/Register')} className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition duration-300">Register</button>
            </div>

            {/* Event Category Buttons */}
            <div className="flex justify-center gap-4 mt-6">
                <button onClick={() => scrollToSection(presentRef)} className="px-6 py-2 bg-white text-blue-600 rounded-lg font-semibold shadow-md hover:bg-blue-500 hover:text-white transition duration-300">Present</button>
                <button onClick={() => scrollToSection(pastRef)} className="px-6 py-2 bg-white text-blue-600 rounded-lg font-semibold shadow-md hover:bg-blue-500 hover:text-white transition duration-300">Past</button>
                <button onClick={() => scrollToSection(futureRef)} className="px-6 py-2 bg-white text-blue-600 rounded-lg font-semibold shadow-md hover:bg-blue-500 hover:text-white transition duration-300">Upcoming</button>
            </div>
            
            {/* Event Sections */}
            {Object.entries(eventsData).map(([key, events]) => (
                <section key={key} ref={key === "present" ? presentRef : key === "past" ? pastRef : futureRef} className="mt-8 p-4">
                    <h2 className="text-3xl font-bold text-blue-900 text-center">{key.charAt(0).toUpperCase() + key.slice(1)} Events</h2>
                    <Slider {...sliderSettings} className="w-full">
                        {events.map((event) => (
                            <div key={event.id} className="p-4">
                                <div className="bg-white rounded-lg shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300" onClick={() => setSelectedEvent(event)}>
                                    <img src={event.image} alt={event.name} className="w-full h-48 object-cover rounded-t-lg" />
                                    <div className="p-4">
                                        <h3 className="text-xl font-bold">{event.name}</h3>
                                        <p>{event.description}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </section>
            ))}

            {/* Event Modal with Detailed Description */}
            {selectedEvent && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white p-6 rounded-lg shadow-lg max-w-md text-center relative">
                        <button onClick={() => setSelectedEvent(null)} className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
                        <img src={selectedEvent.image} alt={selectedEvent.name} className="w-full h-64 object-cover rounded-lg" />
                        <h2 className="text-2xl font-bold mt-4">{selectedEvent.name}</h2>
                        <p className="mt-2">{selectedEvent.detailedDescription}</p>
                        <button onClick={() => setSelectedEvent(null)} className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg">Close</button>
                    </div>
                </div>
            )}
        </div>
    );
}