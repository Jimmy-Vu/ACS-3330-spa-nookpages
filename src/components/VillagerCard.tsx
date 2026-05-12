import { Link } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';

interface VillagerCardProps {
  name: string;
  id: string;
  imageUrl: string;
  isFavorited: boolean;
  onToggleFavorite: () => void;
  index?: number;
}

export default function VillagerCard({
  name,
  id,
  imageUrl,
  isFavorited,
  onToggleFavorite,
  index = 0,
}: VillagerCardProps) {
  return (
    <AnimatePresence>
      <motion.div
        className="border border-(--border) rounded-2xl p-4 bg-(--code-bg) shadow-sm"
        key={index}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.4, delay: index * 0.1 }}
      >
        <Link to={`/villagers/${name}`}>
          <img src={imageUrl} alt={name} className="w-20 h-20 object-contain mx-auto mb-3" />
          <p className="font-semibold text-(--text-h)">{name}</p>
          <p className="text-sm text-(--text)">{id}</p>
        </Link>
        <button className="mt-2 text-xl text-(--accent) cursor-pointer" onClick={onToggleFavorite}>
          {isFavorited ? '★' : '☆'}
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
