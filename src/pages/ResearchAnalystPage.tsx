import BrandLogo from '../components/BrandLogo';
import { useNavigate } from "react-router-dom";
import { testSeries } from "../data/questions";
import { Clock, BookOpen, Target, ChevronRight } from "lucide-react";

export default function ResearchAnalystPage() {
  const navigate = useNavigate();

  const raTests = testSeries.filter(series =>
    series.id.includes("nism-ra")
  );

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <title>NISM Research Analyst Tests | SVEST</title>
      <meta name="robots" content="noindex, nofollow" />
      <link rel="canonical" href="https://www.svest.in/research-analyst" />

      <div className="max-w-5xl mx-auto px-4 py-8">

        <div className="mb-6"><BrandLogo /></div>

        {/* Header */}
        <div className="mb-8">

          <button
            onClick={() => navigate("/dashboard")}
            className="text-gray-400 hover:text-white text-sm mb-5"
          >
            ← Back to Dashboard
          </button>

          <h1 className="text-3xl font-bold">
            NISM Research Analyst
          </h1>

          <p className="text-gray-400 mt-2">
            Practice with Research Analyst mock tests
          </p>

        </div>


        {/* Mock Cards */}
        <div className="space-y-4">

          {raTests.map((series) => (

            <div
              key={series.id}
              className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-blue-700 transition-all"
            >

              <div className="flex items-center justify-between gap-4">

                <div>

                  <h2 className="font-semibold text-lg">
                    {series.name}
                  </h2>

                  <p className="text-gray-500 text-sm mt-2">
                    {series.description}
                  </p>


                  <div className="flex gap-5 mt-4 text-xs text-gray-400">

                    <span className="flex items-center gap-1">
                      <Clock size={13}/>
                      {series.duration} mins
                    </span>


                    <span className="flex items-center gap-1">
                      <BookOpen size={13}/>
                      {series.totalQuestions} Questions
                    </span>


                    <span className="flex items-center gap-1">
                      <Target size={13}/>
                      Pass {series.passingPercentage}%
                    </span>

                  </div>

                </div>


                <button
                  onClick={() => navigate(`/exam/${series.id}`)}
                  className="flex items-center gap-1 bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg text-sm font-semibold"
                >
                  Start
                  <ChevronRight size={15}/>
                </button>


              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}
