export interface Airport {
  iata: string
  name: string
  city: string
  country: string
  flag: string
  priority: number
}

export const AIRPORTS: Airport[] = [
  { iata: 'GRU', name: 'Aeroporto Internacional de Guarulhos', city: 'São Paulo', country: 'Brasil', flag: '🇧🇷', priority: 10 },
  { iata: 'GIG', name: 'Aeroporto Internacional do Galeão', city: 'Rio de Janeiro', country: 'Brasil', flag: '🇧🇷', priority: 9 },
  { iata: 'BSB', name: 'Aeroporto Internacional de Brasília', city: 'Brasília', country: 'Brasil', flag: '🇧🇷', priority: 8 },
  { iata: 'SSA', name: 'Aeroporto Internacional de Salvador', city: 'Salvador', country: 'Brasil', flag: '🇧🇷', priority: 7 },
  { iata: 'FOR', name: 'Aeroporto Internacional de Fortaleza', city: 'Fortaleza', country: 'Brasil', flag: '🇧🇷', priority: 7 },
  { iata: 'REC', name: 'Aeroporto Internacional do Recife', city: 'Recife', country: 'Brasil', flag: '🇧🇷', priority: 7 },
  { iata: 'POA', name: 'Aeroporto Internacional Salgado Filho', city: 'Porto Alegre', country: 'Brasil', flag: '🇧🇷', priority: 7 },
  { iata: 'CWB', name: 'Aeroporto Internacional Afonso Pena', city: 'Curitiba', country: 'Brasil', flag: '🇧🇷', priority: 7 },
  { iata: 'MAO', name: 'Aeroporto Internacional de Manaus', city: 'Manaus', country: 'Brasil', flag: '🇧🇷', priority: 6 },
  { iata: 'BEL', name: 'Aeroporto Internacional de Belém', city: 'Belém', country: 'Brasil', flag: '🇧🇷', priority: 6 },
  { iata: 'JFK', name: 'John F. Kennedy International', city: 'Nova York', country: 'EUA', flag: '🇺🇸', priority: 10 },
  { iata: 'LAX', name: 'Los Angeles International', city: 'Los Angeles', country: 'EUA', flag: '🇺🇸', priority: 10 },
  { iata: 'MIA', name: 'Miami International', city: 'Miami', country: 'EUA', flag: '🇺🇸', priority: 9 },
  { iata: 'ORD', name: 'O\'Hare International', city: 'Chicago', country: 'EUA', flag: '🇺🇸', priority: 9 },
  { iata: 'SFO', name: 'San Francisco International', city: 'São Francisco', country: 'EUA', flag: '🇺🇸', priority: 9 },
  { iata: 'ATL', name: 'Hartsfield-Jackson Atlanta', city: 'Atlanta', country: 'EUA', flag: '🇺🇸', priority: 9 },
  { iata: 'BOS', name: 'Boston Logan International', city: 'Boston', country: 'EUA', flag: '🇺🇸', priority: 8 },
  { iata: 'DFW', name: 'Dallas/Fort Worth International', city: 'Dallas', country: 'EUA', flag: '🇺🇸', priority: 8 },
  { iata: 'SEA', name: 'Seattle-Tacoma International', city: 'Seattle', country: 'EUA', flag: '🇺🇸', priority: 8 },
  { iata: 'LAS', name: 'Harry Reid International', city: 'Las Vegas', country: 'EUA', flag: '🇺🇸', priority: 8 },
  { iata: 'LHR', name: 'Heathrow Airport', city: 'Londres', country: 'Reino Unido', flag: '🇬🇧', priority: 10 },
  { iata: 'CDG', name: 'Charles de Gaulle Airport', city: 'Paris', country: 'França', flag: '🇫🇷', priority: 10 },
  { iata: 'IST', name: 'Istanbul Airport', city: 'Istambul', country: 'Turquia', flag: '🇹🇷', priority: 10 },
  { iata: 'DXB', name: 'Dubai International Airport', city: 'Dubai', country: 'Emirados Árabes', flag: '🇦🇪', priority: 10 },
  { iata: 'SIN', name: 'Singapore Changi Airport', city: 'Singapura', country: 'Singapura', flag: '🇸🇬', priority: 10 },
  { iata: 'NRT', name: 'Narita International Airport', city: 'Tóquio', country: 'Japão', flag: '🇯🇵', priority: 10 },
  { iata: 'HND', name: 'Tokyo Haneda Airport', city: 'Tóquio', country: 'Japão', flag: '🇯🇵', priority: 10 },
  { iata: 'FRA', name: 'Frankfurt Airport', city: 'Frankfurt', country: 'Alemanha', flag: '🇩🇪', priority: 9 },
  { iata: 'AMS', name: 'Amsterdam Airport Schiphol', city: 'Amsterdã', country: 'Holanda', flag: '🇳🇱', priority: 9 },
  { iata: 'MAD', name: 'Adolfo Suárez Madrid–Barajas', city: 'Madrid', country: 'Espanha', flag: '🇪🇸', priority: 9 },
  { iata: 'BCN', name: 'Barcelona El Prat Airport', city: 'Barcelona', country: 'Espanha', flag: '🇪🇸', priority: 9 },
  { iata: 'FCO', name: 'Leonardo da Vinci–Fiumicino', city: 'Roma', country: 'Itália', flag: '🇮🇹', priority: 9 },
  { iata: 'ICN', name: 'Incheon International Airport', city: 'Seul', country: 'Coreia do Sul', flag: '🇰🇷', priority: 9 },
  { iata: 'LIS', name: 'Humberto Delgado Airport', city: 'Lisboa', country: 'Portugal', flag: '🇵🇹', priority: 9 },
  { iata: 'DOH', name: 'Hamad International Airport', city: 'Doha', country: 'Qatar', flag: '🇶🇦', priority: 9 },
  { iata: 'DEL', name: 'Indira Gandhi International', city: 'Nova Delhi', country: 'Índia', flag: '🇮🇳', priority: 9 },
  { iata: 'SYD', name: 'Sydney Kingsford Smith Airport', city: 'Sydney', country: 'Austrália', flag: '🇦🇺', priority: 9 },
  { iata: 'YYZ', name: 'Toronto Pearson International', city: 'Toronto', country: 'Canadá', flag: '🇨🇦', priority: 9 },
  { iata: 'MEX', name: 'Benito Juárez International', city: 'Cidade do México', country: 'México', flag: '🇲🇽', priority: 9 },
  { iata: 'BKK', name: 'Suvarnabhumi Airport', city: 'Bangkok', country: 'Tailândia', flag: '🇹🇭', priority: 9 },
  { iata: 'ATH', name: 'Athens International Airport', city: 'Atenas', country: 'Grécia', flag: '🇬🇷', priority: 8 },
  { iata: 'JTR', name: 'Santorini Airport', city: 'Santorini', country: 'Grécia', flag: '🇬🇷', priority: 8 },
  { iata: 'MXP', name: 'Milan Malpensa Airport', city: 'Milão', country: 'Itália', flag: '🇮🇹', priority: 8 },
  { iata: 'MUC', name: 'Munich Airport', city: 'Munique', country: 'Alemanha', flag: '🇩🇪', priority: 8 },
  { iata: 'BER', name: 'Berlin Brandenburg Airport', city: 'Berlim', country: 'Alemanha', flag: '🇩🇪', priority: 8 },
  { iata: 'ZRH', name: 'Zurich Airport', city: 'Zurique', country: 'Suíça', flag: '🇨🇭', priority: 8 },
  { iata: 'VIE', name: 'Vienna International Airport', city: 'Viena', country: 'Áustria', flag: '🇦🇹', priority: 8 },
  { iata: 'CPH', name: 'Copenhagen Airport', city: 'Copenhague', country: 'Dinamarca', flag: '🇩🇰', priority: 8 },
  { iata: 'ARN', name: 'Stockholm Arlanda Airport', city: 'Estocolmo', country: 'Suécia', flag: '🇸🇪', priority: 8 },
  { iata: 'PRG', name: 'Václav Havel Airport Prague', city: 'Praga', country: 'República Tcheca', flag: '🇨🇿', priority: 8 },
  { iata: 'OPO', name: 'Francisco de Sá Carneiro Airport', city: 'Porto', country: 'Portugal', flag: '🇵🇹', priority: 8 },
  { iata: 'DPS', name: 'Ngurah Rai International Airport', city: 'Bali', country: 'Indonésia', flag: '🇮🇩', priority: 9 },
  { iata: 'MLE', name: 'Velana International Airport', city: 'Malé', country: 'Maldivas', flag: '🇲🇻', priority: 8 },
  { iata: 'TLV', name: 'Ben Gurion International', city: 'Tel Aviv', country: 'Israel', flag: '🇮🇱', priority: 8 },
  { iata: 'CAI', name: 'Cairo International Airport', city: 'Cairo', country: 'Egito', flag: '🇪🇬', priority: 8 },
  { iata: 'CPT', name: 'Cape Town International Airport', city: 'Cidade do Cabo', country: 'África do Sul', flag: '🇿🇦', priority: 8 },
  { iata: 'JNB', name: 'O. R. Tambo International', city: 'Joanesburgo', country: 'África do Sul', flag: '🇿🇦', priority: 8 },
  { iata: 'EZE', name: 'Ministro Pistarini International', city: 'Buenos Aires', country: 'Argentina', flag: '🇦🇷', priority: 8 },
  { iata: 'SCL', name: 'Arturo Merino Benítez International', city: 'Santiago', country: 'Chile', flag: '🇨🇱', priority: 8 },
  { iata: 'AUH', name: 'Abu Dhabi International Airport', city: 'Abu Dhabi', country: 'Emirados Árabes', flag: '🇦🇪', priority: 8 },
  { iata: 'KUL', name: 'Kuala Lumpur International', city: 'Kuala Lumpur', country: 'Malásia', flag: '🇲🇾', priority: 8 },
  { iata: 'MEL', name: 'Melbourne Airport', city: 'Melbourne', country: 'Austrália', flag: '🇦🇺', priority: 8 },
  { iata: 'BRU', name: 'Brussels Airport', city: 'Bruxelas', country: 'Bélgica', flag: '🇧🇪', priority: 8 },
  { iata: 'DUB', name: 'Dublin Airport', city: 'Dublin', country: 'Irlanda', flag: '🇮🇪', priority: 8 },
  { iata: 'LGW', name: 'London Gatwick Airport', city: 'Londres', country: 'Reino Unido', flag: '🇬🇧', priority: 8 },
  { iata: 'ORY', name: 'Paris Orly Airport', city: 'Paris', country: 'França', flag: '🇫🇷', priority: 8 },
  { iata: 'YVR', name: 'Vancouver International Airport', city: 'Vancouver', country: 'Canadá', flag: '🇨🇦', priority: 8 },
  { iata: 'BOG', name: 'El Dorado International', city: 'Bogotá', country: 'Colômbia', flag: '🇨🇴', priority: 7 },
  { iata: 'LIM', name: 'Jorge Chávez International', city: 'Lima', country: 'Peru', flag: '🇵🇪', priority: 7 },
  { iata: 'NBO', name: 'Jomo Kenyatta International', city: 'Nairóbi', country: 'Quênia', flag: '🇰🇪', priority: 7 },
  { iata: 'HEL', name: 'Helsinki-Vantaa Airport', city: 'Helsinki', country: 'Finlândia', flag: '🇫🇮', priority: 7 },
  { iata: 'WAW', name: 'Warsaw Chopin Airport', city: 'Varsóvia', country: 'Polônia', flag: '🇵🇱', priority: 7 },
  { iata: 'BUD', name: 'Budapest Ferenc Liszt International', city: 'Budapeste', country: 'Hungria', flag: '🇭🇺', priority: 7 },
  { iata: 'NCE', name: 'Nice Côte d\'Azur Airport', city: 'Nice', country: 'França', flag: '🇫🇷', priority: 7 },
  { iata: 'SGN', name: 'Tan Son Nhat International', city: 'Ho Chi Minh', country: 'Vietnã', flag: '🇻🇳', priority: 7 },
  { iata: 'HAN', name: 'Noi Bai International Airport', city: 'Hanói', country: 'Vietnã', flag: '🇻🇳', priority: 7 },
  { iata: 'REP', name: 'Siem Reap International Airport', city: 'Siem Reap', country: 'Camboja', flag: '🇰🇭', priority: 7 },
  { iata: 'PPT', name: 'Faa\'a International Airport', city: 'Papeete', country: 'Polinésia Francesa', flag: '🇵🇫', priority: 7 },
  { iata: 'MRU', name: 'Sir Seewoosagur Ramgoolam', city: 'Port Louis', country: 'Maurício', flag: '🇲🇺', priority: 7 },
  { iata: 'AKL', name: 'Auckland Airport', city: 'Auckland', country: 'Nova Zelândia', flag: '🇳🇿', priority: 8 },
  { iata: 'RUH', name: 'King Khalid International', city: 'Riad', country: 'Arábia Saudita', flag: '🇸🇦', priority: 7 },
  { iata: 'BOM', name: 'Chhatrapati Shivaji Maharaj', city: 'Mumbai', country: 'Índia', flag: '🇮🇳', priority: 8 },
  { iata: 'GVA', name: 'Geneva Airport', city: 'Genebra', country: 'Suíça', flag: '🇨🇭', priority: 7 },
  { iata: 'EDI', name: 'Edinburgh Airport', city: 'Edimburgo', country: 'Reino Unido', flag: '🇬🇧', priority: 7 },
  { iata: 'DEN', name: 'Denver International Airport', city: 'Denver', country: 'EUA', flag: '🇺🇸', priority: 8 },
  { iata: 'MAN', name: 'Manchester Airport', city: 'Manchester', country: 'Reino Unido', flag: '🇬🇧', priority: 7 },
  { iata: 'PEK', name: 'Beijing Capital International', city: 'Pequim', country: 'China', flag: '🇨🇳', priority: 9 },
  { iata: 'PVG', name: 'Shanghai Pudong International', city: 'Xangai', country: 'China', flag: '🇨🇳', priority: 9 },
  { iata: 'HKG', name: 'Hong Kong International Airport', city: 'Hong Kong', country: 'China', flag: '🇨🇳', priority: 9 },
  { iata: 'MNL', name: 'Ninoy Aquino International', city: 'Manila', country: 'Filipinas', flag: '🇵🇭', priority: 7 },
  { iata: 'CGK', name: 'Soekarno-Hatta International', city: 'Jacarta', country: 'Indonésia', flag: '🇮🇩', priority: 8 },
]

function normalize(s: string): string {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
}

export function searchAirports(query: string, limit = 8): Airport[] {
  if (!query || query.length < 1) return []
  const q = normalize(query)
  return AIRPORTS
    .filter(a =>
      normalize(a.iata).includes(q) ||
      normalize(a.city).includes(q) ||
      normalize(a.country).includes(q) ||
      normalize(a.name).includes(q)
    )
    .sort((a, b) => b.priority - a.priority)
    .slice(0, limit)
}
