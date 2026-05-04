import { useState } from 'react';
import type { Product } from '../types';

interface Props {
  product: Product | null;
  onSave: (data: Partial<Product>) => void;
  onCancel: () => void;
}

export default function ProductForm({ product, onSave, onCancel }: Props) {
  const [name, setName] = useState(product?.name ?? '');
  const [country, setCountry] = useState(product?.country ?? '');
  const [city, setCity] = useState(product?.city ?? '');
  const [state, setState] = useState(product?.state ?? '');
  const [region, setRegion] = useState(product?.region ?? '');
  const [attractionType, setAttractionType] = useState(product?.attraction_type ?? '');
  const [visitDate, setVisitDate] = useState(product?.visit_date ?? '');
  const [rating, setRating] = useState(product?.rating ?? 0);
  const [description, setDescription] = useState(product?.description ?? '');
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Destination name is required');
      return;
    }
    if (!country.trim()) {
      setError('Country is required');
      return;
    }
    if (!city.trim()) {
      setError('City is required');
      return;
    }
    if (!attractionType.trim()) {
      setError('Attraction type is required');
      return;
    }

    onSave({
      name,
      country,
      city,
      state: state || undefined,
      region: region || undefined,
      attraction_type: attractionType,
      visit_date: visitDate || undefined,
      rating: rating || undefined,
      description: description || undefined,
    });
  }

  return (
    <div>
      <h2>{product ? 'Edit Destination' : 'Add New Destination'}</h2>
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit} style={{ maxWidth: 520 }}>
        <label>
          Destination Name *
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>

        <label>
          Country *
          <input
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            required
          />
        </label>

        <label>
          City *
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
          />
        </label>

        <label>
          State / Province
          <input
            type="text"
            value={state}
            onChange={(e) => setState(e.target.value)}
            placeholder="Optional"
          />
        </label>

        <label>
          Region
          <input
            type="text"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            placeholder="Optional"
          />
        </label>

        <label>
          Attraction Type *
          <input
            type="text"
            value={attractionType}
            onChange={(e) => setAttractionType(e.target.value)}
            placeholder="e.g., Beach, Museum, Restaurant"
            required
          />
        </label>

        <label>
          Visit Date
          <input
            type="date"
            value={visitDate}
            onChange={(e) => setVisitDate(e.target.value)}
          />
        </label>

        <label>
          Rating (1-10)
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value) || 0)}
          >
            <option value="">Select a rating</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
            <option value="10">10</option>
          </select>
        </label>

        <label>
          Notes
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What made this place special?"
            rows={4}
          />
        </label>

        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <button className="primary" type="submit">
            {product ? 'Save Changes' : 'Add Destination'}
          </button>
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
