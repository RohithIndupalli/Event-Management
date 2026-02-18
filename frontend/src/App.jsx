import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
// Header -- Home -- Footer
import Header from "./component/Header";
const Home = lazy(() => import("./component/Content"));
import Footer from "./component/Footer";

// Examination Page
const ExaminationPage = lazy(() => import("./examination/ExaminationPage"));

// Admission Page
const AdmissionPage = lazy(() => import("./admission/AdmissionPage"));

// Event Page
const EventPage = lazy(() => import("./event/EventPage"));
//const RegistrationPage = lazy(() => import('./event/Registration.jsx')); 
const DepartmentalPage=lazy(()=>import("./event/DepartmentalPage.jsx"));
const UEACPage = lazy(() => import('./event/ueac'));
const SACPage=lazy(()=>import('./event/sacPage'));
const Upload=lazy(()=>import('./event/Upload'));
const Request=lazy(()=>import('./event/Request'));


// Hostel Page
const HostelPage = lazy(() => import("./hostel/HostelPage"));

// Library Page
const LibraryPage = lazy(() => import("./library/LibraryPage"));

// Placement Page
const PlacementPage = lazy(() => import("./placement/PlacementPage"));

// Research Page
const ResearchPage = lazy(() => import("./research/ResearchPage"));
const Register=lazy(()=>import("./event/Register"));
// Transport Page
const TransportPage = lazy(() => import("./transport/TransportPage"));

function App() {
  return (
    <div>
      <Header />
      <Suspense fallback={<>Loading..</>}>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/Home" element={<Home />} />

          {/* Examination */}
          <Route path="/examinationPage" element={<ExaminationPage />} />

          {/* Admission */}
          <Route path="/admissionPage" element={<AdmissionPage />} />

          {/* Event */}
          <Route path="/EventPage" element={<EventPage />} />
          {/* Hostel */}
          <Route path="/hostelPage" element={<HostelPage />} />
          {/* <Route path="/registrationPage" element={<RegistrationPage />} /> */}
          <Route path="/ueacPage" element={<UEACPage />} />
          <Route path="/Departmentalpage" element={<DepartmentalPage/>} />
          <Route path="/sacPage" element={<SACPage/>}/>
          <Route path="/Upload" element={<Upload/>}/>
          <Route path="/Request" element={<Request/>}/>
          
          {/* Library */}
          <Route path="/libraryPage" element={<LibraryPage />} />

          {/* Placement */}
          <Route path="/placementPage" element={<PlacementPage />} />

          {/* Research */}
          <Route path="/researchPage" element={<ResearchPage />} />
          <Route path="/register" element={<Register />} />
          {/* Transport */}
          <Route path="/transportPage" element={<TransportPage />} />
        </Routes>
      </Suspense>
      <Footer />
    </div>
  );
}

export default App;
