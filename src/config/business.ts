const email = import.meta.env.PUBLIC_BUSINESS_EMAIL?.trim() || '';
const phone = import.meta.env.PUBLIC_BUSINESS_PHONE?.trim().replace(/[\s()-]/g,'') || '';
const whatsapp = import.meta.env.PUBLIC_WHATSAPP_NUMBER?.trim().replace(/^\+/,'') || '';
export const business = {name:'Mana Inti Muchatlu', location:'Kadapa, Andhra Pradesh',email:/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && !email.endsWith('@example.com') ? email : '',phone:/^\+?[1-9]\d{9,14}$/.test(phone) ? phone : '',whatsapp:/^[1-9]\d{9,14}$/.test(whatsapp) ? whatsapp : ''};
const messages: Record<string,string> = {
 'Bridal Makeup':'Hello Mana Inti Muchatlu, I am interested in your bridal makeup packages. Please share the details.',
 'Mehendi':'Hello, I would like to enquire about your Mehendi services.',
 'Small Function Catering':'Hello, I need catering services for a small function. Please share your packages and details.',
 'Marriage Catering Contract':'Hello, I am interested in your marriage catering services. I would like to discuss a catering contract.',
 'Chef Only':'Hello, I need only a chef for my function. Please share availability and details.',
 'Cooking & Catering':'Hello Mana Inti Muchatlu, I would like to discuss cooking or catering for an upcoming celebration. Could you share your options?'
};
export function chat(service='') {const message=messages[service === 'Mehendi Designs' ? 'Mehendi' : service] || `Hello Mana Inti Muchatlu, I’d like to enquire about ${service || 'an appointment'}. Could you share availability and details?`;return business.whatsapp ? `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}` : '';}
export const services = [
 ['Bridal Makeup','Timeless, personalized makeup for your wedding day.','bride'],['Mehendi Designs','Intricate traditional and contemporary henna artistry.','mehendi'],['Wedding Makeup Packages','Complete bridal beauty for your wedding ceremonies.','styling'],['Engagement Makeup','Elegant and graceful styling for your engagement.','styling'],['Reception Makeup','Glowing, glamorous styling for your reception evening.','bride'],['Small Function Makeup','Makeup for birthdays, half saree ceremonies, baby showers and family functions.','styling'],['Pre-Bridal Beauty Care','Personalized beauty care to help you prepare for your big day.','bride']];
export const packages = [['Classic Bridal Package',['Bridal makeup','Basic hairstyling','Traditional bridal finishing']],['Premium Bridal Package',['Bridal makeup','Professional hairstyling','Saree draping','Personalized bridal look']],['Royal Bridal Experience',['Complete bridal styling','Premium makeup','Professional hairstyling','Saree draping','Customized bridal look','Special attention to wedding-day details']]] as const;
