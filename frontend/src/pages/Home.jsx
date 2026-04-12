import React, { useState } from "react";
import { usePlannerStore } from "../features/store/PlannerStore";
import { useNavigate } from "react-router";
import { IoIosArrowBack } from "react-icons/io";

const Home = () => {

  const { createProfile , generatePlan, loading } = usePlannerStore()
  const navigate = useNavigate();

  const [exam, setExam] = useState('');
  const [dailyHours, setDailyHours] = useState(Number);
  const [deadline, setDeadline] = useState('');
  const [subjectInput, setSubjectInput] = useState('');
  const [subjects, setSubjects] = useState([]);
  const [weaksubjectInput, setWeaksubjectInput] = useState('');
  const [weaksubjects, setWeaksubjects] = useState([]);
  const [strongsubjectInput, setStrongsubjectInput] = useState('');
  const [strongsubjects, setStrongsubjects] = useState([]);
  const [preferences, setPreferences] = useState({
    sessionDuration: '',
    studyStyle: 'mixed'
  });

  const addSubject = () => {
    if (subjectInput.trim() === '') return;

    setSubjects([...subjects, subjectInput]);
    setSubjectInput('');
  };

  const addWeakSubject = () => {
    if (weaksubjectInput.trim() === '') return;
    setWeaksubjects([...weaksubjects, weaksubjectInput]);
    setWeaksubjectInput('');
  };

  const addStrongSubject = () => {
    if (strongsubjectInput.trim() === '') return;
    setStrongsubjects([...strongsubjects, strongsubjectInput]);
    setStrongsubjectInput('');
  };
  const handlePreferencesChange = (e) => {
    const { name, value } = e.target;

    setPreferences((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const profileData = {
    exam,
    subjects,
    dailyStudyHours: dailyHours,
    deadline,
    weaksubjects: weaksubjects,
    strongsubjects: strongsubjects,
      preferences: {
  ...preferences,
  sessionDuration: Number(preferences.sessionDuration)
}
  };
  const handleGeneratePlan = async () => {
    await createProfile(profileData)
    await generatePlan()
    navigate('/plan')
  }

  const navigateToHome = ()=> {
    navigate('/')
  }

  return (
    <div className="relative min-h-screen overflow-hidden font-sans">
      <div  className="absolute z-10 top-4 left-4 py-3 px-4 cursor-pointer bg-white/30 rounded-full backdrop-blur-sm border border-white/20">
        <button onClick={navigateToHome}>
          <IoIosArrowBack className="text-white text-2xl" />
        </button>
      </div>

      <div className="absolute inset-0">
        <img
          src="https://i.pinimg.com/1200x/27/31/43/273143917509a02d24fb95f635ad9ace.jpg"
          className="w-full h-full object-cover blur-md scale-110"
          alt=""
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>



      {/* 🪟 MAIN GLASS PANEL */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-6">

        <div className="w-full max-w-5xl backdrop-blur-2xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">

          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl text-white font-semibold">Study Planner</h1>
              <p className="text-gray-300 text-sm">Design your future</p>
            </div>

            <div className="bg-white/10 px-4 py-2 rounded-xl text-white">
              ✨ Eren
            </div>
          </div>

          {/* GRID CONTENT */}
          <div className="grid md:grid-cols-2 gap-6">

            {/* 📅 LEFT CARD */}
            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-xl">
              <h2 className="text-white mb-4">📅 Plan Details</h2>

              <input
                value={exam}
                onChange={(e) => setExam(e.target.value)}
                placeholder="Exam Name"
                className="w-full mb-3 px-4 py-2 rounded-lg bg-white/10 text-white border border-white/20"
              />

              <input
                type="number"
                value={dailyHours}
                onChange={(e) => setDailyHours(e.target.value)}
                placeholder="Daily Hours"
                className="w-full mb-3 px-4 py-2 rounded-lg bg-white/10 text-white border border-white/20"
              />
              <h1 className="text-white mb-2">Exam Date</h1>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-white/10 text-white border border-white/20"
              />
            </div>

            {/* 🧠 RIGHT CARD */}
            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-xl">
              <h2 className="text-white mb-4">🧠 Subjects</h2>

              {/* Input + Button */}
              <div className="flex gap-2 mb-4">
                <input
                  value={subjectInput}
                  onKeyDown={(e) => e.key === 'Enter' && addSubject()}
                  onChange={(e) => setSubjectInput(e.target.value)}
                  placeholder="Enter subject"
                  className="flex-1 px-4 py-2 rounded-lg bg-white/10 text-white border border-white/20"
                />

                <button
                  onClick={addSubject}
                  className="px-4 py-2 bg-purple-600 cursor-pointer rounded-lg text-white"
                >
                  Add
                </button>
              </div>

              {/* Show Subjects */}
              <div className="flex flex-wrap gap-2">
                {subjects.map((sub, index) => (
                  <div
                    key={index}
                    className="px-3 py-1 bg-purple-500/70 rounded-full text-white"
                  >
                    {sub}
                  </div>
                ))}
              </div>
            </div>

            {/* 🔥 WEAK */}
            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-xl">
              <h2 className="text-white mb-4">🔥 Weak Areas</h2>
              <div className="flex gap-2 mb-4">
                <input
                  value={weaksubjectInput}
                  onChange={(e) => setWeaksubjectInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addWeakSubject()}
                  placeholder="Weak Subject"
                  className="flex-1 px-4 py-2 rounded-lg bg-white/10 text-white border border-white/20"
                />
                <button
                  onClick={addWeakSubject}
                  className="px-4 py-2 bg-purple-600 cursor-pointer rounded-lg text-white"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {weaksubjects.map((sub, index) => (
                  <div
                    key={index}
                    className="px-3 py-1 bg-red-500/70 rounded-full text-white flex items-center gap-2"
                  >
                    {sub}
                    <button
                      onClick={() => setWeaksubjects(weaksubjects.filter((_, i) => i !== index))}
                      className="hover:text-gray-200 cursor-pointer"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* 💪 STRONG */}
            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-xl">
              <h2 className="text-white mb-4">💪 Strengths</h2>
              <div className="flex gap-2 mb-4">
                <input
                  value={strongsubjectInput}
                  onChange={(e) => setStrongsubjectInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addStrongSubject()}
                  placeholder="Strong Subject"
                  className="flex-1 px-4 py-2 rounded-lg bg-white/10 text-white border border-white/20"
                />
                <button
                  onClick={addStrongSubject}
                  className="px-4 py-2 bg-purple-600 cursor-pointer rounded-lg text-white"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {strongsubjects.map((sub, index) => (
                  <div
                    key={index}
                    className="px-3 py-1 bg-green-500/70 rounded-full text-white flex items-center gap-2"
                  >
                    {sub}
                    <button
                      onClick={() => setStrongsubjects(strongsubjects.filter((_, i) => i !== index))}
                      className="hover:text-gray-200 cursor-pointer"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-xl">
              <h2 className="text-white mb-4">⚙️ Preferences</h2>

              <div className="space-y-4">

                {/* Session Duration */}
                <input
                  type="number"
                  name="sessionDuration"
                  value={preferences.sessionDuration}
                  onChange={handlePreferencesChange}
                  placeholder="Session Duration (minutes)"
                  className="w-full px-4 py-2 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />

                {/* Study Style */}
                <h1 className="text-white">Study Style</h1>
                <select
                  name="studyStyle"
                  value={preferences.studyStyle}
                  onChange={handlePreferencesChange}
                  className="w-full px-4 py-2 rounded-lg bg-white/10 text-black border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="theory">Theory</option>
                  <option value="practise">Practise</option>
                  <option value="mixed">Mixed</option>
                </select>

              </div>
            </div>
            <div className="bg-white/10 rounded-2xl overflow-hidden backdrop-blur-xl">
              <img src="https://i.pinimg.com/736x/0e/0d/8a/0e0d8a8cc5e70668e216fd82a529baf6.jpg" className='w-full h-full object-cover' alt="" />
            </div>


          </div>

          {/* 🚀 BUTTON */}
          <button
            onClick={handleGeneratePlan}
            className="mt-6 w-full py-3 rounded-xl bg-linear-to-r cursor-pointer from-purple-600 to-indigo-600 text-white font-semibold"
          >
           {
            loading ? 'Generating...' : ' Generate Plan ✨'
           }
          </button>

        </div>
      </div>



    </div>
  );
};

export default Home;