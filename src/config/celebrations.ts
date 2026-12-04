export const catering = [
 {title:'Small Function Catering',service:'Small Function Catering',image:'andhra-feast',description:'Make your special occasions memorable with delicious food, traditional flavours, and carefully prepared menus for your celebrations.',items:['Birthday celebrations','Housewarming ceremonies','Engagement functions','Baby showers','Half Saree functions','Family gatherings','Small traditional celebrations'],cta:'Enquire on WhatsApp'},
 {title:'Marriage Catering Contracts',service:'Marriage Catering Contract',image:'andhra-feast',description:'From traditional wedding meals to complete marriage catering arrangements, we take care of the food so you can focus on celebrating your special moments.',items:['Wedding food catering contracts','Traditional Andhra and Telugu wedding menus','Breakfast, lunch and dinner arrangements','Traditional vegetarian food arrangements','Customized food menus','Function-based catering arrangements'],cta:'Enquire on WhatsApp'},
 {title:'Professional Chef on Demand',service:'Chef Only',image:'chef',description:'Need only a chef? No problem! Book a professional chef for your home, family celebration, or special occasion without choosing a complete catering package.',items:['Chef for small family functions','Chef for marriage functions','Chef for home celebrations','Traditional Andhra food preparation','Custom menu preparation','Cooking assistance for special occasions'],cta:'Book a Chef'},
];
export const categories = [
 {title:'Beauty & Bridal',image:'bride',anchor:'services',service:'Bridal Makeup',description:'Personalized makeup and beauty care for every ceremony.',items:['Bridal Makeup','Marriage Makeup Packages','Engagement Makeup','Function Makeup','Beauty Care']},
 {title:'Mehendi Artistry',image:'mehendi',anchor:'mehendi',service:'Mehendi',description:'Traditional henna motifs and modern designs for your celebrations.',items:['Bridal Mehendi','Traditional Mehendi','Arabic Mehendi','Function Mehendi']},
 {title:'Cooking & Catering',image:'andhra-feast',anchor:'catering',service:'Small Function Catering',topic:'Cooking & Catering',description:'Andhra menus and on-site cooking, from family gatherings to weddings.',items:['Small Function Catering','Marriage Catering Contracts','Traditional Telugu Food','Chef on Demand']},
];
export const enquiryOptions=['Bridal Makeup','Marriage Makeup Package','Engagement Makeup','Small Function Makeup','Mehendi',...catering.map(item=>item.service),'Other'];
export const foodServices=catering.map(item=>item.service);
export const weddingService='Marriage Catering Contract';
export const chefService='Chef Only';
export const weddingMeals=['Breakfast','Lunch','Dinner','Multiple meals','Not decided yet'];
export const formService = (service:string) => ({'Wedding Makeup Packages':'Marriage Makeup Package','Mehendi Designs':'Mehendi','Reception Makeup':'Other','Pre-Bridal Beauty Care':'Other'} as Record<string,string>)[service] || service;
