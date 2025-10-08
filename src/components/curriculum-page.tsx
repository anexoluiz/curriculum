// corrigir pt da experiencia e dos projetos em destaque



'use client'

import React, { useState, useEffect } from 'react';

import { Sun, Moon, Mail, Phone, Linkedin, Github, MapPin, Briefcase, Code, GraduationCap, ExternalLink } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

const resumeData = {
  name: "luiz henrique",
  title: "desenvolvedor full stack",
  location: "recife, pe",
  avatar: "https://avatars.githubusercontent.com/u/5248397?v=4&size=64",
  initials: "sn",
  summary: "desenvolvedor apaixonado por criar soluções para problemas reais. tenho experiência em react, next.js e todo o ecossistema javascript. sempre aprendendo novas tecnologias e resolvendo os problemas de forma criativa.",
  contact: {
    email: "aindanao@gmail.com",
    phone: "+55 (81) 98181-8181",
    linkedin: "https://linkedin.com/in/anexoluiz",
    github: "https://github.com/anexoluiz",
  },
  skills: ["javascript", "typescript", "react", "next.js", "tailwind css", "python", "git"],
  experience: [
        {
      company: "startup ágil",
      role: "desenvolvedor front-end pleno",
      period: "jun 2020 - dez 2021",
      description: "participei da criação de um saas do zero, colaborando com equipes de design e back-end. ajudei a construir um design system e a implementar testes automatizados."
    }
  ],
  projects: [
    {
      name: "filhott fitness",
      description: "um e-commerce de artigos esportivos com disposição de produtos, categorias, carrinho de compras e checkout direcionado para o whatsapp.",
      link: "https://github.com/anexoluiz/filhott-fitness"
    },
  ],
  education: {
    institution: "universidade de pernambuco",
    course: "engenharia eletrotécnica",
    period: "2019 - 2025"
  }
};


export default function CurriculumPage() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const currentMatchMedia =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");
    const savedTheme = localStorage.getItem("theme");
    const setDark =
      (savedTheme === null && currentMatchMedia?.matches) ||
      savedTheme === "dark"
        ? true
        : false;
    setIsDarkMode(setDark);
    currentMatchMedia.addEventListener("change", (e) => {
      const favicon =
        document.querySelector<HTMLLinkElement>("link[rel='icon']");
      if (favicon) {
        favicon.href = e.matches ? "/favicon-light.svg" : "/favicon-dark.svg";
      }
    });
  }, []);



  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      <div className="container mx-auto max-w-4xl p-4 sm:p-6 md:p-8">
        
        {/* --- cabeçalho --- */}
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="h-24 w-24">
              <AvatarImage src={resumeData.avatar} alt={resumeData.name} />
              <AvatarFallback>{resumeData.initials}</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-4xl font-bold">{resumeData.name}</h1>
              <p className="text-xl text-muted-foreground">{resumeData.title}</p>
              <div className="flex items-center gap-2 mt-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{resumeData.location}</span>
              </div>
            </div>
          </div>
          <div className="mt-4 sm:mt-0 flex flex-wrap gap-2">
             <Button variant="ghost" size="icon" onClick={() => setIsDarkMode(!isDarkMode)}>
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">trocar tema</span>
            </Button>
            <Button variant="outline" size="icon" asChild><a href={resumeData.contact.github} target="_blank" rel="noopener noreferrer"><Github className="h-5 w-5" /></a></Button>
            <Button variant="outline" size="icon" asChild><a href={resumeData.contact.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="h-5 w-5" /></a></Button>
            <Button variant="outline" size="icon" asChild><a href={`mailto:${resumeData.contact.email}`}><Mail className="h-5 w-5" /></a></Button>
          </div>
        </header>

        <main className="mt-10 space-y-10">
          
          {/* --- sobre mim --- */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2"><Briefcase className="h-6 w-6"/> sobre mim</h2>
            <p className="text-muted-foreground leading-relaxed">{resumeData.summary}</p>
          </section>

          {/* --- habilidades --- */}
          <section>
             <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2"><Code className="h-6 w-6"/> habilidades</h2>
             <div className="flex flex-wrap gap-2">
                {resumeData.skills.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
             </div>
          </section>

          {/* --- experiência desabilitado --- */}
          <section aria-hidden="true" className='hidden'>
            <h2 className="text-2xl font-semibold mb-4">experiência profissional</h2>
            <div className="space-y-6">
              {resumeData.experience.map(exp => (
                 <Card key={exp.company} className="py-6">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>{exp.role}</CardTitle>
                        <CardDescription>{exp.company}</CardDescription>
                      </div>
                      <p className="text-sm text-muted-foreground flex-shrink-0">{exp.period}</p>
                    </div>
                  </CardHeader>
                  <CardContent><p className="text-muted-foreground">{exp.description}</p></CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* --- projetos --- */}
           <section>
            <h2 className="text-2xl font-semibold mb-4">projetos destaque</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {resumeData.projects.map(proj => (
                <Card key={proj.name} className="pt-4">
                   <CardHeader>
                      <div className="flex justify-between items-center">
                        <CardTitle>{proj.name}</CardTitle>
                         <Button variant="ghost" size="icon" asChild>
                            <a href={proj.link} target="_blank" rel="noopener noreferrer"><ExternalLink className="h-4 w-4 text-muted-foreground"/></a>
                         </Button>
                      </div>
                   </CardHeader>
                   <CardContent><p className="text-muted-foreground">{proj.description}</p></CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* --- educação --- */}
          <section>
             <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2"><GraduationCap className="h-6 w-6"/> educação</h2>
             <div>
                <h3 className="font-semibold">{resumeData.education.institution}</h3>
                <p className="text-muted-foreground">{resumeData.education.course}</p>
                <p className="text-sm text-muted-foreground">{resumeData.education.period}</p>
             </div>
          </section>

        </main>

        <footer className="mt-12 text-center text-muted-foreground">
           <p>feito com ❤️, react e shadcn.</p>
        </footer>
      </div>
    </div>
  );
}

