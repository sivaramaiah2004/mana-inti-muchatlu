export interface Testimonial {
  id: number;
  name: string;
  service: string;
  message: string;
  isSample: boolean;
}

export const testimonials: Testimonial[] = [
  { id: 1, name: 'Sample Bride', service: 'Bridal Makeup', message: 'I absolutely loved my bridal look! The makeup was elegant, beautiful, and exactly how I imagined it. I felt so special on my wedding day.', isSample: true },
  { id: 2, name: 'Sample Customer', service: 'Mehendi Artistry', message: 'The Mehendi designs were beautiful and detailed. The finishing was amazing, and everyone appreciated the designs. Really happy with the experience!', isSample: true },
  { id: 3, name: 'Sample Customer', service: 'Function Makeup', message: 'I had a wonderful experience with the makeup service for our family function. The look was simple, elegant, and perfectly suited to the occasion.', isSample: true },
  { id: 4, name: 'Sample Customer', service: 'Small Function Catering', message: 'The food arrangements for our family function were wonderful. The traditional flavours and overall presentation made our celebration even more special.', isSample: true },
  { id: 5, name: 'Sample Customer', service: 'Marriage Catering', message: 'We were looking for catering support for a special family celebration. The food arrangements and menu options were exactly what we needed.', isSample: true },
  { id: 6, name: 'Sample Customer', service: 'Chef on Demand', message: 'We needed only a chef for our family occasion, and this was a convenient option. It made our event arrangements much easier.', isSample: true },
];
