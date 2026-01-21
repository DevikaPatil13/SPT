import React, { useState, useEffect } from "react";
// eslint-disable-next-line
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Calendar,
  Star,
  Info,
  CheckCircle,
  ShieldCheck,
  Clock,
  ChevronRight,
} from "lucide-react";

const StudentAssignments = () => {
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    const fetch = () => {
      const saved = JSON.parse(localStorage.getItem("assignments_SY") || "[]");
      setAssignments(saved);
    };
    fetch();
    window.addEventListener("storage", fetch);
    return () => window.removeEventListener("storage", fetch);
  }, []);

  // Rahul Sharma cha data filter karne
  const getMyData = (task) =>
    task.studentStatus?.find((s) => s.name === "Rahul Sharma") || {
      status: "Pending",
      grade: "-",
    };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-6 bg-[#f8fafc] min-h-screen space-y-10"
    >
      {/* 1. PREMIUM DARK HEADER (Exactly matching your Student Panel) */}
      <motion.div
        initial={{ y: -20 }}
        animate={{ y: 0 }}
        className="relative p-12 bg-slate-900 rounded-[3.5rem] overflow-hidden shadow-2xl"
      >
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-indigo-400 font-black text-[10px] uppercase tracking-[0.3em]">
              <ShieldCheck size={14} /> Student Workspace
            </div>
            <h1 className="text-5xl font-black text-white tracking-tighter leading-none">
              Active <span className="text-indigo-500 italic">Tasks.</span>
            </h1>
            <p className="text-slate-400 font-medium max-w-sm">
              Track and manage all your handwritten assignments and submissions.
            </p>
          </div>

          {/* Task Stats Bubble */}
          <div className="bg-white/5 backdrop-blur-xl px-10 py-8 rounded-[2.5rem] border border-white/10 text-center">
            <p className="text-4xl font-black text-indigo-400">
              {
                assignments.filter((a) => getMyData(a).status === "Pending")
                  .length
              }
            </p>
            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mt-1">
              Pending Tasks
            </p>
          </div>
        </div>

        {/* Decorative Background Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600/20 blur-[100px] rounded-full" />
      </motion.div>

      {/* 2. ASSIGNMENT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <AnimatePresence>
          {assignments.map((task) => {
            const info = getMyData(task);
            const isDone = info.status === "Checked";

            return (
              <motion.div
                key={task.id}
                layout
                whileHover={{ y: -5 }}
                className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-xl shadow-slate-200/30 group relative overflow-hidden"
              >
                {/* Status Badge */}
                <div className="flex justify-between items-start mb-8">
                  <div
                    className={`px-5 py-2 rounded-2xl text-[9px] font-black uppercase tracking-widest border ${isDone
                        ? "bg-emerald-50 border-emerald-100 text-emerald-600"
                        : "bg-rose-50 border-rose-100 text-rose-500"
                      }`}
                  >
                    {isDone ? "Submission Verified" : "Submission Pending"}
                  </div>
                  <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-indigo-400">
                    <BookOpen size={20} />
                  </div>
                </div>

                {/* Title & Description */}
                <h3 className="text-2xl font-black text-slate-800 mb-3 tracking-tight group-hover:text-indigo-600 transition-colors">
                  {task.title}
                </h3>

                <div className="flex items-center gap-2 text-slate-400 mb-6">
                  <Clock size={14} className="text-indigo-400" />
                  <span className="text-[10px] font-black uppercase tracking-widest">
                    Deadline: {task.deadline}
                  </span>
                </div>

                <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 mb-8 italic text-sm text-slate-500 leading-relaxed">
                  "
                  {task.description ||
                    "No specific instructions provided. Follow classroom notes."}
                  "
                </div>

                {/* Bottom Section: Grading Info & Status Text */}
                <div className="flex items-center justify-between border-t border-slate-50 pt-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                      <Star size={18} fill={isDone ? "currentColor" : "none"} />
                    </div>
                    <div>
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                        Final Grade
                      </p>
                      <p className="text-lg font-black text-slate-800">
                        {isDone ? info.grade : "Waiting..."}
                      </p>
                    </div>
                  </div>

                  {/* Button aivaji ha Clean Text Status */}
                  <div className="text-right">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                      Verification
                    </p>
                    <p
                      className={`text-[11px] font-black uppercase tracking-tighter ${isDone ? "text-emerald-500" : "text-amber-500"}`}
                    >
                      {isDone ? "Verified by Prof." : "Under Review"}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {assignments.length === 0 && (
          <div className="col-span-full py-24 text-center bg-white rounded-[3.5rem] border-2 border-dashed border-slate-100">
            <p className="text-slate-400 font-black uppercase text-xs tracking-[0.2em]">
              No assignments posted yet.
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default StudentAssignments;
