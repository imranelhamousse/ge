import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Phone, 
  Instagram, 
  Facebook, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Star, 
  Flame, 
  Leaf, 
  ArrowRight,
  Menu as MenuIcon,
  X
} from 'lucide-react';

// Types
interface Burger {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'classic' | 'special' | 'spicy';
  tags: string[];
}

const BURGERS: Burger[] = [
  {
    id: 1,
    name: "The Atlas King",
    description: "Double beef patty with Moroccan spices, caramelized onions, and our secret Atlas sauce.",
    price: 65,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
    category: 'special',
    tags: ['Best Seller', 'Spicy']
  },
  {
    id: 2,
    name: "Marrakech Heat",
    description: "Spicy lamb patty, harissa mayo, roasted peppers, and fresh mint leaves.",
    price: 75,
    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=800",
    category: 'spicy',
    tags: ['Hot', 'Authentic']
  },
  {
    id: 3,
    name: "Sahara Smoke",
    description: "Smoked beef, cheddar cheese, crispy onions, and BBQ sauce with a hint of cumin.",
    price: 70,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800",
    category: 'classic',
    tags: ['Smoky']
  },
  {
    id: 4,
    name: "Chefchaouen Blue",
    description: "Gorgonzola cheese, honey-glazed walnuts, and fresh arugula on a brioche bun.",
    price: 80,
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=800",
    category: 'special',
    tags: ['Premium']
  },
  {
    id: 5,
    name: "Veggie Medina",
    description: "Falafel-inspired chickpea patty, tahini sauce, cucumber, and pickled turnips.",
    price: 55,
    image: "https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?auto=format&fit=crop&q=80&w=800",
    category: 'classic',
    tags: ['Vegetarian']
  },
  {
    id: 6,
    name: "Casablanca Classic",
    description: "The ultimate cheeseburger with a Moroccan twist of preserved lemon zest.",
    price: 60,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800",
    category: 'classic',
    tags: ['Classic']
  }
];

const WHATSAPP_NUMBER = "212765291066"; // Moroccan format

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'all' | 'classic' | 'special' | 'spicy'>('all');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredBurgers = activeCategory === 'all' 
    ? BURGERS 
    : BURGERS.filter(b => b.category === activeCategory);

  const openWhatsApp = (burgerName?: string) => {
    const message = burgerName 
      ? `السلام عليكم، أريد طلب وجبة: ${burgerName}`
      : "السلام عليكم، أريد الاطلاع على القائمة والطلب";
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen font-sans selection:bg-orange-200">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">B</div>
            <span className={`text-xl font-extrabold tracking-tight ${scrolled ? 'text-stone-900' : 'text-white'}`}>
              MOROCCAN<span className="text-orange-600">BURGER</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {['Home', 'Menu', 'About', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className={`font-semibold hover:text-orange-600 transition-colors ${scrolled ? 'text-stone-600' : 'text-white/90'}`}
              >
                {item}
              </a>
            ))}
            <button 
              onClick={() => openWhatsApp()}
              className="bg-orange-600 text-white px-6 py-2.5 rounded-full font-bold hover:bg-orange-700 transition-all shadow-lg shadow-orange-600/20 flex items-center gap-2"
            >
              Order Now
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-stone-900" onClick={() => setIsMenuOpen(true)}>
            <MenuIcon className={scrolled ? 'text-stone-900' : 'text-white'} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[60] bg-white p-8 flex flex-col"
          >
            <div className="flex justify-end">
              <button onClick={() => setIsMenuOpen(false)} className="p-2 bg-stone-100 rounded-full">
                <X />
              </button>
            </div>
            <div className="flex flex-col gap-8 mt-12 text-center">
              {['Home', 'Menu', 'About', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-3xl font-bold text-stone-900"
                >
                  {item}
                </a>
              ))}
              <button 
                onClick={() => openWhatsApp()}
                className="mt-8 bg-orange-600 text-white py-4 rounded-2xl font-bold text-xl shadow-xl"
              >
                Order via WhatsApp
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center overflow-hidden bg-stone-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover opacity-40"
            alt="Hero Burger"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-stone-900/50" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block bg-orange-600 text-white px-4 py-1 rounded-full text-sm font-bold mb-6 tracking-wider uppercase">
              Authentic Moroccan Flavors
            </span>
            <h1 className="text-6xl md:text-8xl font-extrabold text-white leading-tight mb-6">
              The Best <span className="text-orange-600">Burger</span> in Town.
            </h1>
            <p className="text-xl text-stone-300 mb-10 leading-relaxed">
              Experience the fusion of premium beef and traditional Moroccan spices. Handcrafted with love in the heart of the kingdom.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-orange-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-orange-700 transition-all flex items-center justify-center gap-2 group"
              >
                View Menu <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => openWhatsApp()}
                className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5 text-green-400" /> 0765291066
              </button>
            </div>
          </motion.div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-12 right-6 hidden lg:flex gap-6">
          {[
            { label: 'Happy Clients', value: '10k+' },
            { label: 'Burger Varieties', value: '25+' },
            { label: 'Fast Delivery', value: '30min' }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-3xl"
            >
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-stone-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-stone-900 mb-4">Our Signature Menu</h2>
            <p className="text-stone-500 max-w-xl mx-auto">From the Atlas mountains to the Atlantic coast, we bring you the most authentic burger experience.</p>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {['all', 'classic', 'special', 'spicy'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat as any)}
                className={`px-8 py-3 rounded-full font-bold capitalize transition-all ${
                  activeCategory === cat 
                    ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/30' 
                    : 'bg-white text-stone-600 hover:bg-stone-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Burger Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredBurgers.map((burger) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  key={burger.id}
                  className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all group border border-stone-100"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={burger.image} 
                      alt={burger.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      {burger.tags.map(tag => (
                        <span key={tag} className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-stone-900 uppercase tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-bold text-stone-900">{burger.name}</h3>
                      <span className="text-2xl font-black text-orange-600">{burger.price} DH</span>
                    </div>
                    <p className="text-stone-500 mb-8 line-clamp-2 leading-relaxed">
                      {burger.description}
                    </p>
                    <button 
                      onClick={() => openWhatsApp(burger.name)}
                      className="w-full bg-stone-900 text-white py-4 rounded-2xl font-bold hover:bg-orange-600 transition-colors flex items-center justify-center gap-2 group/btn"
                    >
                      Order Now <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-orange-100 rounded-3xl flex items-center justify-center text-orange-600 mb-6">
              <Flame size={40} />
            </div>
            <h4 className="text-xl font-bold mb-3">Flame Grilled</h4>
            <p className="text-stone-500">Every patty is grilled to perfection over an open flame for that authentic smoky taste.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-green-100 rounded-3xl flex items-center justify-center text-green-600 mb-6">
              <Leaf size={40} />
            </div>
            <h4 className="text-xl font-bold mb-3">Fresh Ingredients</h4>
            <p className="text-stone-500">We source our vegetables and spices daily from local Moroccan markets.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-3xl flex items-center justify-center text-blue-600 mb-6">
              <Clock size={40} />
            </div>
            <h4 className="text-xl font-bold mb-3">Fast Delivery</h4>
            <p className="text-stone-500">Hot and fresh delivery to your doorstep within 30 minutes or it's on us.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-orange-600 rounded-[3rem] p-12 md:p-20 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="relative z-10 max-w-xl text-center md:text-left">
              <h2 className="text-4xl md:text-6xl font-black text-white mb-6">Ready to taste the magic?</h2>
              <p className="text-orange-100 text-lg mb-10">Order now via WhatsApp and get a free drink with your first order!</p>
              <button 
                onClick={() => openWhatsApp()}
                className="bg-white text-orange-600 px-12 py-5 rounded-2xl font-black text-xl hover:bg-stone-100 transition-all shadow-2xl"
              >
                Order on WhatsApp
              </button>
            </div>
            <div className="relative z-10 hidden lg:block">
              <div className="w-80 h-80 bg-white/20 backdrop-blur-3xl rounded-full absolute -top-20 -right-20 animate-pulse" />
              <img 
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600" 
                alt="Promo Burger"
                className="w-96 h-96 object-cover rounded-full border-8 border-white/20 shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-stone-950 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">B</div>
                <span className="text-2xl font-black tracking-tight">
                  MOROCCAN<span className="text-orange-600">BURGER</span>
                </span>
              </div>
              <p className="text-stone-400 max-w-sm mb-8">
                Bringing the authentic taste of Moroccan spices to the classic burger experience. Quality, freshness, and tradition in every bite.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                  <Facebook size={20} />
                </a>
              </div>
            </div>
            <div>
              <h5 className="text-lg font-bold mb-8">Quick Links</h5>
              <ul className="flex flex-col gap-4 text-stone-400">
                <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#menu" className="hover:text-white transition-colors">Menu</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-lg font-bold mb-8">Contact Us</h5>
              <ul className="flex flex-col gap-6 text-stone-400">
                <li className="flex items-start gap-4">
                  <MapPin className="text-orange-600 shrink-0" size={20} />
                  <span>123 Avenue Mohammed V, Marrakech, Morocco</span>
                </li>
                <li className="flex items-center gap-4">
                  <Phone className="text-orange-600 shrink-0" size={20} />
                  <span>0765291066</span>
                </li>
                <li className="flex items-center gap-4">
                  <Clock className="text-orange-600 shrink-0" size={20} />
                  <span>Daily: 11:00 AM - 12:00 AM</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 text-center text-stone-500 text-sm">
            © {new Date().getFullYear()} Moroccan Burger Hub. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => openWhatsApp()}
        className="fixed bottom-8 right-8 z-[100] bg-green-500 text-white p-5 rounded-full shadow-2xl shadow-green-500/40 flex items-center justify-center group"
      >
        <Phone className="w-8 h-8" />
        <span className="absolute right-full mr-4 bg-white text-stone-900 px-4 py-2 rounded-xl font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Order on WhatsApp
        </span>
      </motion.button>
    </div>
  );
}
