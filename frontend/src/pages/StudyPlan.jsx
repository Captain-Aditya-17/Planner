import React from "react";
import { usePlannerStore } from "../features/store/PlannerStore";

const StudyPlan = () => {
  const { studyPlan } = usePlannerStore();

  if (!studyPlan) {
    return (
      <div className="text-black text-center mt-10">
        No plan generated yet...
      </div>
    );
  }
  const formatDuration = (minutes) => {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60

  if (mins === 0) return `${hours}h`
  return `${hours}h ${mins}m`
}

  return (
    <div className="relative min-h-screen p-6 font-sans overflow-hidden">

      {/* 🌌 Background */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="https://i.pinimg.com/736x/55/ff/71/55ff71adb215a1f848f91b54b45b0e1c.jpg"
          className="w-full h-full object-cover blur-md"
          alt=""
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* 🪟 Glass Container */}
      <div className="relative z-10 max-w-6xl mx-auto backdrop-blur-2xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl text-white font-semibold">Your Study Plan</h1>
          <p className="text-gray-300 text-sm">
            {new Date(studyPlan.startDate).toDateString()} →{" "}
            {new Date(studyPlan.endDate).toDateString()}
          </p>
        </div>

        {/* 📅 Days Grid */}
        <div className="grid md:grid-cols-2 gap-6">

          {studyPlan.days.map((day, index) => (
            <div
              key={day._id}
              className="bg-white/10 border border-white/20 rounded-2xl p-5 backdrop-blur-xl hover:scale-[1.02] transition-all"
            >

              {/* Day Header */}
              <div className="mb-4">
                <h2 className="text-white text-lg font-semibold">
                  Day {index + 1}
                </h2>
                <p className="text-gray-300 text-sm">
                  {new Date(day.date).toDateString()}
                </p>
              </div>

              {/* Tasks */}
              <div className="space-y-3">
                {day.tasks.map((task, i) => (
                  <div
                    key={i}
                    className="bg-white/10 rounded-xl p-3 border border-white/10 hover:bg-white/20 transition-colors cursor-pointer"
                  >
                    <div className="flex justify-between items-center">

                      <div>
                        <p className="text-white font-medium">
                          {task.subject}
                        </p>
                        <p className="text-gray-300 text-sm">
                          {task.topic}
                        </p>
                      </div>

                     <span className="px-3 py-1 text-xs bg-purple-500/20 text-purple-300 rounded-full">
  {formatDuration(task.duration)}
</span>

                    </div>
                  </div>
                ))}
              </div>

            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default StudyPlan;