import { useParams, Link } from 'react-router';
import { useQuery } from '@tanstack/react-query';

interface Villager {
  name: string;
  image_url: string;
  personality?: string;
  species?: string;
  phrase?: string;
  quote?: string;
  birthday?: string;
  sign?: string;
  gender?: string;
  favcolor?: string | string[];
  skill?: string;
  goal?: string;
  clothes?: string;
  siblings?: string;
}

function formatValue(value?: string | string[]) {
  return Array.isArray(value) ? value.join(', ') : value;
}

export default function VillagerDetail() {
  const { name } = useParams<{ name: string }>();

  const { data, isLoading, error } = useQuery<Villager[]>({
    queryKey: ['villager', name],
    queryFn: async () => {
      const res = await fetch(`https://api.nookipedia.com/villagers?name=${encodeURIComponent(name ?? '')}`, {
        headers: {
          'X-API-Key': import.meta.env.VITE_NOOKIPEDIA_API_KEY,
          'Accept-Version': '2.0.0',
        },
      });
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      return res.json();
    },
    enabled: !!name,
    retry: false,
  });

  const villager = data?.[0];

  if (isLoading) return <p>Loading...</p>
  if (error) return <p>Error loading villager: {error.message}. Please try again later.</p>
  if (!villager) return <p>Villager not found.</p>

  const details = [
    { label: 'Birthday', value: villager.birthday },
    { label: 'Sign', value: villager.sign },
    { label: 'Gender', value: villager.gender },
    { label: 'Favorite Color', value: formatValue(villager.favcolor) },
    { label: 'Skill', value: villager.skill },
    { label: 'Goal', value: villager.goal },
    { label: 'Clothes', value: villager.clothes },
    { label: 'Siblings', value: villager.siblings },
  ].filter(detail => detail.value);

  return (
    <div className="min-h-screen px-4 pt-2 pb-8">
      <div className="max-w-xl mx-auto border border-(--border) rounded-2xl p-8 shadow-lg text-center bg-(--code-bg)">
        <div className="mb-4 text-left">
          <Link to="/" className="text-sm text-(--text-h) hover:text-(--accent)">
            ← Back
          </Link>
        </div>
        <img
          src={villager.image_url}
          alt={villager.name}
          className="w-48 h-48 object-contain mx-auto mb-6"
        />
        <h2 className="text-3xl font-bold mb-2">{villager.name}</h2>
        <p className="text-lg text-(--text-h) mb-4">
          {villager.personality} · {villager.species}
        </p>
        {villager.phrase && (
          <p className="italic text-(--text)">
            <span className="font-semibold not-italic text-(--text-h)">Catchphrase:</span> "{villager.phrase}"
          </p>
        )}
        {villager.quote && (
          <p className="mt-3 font-medium text-(--text-h)">Quote: "{villager.quote}"</p>
        )}

        <dl className="grid grid-cols-1 gap-3 mt-6 text-left sm:grid-cols-2">
          {details.map(detail => {
            const isAccentDetail = detail.label === 'Sign' || detail.label === 'Gender';

            return (
              <div
                key={detail.label}
                className={`rounded-xl border p-3 ${isAccentDetail ? 'border-(--accent) bg-(--accent-bg)' : 'border-transparent bg-(--bg)'}`}
              >
                <dt className="text-sm font-semibold text-(--text-h)">{detail.label}</dt>
                <dd className="text-sm text-(--text)">{detail.value}</dd>
              </div>
            );
          })}
        </dl>
      </div>
    </div>
  );
}
