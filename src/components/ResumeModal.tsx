import React from 'react';
import { motion } from 'framer-motion';
import { X, Printer, Download, GraduationCap, Award, Database, Code2 } from 'lucide-react';
import { sfx } from '../utils/sound';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    sfx.success();
    // Trigger print or download simulation
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#1c1b1b]/70 dark:bg-[#000000]/80 backdrop-blur-xs">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white dark:bg-[#24262D] border-[3.5px] border-[#1c1b1b] dark:border-[#353842] shadow-[8px_8px_0px_#1c1b1b] dark:shadow-[8px_8px_0px_#000000] max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden"
      >
        {/* Retro Header */}
        <div className="bg-[#ffd84d] dark:bg-[#191B20] p-3 border-b-2 border-[#1c1b1b] dark:border-[#353842] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ba1a1a] border border-[#1c1b1b] dark:border-[#353842]" />
            <span className="w-3 h-3 rounded-full bg-[#69c9f0] border border-[#1c1b1b] dark:border-[#353842]" />
            <span className="w-3 h-3 rounded-full bg-[#9be5c3] border border-[#1c1b1b] dark:border-[#353842]" />
            <span className="font-code text-xs font-black ml-2 text-[#1c1b1b] dark:text-[#F5F1E8]">
              dhanush_resume_2026.pdf
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/Dhanush_S_Resume.pdf"
              download="Dhanush_S_Resume.pdf"
              onClick={() => sfx.success()}
              className="font-code text-[11px] uppercase font-black bg-[#9be5c3] dark:bg-[#4ade80] text-[#1c1b1b] dark:text-[#101114] px-2.5 py-1 border border-[#1c1b1b] dark:border-[#353842] shadow-[1.5px_1.5px_0px_#1c1b1b] dark:shadow-[1.5px_1.5px_0px_#000000] hover:bg-[#b0ecd2] flex items-center gap-1 cursor-pointer"
            >
              <Download className="w-3 h-3" />
              <span>DOWNLOAD PDF</span>
            </a>
            <button
              onClick={handleDownload}
              className="font-code text-[11px] uppercase font-black bg-white dark:bg-[#24262D] text-[#1c1b1b] dark:text-[#F5F1E8] px-2.5 py-1 border border-[#1c1b1b] dark:border-[#353842] shadow-[1.5px_1.5px_0px_#1c1b1b] dark:shadow-[1.5px_1.5px_0px_#000000] hover:bg-[#bce9ff] dark:hover:bg-[#353842] flex items-center gap-1 cursor-pointer"
            >
              <Printer className="w-3 h-3" />
              <span>PRINT / SAVE</span>
            </button>
            <button
              onClick={() => {
                sfx.blip(500, 0.05);
                onClose();
              }}
              className="p-1 bg-white dark:bg-[#24262D] text-[#1c1b1b] dark:text-[#F5F1E8] border border-[#1c1b1b] dark:border-[#353842] shadow-[1.5px_1.5px_0px_#1c1b1b] dark:shadow-[1.5px_1.5px_0px_#000000] hover:bg-[#ff7777] cursor-pointer"
            >
              <X className="w-4 h-4 text-[#1c1b1b] dark:text-[#F5F1E8]" />
            </button>
          </div>
        </div>

        {/* Resume Sheet Content */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-6 text-[#1c1b1b] dark:text-[#F5F1E8] bg-[#fffdf6] dark:bg-[#191B20] transition-colors">
          {/* Header */}
          <div className="border-b-2 border-[#1c1b1b] dark:border-[#353842] pb-4 flex flex-wrap justify-between items-start gap-4">
            <div>
              <h2 className="font-headline text-3xl font-black text-[#1c1b1b] dark:text-[#F5F1E8]">DHANUSH S</h2>
              <p className="font-code text-xs uppercase font-extrabold text-[#725c00] dark:text-[#FFD43B] mt-0.5">
                DATA ENGINEER | DATA ANALYTICS | PYTHON DEVELOPER
              </p>
              <p className="font-body text-xs text-[#4d4634] dark:text-[#d0cbbf] mt-1">
                Mangaluru, Karnataka, India • dhanushs2366@gmail.com • dhanushhhhh.vercel.app • github.com/Dhanush-734 • linkedin.com/in/dhanush-s-970376392
              </p>
            </div>
            <div className="bg-[#ffd84d] dark:bg-[#FFD43B] text-[#1c1b1b] dark:text-[#101114] p-2 border-2 border-[#1c1b1b] dark:border-[#353842] font-headline text-xl font-black shadow-[2px_2px_0px_#1c1b1b] dark:shadow-[2px_2px_0px_#000000]">
              MCA (PRESENT)
            </div>
          </div>

          {/* Internship & Experience */}
          <div className="space-y-2">
            <h3 className="font-headline text-base font-black uppercase text-[#1c1b1b] dark:text-[#F5F1E8] flex items-center gap-1.5 border-b border-dashed border-[#1c1b1b] dark:border-[#353842] pb-1">
              <Database className="w-4 h-4 text-[#725c00] dark:text-[#FFD43B]" />
              Internship &amp; Experience
            </h3>
            <div className="text-xs space-y-1">
              <div className="flex flex-wrap justify-between font-code font-bold gap-1">
                <span>Data Analytics &amp; BI Intern — Career Ladder Technologies Pvt. Ltd.</span>
                <span className="text-[#725c00] dark:text-[#FFD43B]">01 JUN 2026 – 31 AUG 2026</span>
              </div>
              <p className="font-body text-[#4d4634] dark:text-[#d0cbbf]">
                Completed 3-month (90+ hours) practical Data Analytics &amp; Business Intelligence internship (Cert: CLT/CAC/DA/2026/024), delivering <strong>The Marketing Campaign &amp; Multi-Channel ROI Analytics Platform</strong> using SQL, Python, Snowflake, Alteryx, Power BI, Microsoft Fabric, Power Query, Excel, UiPath, Power Automate, Generative AI, and Data Governance.
              </p>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-2">
            <h3 className="font-headline text-base font-black uppercase text-[#1c1b1b] dark:text-[#F5F1E8] flex items-center gap-1.5 border-b border-dashed border-[#1c1b1b] dark:border-[#353842] pb-1">
              <GraduationCap className="w-4 h-4 text-[#725c00] dark:text-[#FFD43B]" />
              Education
            </h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between font-code font-bold">
                <span>MCA (Master of Computer Applications) — Canara College, Mangaluru</span>
                <span className="text-[#725c00] dark:text-[#FFD43B]">2025 - PRESENT</span>
              </div>
              <p className="font-body text-[#4d4634] dark:text-[#d0cbbf]">Focus: Distributed Lakehouse Architectures, Cloud Platforms, Query Optimization.</p>

              <div className="flex justify-between font-code font-bold pt-1">
                <span>BCA (Bachelor of Computer Applications) — Canara College, Mangaluru</span>
                <span className="text-[#006783] dark:text-[#55DFFF]">2022 - 2025</span>
              </div>
              <p className="font-body text-[#4d4634] dark:text-[#d0cbbf]">Computer application basics, programming fundamentals, relational databases &amp; data structures.</p>
            </div>
          </div>

          {/* Technical Toolkit */}
          <div className="space-y-2">
            <h3 className="font-headline text-base font-black uppercase text-[#1c1b1b] dark:text-[#F5F1E8] flex items-center gap-1.5 border-b border-dashed border-[#1c1b1b] dark:border-[#353842] pb-1">
              <Database className="w-4 h-4 text-[#006783] dark:text-[#55DFFF]" />
              Technical Toolkit
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-code">
              <div><strong>Languages:</strong> Python, SQL, Java, Bash, JavaScript, TypeScript</div>
              <div><strong>Data Eng:</strong> Apache Airflow, PostgreSQL, Snowflake, PySpark, dbt, SQLGlot</div>
              <div><strong>Cloud & DevOps:</strong> Oracle Cloud (OCI), SAP Joule Studio, AWS (S3, EC2), MS Fabric, Docker, Docker Compose, Ollama, UiPath, Power Automate, Git</div>
              <div><strong>Analytics & Web:</strong> Power BI, Power Query, Excel, Pandas, Scikit-Learn, Streamlit, React, Next.js, Plotly</div>
            </div>
          </div>

          {/* Featured Projects */}
          <div className="space-y-2.5">
            <h3 className="font-headline text-base font-black uppercase text-[#1c1b1b] dark:text-[#F5F1E8] flex items-center gap-1.5 border-b border-dashed border-[#1c1b1b] dark:border-[#353842] pb-1">
              <Code2 className="w-4 h-4 text-[#725c00] dark:text-[#FFD43B]" />
              Featured Projects & Engineering Work
            </h3>

            <div className="text-xs space-y-1">
              <div className="font-code font-bold text-[#1c1b1b] dark:text-[#F5F1E8] flex flex-wrap items-center justify-between gap-1">
                <span>1. FrostGuard AI — Self-Healing Data Pipeline (Present Project)</span>
                <a
                  href="https://github.com/Dhanush-734/frostguard-ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#006783] dark:text-[#55DFFF] underline font-bold"
                >
                  github.com/Dhanush-734/frostguard-ai
                </a>
              </div>
              <p className="font-body text-[#4d4634] dark:text-[#d0cbbf]">
                Python, Apache Airflow, PostgreSQL, Docker Compose, Ollama, React, Vite — Self-healing pipeline operations platform monitoring E-commerce Sales and Yelp AI Sentiment workflows with automated quality gates, AI root-cause diagnosis, policy-enforced recovery guardrails, and PostgreSQL audit logs.
              </p>
            </div>

            <div className="text-xs space-y-1">
              <div className="font-code font-bold text-[#1c1b1b] dark:text-[#F5F1E8]">
                2. Insight Innovators – Marketing Analytics (React, TypeScript, Python, Snowflake, Recharts)
              </div>
              <p className="font-body text-[#4d4634] dark:text-[#d0cbbf]">
                Multi-channel ROI and ROAS attribution platform with customer segmentation, Snowflake warehouse integration, and AI-powered copilot.
              </p>
            </div>

            <div className="text-xs space-y-1">
              <div className="font-code font-bold text-[#1c1b1b] dark:text-[#F5F1E8]">
                3. Weather Prediction Dashboard (Python, Streamlit, Scikit-learn, Plotly, Folium)
              </div>
              <p className="font-body text-[#4d4634] dark:text-[#d0cbbf]">
                Machine learning temperature forecasting application with exploratory data analysis, interactive geospatial maps, and real-time model inference.
              </p>
            </div>

            <div className="text-xs space-y-1">
              <div className="font-code font-bold text-[#1c1b1b] dark:text-[#F5F1E8]">
                4. Weather Analytics Data Engineering (Python, Flask, PostgreSQL, Docker, OpenWeather API)
              </div>
              <p className="font-body text-[#4d4634] dark:text-[#d0cbbf]">
                Automated API extraction, ETL ingestion pipeline, relational PostgreSQL data warehouse, and multi-city Plotly dashboard.
              </p>
            </div>

            <div className="text-xs space-y-1">
              <div className="font-code font-bold text-[#1c1b1b] dark:text-[#F5F1E8]">
                5. DragonLineage — SQL Lineage & Blast Radius (Python, Streamlit, MySQL, SQLGlot, NetworkX)
              </div>
              <p className="font-body text-[#4d4634] dark:text-[#d0cbbf]">
                Enterprise SQL AST parser mapping table and view dependencies with predictive blast radius calculations and PyVis interactive graphs.
              </p>
            </div>

            <div className="text-xs space-y-1">
              <div className="font-code font-bold text-[#1c1b1b] dark:text-[#F5F1E8]">
                6. Keerthan Strength Lab — Gym Registration & Management Systems (React, Next.js, Vercel)
              </div>
              <p className="font-body text-[#4d4634] dark:text-[#d0cbbf]">
                Production freelance applications featuring digital screening, canvas signature capture, automated PDF dossier generation, and gym management portals.
              </p>
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-2">
            <h3 className="font-headline text-base font-black uppercase text-[#1c1b1b] dark:text-[#F5F1E8] flex items-center gap-1.5 border-b border-dashed border-[#1c1b1b] dark:border-[#353842] pb-1">
              <Award className="w-4 h-4 text-[#a8363a] dark:text-[#ff7777]" />
              Licenses &amp; Verified Certifications
            </h3>
            <ul className="text-xs space-y-2 font-body text-[#1c1b1b] dark:text-[#d0cbbf]">
              <li className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <span>
                  <strong className="text-[#1c1b1b] dark:text-[#F5F1E8]">Oracle Cloud Infrastructure Certified Foundations Associate:</strong> Oracle (Issued Nov 2026 – Expires Nov 2028)
                </span>
                <a
                  href="https://catalog-education.oracle.com/ords/certview/sharebadge?id=C6DE59B6C926C2479A3D019394DDA31158C66D28FE6D061DAC02AF9EDF0550CB"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-code font-bold text-[#006783] dark:text-[#55DFFF] underline shrink-0"
                >
                  Verify Oracle Badge
                </a>
              </li>
              <li className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <span>
                  <strong className="text-[#1c1b1b] dark:text-[#F5F1E8]">SAP Certified — Joule Studio Developer:</strong> SAP (Credly Verified Digital Badge)
                </span>
                <a
                  href="https://www.credly.com/badges/f3c36f72-8fee-4dc8-9fc0-b063d38b55b5/public_url"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-code font-bold text-[#006783] dark:text-[#55DFFF] underline shrink-0"
                >
                  Verify on Credly
                </a>
              </li>
              <li className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <span>
                  <strong className="text-[#1c1b1b] dark:text-[#F5F1E8]">Data Analyst for Business Excellence &amp; Innovation:</strong> Career Ladder Technologies Pvt. Ltd. &amp; Canara College (Autonomous)
                </span>
                <span className="font-code font-bold text-[#725c00] dark:text-[#FFD43B] shrink-0">Cert: CLT/CAC/DA/2026/017</span>
              </li>
              <li className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <span>
                  <strong className="text-[#1c1b1b] dark:text-[#F5F1E8]">NPTEL Online Certification — Elite + Silver:</strong> The Joy of Computing Using Python (IIT Madras, MoE Govt. of India)
                </span>
                <span className="font-code font-bold text-[#725c00] dark:text-[#FFD43B] shrink-0">Score: 85% • Jul-Oct 2026</span>
              </li>
              <li className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <span>
                  <strong className="text-[#1c1b1b] dark:text-[#F5F1E8]">NPTEL Online Certification — Elite:</strong> Cloud Computing and Distributed Systems (IIT Kanpur, MoE Govt. of India)
                </span>
                <span className="font-code font-bold text-[#725c00] dark:text-[#FFD43B] shrink-0">Score: 84% • Jan-Mar 2026</span>
              </li>
              <li className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <span>
                  <strong className="text-[#1c1b1b] dark:text-[#F5F1E8]">Understanding Data Engineering:</strong> DataCamp (Data Pipelines, Warehouses, Lakes, ETL Architecture)
                </span>
                <span className="font-code font-bold text-[#4d4634] dark:text-[#d0cbbf] shrink-0">Issued Jun 2026</span>
              </li>
              <li className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <span>
                  <strong className="text-[#1c1b1b] dark:text-[#F5F1E8]">AWS Concepts:</strong> DataCamp (Amazon Web Services, Cloud Infrastructure &amp; Security)
                </span>
                <span className="font-code font-bold text-[#4d4634] dark:text-[#d0cbbf] shrink-0">Issued Jun 2026</span>
              </li>
              <li className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <span>
                  <strong className="text-[#1c1b1b] dark:text-[#F5F1E8]">Introduction to SQL:</strong> Simplilearn (Relational Databases, Joins, Complex Queries)
                </span>
                <span className="font-code font-bold text-[#4d4634] dark:text-[#d0cbbf] shrink-0">Issued Jun 2026</span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
