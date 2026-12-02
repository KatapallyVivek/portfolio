import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { FiTerminal, FiCode, FiLayout, FiCpu, FiArrowRight } from 'react-icons/fi';
import Container from '../components/layout/Container';
import PageTransition from '../components/layout/PageTransition';

// --- Background Effects ---
const BackgroundEffects = () => (
  <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-[#050505]">
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
    <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-blue-500 opacity-[0.15] blur-[100px]"></div>
    <div className="absolute bottom-0 right-0 -z-10 m-auto h-[250px] w-[250px] rounded-full bg-purple-500 opacity-[0.12] blur-[100px]"></div>
  </div>
);

// --- Code Window ---
const CodeWindow = () => {
  const [text, setText] = useState('');
  const codeString = `const developer = {
  name: "Vivek",
  role: "Full Stack Developer",
  loves: [
    "React",
    "Node.js",
    "Java",
    "Problem Solving"
  ],
  philosophy: "Keep it simple.",
  currentlyLearning: "NextJS"
};`;

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(codeString.slice(0, i));
      i++;
      if (i > codeString.length) clearInterval(interval);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="w-full max-w-xl mx-auto mt-12 rounded-xl overflow-hidden border border-white/10 bg-black/50 backdrop-blur-md shadow-2xl text-left"
    >
      <div className="flex items-center px-4 py-3 border-b border-white/10 bg-white/5 relative">
        <div className="flex gap-2 absolute left-4">
          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
        </div>
        <div className="mx-auto flex items-center gap-2 text-xs text-zinc-400 font-mono">
          <FiTerminal /> developer.js
        </div>
      </div>
      <div className="p-6 overflow-x-auto">
        <pre className="font-mono text-sm md:text-base text-zinc-300 leading-relaxed">
          <code>{text}</code>
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="inline-block w-2 h-5 bg-white/70 align-middle ml-1"
          />
        </pre>
      </div>
    </motion.div>
  );
};

// --- Components for Redesign ---

const FadeIn = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-100px" }}
    variants={{
      hidden: { opacity: 0, y: 40 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay, ease: "easeOut" } }
    }}
    className={className}
  >
    {children}
  </motion.div>
);


const Section2Principles = () => (
  <section className="py-24 md:py-32 border-t border-white/5">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      {/* Left Visual: Cards */}
      <div className="order-2 lg:order-1 space-y-6 relative">
        {[
          { num: "01", title: "Clean Code", desc: "Readable, maintainable and scalable software over clever shortcuts." },
          { num: "02", title: "Performance First", desc: "Fast interfaces, optimized backend and smooth interactions." },
          { num: "03", title: "Continuous Learning", desc: "Constantly improving architecture, workflow and engineering skills." }
        ].map((card, i) => (
          <motion.div
            key={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }
            }}
            whileHover={{ y: -6, boxShadow: "0 10px 30px -10px rgba(255,255,255,0.05)" }}
            className="p-8 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm group hover:border-white/20 transition-all duration-300"
          >
            <div className="text-sm font-mono text-zinc-500 mb-4">{card.num}</div>
            <h3 className="text-xl font-medium text-zinc-100 mb-2">{card.title}</h3>
            <p className="text-zinc-400">{card.desc}</p>
          </motion.div>
        ))}
      </div>
      
      {/* Right Content */}
      <div className="order-1 lg:order-2 max-w-[600px] lg:ml-auto">
        <FadeIn>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-medium tracking-widest text-zinc-400 uppercase">Engineering Principles</span>
            <div className="w-12 h-px bg-white/20"></div>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
            Built on <br />
            <span className="text-zinc-500">Solid Foundations.</span>
          </h2>
          <p className="text-lg text-zinc-400 leading-relaxed">
            Great software is the result of disciplined engineering. These core principles guide my daily work and ensure everything I build is sustainable and efficient.
          </p>
        </FadeIn>
      </div>
    </div>
  </section>
);


const AnimatedTerminalCommand = () => {
  const commands = [
    "git commit -m 'initial commit'",
    "npm run dev",
    "node server.js",
    "git push origin main"
  ];
  const [lines, setLines] = useState([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (isDone) return;
    
    if (currentLine < commands.length) {
      const cmd = commands[currentLine];
      if (currentChar < cmd.length) {
        const timeout = setTimeout(() => {
          setCurrentChar(prev => prev + 1);
        }, 30 + Math.random() * 40);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => {
          setLines(prev => [...prev, cmd]);
          setCurrentLine(prev => prev + 1);
          setCurrentChar(0);
        }, 600);
        return () => clearTimeout(timeout);
      }
    } else {
      setIsDone(true);
    }
  }, [currentLine, currentChar, isDone, commands]);

  return (
    <div className="font-mono text-sm text-zinc-300">
      {lines.map((line, i) => (
        <div key={i} className="mb-2">
          <span className="text-blue-400">~/project</span>$ {line}
          <div className="text-zinc-500 mt-1 mb-3">&gt; executing... done.</div>
        </div>
      ))}
      {!isDone && (
        <div>
          <span className="text-blue-400">~/project</span>$ {commands[currentLine]?.slice(0, currentChar)}
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="inline-block w-2 h-4 bg-white/70 align-middle ml-1"
          />
        </div>
      )}
      {isDone && (
        <div>
          <span className="text-blue-400">~/project</span>$ 
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="inline-block w-2 h-4 bg-white/70 align-middle ml-2"
          />
        </div>
      )}
    </div>
  );
};

const Section4Focus = () => {
  const checklist = [
    "React Ecosystem", "Node.js", "Backend Architecture", "REST APIs",
    "Authentication", "Performance Optimization", "System Design", "Competitive Programming"
  ];
  return (
    <section className="py-24 md:py-32 border-t border-white/5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <div className="max-w-[600px]">
          <FadeIn>
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm font-medium tracking-widest text-zinc-400 uppercase">Current Focus</span>
              <div className="w-12 h-px bg-white/20"></div>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
              Mastering the <br />
              <span className="text-zinc-500">Modern Stack.</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              {checklist.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-zinc-300">{item}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Right Visual: Terminal */}
        <div className="relative h-[320px] w-full rounded-2xl overflow-hidden border border-white/10 bg-[#050505] shadow-2xl p-6 lg:ml-auto">
          <div className="absolute top-0 left-0 right-0 h-10 border-b border-white/5 flex items-center px-4 gap-2 bg-white/[0.02]">
            <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
            <div className="mx-auto text-xs text-zinc-500 font-mono">bash</div>
          </div>
          <div className="mt-8 overflow-y-auto h-[240px]">
            <AnimatedTerminalCommand />
          </div>
        </div>
      </div>
    </section>
  );
};

const Section5Stats = () => {
  const stats = [
    { value: "100+", label: "LeetCode Problems" },
    { value: "600+", label: "NPM Downloads" },
    { value: "3+", label: "Full Stack Applications" },
    { value: "10+", label: "Production Features" }
  ];
  return (
    <section className="py-24 md:py-32 border-t border-white/5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -4, boxShadow: "0 10px 30px -10px rgba(255,255,255,0.05)" }}
            className="p-8 rounded-2xl border border-white/5 bg-white/[0.01] flex flex-col items-center justify-center text-center transition-all duration-300 hover:border-white/20"
          >
            <div className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight">{stat.value}</div>
            <div className="w-8 h-px bg-white/20 mb-3"></div>
            <div className="text-sm font-medium text-zinc-400 uppercase tracking-widest">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Section6Quote = () => (
  <section className="py-32 md:py-40 border-t border-white/5 max-w-4xl">
    <FadeIn>
      <div className="mb-8">
        <svg className="w-12 h-12 text-zinc-800" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
      </div>
      <p className="text-2xl md:text-4xl font-medium text-zinc-100 leading-relaxed mb-6">
        "I enjoy building products where every interaction, every animation and every API has a purpose.
      </p>
      <p className="text-xl md:text-2xl font-normal text-zinc-500 leading-relaxed">
        Good software feels simple because the difficult engineering stays behind the scenes."
      </p>
    </FadeIn>
  </section>
);

const Section7CTA = () => (
  <section className="py-32 border-t border-white/5">
    <FadeIn>
      <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
        Let's Build Something Meaningful
      </h2>
      <p className="text-lg text-zinc-400 mb-10 max-w-2xl">
        Always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
      </p>
      <a
        href="mailto:hello@example.com"
        className="inline-flex items-center justify-center px-8 py-4 bg-white text-black font-medium text-sm tracking-wide rounded-full hover:scale-105 active:scale-95 transition-transform duration-200"
      >
        GET IN TOUCH
      </a>
    </FadeIn>
  </section>
);

export default function About() {

  return (
    <PageTransition>
      <BackgroundEffects />
      
      <div className="py-12 md:py-16 relative">
        <Container>
          
          {/* Hero Section */}
          <section className="text-center max-w-4xl mx-auto mb-32 pt-0">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 mb-6"
            >
              About Me
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-xl md:text-2xl text-zinc-300 font-medium mb-4"
            >
              I build software that is fast, scalable, and thoughtfully designed.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-zinc-500 text-lg"
            >
              Focused on full-stack development, clean architecture, and user experience.
            </motion.p>

            <CodeWindow />
          </section>

          {/* Premium Sections */}
          <Section2Principles />
          <Section4Focus />
          <Section5Stats />
          <Section6Quote />
          <Section7CTA />

        </Container>
      </div>
    </PageTransition>
  );
}
