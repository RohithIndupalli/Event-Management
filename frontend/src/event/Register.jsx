import { useNavigate } from "react-router-dom";
import SAC from "../assets/eventimages/SAC.png";
import UEAC from "../assets/eventimages/UEAC.JPG";
import DEPT from "../assets/eventimages/image.PNG";
import STUDENT from "../assets/eventimages/UEAC.JPG"; // Add an image for Student Request

export default function Register() {
    const navigate = useNavigate();

    const handleNavigation = (category) => {
        switch (category) {
            case "SAC":
                navigate("/sacPage");
                break;
            case "UEAC":
                navigate("/ueacPage");
                break;
            case "Departmental":
                navigate("/DepartmentalPage");
                break;
            case "Student Request":
                navigate("/Request");
                break;
            default:
                break;
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-10">
            {/* Move heading slightly up */}
            <h1 className="text-4xl font-bold text-gray-800 mb-6">📝 Event Registration</h1>

            {/* Section Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-12 mt-4">
                {[
                    { name: "SAC", imgSrc: SAC, color: "bg-blue-500 hover:bg-blue-700" },
                    { name: "UEAC", imgSrc: UEAC, color: "bg-green-500 hover:bg-green-700" },
                    { name: "Departmental", imgSrc: DEPT, color: "bg-purple-500 hover:bg-purple-700" },
                    { name: "Student Request", imgSrc: STUDENT, color: "bg-red-500 hover:bg-red-700" },
                ].map(({ name, imgSrc, color }) => (
                    <div key={name} className="flex flex-col items-center p-8 bg-white rounded-xl shadow-lg">
                        {/* Increased Logo Size to 60x60 */}
                        <img 
                            src={imgSrc} 
                            alt={`${name} Logo`} 
                            className="w-60 h-60 object-contain rounded-lg shadow-md"
                        />
                        <button
                            onClick={() => handleNavigation(name)}
                            className={`mt-6 px-10 py-4 rounded-lg text-lg font-bold text-white shadow-md transition duration-300 ${color}`}
                        >
                            {name}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
