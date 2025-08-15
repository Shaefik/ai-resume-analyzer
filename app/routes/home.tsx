import type { Route } from "./+types/home";
import Navbar from "~/Components/Navbar"
import ResumeCard from "~/Components/ResumeCard";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resume analyzer" },
    { name: "description", content: "Analyze your resume" },
  ];
}

export default function Home() {
  return <main className="bg-[url('/images/bg-main.svg')] bg-cover">
      <Navbar/>
   <section className="main-section">
       <div className="page-heading">
           <h1>Track your resume </h1>
           <h2>Review your submissions and check AI powered feedback</h2>
       </div>


   </section>
          <div className="resumes-section">

          </div>

  </main>
}
