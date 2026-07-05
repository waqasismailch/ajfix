// Full AjmanFix service catalog (60 services across 10 categories)
export type Service = { id: string; name: string; category: string; desc: string };

export const SERVICES: Service[] = [
  // AC (7)
  { id: 'ac-split',       category: 'AC',        name: 'Split AC Service',         desc: 'Cleaning, gas top-up, cooling check.' },
  { id: 'ac-central',     category: 'AC',        name: 'Central AC Service',       desc: 'Ducted / central AC deep service.' },
  { id: 'ac-window',      category: 'AC',        name: 'Window AC Repair',         desc: 'Fan, compressor, thermostat repair.' },
  { id: 'ac-gas',         category: 'AC',        name: 'AC Gas Refilling',         desc: 'R22 / R410 / R32 refill with leak test.' },
  { id: 'ac-install',     category: 'AC',        name: 'AC Installation',          desc: 'New AC fitting, copper piping, bracket.' },
  { id: 'ac-duct',        category: 'AC',        name: 'Duct Cleaning',            desc: 'Full duct & FCU deep cleaning.' },
  { id: 'ac-amc',         category: 'AC',        name: 'AC Annual Maintenance',    desc: 'Scheduled AMC contracts for villas & offices.' },

  // Plumbing (7)
  { id: 'plb-leak',       category: 'Plumbing',  name: 'Leak Detection & Repair',  desc: 'Pipe, tap, mixer leak fixing.' },
  { id: 'plb-block',      category: 'Plumbing',  name: 'Drain Unblocking',         desc: 'Kitchen, bathroom, main line unblocking.' },
  { id: 'plb-heater',     category: 'Plumbing',  name: 'Water Heater Repair',      desc: 'Geyser install, thermostat, element change.' },
  { id: 'plb-tank',       category: 'Plumbing',  name: 'Water Tank Cleaning',      desc: 'Rooftop / underground tank cleaning.' },
  { id: 'plb-mixer',      category: 'Plumbing',  name: 'Tap & Mixer Fitting',      desc: 'Supply and fit taps, mixers, showers.' },
  { id: 'plb-toilet',     category: 'Plumbing',  name: 'Toilet Repair & Install',  desc: 'Flush, seat, full WC installation.' },
  { id: 'plb-pump',       category: 'Plumbing',  name: 'Water Pump Repair',        desc: 'Booster pump service and replacement.' },

  // Electrical (6)
  { id: 'ele-wire',       category: 'Electrical',name: 'Wiring & Rewiring',        desc: 'New wiring or rewiring for villa / flat.' },
  { id: 'ele-socket',     category: 'Electrical',name: 'Sockets & Switches',       desc: 'New points, faulty socket replacement.' },
  { id: 'ele-db',         category: 'Electrical',name: 'DB Board & MCB',           desc: 'Distribution board, breaker replacement.' },
  { id: 'ele-light',      category: 'Electrical',name: 'Light Fitting',            desc: 'Chandelier, LED panel, spot light install.' },
  { id: 'ele-fault',      category: 'Electrical',name: 'Fault Finding',            desc: 'Tripping / short circuit diagnostics.' },
  { id: 'ele-emg',        category: 'Electrical',name: 'Emergency Electrician',    desc: '24/7 power failure & urgent electrical.' },

  // Handyman (5)
  { id: 'hnd-furniture',  category: 'Handyman',  name: 'Furniture Assembly',       desc: 'IKEA / Home Centre / Homebox assembly.' },
  { id: 'hnd-curtain',    category: 'Handyman',  name: 'Curtain & Blinds Fitting', desc: 'Rods, tracks, roller / roman blinds.' },
  { id: 'hnd-tv',         category: 'Handyman',  name: 'TV Wall Mounting',         desc: 'Any size TV — fixed / tilt / full-motion.' },
  { id: 'hnd-hang',       category: 'Handyman',  name: 'Shelf & Wall Fixing',      desc: 'Shelves, mirrors, art & heavy items.' },
  { id: 'hnd-lock',       category: 'Handyman',  name: 'Lock Change & Repair',     desc: 'Door lock, cylinder, digital lock.' },

  // Painting (5)
  { id: 'pnt-flat',       category: 'Painting',  name: 'Apartment Painting',       desc: 'Full flat repaint — studio to 4BHK.' },
  { id: 'pnt-villa',      category: 'Painting',  name: 'Villa Painting',           desc: 'Interior & exterior villa painting.' },
  { id: 'pnt-touch',      category: 'Painting',  name: 'Move-out Touch-up',        desc: 'Snagging / move-out white repaint.' },
  { id: 'pnt-wallpaper',  category: 'Painting',  name: 'Wallpaper Installation',   desc: 'Feature wall & full room wallpaper.' },
  { id: 'pnt-exterior',   category: 'Painting',  name: 'Exterior & Facade',        desc: 'Weather-shield paint & waterproofing.' },

  // Cleaning (6)
  { id: 'cln-deep',       category: 'Cleaning',  name: 'Deep Cleaning',            desc: 'Post-construction & full home deep clean.' },
  { id: 'cln-move',       category: 'Cleaning',  name: 'Move-in / Move-out Clean', desc: 'Handover-ready cleaning package.' },
  { id: 'cln-sofa',       category: 'Cleaning',  name: 'Sofa Shampooing',          desc: 'Fabric sofa steam & shampoo cleaning.' },
  { id: 'cln-carpet',     category: 'Cleaning',  name: 'Carpet Shampooing',        desc: 'Wall-to-wall carpet & rug cleaning.' },
  { id: 'cln-mattress',   category: 'Cleaning',  name: 'Mattress Cleaning',        desc: 'Sanitised mattress steam cleaning.' },
  { id: 'cln-window',     category: 'Cleaning',  name: 'Window & Glass Cleaning',  desc: 'Interior & exterior window cleaning.' },

  // Carpentry (4)
  { id: 'crp-wardrobe',   category: 'Carpentry', name: 'Custom Wardrobes',         desc: 'Made-to-measure built-in wardrobes.' },
  { id: 'crp-door',       category: 'Carpentry', name: 'Door Repair & Install',    desc: 'Wooden doors, hinges, alignment.' },
  { id: 'crp-kitchen',    category: 'Carpentry', name: 'Kitchen Cabinet Repair',   desc: 'Hinges, drawers, doors, handles.' },
  { id: 'crp-custom',     category: 'Carpentry', name: 'Custom Woodwork',          desc: 'Shelves, TV units, partitions.' },

  // Pest Control (5)
  { id: 'pst-cockroach',  category: 'Pest',      name: 'Cockroach Treatment',      desc: 'Gel bait + spray, kitchen safe.' },
  { id: 'pst-bedbug',     category: 'Pest',      name: 'Bedbug Treatment',         desc: 'Full-room bedbug elimination.' },
  { id: 'pst-ant',        category: 'Pest',      name: 'Ant & General Pest',       desc: 'Ants, spiders, silverfish, moths.' },
  { id: 'pst-rodent',     category: 'Pest',      name: 'Rat & Rodent Control',     desc: 'Bait stations, entry sealing.' },
  { id: 'pst-termite',    category: 'Pest',      name: 'Termite Treatment',        desc: 'Pre & post construction termite control.' },

  // Movers (5)
  { id: 'mv-local',       category: 'Movers',    name: 'Local Home Move',          desc: 'Within Ajman & neighbouring emirates.' },
  { id: 'mv-uae',         category: 'Movers',    name: 'UAE-wide Move',            desc: 'Dubai, Sharjah, Abu Dhabi relocation.' },
  { id: 'mv-office',      category: 'Movers',    name: 'Office Relocation',        desc: 'IT, furniture & document shifting.' },
  { id: 'mv-pack',        category: 'Movers',    name: 'Packing Service',          desc: 'Professional packing & materials.' },
  { id: 'mv-storage',     category: 'Movers',    name: 'Short-term Storage',       desc: 'Secure storage during moves.' },

  // Appliance (10)
  { id: 'app-wash',       category: 'Appliance', name: 'Washing Machine Repair',   desc: 'All brands — top / front loader.' },
  { id: 'app-fridge',     category: 'Appliance', name: 'Refrigerator Repair',      desc: 'Not cooling, gas, thermostat, compressor.' },
  { id: 'app-dish',       category: 'Appliance', name: 'Dishwasher Repair',        desc: 'Not draining, heating, control board.' },
  { id: 'app-oven',       category: 'Appliance', name: 'Oven & Cooker Repair',     desc: 'Electric / gas oven & hob service.' },
  { id: 'app-microwave',  category: 'Appliance', name: 'Microwave Repair',         desc: 'Magnetron, control, door switch.' },
  { id: 'app-dryer',      category: 'Appliance', name: 'Dryer Repair',             desc: 'Heater, drum, sensor issues.' },
  { id: 'app-cooktop',    category: 'Appliance', name: 'Cooking Range Repair',     desc: 'Gas / electric cooking range fix.' },
  { id: 'app-chimney',    category: 'Appliance', name: 'Kitchen Chimney Service',  desc: 'Filter clean, motor, ducting.' },
  { id: 'app-waterdisp',  category: 'Appliance', name: 'Water Dispenser Repair',   desc: 'Cooler, hot tank, tap replacement.' },
  { id: 'app-tv',         category: 'Appliance', name: 'TV Repair',                desc: 'LED / LCD panel, board, backlight.' },
];

export const SERVICE_CATEGORIES = Array.from(new Set(SERVICES.map(s => s.category)));

// Full list of Ajman residential & commercial zones
export const AREAS: string[] = [
  'Al Nuaimiya', 'Al Nuaimiya 1', 'Al Nuaimiya 2', 'Al Nuaimiya 3',
  'Al Rashidiya', 'Al Rashidiya 1', 'Al Rashidiya 2', 'Al Rashidiya 3',
  'Al Rumailah', 'Al Rumailah 1', 'Al Rumailah 2', 'Al Rumailah 3',
  'Al Bustan', 'Al Jurf', 'Al Jurf 1', 'Al Jurf 2', 'Al Jurf 3',
  'Al Mowaihat', 'Al Mowaihat 1', 'Al Mowaihat 2', 'Al Mowaihat 3',
  'Al Rawda', 'Al Rawda 1', 'Al Rawda 2', 'Al Rawda 3',
  'Al Hamidiya', 'Al Hamidiya 1', 'Al Hamidiya 2',
  'Al Nakhil', 'Al Nakhil 1', 'Al Nakhil 2',
  'Al Sawan', 'Al Zahra', 'Al Zahia',
  'Ajman Downtown', 'Ajman Corniche', 'Ajman Marina', 'Ajman Uptown',
  'Al Yasmeen', 'Al Helio', 'Al Helio 1', 'Al Helio 2',
  'Emirates City', 'Garden City', 'City Towers', 'Falcon Towers',
  'Al Alia', 'Al Manama', 'Masfout', 'Musheiref',
  'Al Tallah', 'Al Tallah 1', 'Al Tallah 2',
  'Al Amerah', 'Al Raqaib', 'Al Rawda 4',
  'Ajman Industrial Area 1', 'Ajman Industrial Area 2',
  'Ajman Free Zone', 'Al Jerf Industrial',
];
