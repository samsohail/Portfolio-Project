import Navbar from "../compnents/Navbar";
import ProjectCard from "../compnents/ProjectCard";

export default function Projects() {
  return (
    <html>
        <body>
    <>
      <Navbar />
      <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <ProjectCard
          title="Accent Normalization AI"
          description="CycleGAN-based speech model"
        />
        <ProjectCard
          title="WordPress Comparison Tool"
          description="Dynamic filtering UI"
        />
        <ProjectCard
          title="React Portfolio"
          description="This website"
        />
      </div>
    </>
    </body>
    </html>
  );
}