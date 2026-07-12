import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Users, Clock, ChevronRight, ChevronLeft, Phone, User, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function ReservationWizard({ onClose }: { onClose?: () => void }) {
  const { t } = useLanguage();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    partySize: 2,
    date: '',
    time: '19:00',
    duckPreOrder: 0,
    name: '',
    phone: ''
  });

  const nextStep = () => setStep(s => Math.min(3, s + 1));
  const prevStep = () => setStep(s => Math.max(1, s - 1));

  const handleConfirm = () => {
    // Format for WhatsApp
    const text = `New Reservation Request%0A%0AName: ${formData.name}%0APhone: ${formData.phone}%0ADate: ${formData.date}%0ATime: ${formData.time}%0AParty Size: ${formData.partySize}%0APre-ordered Duck(s): ${formData.duckPreOrder}`;
    window.open(`https://wa.me/6738300308?text=${text}`, '_blank');
    if (onClose) onClose();
  };

  return (
    <div className="w-full h-full flex flex-col text-[#2a170a] font-serif relative">
      {/* Progress */}
      <div className="flex justify-between items-center mb-6 px-2">
        {[1, 2, 3].map(i => (
          <div key={i} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors ${step >= i ? 'bg-[#8B2C2C] text-[#f5f4ef] border-[#8B2C2C]' : 'border-[#2a170a]/20 text-[#2a170a]/40'}`}>
              <span className="text-sm font-sans">{i}</span>
            </div>
            {i < 3 && <div className={`w-12 h-px mx-2 ${step > i ? 'bg-[#8B2C2C]' : 'bg-[#2a170a]/10'}`} />}
          </div>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto overflow-x-hidden p-2">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold mb-2">Reserve a Table</h3>
                <p className="text-[#5c4033] text-sm font-sans tracking-widest uppercase">Select your dining details</p>
              </div>

              <div className="space-y-4">
                <div className="bg-white/50 p-4 rounded-xl border border-[#2a170a]/10">
                  <label className="flex items-center text-sm font-sans font-medium text-[#5c4033] mb-3 uppercase tracking-wider">
                    <Users className="w-4 h-4 mr-2" />
                    Party Size
                  </label>
                  <div className="flex items-center justify-between bg-white rounded-lg p-2 border border-[#2a170a]/5 shadow-sm">
                    <button 
                      onClick={() => setFormData(d => ({ ...d, partySize: Math.max(1, d.partySize - 1) }))}
                      className="w-10 h-10 flex items-center justify-center rounded bg-[#f5f4ef] hover:bg-[#e8e6df] transition-colors"
                    >-</button>
                    <span className="text-xl font-bold w-12 text-center">{formData.partySize}</span>
                    <button 
                      onClick={() => setFormData(d => ({ ...d, partySize: Math.min(20, d.partySize + 1) }))}
                      className="w-10 h-10 flex items-center justify-center rounded bg-[#f5f4ef] hover:bg-[#e8e6df] transition-colors"
                    >+</button>
                  </div>
                </div>

                <div className="bg-white/50 p-4 rounded-xl border border-[#2a170a]/10">
                  <label className="flex items-center text-sm font-sans font-medium text-[#5c4033] mb-3 uppercase tracking-wider">
                    <Calendar className="w-4 h-4 mr-2" />
                    Date
                  </label>
                  <input 
                    type="date"
                    value={formData.date}
                    onChange={e => setFormData(d => ({ ...d, date: e.target.value }))}
                    className="w-full bg-white border border-[#2a170a]/10 p-3 rounded-lg outline-none focus:border-[#8B2C2C] font-sans transition-colors"
                  />
                </div>

                <div className="bg-white/50 p-4 rounded-xl border border-[#2a170a]/10">
                  <label className="flex items-center text-sm font-sans font-medium text-[#5c4033] mb-3 uppercase tracking-wider">
                    <Clock className="w-4 h-4 mr-2" />
                    Time
                  </label>
                  <select 
                    value={formData.time}
                    onChange={e => setFormData(d => ({ ...d, time: e.target.value }))}
                    className="w-full bg-white border border-[#2a170a]/10 p-3 rounded-lg outline-none focus:border-[#8B2C2C] font-sans transition-colors appearance-none"
                  >
                    <option value="17:30">5:30 PM</option>
                    <option value="18:00">6:00 PM</option>
                    <option value="18:30">6:30 PM</option>
                    <option value="19:00">7:00 PM</option>
                    <option value="19:30">7:30 PM</option>
                    <option value="20:00">8:00 PM</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center mb-6">
                <h3 className="text-3xl font-bold mb-2">Signature Dish</h3>
                <p className="text-[#5c4033] text-sm font-sans tracking-widest uppercase">Pre-order highly recommended</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#8B2C2C]/20 shadow-md relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#8B2C2C]/5 rounded-bl-full pointer-events-none" />
                <h4 className="text-xl font-bold mb-2 relative z-10 text-[#8B2C2C]">Roasted Herbal Duck</h4>
                <p className="text-[#5c4033] text-sm mb-6 relative z-10">
                  Would you like to pre-order our signature crispy roast duck for your table? Quantities are limited daily.
                </p>

                <div className="flex items-center justify-between bg-[#f5f4ef] rounded-xl p-3 border border-[#2a170a]/10 relative z-10">
                  <span className="font-medium px-2">Quantity</span>
                  <div className="flex items-center">
                    <button 
                      onClick={() => setFormData(d => ({ ...d, duckPreOrder: Math.max(0, d.duckPreOrder - 1) }))}
                      className="w-10 h-10 flex items-center justify-center rounded bg-white hover:bg-gray-50 transition-colors border border-[#2a170a]/10"
                    >-</button>
                    <span className="text-xl font-bold w-12 text-center text-[#8B2C2C]">{formData.duckPreOrder}</span>
                    <button 
                      onClick={() => setFormData(d => ({ ...d, duckPreOrder: Math.min(5, d.duckPreOrder + 1) }))}
                      className="w-10 h-10 flex items-center justify-center rounded bg-white hover:bg-gray-50 transition-colors border border-[#2a170a]/10"
                    >+</button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold mb-2">Final Details</h3>
                <p className="text-[#5c4033] text-sm font-sans tracking-widest uppercase">Who is this for?</p>
              </div>

              <div className="space-y-4">
                <div className="bg-white/50 p-4 rounded-xl border border-[#2a170a]/10">
                  <label className="flex items-center text-sm font-sans font-medium text-[#5c4033] mb-3 uppercase tracking-wider">
                    <User className="w-4 h-4 mr-2" />
                    Full Name
                  </label>
                  <input 
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={e => setFormData(d => ({ ...d, name: e.target.value }))}
                    className="w-full bg-white border border-[#2a170a]/10 p-3 rounded-lg outline-none focus:border-[#8B2C2C] font-sans transition-colors"
                  />
                </div>

                <div className="bg-white/50 p-4 rounded-xl border border-[#2a170a]/10">
                  <label className="flex items-center text-sm font-sans font-medium text-[#5c4033] mb-3 uppercase tracking-wider">
                    <Phone className="w-4 h-4 mr-2" />
                    WhatsApp Number
                  </label>
                  <input 
                    type="tel"
                    placeholder="+673 8XXX XXX"
                    value={formData.phone}
                    onChange={e => setFormData(d => ({ ...d, phone: e.target.value }))}
                    className="w-full bg-white border border-[#2a170a]/10 p-3 rounded-lg outline-none focus:border-[#8B2C2C] font-sans transition-colors"
                  />
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-[#f5f4ef] rounded-xl text-center border border-[#8B2C2C]/20 shadow-sm">
                <p className="text-xs text-[#5c4033] font-sans mb-1">RESERVATIONS:</p>
                <p className="text-sm font-bold text-[#8B2C2C] font-sans tracking-widest">WHATSAPP/CALL: 8300308</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="mt-8 flex gap-3 pt-4 border-t border-[#2a170a]/10">
        {step > 1 && (
          <button 
            onClick={prevStep}
            className="px-4 py-3 rounded-xl border border-[#2a170a]/20 text-[#2a170a] font-sans font-medium hover:bg-[#2a170a]/5 transition-colors flex items-center justify-center flex-1"
          >
            <ChevronLeft className="w-5 h-5 mr-1" />
            Back
          </button>
        )}
        
        {step < 3 ? (
          <button 
            onClick={nextStep}
            disabled={step === 1 && !formData.date}
            className="px-4 py-3 rounded-xl bg-[#8B2C2C] text-[#f5f4ef] font-sans font-medium hover:bg-[#722222] transition-colors flex items-center justify-center flex-[2] disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
          >
            Next Step
            <ChevronRight className="w-5 h-5 ml-1" />
          </button>
        ) : (
          <button 
            onClick={handleConfirm}
            disabled={!formData.name || !formData.phone}
            className="px-4 py-3 rounded-xl bg-[#25D366] text-white font-sans font-medium hover:bg-[#1DA851] transition-colors flex items-center justify-center flex-[2] disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
          >
            Confirm via WhatsApp
          </button>
        )}
      </div>
    </div>
  );
}
