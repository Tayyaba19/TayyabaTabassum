import { Github, Linkedin, Phone } from "lucide-react";

const Index = () => {
  const researchAreas = [
    "Large Language Models (LLMs) & Retrieval-Augmented Generation (RAG)",
    "Knowledge Graphs & Semantic Search",
    "Conversational AI & Multi-modal Systems",
    "Generative Models & Synthetic Data Generation"
  ];

  const experiences = [
    {
      title: "Graph-based RAG Systems for Financial Applications",
      organization: "Next Generation Innovation",
      period: "Jul 2025 - Present",
      description: "Developing graph-based Retrieval-Augmented Generation systems on AWS infrastructure, achieving 95%+ accuracy in domain-specific query responses. Reduced operational costs by 90% through custom LLM-powered solutions."
    },
    {
      title: "Knowledge Graph RAG for Sustainability Analytics",
      organization: "Erly Stage Studios, London",
      period: "Dec 2024 - Jun 2025",
      description: "Built production-grade Knowledge Graph RAG system processing 10,000+ documents for real-time sustainability queries. Architected semantic search mechanisms using OpenAI, Neo4j, and LangChain with full CI/CD deployment."
    },
    {
      title: "Multilingual Conversational AI for Banking",
      organization: "Wavetec",
      period: "Mar 2024 - Feb 2025",
      description: "Designed voice-activated conversational AI achieving sub-10-second response times using Model Context Protocol and LangChain. Integrated Vertex AI and Dialogflow for natural dialogue management in high-volume banking environments."
    }
  ];

  const projects = [
    {
      title: "EcoFusion – Conditional Diffusion Transformer for Synthetic GHG Emissions",
      period: "Nov 2023 - Present",
      description: "Developing a diffusion-transformer hybrid model for generating high-fidelity, context-aware synthetic greenhouse gas emission time series with physics-guided constraints for sustainability analytics.",
      link: "https://github.com/Tayyaba19/EcoFusion"
    },
    {
      title: "Personalized Adaptive Learning System",
      period: "Feb 2023 - May 2023",
      description: "Built an adaptive learning system using LSTM Autoencoders and Reinforcement Learning to dynamically recommend educational content based on real-time student performance analysis.",
      link: "https://github.com/Tayyaba19/adaptive-learning-System"
    }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-6 py-5">
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-lg font-medium hover:opacity-60 transition-opacity"
            >
              Tayyaba Tabassum
            </button>
            <div className="hidden md:flex gap-8 text-sm">
              <button onClick={() => scrollToSection('about')} className="hover:opacity-60 transition-opacity">About</button>
              <button onClick={() => scrollToSection('experience')} className="hover:opacity-60 transition-opacity">Work</button>
              <button onClick={() => scrollToSection('projects')} className="hover:opacity-60 transition-opacity">Projects</button>
              <button onClick={() => scrollToSection('contact')} className="hover:opacity-60 transition-opacity">Contact</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="section-padding pt-32">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-serif mb-6">Tayyaba Tabassum</h1>
            <div className="space-y-1 text-base mb-8">
              <p className="text-muted-foreground">AI Engineer</p>
              <p className="text-muted-foreground">Karachi, Pakistan</p>
              <a href="mailto:tayyaba0343@gmail.com" className="text-foreground hover:opacity-60 transition-opacity underline">
                tayyaba0343@gmail.com
              </a>
            </div>

            {/* Education */}
            <div className="mb-8 pb-8 border-b border-border">
              <p className="text-sm text-muted-foreground mb-1">Education</p>
              <p className="font-medium">B.S. in Computer Science</p>
              <p className="text-sm text-muted-foreground">National University of Computer and Emerging Sciences (FAST), 2019-2023</p>
              <p className="text-sm text-muted-foreground">Dean's List of Honor - Spring 2023</p>
            </div>

            {/* Social Links */}
            <div className="flex gap-6 text-sm">
              <a href="https://www.linkedin.com/in/tayyaba-tabassum" className="hover:opacity-60 transition-opacity" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href="https://github.com/Tayyaba19" className="hover:opacity-60 transition-opacity" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href="tel:+923431827279" className="hover:opacity-60 transition-opacity">
                Phone
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding border-t border-border">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-serif mb-6">About</h2>
            <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                I am an AI engineer focused on building production-grade systems that bridge research and real-world applications. 
                My work centers on <strong className="text-foreground">Large Language Models</strong>, <strong className="text-foreground">Knowledge Graphs</strong>, and 
                <strong className="text-foreground"> Retrieval-Augmented Generation</strong> architectures that deliver measurable impact in finance, 
                sustainability, and conversational AI domains.
              </p>
              <p>
                Currently at Next Generation Innovation, I architect graph-based RAG systems and develop custom LLM solutions 
                that have achieved 90% cost reductions while maintaining 95%+ accuracy in specialized query tasks.
              </p>
              <p>
                My research interests lie at the intersection of generative models and structured knowledge representation. 
                I'm particularly passionate about developing AI systems that are not just accurate, but contextually aware, 
                interpretable, and production-ready.
              </p>
            </div>
            
            {/* Research Areas */}
            <div className="mt-8">
              <h3 className="text-lg font-medium mb-4">Research Interests</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {researchAreas.map((area, index) => (
                  <li key={index}>
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section-padding border-t border-border">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-serif mb-8">Projects</h2>
            <div className="space-y-8">
              {projects.map((project, index) => (
                <div key={index} className="border-b border-border pb-8 last:border-0">
                  <h3 className="text-lg font-medium mb-2">
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:opacity-60 transition-opacity"
                    >
                      {project.title}
                    </a>
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">{project.period}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">{project.description}</p>
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm hover:opacity-60 transition-opacity underline"
                  >
                    View on GitHub →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technical Stack - Simplified */}
      <section id="skills" className="section-padding border-t border-border">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-serif mb-6">Technical Stack</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Python • LangChain • OpenAI • Neo4j • TensorFlow • AWS • Azure • Docker
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Experienced in building production AI systems with focus on LLM orchestration, 
              graph databases, and cloud-native architectures.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding border-t border-border">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-serif mb-6">Contact</h2>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              I'm always open to discussing new opportunities, collaborations, or interesting AI projects.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="mailto:tayyaba0343@gmail.com" className="hover:opacity-60 transition-opacity underline">
                Email
              </a>
              <a href="https://www.linkedin.com/in/tayyaba-tabassum" target="_blank" rel="noopener noreferrer" className="hover:opacity-60 transition-opacity underline">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center text-xs text-muted-foreground">
            <p>© 2025 Tayyaba Tabassum</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
