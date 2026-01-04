
import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Menu, 
  X, 
  Star, 
  CheckCircle, 
  Droplets, 
  ShieldCheck, 
  Sparkles,
  Instagram,
  Facebook,
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Components ---

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Trang chủ', href: '#hero' },
    { name: 'Thương hiệu', href: '#brand_story' },
    { name: 'Mùi hương', href: '#fragrance_notes' },
    { name: 'Đánh giá', href: '#testimonials' },
    { name: 'Liên hệ', href: '#contact_form' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-[1200px] mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold tracking-[0.2em] font-serif">LAURA</span>
        </div>
        
        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} className="text-sm font-medium hover:text-[#D4AF37] transition-colors uppercase tracking-widest">
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:text-[#D4AF37] transition-colors">
            <Search size={20} />
          </button>
          <button className="p-2 hover:text-[#D4AF37] transition-colors relative">
            <ShoppingBag size={20} />
            <span className="absolute top-1 right-1 bg-gold text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
          </button>
          <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="fixed inset-0 bg-white z-[60] flex flex-col p-10"
          >
            <div className="flex justify-end">
              <button onClick={() => setMobileMenuOpen(false)}><X size={32} /></button>
            </div>
            <div className="flex flex-col gap-8 mt-20">
              {navLinks.map(link => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-2xl font-serif font-medium border-b border-gray-100 pb-4"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden bg-[#F9F7F4]">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/5 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Perfume" 
          className="w-full h-full object-cover opacity-80"
        />
      </div>
      
      <div className="relative z-20 text-center px-6 max-w-[900px]">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-block text-gold uppercase tracking-[0.4em] mb-4 text-sm font-semibold"
        >
          EAU DE PARFUM
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold mb-6 text-white leading-tight"
        >
          LAURA – Vẻ Đẹp Của Sự Quyến Rũ Vĩnh Cửu
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-white/90 mb-10 font-light tracking-wide italic"
        >
          Hương thơm dành cho người phụ nữ tinh tế và đẳng cấp
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="#pricing" className="bg-gold hover:bg-[#C09E32] text-white px-10 py-4 rounded-sm font-medium transition-all transform hover:scale-105 shadow-xl uppercase tracking-widest text-sm">
            Mua ngay
          </a>
          <a href="#brand_story" className="bg-white/10 backdrop-blur-md border border-white/30 hover:bg-white hover:text-black text-white px-10 py-4 rounded-sm font-medium transition-all uppercase tracking-widest text-sm">
            Khám phá mùi hương
          </a>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <div className="w-px h-12 bg-white/30 mx-auto mb-2"></div>
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
      </motion.div>
    </section>
  );
};

const BrandStory: React.FC = () => {
  return (
    <section id="brand_story" className="py-24 px-6 max-w-[1200px] mx-auto overflow-hidden">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="absolute -top-6 -left-6 w-full h-full border border-gold opacity-30 z-0"></div>
          <img 
            src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800" 
            alt="LAURA Brand Story" 
            className="w-full relative z-10 rounded-sm shadow-2xl"
          />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">Câu chuyện thương hiệu LAURA</h2>
          <div className="w-20 h-1 bg-gold mb-8"></div>
          <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            LAURA không chỉ là một mùi hương, đó là lời khẳng định về cá tính và sự kiêu sa. Được tạo nên từ những nốt hương tinh túy nhất của thiên nhiên, LAURA đại diện cho hình ảnh người phụ nữ hiện đại: tự tin, độc lập nhưng không kém phần quyến rũ.
          </p>
          <p className="text-lg text-gray-600 mb-10 leading-relaxed italic">
            "Chúng tôi tin rằng mỗi giọt nước hoa là một ký ức vĩnh cửu đọng lại trên làn da của bạn."
          </p>
          <button className="flex items-center gap-2 text-gold font-bold uppercase tracking-widest text-sm hover:gap-4 transition-all">
            Xem thêm về chúng tôi <ChevronRight size={18} />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

const FragranceNotes: React.FC = () => {
  const notes = [
    { title: "Top Notes", desc: "Hương cam bergamot, hoa cam nhẹ nhàng", icon: <Sparkles className="text-gold" />, delay: 0.1, img: "https://images.unsplash.com/photo-1595475241949-0f021276d5f8?auto=format&fit=crop&q=80&w=400" },
    { title: "Heart Notes", desc: "Hoa nhài, hoa hồng quyến rũ", icon: <Sparkles className="text-gold" />, delay: 0.3, img: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&q=80&w=400" },
    { title: "Base Notes", desc: "Gỗ đàn hương, xạ hương sang trọng", icon: <Sparkles className="text-gold" />, delay: 0.5, img: "https://images.unsplash.com/photo-1590736704728-f4730bb3c3af?auto=format&fit=crop&q=80&w=400" }
  ];

  return (
    <section id="fragrance_notes" className="py-24 bg-cream">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Tầng hương tinh tế</h2>
          <p className="text-gray-500 uppercase tracking-[0.2em] text-sm">Sự kết hợp hoàn hảo từ thiên nhiên</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {notes.map((note, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: note.delay }}
              className="bg-white rounded-sm overflow-hidden shadow-lg group hover:-translate-y-2 transition-transform duration-500"
            >
              <div className="h-64 overflow-hidden">
                <img src={note.img} alt={note.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-10 text-center">
                <div className="flex justify-center mb-6">{note.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{note.title}</h3>
                <p className="text-gray-600 leading-relaxed italic">{note.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Benefits: React.FC = () => {
  const items = [
    { text: "Nguyên liệu cao cấp nhập khẩu", icon: <Sparkles className="text-gold" /> },
    { text: "Lưu hương lâu trên 8 giờ", icon: <Droplets className="text-gold" /> },
    { text: "Thiết kế chai sang trọng", icon: <ShieldCheck className="text-gold" /> },
    { text: "Phù hợp mọi dịp cao cấp", icon: <CheckCircle className="text-gold" /> }
  ];

  return (
    <section id="benefits" className="py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2 grid grid-cols-2 gap-6">
            {items.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-[#F9F7F4] p-8 text-center rounded-sm hover:shadow-md transition-shadow"
              >
                <div className="mb-4 flex justify-center">{item.icon}</div>
                <p className="text-sm font-semibold text-gray-800 leading-snug">{item.text}</p>
              </motion.div>
            ))}
          </div>
          <div className="md:w-1/2">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Vì sao chọn LAURA?</h2>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Mỗi sản phẩm LAURA đều trải qua quy trình kiểm soát chất lượng nghiêm ngặt tại Pháp trước khi đến tay khách hàng. Chúng tôi không chỉ bán nước hoa, chúng tôi mang đến một trải nghiệm đẳng cấp sống.
            </p>
            <ul className="space-y-4">
              {["An toàn tuyệt đối cho làn da", "Được tin dùng bởi hơn 10.000 khách hàng", "Giao hàng hỏa tốc toàn quốc"].map((point, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-700">
                  <CheckCircle size={18} className="text-gold" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials: React.FC = () => {
  const reviews = [
    { text: "Hương thơm rất sang, dùng là ghiền. Tôi đã nhận được rất nhiều lời khen ngợi.", author: "Chị Minh Thư", role: "Business Owner" },
    { text: "Thiết kế chai cực kỳ tinh tế, cầm rất chắc tay và sang trọng. Xứng đáng đồng tiền.", author: "Chị Lan Anh", role: "Designer" },
    { text: "Mùi hương đẳng cấp, rất nữ tính. Độ lưu hương cực kỳ ấn tượng.", author: "Chị Ngọc Mai", role: "Influencer" }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="testimonials" className="py-24 bg-[#1C1C1C] text-white">
      <div className="max-w-[1200px] mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-16">Khách hàng nói gì về LAURA</h2>
        
        <div className="relative max-w-[800px] mx-auto">
          <AnimatePresence mode='wait'>
            <motion.div 
              key={activeIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="px-10"
            >
              <div className="flex justify-center mb-8">
                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={20} fill="#D4AF37" className="text-gold" />)}
              </div>
              <p className="text-2xl md:text-3xl font-serif italic mb-10 leading-relaxed">"{reviews[activeIndex].text}"</p>
              <p className="text-gold font-bold uppercase tracking-widest">{reviews[activeIndex].author}</p>
              <p className="text-white/40 text-sm mt-1">{reviews[activeIndex].role}</p>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-12">
            <button 
              onClick={() => setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1))}
              className="p-3 border border-white/20 hover:bg-white hover:text-black transition-all"
            >
              <ChevronLeft />
            </button>
            <button 
              onClick={() => setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1))}
              className="p-3 border border-white/20 hover:bg-white hover:text-black transition-all"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row bg-cream rounded-sm overflow-hidden shadow-2xl">
          <div className="md:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800" 
              alt="LAURA Special Offer" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:w-1/2 p-12 md:p-20 flex flex-col justify-center">
            <span className="text-gold font-bold tracking-[0.3em] uppercase mb-4 text-sm">Ưu đãi giới hạn hôm nay</span>
            <h2 className="text-5xl font-bold mb-6">LAURA EAU DE PARFUM</h2>
            <div className="flex items-baseline gap-4 mb-8">
              <span className="text-4xl font-bold text-black">1.890.000 VNĐ</span>
              <span className="text-xl text-gray-400 line-through">2.500.000 VNĐ</span>
            </div>
            <p className="text-gray-600 mb-10 leading-relaxed italic text-lg">
              Sản phẩm bao gồm: 1x Chai LAURA 50ml, 1x Hộp quà cao cấp, 1x Túi xách thương hiệu và quà tặng bất ngờ từ hãng.
            </p>
            <button className="bg-gold hover:bg-[#C09E32] text-white px-10 py-5 rounded-sm font-bold text-center transition-all transform hover:scale-105 shadow-xl uppercase tracking-widest text-sm">
              Đặt hàng ngay
            </button>
            <p className="text-center mt-6 text-xs text-gray-500">* Miễn phí vận chuyển toàn quốc</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact_form" className="py-24 bg-[#F9F7F4]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Đặt hàng & Nhận tư vấn</h2>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Bạn cần thêm thông tin hoặc muốn đặt hàng nhanh? Hãy để lại thông tin, đội ngũ tư vấn viên của LAURA sẽ liên hệ hỗ trợ bạn trong 30 phút.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gold shadow-sm"><Phone size={20} /></div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-widest font-bold">Hotline</p>
                  <p className="text-lg font-medium">1900 88 88 XX</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gold shadow-sm"><Mail size={20} /></div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-widest font-bold">Email</p>
                  <p className="text-lg font-medium">contact@lauraperfume.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gold shadow-sm"><MapPin size={20} /></div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-widest font-bold">Địa chỉ</p>
                  <p className="text-lg font-medium">Lê Lợi, Quận 1, TP. Hồ Chí Minh</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-10 md:p-14 shadow-2xl rounded-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-widest font-bold text-gray-500 mb-2">Họ và tên</label>
                <input 
                  type="text" 
                  required
                  placeholder="Nhập họ tên của bạn"
                  className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-gold transition-colors text-lg"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest font-bold text-gray-500 mb-2">Số điện thoại</label>
                <input 
                  type="tel" 
                  required
                  placeholder="Số điện thoại của bạn"
                  className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-gold transition-colors text-lg"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest font-bold text-gray-500 mb-2">Email (Không bắt buộc)</label>
                <input 
                  type="email" 
                  placeholder="Địa chỉ email của bạn"
                  className="w-full border-b border-gray-200 py-3 focus:outline-none focus:border-gold transition-colors text-lg"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <button 
                type="submit" 
                className={`w-full bg-gold text-white py-5 rounded-sm font-bold uppercase tracking-[0.2em] text-sm shadow-xl transition-all ${submitted ? 'bg-green-500' : 'hover:bg-[#C09E32]'}`}
              >
                {submitted ? 'Đã gửi thành công!' : 'Gửi thông tin'}
              </button>
              <p className="text-center text-[10px] text-gray-400 uppercase tracking-widest">Cam kết bảo mật thông tin tuyệt đối</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-20 pb-10 px-6 border-t border-gray-100">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <span className="text-3xl font-bold tracking-[0.3em] font-serif mb-6 block">LAURA</span>
            <p className="text-gray-500 text-lg mb-8 max-w-sm leading-relaxed">
              Thương hiệu nước hoa cao cấp, kiến tạo vẻ đẹp và sự tự tin cho người phụ nữ Việt.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gold hover:text-white hover:border-gold transition-all"><Facebook size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gold hover:text-white hover:border-gold transition-all"><Instagram size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Chính sách</h4>
            <ul className="space-y-4">
              {["Chính sách bảo hành", "Chính sách giao hàng", "Bảo mật thông tin", "Điều khoản sử dụng"].map((item, i) => (
                <li key={i}><a href="#" className="text-gray-500 hover:text-gold transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Khám phá</h4>
            <ul className="space-y-4">
              {["Về LAURA", "Blog mùi hương", "Hệ thống cửa hàng", "Liên hệ hợp tác"].map((item, i) => (
                <li key={i}><a href="#" className="text-gray-500 hover:text-gold transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-100 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-400 text-sm italic">© 2024 LAURA Luxury Perfume. All rights reserved.</p>
          <div className="flex gap-8">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" alt="Visa" className="h-4 grayscale opacity-50" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" alt="Mastercard" className="h-6 grayscale opacity-50" />
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- App Container ---

const App: React.FC = () => {
  return (
    <div className="relative">
      <Navbar />
      <Hero />
      <BrandStory />
      <FragranceNotes />
      <Benefits />
      <Testimonials />
      <Pricing />
      <ContactForm />
      <Footer />
      
      {/* Floating CTA for Mobile */}
      <div className="fixed bottom-6 right-6 md:hidden z-40">
        <a 
          href="#pricing" 
          className="bg-gold text-white p-4 rounded-full shadow-2xl flex items-center justify-center animate-bounce"
        >
          <ShoppingBag size={24} />
        </a>
      </div>
    </div>
  );
};

export default App;
