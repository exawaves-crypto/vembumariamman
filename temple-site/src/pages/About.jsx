import { motion } from 'framer-motion'
import { SectionTitle, PageHero } from '../components/UIComponents'
import { GiTempleDoor, GiLotus, GiIndianPalace } from 'react-icons/gi'
import { FaUserCircle, FaMapMarkerAlt, FaSun, FaUmbrella, FaPrayingHands } from 'react-icons/fa'

const fadeIn = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.8 } }

export default function About() {
  return (
    <div className="animate-fade-up" style={{ background: 'linear-gradient(180deg, #FFF9F0 0%, #FFFCF8 30%, #FFF5E6 100%)' }}>
      {/* Hero Banner */}
      <PageHero title="கோவிலைப் பற்றி" english="About the Sacred Shrine" />

      {/* Temple Introduction */}
      <section id="introduction" className="relative scroll-mt-24 pt-24 md:pt-32">
        {/* Subtle radial glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="container-custom flex flex-col items-center">
          <SectionTitle tamil="கோவில் அறிமுகம்" english="Sacred Introduction" subtitle="வேம்பு மாரி அம்மன் ஆலயத்தின் சிறப்புகள்" />
          <motion.div {...fadeIn} className="max-w-4xl mx-auto mt-16 md:mt-24">
            <div className="bg-[#FFFCF8] rounded-[2.5rem] border-[4px] border-[#D4AF37]/15 shadow-[0_30px_70px_-15px_rgba(62,39,35,0.08)] px-10 md:px-20 py-16 md:py-24 relative overflow-hidden">
              
              {/* Subtle top gold accent bar */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />

              {/* Faint mandala background */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
                <GiLotus className="text-[300px] text-[#8B4513]" />
              </div>

              <div className="relative z-10 text-center">

                <div className="tamil text-[#3E2723]/75 leading-[2.2] text-base md:text-[17px] space-y-7 max-w-3xl mx-auto">
                  <p>வேம்பு மாரி அம்மன் கோவில், தூத்துக்குடி மாவட்டம், தூவிபுரத்தில் அமைந்துள்ள பழமையான மற்றும் புனிதமான அம்மன் ஆலயமாகும்.</p>
                  <p>இக்கோவில் பல நூற்றாண்டுகளாக பக்தர்களின் வழிபாட்டுத் தலமாக விளங்கி வருகிறது. அருள்மிகு வேம்பு மாரி அம்மன் பக்தர்களின் துன்பங்களைத் தீர்த்து, நல்வாழ்வு அருளும் சக்தி தெய்வமாக போற்றப்படுகிறாள்.</p>
                  <p>கோவில் அறக்கட்டளை தலைவர் திரு. T. Jeyapaul அவர்களின் வழிகாட்டுதலில் கோவிலின் அனைத்து பூஜைகளும், திருவிழாக்களும் சிறப்பாக நடத்தப்படுகின்றன.</p>
                </div>

                {/* Divider + Lotus + Blessing */}
                <div className="mt-12 pt-10 border-t border-[#D4AF37]/15 flex flex-col items-center gap-4">
                  <div className="flex items-center justify-center gap-3">
                    <div className="h-[1px] w-12 md:w-20 bg-gradient-to-r from-transparent to-[#D4AF37]/50" />
                    <GiLotus className="text-[#D4AF37] text-2xl opacity-50" />
                    <div className="h-[1px] w-12 md:w-20 bg-gradient-to-l from-transparent to-[#D4AF37]/50" />
                  </div>
                  <span className="tamil font-bold text-lg text-[#5A1A1A]/70 tracking-wide">அம்மன் அருள் காக்கட்டும்</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Temple History */}
      <section id="history" className="relative scroll-mt-24 pt-24 md:pt-32">
        <div className="container-custom">
          <SectionTitle tamil="கோவில் வரலாறு" english="Rich Heritage" subtitle="தலைமுறை தலைமுறையாக தொடரும் ஆன்மீகப் பயணம்" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mt-12 md:mt-20">
            {[
              { icon: GiIndianPalace, title: 'கோவிலின் தோற்றம்', content: 'வேம்பு மாரி அம்மன் கோவில் பல நூற்றாண்டுகளுக்கு முன்பு நிறுவப்பட்டது. வேம்பு மரத்தின் கீழ் தோன்றிய அம்மன் சிலை, இப்பகுதி மக்களால் கண்டுபிடிக்கப்பட்டு, அதன் பின்னர் இத்தலத்தில் கோவில் கட்டப்பட்டது.' },
              { icon: GiLotus, title: 'தேவியின் வரலாறு', content: 'மாரி அம்மன் என்பது மழையின் தேவியாகவும், நோய் தீர்க்கும் சக்தியாகவும் வணங்கப்படுகிறாள். வேம்பு மாரி அம்மன் சிறப்புமிக்க சக்தி தெய்வமாக போற்றப்படுகிறாள்.' },
              { icon: FaUmbrella, title: 'திருவிழா மரபுகள்', content: 'ஒவ்வொரு ஆண்டும் ஆடி மாதத்தில் நடைபெறும் ஆடி திருவிழா இக்கோவிலின் மிகப்பெரிய திருவிழாவாகும். இதுதவிர நவராத்திரி, பொங்கல், தைப்பூசம் ஆகிய விழாக்களும் சிறப்பாக கொண்டாடப்படுகின்றன.' },
              { icon: FaSun, title: 'ஆன்மிக முக்கியத்துவம்', content: 'இக்கோவிலில் வழிபடுவதன் மூலம் நோய்கள் தீரும், குடும்ப நலம் பெருகும், தீய சக்திகள் விலகும் என பக்தர்கள் நம்புகின்றனர்.' },
            ].map((section, i) => (
              <motion.div 
                key={i} 
                {...fadeIn} 
                transition={{ delay: i * 0.15, duration: 0.8 }} 
                className="temple-card p-10 hover:border-gold/30 group transition-all duration-500"
              >
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-maroon/5 flex items-center justify-center text-maroon text-3xl group-hover:bg-maroon group-hover:text-white transition-all duration-500 shrink-0">
                    <section.icon />
                  </div>
                  <div>
                    <h3 className="tamil font-bold text-2xl text-maroon mb-4 group-hover:translate-x-1 transition-transform">{section.title}</h3>
                    <p className="tamil text-temple-brown/60 leading-relaxed text-base">{section.content}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Head of Trust */}
      <section id="leadership" className="relative scroll-mt-24 pt-24 md:pt-32 pb-32">
        <div className="container-custom">
          <SectionTitle tamil="அறக்கட்டளை நிர்வாகம்" english="Leadership" subtitle="கோவில் நிர்வாகக் குழு" />
          <div className="flex justify-center mt-12 md:mt-20">
            <motion.div {...fadeIn} className="max-w-xl w-full">
              <div className="temple-card p-12 text-center group">
              <div className="w-32 h-32 rounded-3xl bg-gold-gradient mx-auto mb-8 flex items-center justify-center text-white text-5xl shadow-xl group-hover:rotate-6 transition-transform duration-500">
                <FaUserCircle />
              </div>
              <h3 className="text-3xl font-bold text-maroon mb-2">T. Jeyapaul</h3>
              <p className="text-gold-dark font-bold text-xs uppercase tracking-[0.4em] mb-6">Managing Trustee</p>
              <p className="tamil text-temple-brown/50 text-base leading-relaxed italic mb-8">
                "வேம்பு மாரி அம்மன் கோவில் பக்த அறக்கட்டளையின் தலைவர். கோவிலின் வளர்ச்சிக்கும், பக்தர்களின் நலனுக்கும் தொண்டாற்றி வருபவர்."
              </p>
              <div className="pt-8 border-t border-gold/10 flex items-center justify-center gap-3 text-temple-brown/40 text-sm font-medium">
                <FaMapMarkerAlt className="text-gold" />
                <span>Thoothukudi, Tamil Nadu</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
    </div>
  )
}
