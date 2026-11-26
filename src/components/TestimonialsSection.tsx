import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Dr. James Mwansa",
    role: "Head of IT, University of Zambia",
    text: "Chrishent delivered an outstanding digital library system that transformed how our students access academic resources. His technical skills and ability to understand institutional needs are impressive.",
    rating: 5,
  },
  {
    name: "Sarah Banda",
    role: "Project Manager, UNZA IT Department",
    text: "Working with Chrishent on the clinic management system was a seamless experience. He consistently met deadlines, communicated clearly, and delivered high-quality code.",
    rating: 5,
  },
  {
    name: "Prof. Grace Phiri",
    role: "Faculty of Education, UNZA",
    text: "The counselling system Chrishent built has greatly improved our student support services. His background in educational psychology gives him a unique perspective on user needs.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="testimonials" className="section-padding">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-mono text-sm mb-2 tracking-widest">08. TESTIMONIALS</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            What People <span className="text-gradient">Say</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass glow-border rounded-xl p-6 group hover:border-primary/30 transition-all duration-300"
            >
              <Quote className="h-8 w-8 text-primary/30 mb-4" />
              <p className="text-sm text-muted-foreground leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <Star key={j} className="h-3.5 w-3.5 fill-primary text-primary" />
                ))}
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
                <p className="text-xs text-muted-foreground">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
