export type Theme = {
  name: string;
  gradient: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  buttonBg: string;
  buttonHover: string;
};

export function getTheme(secteur?: string): Theme {
  const s = (secteur || '').toLowerCase();

  // Restaurant / Maquis / Alimentation
  if (s.includes('restaurant') || s.includes('maquis') || s.includes('aliment') || s.includes('cuisine')) {
    return {
      name: 'green',
      gradient: 'from-emerald-700 via-green-600 to-teal-600',
      accentBg: 'bg-green-100',
      accentText: 'text-green-700',
      accentBorder: 'border-green-100',
      buttonBg: 'bg-green-600',
      buttonHover: 'hover:bg-green-700',
    };
  }

  // Boutique / Vêtements / Mode
  if (s.includes('boutique') || s.includes('vêtement') || s.includes('vetement') || s.includes('mode') || s.includes('habit')) {
    return {
      name: 'blue',
      gradient: 'from-indigo-700 via-blue-600 to-sky-600',
      accentBg: 'bg-blue-100',
      accentText: 'text-blue-700',
      accentBorder: 'border-blue-100',
      buttonBg: 'bg-blue-600',
      buttonHover: 'hover:bg-blue-700',
    };
  }

  // Clinique / Santé / Pharmacie
  if (s.includes('clinique') || s.includes('santé') || s.includes('sante') || s.includes('pharmacie') || s.includes('médecin') || s.includes('medecin')) {
    return {
      name: 'cyan',
      gradient: 'from-cyan-700 via-teal-600 to-emerald-500',
      accentBg: 'bg-cyan-100',
      accentText: 'text-cyan-700',
      accentBorder: 'border-cyan-100',
      buttonBg: 'bg-cyan-600',
      buttonHover: 'hover:bg-cyan-700',
    };
  }

  // BTP / Construction / Immobilier
  if (s.includes('btp') || s.includes('construction') || s.includes('immobilier') || s.includes('bâtiment') || s.includes('batiment')) {
    return {
      name: 'orange',
      gradient: 'from-orange-700 via-amber-600 to-yellow-500',
      accentBg: 'bg-orange-100',
      accentText: 'text-orange-700',
      accentBorder: 'border-orange-100',
      buttonBg: 'bg-orange-600',
      buttonHover: 'hover:bg-orange-700',
    };
  }

  // Beauté / Coiffure / Salon
  if (s.includes('coiffure') || s.includes('beauté') || s.includes('beaute') || s.includes('salon') || s.includes('spa')) {
    return {
      name: 'pink',
      gradient: 'from-pink-700 via-rose-600 to-fuchsia-600',
      accentBg: 'bg-pink-100',
      accentText: 'text-pink-700',
      accentBorder: 'border-pink-100',
      buttonBg: 'bg-pink-600',
      buttonHover: 'hover:bg-pink-700',
    };
  }

  // Par défaut : vert émeraude
  return {
    name: 'green',
    gradient: 'from-emerald-700 via-green-600 to-teal-600',
    accentBg: 'bg-green-100',
    accentText: 'text-green-700',
    accentBorder: 'border-green-100',
    buttonBg: 'bg-green-600',
    buttonHover: 'hover:bg-green-700',
  };
}