import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Instagram, Mail, ArrowRight, MessageCircle, MapPin, Phone, Star, 
  Check, Play, Gift, Calendar, User, ShoppingBag, CreditCard, ChevronDown, Filter,
  Heart, Users, Palette, GraduationCap, Quote, Sparkles
} from 'lucide-react';

import { CLASSES, REVIEWS, PERSONAS, PRICING_TIERS, BLOG_POSTS, TEAM_MEMBERS, GIFT_CARDS, PARTY_PACKAGES, ARTWORKS } from './constants';
import { ClassItem, FilterState, ClassCategory, Artwork, PricingTier, CartItem } from './types';
import { ClassCard } from './components/ClassCard';
import { Button } from './components/Button';
import { ComparisonDrawer } from './components/ComparisonDrawer';
import { BookingModal } from './components/BookingModal';
import { CartDrawer } from './components/CartDrawer';

// --- MD3 UI Components ---

const Md3TextField = ({ label, type = "text", placeholder, className = "" }: any) => (
  <div className={`relative group ${className}`}>
    <input 
      type={type} 
      placeholder=" " 
      className="peer block w-full rounded-md3-sm border border-outline bg-surface px-4 pb-2.5 pt-4 text-body-large text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none appearance-none transition-all"
    />
    <label className="absolute left-4 top-4 z-10 origin-[0] -translate-y-6 scale-75 transform text-body-medium text-on-surface-variant duration-150 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-primary bg-surface px-1">
      {label}
    </label>
  </div>
);

const AwardsTicker = () => (
  <div className="bg-surface py-12 border-b border-outline/10">
    <div className="max-w-7xl mx-auto px-4">
      <p className="text-center label-large text-on-surface-variant mb-6 uppercase tracking-widest">Featured In</p>
      <div className="flex justify-between items-center opacity-50 grayscale hover:grayscale-0 transition-all duration-500 overflow-x-auto gap-12 no-scrollbar px-4">
        <span className="display-small font-serif italic">The Art News</span>
        <span className="display-small font-serif italic">NY Culture</span>
        <span className="display-small font-serif italic">TimeOut</span>
        <span className="display-small font-serif italic">Hoboken Girl</span>
        <span className="display-small font-serif italic">NJ Family</span>
      </div>
    </div>
  </div>
);

const PlansModal: React.FC<{ isOpen: boolean; onClose: () => void; onSelectTier: (tier: PricingTier) => void }> = ({ isOpen, onClose, onSelectTier }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }} 
          onClick={onClose}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-surface rounded-3xl w-full max-w-6xl shadow-2xl overflow-hidden z-10 max-h-[90vh] overflow-y-auto"
        >
           <div className="bg-primary p-6 text-white relative flex justify-between items-center sticky top-0 z-20">
             <h2 className="text-xl font-serif font-bold">Select a Plan</h2>
             <button onClick={onClose} className="text-white/70 hover:text-white bg-black/10 rounded-full p-1"><X /></button>
           </div>
           
           <div className="p-8 bg-surface">
              <div className="text-center mb-12">
                <h3 className="headline-medium mb-4 text-on-surface font-serif">Tuition & Packages</h3>
                <p className="body-large text-on-surface-variant">Flexible options for every commitment level.</p>
              </div>
              
              <div className="grid md:grid-cols-4 gap-6">
                  {PRICING_TIERS.map((tier, i) => (
                    <div key={i} className={`p-8 rounded-md3-xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-elevation-2 flex flex-col ${tier.isPopular ? 'border-primary bg-primary-container/10 relative shadow-elevation-1' : 'border-outline/10 bg-surface'}`}>
                        {tier.isPopular && <div className="absolute top-4 right-4 bg-primary text-primary-on label-small px-3 py-1 rounded-full uppercase tracking-wide">Popular</div>}
                        <h4 className="title-large mb-2 text-on-surface font-bold">{tier.title}</h4>
                        <div className="headline-large mb-2 text-primary font-bold">{tier.priceRange}</div>
                        <p className="body-small text-on-surface-variant mb-6 min-h-[40px]">{tier.description}</p>
                        <ul className="space-y-4 mb-8 flex-grow">
                          {tier.features.map((f, j) => (
                              <li key={j} className="body-small flex gap-3 text-on-surface font-medium">
                                <div className="min-w-[16px]"><Check className="w-4 h-4 text-primary"/></div> {f}
                              </li>
                          ))}
                        </ul>
                        <Button variant={tier.isPopular ? 'filled' : 'outlined'} className="w-full mt-auto" onClick={() => onSelectTier(tier)}>Select Plan</Button>
                    </div>
                  ))}
              </div>
           </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

// --- Page Components ---

const PageHome: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  return (
    <>
      {/* Dynamic Hero Section */}
      <header className="relative h-[90vh] min-h-[700px] flex items-center justify-center overflow-hidden bg-surface-variant">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2000&auto=format&fit=crop" 
            alt="Art Studio Class" 
            className="w-full h-full object-cover"
          />
          {/* Enhanced Scrim for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-surface mt-[-80px]">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white label-large shadow-lg">
              <Star className="w-4 h-4 text-secondary-container fill-secondary-container" />
              <span>Rated #1 Art Studio in NJ/NYC</span>
            </div>
            <h1 className="display-large md:text-[5rem] md:leading-[1.1] font-bold mb-8 tracking-tight drop-shadow-xl font-serif">
              Master the Art of <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-container to-secondary-container">Self-Expression</span>
            </h1>
            <p className="headline-small text-surface/90 max-w-2xl mx-auto mb-12 font-light leading-relaxed drop-shadow-md">
              Join a vibrant community of creators. From messy kids' enrichment to professional portfolio prep, we bring quality art education to everyone.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button onClick={() => onNavigate('classes')} variant="inverse" className="!h-12 !px-8 !text-base shadow-lg">
                Book a Free Trial
              </Button>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Awards & Press */}
      <AwardsTicker />

      {/* "Process Over Product" Section */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid md:grid-cols-2 gap-16 items-center">
             <div>
               <div className="w-16 h-1 bg-primary mb-6"></div>
               <h2 className="display-medium mb-6 text-on-surface font-serif">More Than Just <br/> An Art Class</h2>
               <p className="body-large text-on-surface-variant mb-8 leading-relaxed">
                 We believe art is a process, not just a product. Our studio is designed to be a sanctuary where mistakes are celebrated and creativity flows freely.
               </p>
               
               <div className="grid gap-6 mb-10">
                  <div className="flex gap-4 p-4 rounded-md3-lg bg-surface-variant/30 hover:bg-surface-variant/50 transition-colors">
                     <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center flex-shrink-0 text-primary-onContainer">
                        <Users className="w-6 h-6"/>
                     </div>
                     <div>
                        <h4 className="title-medium text-on-surface font-bold">Small Class Sizes</h4>
                        <p className="body-medium text-on-surface-variant">Max 8 students per instructor for personalized attention.</p>
                     </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-md3-lg bg-surface-variant/30 hover:bg-surface-variant/50 transition-colors">
                     <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center flex-shrink-0 text-secondary-onContainer">
                        <Palette className="w-6 h-6"/>
                     </div>
                     <div>
                        <h4 className="title-medium text-on-surface font-bold">Professional Materials</h4>
                        <p className="body-medium text-on-surface-variant">We use only high-grade paints, clay, and tools.</p>
                     </div>
                  </div>
               </div>

               <button onClick={() => onNavigate('about')} className="group flex items-center gap-2 text-primary title-medium font-bold hover:gap-3 transition-all">
                  Meet Our Founder <ArrowRight className="w-5 h-5"/>
               </button>
             </div>
             
             <div className="relative">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-tertiary-container rounded-full blur-3xl opacity-50"></div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary-container rounded-full blur-3xl opacity-50"></div>
                <img 
                  src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=800&auto=format&fit=crop" 
                  alt="Kids painting" 
                  className="rounded-md3-xl shadow-elevation-2 relative z-10 w-full"
                />
             </div>
           </div>
        </div>
      </section>
      
      {/* Trendy Bento Grid Testimonials */}
      <section className="py-24 bg-surface-variant/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
             <h2 className="display-medium font-serif text-on-surface">Community Voices</h2>
             <p className="body-large text-on-surface-variant mt-4">Join hundreds of happy artists in NYC & NJ</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 h-auto md:h-[600px]">
             {/* Main Featured Testimonial */}
             <div className="md:col-span-2 md:row-span-2 bg-primary-container p-10 rounded-md3-xl flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
                <Quote className="w-16 h-16 text-primary-onContainer/10 absolute top-8 left-8" />
                
                <div className="relative z-10">
                   <div className="flex gap-1 text-primary-onContainer mb-6">
                      {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-current"/>)}
                   </div>
                   <p className="headline-small md:headline-medium font-serif text-primary-onContainer leading-tight">
                      "My daughter got into her dream art high school thanks to the Portfolio Prep class! The scholarship guidance was invaluable and the teachers truly care."
                   </p>
                </div>
                
                <div className="flex items-center gap-4 mt-8 relative z-10">
                   <img src={REVIEWS[0].avatar} alt="" className="w-14 h-14 rounded-full object-cover border-2 border-primary-onContainer/20" />
                   <div>
                      <h5 className="title-large text-primary-onContainer font-bold">{REVIEWS[0].user}</h5>
                      <p className="body-medium text-primary-onContainer/70">Parent of Student</p>
                   </div>
                </div>
             </div>

             {/* Secondary Testimonial 1 */}
             <div className="bg-surface p-8 rounded-md3-xl shadow-sm border border-outline/5 hover:shadow-elevation-1 transition-shadow flex flex-col justify-between">
                <p className="body-large text-on-surface-variant italic leading-relaxed">"{REVIEWS[1].text}"</p>
                <div className="flex items-center gap-3 mt-6">
                   <img src={REVIEWS[1].avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                   <div>
                      <h5 className="title-medium text-on-surface">{REVIEWS[1].user}</h5>
                      <p className="body-small text-primary">Paint & Sip</p>
                   </div>
                </div>
             </div>

             {/* Secondary Testimonial 2 */}
             <div className="bg-secondary-container p-8 rounded-md3-xl flex flex-col justify-between">
                <p className="body-large text-secondary-onContainer italic leading-relaxed">"{REVIEWS[2].text}"</p>
                <div className="flex items-center gap-3 mt-6">
                   <img src={REVIEWS[2].avatar} alt="" className="w-10 h-10 rounded-full object-cover bg-white/50" />
                   <div>
                      <h5 className="title-medium text-secondary-onContainer">{REVIEWS[2].user}</h5>
                      <p className="body-small text-secondary-onContainer/70">Pottery Student</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>
    </>
  );
};

const PageAbout: React.FC = () => {
  const founder = TEAM_MEMBERS.find(m => m.role.includes('Production')) || TEAM_MEMBERS[3];

  return (
    <div className="pt-20 bg-surface min-h-screen">
      
      {/* Cinematic Founder Hero */}
      <section className="relative min-h-[90vh] flex items-center bg-surface-variant overflow-hidden">
        {/* Background Texture/Image Split */}
        <div className="absolute inset-0 grid md:grid-cols-2">
            <div className="bg-surface-variant relative hidden md:block">
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            </div>
            <div className="relative h-full">
               <img src={founder.image} alt={founder.name} className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out" />
               <div className="absolute inset-0 bg-gradient-to-r from-surface-variant via-surface-variant/20 to-transparent md:bg-gradient-to-r md:from-surface-variant md:via-transparent md:to-transparent"></div>
               <div className="absolute inset-0 bg-gradient-to-t from-surface-variant via-transparent to-transparent md:hidden"></div>
            </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-20 md:pt-0">
           <div className="md:w-1/2 pr-8">
              <motion.div initial={{opacity:0, x: -30}} animate={{opacity:1, x:0}} transition={{duration: 0.8}}>
                <span className="label-large text-primary uppercase tracking-[0.2em] mb-4 block">The Visionary</span>
                <h1 className="display-large font-serif mb-6 text-on-surface leading-none">{founder.name}</h1>
                <div className="w-20 h-1.5 bg-secondary mb-8"></div>
                <h3 className="headline-small text-on-surface-variant mb-8 font-light italic">"{founder.bio}"</h3>
                <p className="body-large text-on-surface-variant/80 mb-10 leading-relaxed max-w-lg">
                   Known for his breathtaking art direction in blockbuster Indian cinema, including the epic <em>Baahubali</em> franchise, Bapu Kaladhar brings a legacy of grandeur and meticulous detail. At ProArtive, he translates that cinematic vision into an accessible curriculum for aspiring artists.
                </p>
                <div className="flex gap-6">
                   <div className="text-center">
                      <span className="display-small font-bold text-primary block">20+</span>
                      <span className="label-medium text-on-surface-variant uppercase tracking-wider">Years Exp.</span>
                   </div>
                   <div className="w-px bg-outline/20"></div>
                   <div className="text-center">
                      <span className="display-small font-bold text-primary block">50+</span>
                      <span className="label-medium text-on-surface-variant uppercase tracking-wider">Films</span>
                   </div>
                   <div className="w-px bg-outline/20"></div>
                   <div className="text-center">
                      <span className="display-small font-bold text-primary block">3</span>
                      <span className="label-medium text-on-surface-variant uppercase tracking-wider">National Awards</span>
                   </div>
                </div>
              </motion.div>
           </div>
        </div>
      </section>

      {/* Modern "Difference" Section */}
      <section className="py-24 px-4 bg-surface">
         <div className="max-w-7xl mx-auto">
             <div className="text-center mb-20">
                <h2 className="display-medium font-serif mb-4">The ProArtive Standard</h2>
                <p className="headline-small text-on-surface-variant font-light">Where academic rigor meets creative freedom.</p>
             </div>

             <div className="grid md:grid-cols-3 gap-8">
                {[
                  { icon: Star, title: "Technical Mastery", desc: "We teach the rules so you can break them effectively. Anatomy, perspective, and color theory are our pillars.", color: "bg-primary-container text-primary-onContainer" },
                  { icon: Heart, title: "Emotional Resonance", desc: "Art is communication. We focus on helping you channel emotion into every stroke and sculpt.", color: "bg-secondary-container text-secondary-onContainer" },
                  { icon: Users, title: "Collaborative Spirit", desc: "Learn in a studio environment that mimics professional workspaces. Critique, collaborate, and grow.", color: "bg-tertiary-container text-tertiary-onContainer" }
                ].map((item, i) => (
                  <div key={i} className="group p-8 rounded-md3-xl border border-outline/10 hover:shadow-elevation-2 transition-all duration-300 relative overflow-hidden bg-surface-variant/20 hover:bg-surface">
                     <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <item.icon className="w-7 h-7" />
                     </div>
                     <h3 className="headline-small font-bold mb-4 text-on-surface">{item.title}</h3>
                     <p className="body-large text-on-surface-variant leading-relaxed">{item.desc}</p>
                     <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                  </div>
                ))}
             </div>
         </div>
      </section>

      {/* Refreshed Instructors Grid */}
      <section className="py-24 bg-surface-variant/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="display-small mb-16 text-center text-on-surface font-serif">Mentored by Masters</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {TEAM_MEMBERS.slice(0,3).map((member, i) => (
              <div key={member.id} className="group relative">
                <div className="aspect-[4/5] overflow-hidden rounded-md3-xl mb-6 shadow-md">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                     <p className="text-white/90 body-medium translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{member.bio}</p>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="headline-small font-serif font-bold text-on-surface">{member.name}</h3>
                  <p className="label-large text-primary uppercase tracking-wider mt-1">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const PageShop: React.FC<{ onAddToCart: (art: CartItem) => void }> = ({ onAddToCart }) => {
  return (
    <div className="pt-32 pb-24 bg-surface">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
             <h1 className="display-medium mb-4 text-on-surface font-serif">Original Artworks</h1>
             <p className="body-large text-on-surface-variant">A visual journey through emotion, memory, and transformation.</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12">
             {/* Sidebar Filters */}
             <div className="w-full lg:w-64 flex-shrink-0 space-y-8">
                <div>
                   <h4 className="title-medium border-b border-outline/20 pb-2 mb-4 flex items-center gap-2 text-on-surface"><Filter className="w-4 h-4"/> Filter By</h4>
                   <div className="space-y-3">
                      <label className="flex items-center gap-3 body-medium text-on-surface-variant cursor-pointer hover:text-primary">
                         <input type="checkbox" className="rounded-sm border-outline text-primary focus:ring-primary"/> Available
                      </label>
                      <label className="flex items-center gap-3 body-medium text-on-surface-variant cursor-pointer hover:text-primary">
                         <input type="checkbox" className="rounded-sm border-outline text-primary focus:ring-primary"/> Sold
                      </label>
                   </div>
                </div>
             </div>

             {/* Grid */}
             <div className="flex-grow grid md:grid-cols-2 xl:grid-cols-3 gap-8">
                {ARTWORKS.map(art => (
                   <div key={art.id} className="group cursor-pointer bg-surface p-4 rounded-md3-lg hover:shadow-elevation-2 transition-all">
                      <div className="relative overflow-hidden mb-4 rounded-md3-md bg-surface-variant">
                         <img src={art.image} alt={art.title} className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 aspect-[3/4]" />
                         {art.isSold && (
                            <div className="absolute top-4 right-4 bg-error text-error-on label-large px-3 py-1 rounded-md3-sm shadow-elevation-1">Sold</div>
                         )}
                         {!art.isSold && (
                            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 duration-300">
                               <Button onClick={() => onAddToCart({
                                 id: art.id + Date.now(),
                                 title: art.title,
                                 subtitle: art.artist,
                                 price: art.price,
                                 image: art.image,
                                 type: 'artwork',
                                 details: art.medium
                               })} variant="filled" className="!h-8 !px-4 !text-xs">Add to Cart</Button>
                            </div>
                         )}
                      </div>
                      <h3 className="title-large text-on-surface font-serif">{art.title}</h3>
                      <p className="body-medium text-primary">{art.artist}</p>
                      <div className="flex justify-between items-center mt-2">
                        <p className="body-small text-on-surface-variant">{art.medium}</p>
                        <span className="title-medium text-on-surface">${art.price}</span>
                      </div>
                   </div>
                ))}
             </div>
          </div>
       </div>
    </div>
  );
};

const PageClasses: React.FC<{ onBook: (item: ClassItem, tier: PricingTier) => void }> = ({ onBook }) => {
  const [activeCategory, setActiveCategory] = useState<ClassCategory | 'All'>('All');
  const [selectedClassForPlans, setSelectedClassForPlans] = useState<ClassItem | null>(null);
  
  const filtered = activeCategory === 'All' 
    ? CLASSES 
    : CLASSES.filter(c => c.category === activeCategory);

  const handleSelectPlan = (item: ClassItem) => {
    setSelectedClassForPlans(item);
  };

  const handleTierSelected = (tier: PricingTier) => {
    if (selectedClassForPlans) {
      onBook(selectedClassForPlans, tier);
    }
    setSelectedClassForPlans(null);
  };

  return (
    <div className="pt-32 pb-0 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="display-medium mb-6 text-on-surface font-serif">Art Classes & Programs</h1>
          <p className="headline-small text-on-surface-variant max-w-2xl mx-auto font-light">
            Designed to spark imagination, build focus, and encourage confidence.
          </p>
        </div>

        {/* 1. Filter Tabs (Moved Up) - Trendy Pill Design */}
        <div className="flex justify-center mb-16">
           <div className="inline-flex bg-surface-variant/30 p-1.5 rounded-full border border-outline/10 shadow-sm flex-wrap justify-center gap-1">
              {['All', 'Kids Enrichment', 'Portfolio Prep', 'Adult Hobby', 'Craft & Specialized'].map((cat: any) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2.5 rounded-full label-large transition-all duration-300 ${
                    activeCategory === cat 
                      ? 'bg-primary text-primary-on shadow-md' 
                      : 'text-on-surface-variant hover:bg-surface-variant hover:text-on-surface'
                  }`}
                >
                  {cat}
                </button>
              ))}
           </div>
        </div>

        {/* 2. Grid (Main Content) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {filtered.map(item => (
            <ClassCard 
              key={item.id} 
              item={item} 
              onSelectPlan={handleSelectPlan}
            />
          ))}
        </div>

        {/* 4. Trendy "About Programs" / Benefits Section (Redesigned) */}
        <div className="mb-32 relative rounded-3xl overflow-hidden bg-[#0A1A1C] text-white py-20 px-8 md:px-16 shadow-2xl">
           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
           <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/20 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3"></div>
           
           <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h3 className="display-medium font-serif mb-6 leading-tight">Why Artists <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-container to-secondary-container">Choose ProArtive</span></h3>
                <p className="body-large text-gray-300 mb-8 max-w-md">We don't just teach art; we cultivate a mindset. Experience the perfect blend of academic discipline and creative play in a world-class studio environment.</p>
                <div className="flex gap-4">
                   <div className="flex flex-col items-center p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                      <Users className="w-8 h-8 text-primary-container mb-2"/>
                      <span className="label-large font-bold">8:1 Ratio</span>
                   </div>
                   <div className="flex flex-col items-center p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                      <Sparkles className="w-8 h-8 text-secondary-container mb-2"/>
                      <span className="label-large font-bold">Prem. Supplies</span>
                   </div>
                   <div className="flex flex-col items-center p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                      <GraduationCap className="w-8 h-8 text-tertiary-container mb-2"/>
                      <span className="label-large font-bold">Expert Pros</span>
                   </div>
                </div>
              </div>
              <div className="grid gap-6">
                 {[
                    {title: "Individualized Feedback", desc: "No cookie-cutter critiques. We help you find YOUR voice."},
                    {title: "College Prep Focus", desc: "Direct pipelines to RISD, Pratt, and SVA for teen students."},
                    {title: "Community Exhibitions", desc: "Regular gallery shows to display your work to the public."}
                 ].map((feat, i) => (
                    <div key={i} className="flex gap-4 items-start p-4 hover:bg-white/5 rounded-xl transition-colors cursor-default group">
                       <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                          <Check className="w-5 h-5 text-white"/>
                       </div>
                       <div>
                          <h4 className="title-large font-bold mb-1">{feat.title}</h4>
                          <p className="body-medium text-gray-400">{feat.desc}</p>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>

      </div>

      <PlansModal 
        isOpen={!!selectedClassForPlans} 
        onClose={() => setSelectedClassForPlans(null)} 
        onSelectTier={handleTierSelected}
      />
    </div>
  );
};

const PageWorkshops: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-surface">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-secondary-container rounded-md3-xl p-8 md:p-16 text-center mb-20 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-surface/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
             <h1 className="display-medium mb-6 text-secondary-onContainer relative z-10 font-serif">Parties & Events</h1>
             <p className="headline-small text-secondary-onContainer/80 max-w-2xl mx-auto relative z-10">
               Celebrate your special moments with creativity. We host birthdays, team-building events, and private paint nights.
             </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
             {PARTY_PACKAGES.map(pkg => (
               <div key={pkg.id} className="bg-surface border border-outline/10 rounded-md3-xl p-8 md:p-10 shadow-elevation-1 hover:shadow-elevation-2 relative overflow-hidden group hover:-translate-y-1 transition-all">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/30 rounded-bl-full group-hover:bg-primary-container/50 transition-colors"></div>
                  <h3 className="headline-small mb-2 text-on-surface font-serif">{pkg.title}</h3>
                  <div className="flex items-center gap-4 label-large text-on-surface-variant mb-6">
                    <span className="flex items-center gap-1"><User className="w-4 h-4"/> {pkg.guests}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-4 h-4"/> {pkg.duration}</span>
                  </div>
                  <p className="body-large text-on-surface-variant mb-8">{pkg.description}</p>
                  
                  <div className="bg-surface-variant/30 rounded-md3-lg p-6 mb-8">
                    <h4 className="label-large uppercase tracking-wider mb-4 text-on-surface">What's Included</h4>
                    <ul className="grid grid-cols-2 gap-4">
                      {pkg.features.map(f => (
                        <li key={f} className="flex gap-2 body-medium text-on-surface">
                          <Check className="w-4 h-4 text-primary"/> {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="headline-medium text-primary font-bold">{pkg.price}</span>
                    <Button variant="filled">Inquire Now</Button>
                  </div>
               </div>
             ))}
          </div>
       </div>
    </div>
  );
};

const PageGiftCards: React.FC<{ onAddToCart: (item: CartItem) => void }> = ({ onAddToCart }) => {
  return (
    <div className="pt-32 pb-24 bg-surface min-h-screen">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
             <div className="w-20 h-20 bg-tertiary-container rounded-full flex items-center justify-center mx-auto mb-6 text-tertiary-onContainer">
                <Gift className="w-10 h-10" />
             </div>
             <h1 className="display-medium mb-6 font-serif text-on-surface">Give the Gift of Creativity</h1>
             <p className="headline-small text-on-surface-variant max-w-2xl mx-auto">
               ProArtive Gift Cards never expire and can be used for any class, workshop, or event.
             </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
             {GIFT_CARDS.map(card => (
               <motion.div 
                 key={card.id} 
                 whileHover={{ y: -5 }}
                 className={`rounded-md3-xl p-8 relative overflow-hidden shadow-elevation-2 ${card.color} flex flex-col items-center text-center`}
               >
                 <div className="mb-8">
                   <h3 className="headline-small mb-2 font-bold">{card.title}</h3>
                   <span className="display-large font-bold font-serif">${card.amount}</span>
                 </div>
                 <p className="body-medium opacity-80 mb-8">{card.description}</p>
                 <Button 
                   onClick={() => onAddToCart({
                     id: `gift-${card.id}-${Date.now()}`,
                     title: `${card.title} Gift Card`,
                     subtitle: 'Digital Voucher',
                     price: card.amount,
                     image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=400&fit=crop',
                     type: 'giftcard',
                     details: `$${card.amount} Value`
                   })}
                   variant="outlined" 
                   className="w-full !border-current !text-current hover:!bg-black/5"
                 >
                   Add to Cart
                 </Button>
               </motion.div>
             ))}
          </div>
       </div>
    </div>
  );
};

const PageContact: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="grid md:grid-cols-2 gap-12">
            <div>
               <h1 className="display-medium mb-8 text-on-surface font-serif">Let's Connect</h1>
               <p className="headline-small text-on-surface-variant mb-12">We'd love to show you around the studio. Schedule a visit or drop us a line.</p>
               
               <div className="space-y-8">
                 <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 bg-primary-container rounded-full flex items-center justify-center text-primary-onContainer flex-shrink-0"><MapPin /></div>
                    <div>
                      <h4 className="title-large text-on-surface">Hoboken Studio</h4>
                      <p className="body-large text-on-surface-variant">123 Artsy Avenue, Hoboken, NJ</p>
                      <p className="body-small text-on-surface-variant mt-1">Mon-Sat: 10am - 8pm</p>
                    </div>
                 </div>
                 <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 bg-secondary-container rounded-full flex items-center justify-center text-secondary-onContainer flex-shrink-0"><Phone /></div>
                    <div>
                      <h4 className="title-large text-on-surface">Call Us</h4>
                      <p className="body-large text-on-surface-variant">(201) 555-0123</p>
                    </div>
                 </div>
                 <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 bg-tertiary-container rounded-full flex items-center justify-center text-tertiary-onContainer flex-shrink-0"><Mail /></div>
                    <div>
                      <h4 className="title-large text-on-surface">Email</h4>
                      <p className="body-large text-on-surface-variant">hello@proartive.com</p>
                    </div>
                 </div>
               </div>
            </div>
            
            <div className="bg-surface-variant/30 p-8 rounded-md3-xl border border-outline/10 shadow-elevation-1">
               <h3 className="headline-small mb-6 text-on-surface font-serif">Send a Message</h3>
               <form className="space-y-6">
                 <Md3TextField label="Full Name" placeholder="Jane Doe" />
                 <Md3TextField label="Email Address" type="email" placeholder="jane@example.com" />
                 <div className="relative">
                    <select className="block w-full rounded-md3-sm border border-outline bg-surface px-4 py-4 text-body-large text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none appearance-none">
                      <option>I'm interested in...</option>
                      <option>Kids Classes</option>
                      <option>Adult Workshops</option>
                      <option>Buying Artwork</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant pointer-events-none"/>
                 </div>
                 <textarea rows={4} className="block w-full rounded-md3-sm border border-outline bg-surface px-4 py-4 text-body-large text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none" placeholder="Your Message"></textarea>
                 <Button className="w-full">Submit</Button>
               </form>
            </div>
         </div>
      </div>
    </div>
  );
};

// --- Main App Component ---

const App: React.FC = () => {
  // Navigation State
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'classes' | 'workshops' | 'giftcards' | 'contact' | 'shop'>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [bookingItem, setBookingItem] = useState<ClassItem | null>(null);
  const [bookingTier, setBookingTier] = useState<PricingTier | null>(null);
  
  // Cart State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  }, [currentPage]);

  const handleAddToCart = (item: CartItem) => {
    setCart([...cart, item]);
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (id: string) => {
    const index = cart.findIndex(item => item.id === id);
    if (index !== -1) {
      const newCart = [...cart];
      newCart.splice(index, 1);
      setCart(newCart);
    }
  };

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <PageHome onNavigate={(p: any) => setCurrentPage(p)} />;
      case 'about': return <PageAbout />;
      case 'classes': return <PageClasses onBook={(item, tier) => {
        setBookingItem(item);
        setBookingTier(tier);
      }} />;
      case 'workshops': return <PageWorkshops />;
      case 'giftcards': return <PageGiftCards onAddToCart={handleAddToCart} />;
      case 'contact': return <PageContact />;
      case 'shop': return <PageShop onAddToCart={handleAddToCart} />;
      default: return <PageHome onNavigate={(p: any) => setCurrentPage(p)} />;
    }
  };

  return (
    <div className="min-h-screen bg-surface font-sans text-on-surface pb-20 relative selection:bg-primary-container selection:text-primary-onContainer">
      
      {/* Navigation - MD3 Top App Bar Style */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 bg-surface/95 border-outline/10 backdrop-blur-md border-b h-20 flex items-center`}>
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentPage('home')}>
              <div className="w-10 h-10 bg-primary rounded-md3-sm shadow-elevation-1 flex items-center justify-center text-primary-on font-serif font-bold text-xl">P</div>
              <span className={`font-serif font-bold text-2xl tracking-tight text-primary`}>ProArtive</span>
            </div>
            
            {/* Desktop Nav */}
            <div className={`hidden lg:flex gap-1 items-center text-on-surface-variant`}>
              {[
                { id: 'about', label: 'About' },
                { id: 'classes', label: 'Classes' },
                { id: 'shop', label: 'Artworks' },
                { id: 'workshops', label: 'Events' },
                { id: 'giftcards', label: 'Gift Cards' },
                { id: 'contact', label: 'Contact' }
              ].map((link) => (
                <button 
                  key={link.id}
                  onClick={() => setCurrentPage(link.id as any)} 
                  className={`px-5 py-2 rounded-full label-large hover:bg-black/5 transition-colors uppercase tracking-wide ${currentPage === link.id ? 'font-bold bg-secondary-container text-secondary-onContainer' : ''}`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex gap-3 items-center">
                <Button onClick={() => setIsCartOpen(true)} variant="filled" className="!h-10">
                   View Cart {cart.length > 0 && `(${cart.length})`}
                </Button>
            </div>

            {/* Mobile Toggle */}
            <button className={`lg:hidden p-2 rounded-full hover:bg-black/5 text-on-surface`} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden absolute top-20 left-0 right-0 bg-surface border-b border-outline/10 overflow-hidden shadow-elevation-2"
            >
              <div className="px-4 py-6 space-y-2 flex flex-col title-medium text-on-surface">
                <button onClick={() => setCurrentPage('about')} className="text-left px-4 py-3 hover:bg-surface-variant rounded-full">About</button>
                <button onClick={() => setCurrentPage('shop')} className="text-left px-4 py-3 hover:bg-surface-variant rounded-full">Artworks</button>
                <button onClick={() => setCurrentPage('classes')} className="text-left px-4 py-3 hover:bg-surface-variant rounded-full">Classes</button>
                <button onClick={() => setCurrentPage('workshops')} className="text-left px-4 py-3 hover:bg-surface-variant rounded-full">Events</button>
                <button onClick={() => setCurrentPage('giftcards')} className="text-left px-4 py-3 hover:bg-surface-variant rounded-full">Gift Cards</button>
                <button onClick={() => setCurrentPage('contact')} className="text-left px-4 py-3 hover:bg-surface-variant rounded-full">Contact</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content Area */}
      <main className="min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer (Hidden on About, Classes, Shop, Events, Gift Cards, Contact pages) */}
      {/* Only visible on 'home' */}
      {currentPage === 'home' && (
        <footer className="bg-surface border-t border-outline/10 pt-16 pb-8 text-on-surface-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="grid md:grid-cols-4 gap-8 mb-12">
                <div className="col-span-1 md:col-span-1">
                   <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 bg-secondary rounded-md3-sm flex items-center justify-center text-secondary-on font-serif font-bold text-sm">P</div>
                      <span className="font-serif font-bold text-xl tracking-tight text-on-surface">ProArtive</span>
                   </div>
                   <p className="body-medium mb-6">Empowering creativity through accessible, high-quality art education in NJ & NYC.</p>
                   <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center hover:bg-primary hover:text-primary-on transition-colors cursor-pointer"><Instagram className="w-5 h-5"/></div>
                      <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center hover:bg-primary hover:text-primary-on transition-colors cursor-pointer"><Mail className="w-5 h-5"/></div>
                   </div>
                </div>
                <div>
                   <h4 className="title-medium mb-4 text-on-surface">Programs</h4>
                   <ul className="space-y-3 body-medium">
                      <li><button onClick={() => setCurrentPage('classes')} className="hover:text-primary">Kids Enrichment</button></li>
                      <li><button onClick={() => setCurrentPage('classes')} className="hover:text-primary">Teen Portfolio</button></li>
                      <li><button onClick={() => setCurrentPage('workshops')} className="hover:text-primary">Parties & Events</button></li>
                   </ul>
                </div>
                <div>
                   <h4 className="title-medium mb-4 text-on-surface">Company</h4>
                   <ul className="space-y-3 body-medium">
                      <li><button onClick={() => setCurrentPage('about')} className="hover:text-primary">About Us</button></li>
                      <li><button onClick={() => setCurrentPage('giftcards')} className="hover:text-primary">Gift Cards</button></li>
                      <li><button onClick={() => setCurrentPage('contact')} className="hover:text-primary">Contact</button></li>
                   </ul>
                </div>
                <div>
                   <h4 className="title-medium mb-4 text-on-surface">Stay Updated</h4>
                   <p className="body-small mb-4">Get the latest workshop schedules and creative tips.</p>
                   <div className="flex gap-2">
                      <input type="email" placeholder="Your email" className="bg-surface border border-outline rounded-md3-sm px-3 py-2 body-medium w-full focus:ring-1 focus:ring-primary focus:outline-none" />
                      <button className="bg-primary text-primary-on rounded-md3-sm p-2 hover:bg-primary/90"><ArrowRight className="w-5 h-5"/></button>
                   </div>
                </div>
             </div>
             <div className="border-t border-outline/10 pt-8 flex flex-col md:flex-row justify-between items-center body-small opacity-70">
                <p>© {new Date().getFullYear()} ProArtive Studio Service. All rights reserved.</p>
                <div className="flex gap-6 mt-4 md:mt-0">
                   <a href="#" className="hover:text-on-surface">Privacy Policy</a>
                   <a href="#" className="hover:text-on-surface">Terms of Service</a>
                   <a href="#" className="hover:text-on-surface">Accessibility</a>
                </div>
             </div>
          </div>
        </footer>
      )}

      {/* Booking Modal */}
      <BookingModal 
        item={bookingItem}
        selectedTier={bookingTier}
        isOpen={!!bookingItem}
        onClose={() => {
          setBookingItem(null);
          setBookingTier(null);
        }}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onRemove={handleRemoveFromCart}
      />

    </div>
  );
};

export default App;