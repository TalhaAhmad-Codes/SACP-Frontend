// TodayCommunication.jsx
import { motion } from "framer-motion";
import { CalendarClock } from "lucide-react";
import Card from "@shared/components/Dashboard/Card";
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.25, delay },
});
export default function TodayCommunication({ data = [] }) {
  return (
    <Card
      title="Today's communication"
      subtitle="Tuesday, December 1"
      icon={CalendarClock}
      iconColor="blue"
      badge="Today"
      className="h-full"
    >
      <div className="space-y-4">
        {data.map((t, index) => (
          <motion.div
            key={t.title}
            {...fadeUp(index * 0.06)}
            whileHover={{ y: -2 }}
            className="flex gap-3"
          >
            <span className="text-xs text-secondary-text w-16 shrink-0">
              {t.time}
            </span>
            <div>
              <p className="text-sm font-medium text-primary-text">
                {t.icon} {t.title}
              </p>
              <p className="text-xs text-secondary-text">{t.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}
