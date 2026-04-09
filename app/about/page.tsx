import Navbar from "../compnents/Navbar";

export default function About() {
  return (
   <html>
        <body>
    <>
    
      <Navbar />
       
      <div className="p-10 max-w-2xl mx-auto">
        
        <h1 className="text-3xl font-bold mb-4">About Me</h1>
        <p>
          I am a Web Developer and AI Engineer with experience in
          WordPress, React, and Machine Learning.
        </p>
       
      </div>
      
    </>
    </body>
    </html>
  );
}