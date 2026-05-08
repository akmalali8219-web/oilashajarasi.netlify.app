/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Heart, Baby, Info, X, ChevronRight, Trees as TreeIcon, Clock } from 'lucide-react';
import { familyMembers } from './data/familyData';
import { FamilyMember } from './types';

export default function App() {
  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null);

  return (
    <div className="min-h-screen bg-earth text-trunk font-serif overflow-hidden relative selection:bg-accent/20">
      {/* Nature Particles / Background Decor */}
      <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-leaf/10 cloud-blur animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-accent/10 cloud-blur" />
        
        {/* Stylized Tree Trunk SVG in Background */}
        <svg className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[80%] opacity-10" viewBox="0 0 1000 800" fill="none">
          <path d="M500 800C500 800 450 600 400 400C350 200 300 100 300 100" stroke="currentColor" strokeWidth="40" strokeLinecap="round"/>
          <path d="M500 800C500 800 550 600 600 400C650 200 700 100 700 100" stroke="currentColor" strokeWidth="40" strokeLinecap="round"/>
          <path d="M500 600C500 600 300 550 200 450" stroke="currentColor" strokeWidth="20" strokeLinecap="round"/>
          <path d="M500 500C500 500 700 450 850 350" stroke="currentColor" strokeWidth="20" strokeLinecap="round"/>
        </svg>
      </div>

      {/* Header */}
      <header className="relative z-20 pt-10 pb-6 text-center px-4">
        <motion.div
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           className="inline-flex items-center gap-4 mb-2"
        >
          <div className="p-3 bg-leaf rounded-full text-white shadow-lg shadow-leaf/20">
            <TreeIcon size={32} />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-trunk">
            Bizning Shajara
          </h1>
        </motion.div>
        <p className="text-leaf font-medium italic opacity-70">"Ildizi baquvvat daraxtning mevasida baraka bor"</p>
      </header>

      {/* Main Interactive Tree Area */}
      <main className="relative z-10 w-full flex flex-col items-center pt-8">
        <div className="w-full overflow-x-auto py-20 px-8">
          <div className="min-w-[1200px] flex flex-col items-center gap-32 relative">
            
            {/* GENERATION 1: ROOTS (Great-grandparents) - At the top */}
            <div className="relative group">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-32 h-32 bg-accent/20 rounded-full blur-3xl" />
              <div className="flex gap-12 relative z-10">
                <LeafNode member={familyMembers.find(m => m.id === '1')!} onSelect={setSelectedMember} isLead />
                <LeafNode member={familyMembers.find(m => m.id === '2')!} onSelect={setSelectedMember} secondary />
              </div>
              <p className="absolute -top-16 left-1/2 -translate-x-1/2 text-accent/40 uppercase tracking-[0.3em] text-xs font-bold whitespace-nowrap">Shajara Ildizi</p>
            </div>

            {/* GENERATION 2: GRANDPARENTS (Inner Trunk) */}
            <div className="relative z-10">
               <div className="flex gap-16">
                  <LeafNode member={familyMembers.find(m => m.id === '3')!} onSelect={setSelectedMember} />
                  <LeafNode member={familyMembers.find(m => m.id === '4')!} onSelect={setSelectedMember} secondary />
               </div>
            </div>

            {/* GENERATION 3: PARENTS & UNCLE/AUNTS (Major Branches) */}
            <div className="flex gap-20 relative z-10">
               <div className="flex flex-col items-center gap-8">
                  <div className="flex gap-8">
                    <LeafNode member={familyMembers.find(m => m.id === '5')!} onSelect={setSelectedMember} />
                    <LeafNode member={familyMembers.find(m => m.id === '6')!} onSelect={setSelectedMember} secondary />
                  </div>
               </div>
               
                <div className="flex items-start gap-6 pt-4">
                  <LeafNode member={familyMembers.find(m => m.id === '13')!} onSelect={setSelectedMember} secondary />
                  <LeafNode member={familyMembers.find(m => m.id === '14')!} onSelect={setSelectedMember} secondary />
                  <LeafNode member={familyMembers.find(m => m.id === '12')!} onSelect={setSelectedMember} />
                </div>
            </div>

            {/* GENERATION 4: CHILDREN (OYSHA & SIBLINGS) - At the bottom */}
            <div className="relative z-10">
              <div className="bg-leaf/5 p-12 rounded-[5rem] border border-leaf/10 shadow-2xl flex gap-8 items-start">
                  <div className="flex flex-col items-center gap-4">
                    <LeafNode member={familyMembers.find(m => m.id === '8')!} onSelect={setSelectedMember} small />
                    <LeafNode member={familyMembers.find(m => m.id === '15')!} onSelect={setSelectedMember} small />
                  </div>
                 <LeafNode member={familyMembers.find(m => m.id === '9')!} onSelect={setSelectedMember} small />
                 <LeafNode member={familyMembers.find(m => m.id === '7')!} onSelect={setSelectedMember} isSelf />
                 <LeafNode member={familyMembers.find(m => m.id === '10')!} onSelect={setSelectedMember} small />
                 <LeafNode member={familyMembers.find(m => m.id === '11')!} onSelect={setSelectedMember} small />
              </div>
              <p className="absolute -bottom-12 left-1/2 -translate-x-1/2 text-leaf/40 uppercase tracking-[0.3em] text-xs font-bold whitespace-nowrap">Yangi Shoxlar</p>
            </div>

            {/* Organic SVG Tree Connections (Drawing from top to bottom) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-60" preserveAspectRatio="none" viewBox="0 0 1200 1000">
               {/* Root shadow/trunk base at top */}
               <path d="M580,50 Q600,20 620,50" stroke="var(--color-branch)" strokeWidth="12" fill="none" strokeLinecap="round" />
               
               {/* Main Trunk downwards */}
               <path d="M600,80 C600,200 620,250 600,320" stroke="var(--color-branch)" strokeWidth="14" fill="none" strokeLinecap="round" />
               
               {/* Major Branches to Generation 3 downwards */}
               <path d="M600,320 C600,420 400,400 350,520" stroke="var(--color-branch)" strokeWidth="10" fill="none" strokeLinecap="round" />
               <path d="M600,320 C600,420 800,400 850,520" stroke="var(--color-branch)" strokeWidth="10" fill="none" strokeLinecap="round" />

               {/* Branching to Oysha's family group (Gen 4) downwards */}
               <path d="M350,600 C350,700 350,800 400,880" stroke="var(--color-branch)" strokeWidth="6" fill="none" strokeLinecap="round" />
               <path d="M350,600 C320,700 280,800 220,880" stroke="var(--color-branch)" strokeWidth="4" fill="none" strokeLinecap="round" />
               <path d="M350,600 C400,700 500,800 600,880" stroke="var(--color-branch)" strokeWidth="4" fill="none" strokeLinecap="round" />
               
               {/* Branching to the side relatives (Gen 3 side) downwards */}
               <path d="M850,580 C850,600 850,620 850,650" stroke="var(--color-branch)" strokeWidth="6" fill="none" strokeLinecap="round" />
               <path d="M850,580 C800,600 780,620 780,650" stroke="var(--color-branch)" strokeWidth="4" fill="none" strokeLinecap="round" />
               <path d="M850,580 C920,600 950,620 950,650" stroke="var(--color-branch)" strokeWidth="4" fill="none" strokeLinecap="round" />

               {/* Extra decorative small twigs */}
               <path d="M450,450 Q430,470 440,500" stroke="var(--color-branch)" strokeWidth="2" fill="none" opacity="0.5" />
               <path d="M750,450 Q770,470 760,500" stroke="var(--color-branch)" strokeWidth="2" fill="none" opacity="0.5" />
            </svg>
          </div>
        </div>
      </main>

      {/* Information Modal */}
      <AnimatePresence>
        {selectedMember && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMember(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9, rotate: 2 }}
              className="relative w-full max-w-lg bg-neutral-900 rounded-[3rem] shadow-2xl overflow-hidden border-8 border-accent/20"
            >
              <button 
                onClick={() => setSelectedMember(null)}
                className="absolute top-6 right-6 p-2 bg-neutral-800 rounded-full text-trunk hover:bg-accent transition-colors z-30"
              >
                <X size={24} />
              </button>

              <div className="p-10">
                <div className="flex items-center gap-8 mb-10">
                  <div className={`w-28 h-28 rounded-[2rem] flex items-center justify-center shadow-xl rotate-3 bg-neutral-800 overflow-hidden ${
                    selectedMember.gender === 'male' ? 'text-blue-400' : 'text-pink-400'
                  }`}>
                    {selectedMember.photo ? (
                      <img src={selectedMember.photo} alt={selectedMember.name} className="w-full h-full object-cover" />
                    ) : (
                      <User size={56} />
                    )}
                  </div>
                  <div>
                    <span className="px-3 py-1 bg-leaf/10 text-leaf rounded-full text-xs font-bold uppercase tracking-wider mb-2 inline-block">
                      {selectedMember.role}
                    </span>
                    <h2 className="text-4xl font-bold text-trunk mb-1">{selectedMember.name}</h2>
                    {selectedMember.birthDate && (
                      <p className="text-accent font-sans font-medium flex items-center gap-2">
                         <Clock size={16} /> {selectedMember.birthDate}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="relative">
                    <div className="absolute left-0 top-0 w-1 h-full bg-accent/30 rounded-full" />
                    <div className="pl-6 italic text-xl text-white/80 leading-relaxed">
                      "{selectedMember.description}"
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button className="flex-1 bg-accent text-white py-5 rounded-2xl font-bold hover:shadow-lg transition-all flex items-center justify-center gap-3">
                      Xotiralar <ChevronRight size={20} />
                    </button>
                    <button className="px-6 bg-neutral-800 text-accent rounded-2xl hover:bg-accent/10 transition-colors border-2 border-accent/20">
                      <Heart size={24} fill={selectedMember.id === '7' ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <footer className="relative z-10 py-12 text-center text-trunk/40 font-sans font-medium text-sm">
        <div className="flex justify-center gap-4 mb-4">
           <div className="w-12 h-1 bg-leaf/20 rounded-full" />
           <TreeIcon size={16} className="text-leaf/30" />
           <div className="w-12 h-1 bg-leaf/20 rounded-full" />
        </div>
        <p>© 2026 Shajara Ilmi. Oysha va uning sevimli oilasi.</p>
      </footer>
    </div>
  );
}

function LeafNode({ 
  member, 
  onSelect, 
  isLead, 
  secondary, 
  small,
  isSelf
}: { 
  member: FamilyMember, 
  onSelect: (m: FamilyMember) => void,
  isLead?: boolean,
  secondary?: boolean,
  small?: boolean,
  isSelf?: boolean
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.08, rotate: member.id === '7' ? 0 : 2 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => onSelect(member)}
      className={`cursor-pointer transition-all duration-500 relative flex flex-col items-center ${
        small ? 'w-24' : isLead ? 'w-44' : 'w-36'
      }`}
    >
      {isSelf && (
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-accent text-white text-[10px] font-bold rounded-full shadow-lg z-20">
          MEN
        </div>
      )}
      
      <div className={`tree-node flex items-center justify-center shadow-lg mb-3 relative overflow-hidden group transition-colors ${
        small ? 'w-16 h-16' : isLead ? 'w-28 h-28 border-4 border-accent/20' : 'w-24 h-24 border-2 border-leaf/10'
      } ${
        member.gender === 'male' ? 'bg-neutral-800 text-blue-400' : 'bg-neutral-800 text-pink-400'
      } ${isSelf ? 'ring-4 ring-accent ring-offset-4 ring-offset-neutral-900' : ''}`}>
        <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        {member.photo ? (
          <img src={member.photo} alt={member.name} className="w-full h-full object-cover" />
        ) : (
          <User size={small ? 24 : 40} />
        )}
      </div>
      
      <div className="text-center group-hover:scale-110 transition-transform">
        <h3 className={`font-bold text-trunk leading-tight ${small ? 'text-[10px]' : 'text-sm'}`}>
          {member.name.split(' ')[0]}
        </h3>
        {!small && (
          <p className="text-[10px] uppercase font-sans font-bold text-leaf/60 mt-0.5 tracking-tighter">
            {member.role}
          </p>
        )}
      </div>
    </motion.div>
  );
}
