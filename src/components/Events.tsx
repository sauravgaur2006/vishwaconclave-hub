import { motion } from "framer-motion";
import { Calendar, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const events = [
  {
    title: "Global Summit 2025",
    date: "March 15, 2025",
    time: "10:00 AM - 5:00 PM",
    location: "Main Auditorium, VIT Pune",
    description: "Our flagship annual event bringing together speakers, workshops, and networking opportunities.",
    type: "Flagship",
    upcoming: true
  },
  {
    title: "Cultural Exchange Night",
    date: "February 28, 2025",
    time: "6:00 PM - 9:00 PM",
    location: "Open Air Theatre",
    description: "Celebrate diversity through music, dance, food, and stories from different cultures.",
    type: "Cultural",
    upcoming: true
  },
  {
    title: "Tech for Tomorrow",
    date: "April 5, 2025",
    time: "2:00 PM - 6:00 PM",
    location: "Tech Hub, Block A",
    description: "Hackathon focused on building solutions for global challenges using emerging technologies.",
    type: "Technical",
    upcoming: true
  },
  {
    title: "Leadership Workshop",
    date: "January 20, 2025",
    time: "11:00 AM - 2:00 PM",
    location: "Seminar Hall 2",
    description: "Interactive session on developing leadership skills for the modern world.",
    type: "Workshop",
    upcoming: false
  }
];

const Events = () => {
  return (
    <section id="events" className="py-24 relative">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-radial from-accent/5 via-transparent to-transparent" />
      
      <div className="container px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-12"
        >
          <div>
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Events</span>
            <h2 className="text-4xl md:text-5xl font-bold font-display mt-4">
              Upcoming <span className="gradient-text">Experiences</span>
            </h2>
          </div>
          <Button variant="ghost" className="mt-4 md:mt-0 group">
            View All Events
            <ArrowUpRight className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Button>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {events.filter(e => e.upcoming).map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className="group gradient-border rounded-2xl p-6 hover:scale-[1.01] transition-all duration-300 cursor-pointer"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <div className="flex items-start justify-between mb-4">
                <span className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary">
                  {event.type}
                </span>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              
              <h3 className="text-2xl font-bold font-display mb-3 group-hover:text-primary transition-colors">
                {event.title}
              </h3>
              <p className="text-muted-foreground mb-6">{event.description}</p>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>{event.location}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
