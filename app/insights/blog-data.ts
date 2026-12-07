export type InsightSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  sources?: { label: string; href: string }[];
};

export type InsightPost = {
  slug: string;
  author?: string;
  language?: 'id';
  title: string;
  description: string;
  category: string;
  published: string;
  updated: string;
  readTime: string;
  image: string;
  imageAlt: string;
  intro: string;
  sections: InsightSection[];
};

export const insightPosts: InsightPost[] = [
  {
    slug: 'keunggulan-kopi-arabika-java-preanger',
    author: 'Palapa Coffee',
    language: 'id',
    title: 'Keunggulan Kopi Arabika Java Preanger, Kopi Khas Dataran Tinggi Jawa Barat',
    description: 'Kenali asal, karakter rasa, dan cara memilih lot kopi Arabika Java Preanger dari Jawa Barat untuk roastery dan importir.',
    category: 'Asal kopi',
    published: '2026-12-07',
    updated: '2026-12-07',
    readTime: '3 menit baca',
    image: '/images/cultivated.jpeg',
    imageAlt: 'Tanaman kopi di dataran tinggi Bandung, Jawa Barat',
    intro: 'Kopi Arabika Java Preanger punya daya tarik yang mudah dipahami saat dicicipi. Rasa manis alaminya memberi dasar pada seduhan, sementara keasamannya membuat rasa terasa hidup. Bagi roastery dan importir, daya tarik lainnya ada pada asal kopinya. Nama Java Preanger merujuk pada wilayah Priangan di Jawa Barat, sehingga pembeli punya titik awal untuk menelusuri kopi yang mereka cicipi.',
    sections: [
      {
        heading: 'Asal yang bisa ditelusuri',
        paragraphs: [
          'Direktorat Jenderal Kekayaan Intelektual (DJKI) mencatat Kopi Arabika Java Preanger sebagai produk Indikasi Geografis terdaftar dari Jawa Barat. Pangalengan adalah salah satu kawasan yang didokumentasikan DJKI dalam kunjungannya ke kebun kopi masyarakat di wilayah tersebut.',
          'Bagi pembeli, asal yang jelas memudahkan percakapan dengan pemasok. Anda bisa menanyakan kebun atau kelompok tani, waktu panen, dan siapa yang mengolah kopi. Jika kopi akan dijual dengan label Indikasi Geografis Java Preanger, mintalah bukti yang berlaku untuk lot yang ditawarkan.',
        ],
        sources: [
          { label: 'Daftar Indikasi Geografis DJKI', href: 'https://www.dgip.go.id/menu-utama/indikasi-geografis/listing?category=ip_clinic&keyword=kopi' },
          { label: 'Liputan DJKI dari Pangalengan', href: 'https://dgip.go.id/artikel/detail-artikel-berita/kopi-arabika-java-preanger-tak-pernah-lama-di-gudang-tak-pernah-sepi-peminat?kategori=Berita+Resmi+Paten' },
        ],
      },
      {
        heading: 'Rasa manis, bersih, dan seimbang',
        paragraphs: [
          'Katalog DJKI menyoroti kemanisan, kebersihan rasa, keasaman, dan keseimbangan sebagai bagian dari karakter Java Preanger. Dalam praktiknya, keseimbangan berarti keasaman, kemanisan, dan tekstur seduhan terasa saling melengkapi. Profil seperti ini layak dicoba oleh roastery yang mencari kopi asal tunggal dengan rasa yang mudah dikenali.',
          'Karakter itu bisa berbeda dari satu lot ke lot lain. Saat membandingkan Arabika Bandung dengan proses washed, natural, dan honey, misalnya, gunakan profil sangrai sampel dan metode seduh yang sama agar perbedaannya lebih mudah dinilai. Washed menarik untuk dicoba jika Anda mencari kejernihan rasa. Pada natural, perhatikan apakah nuansa buahnya sesuai dengan yang Anda cari. Pada honey, cermati bagaimana kemanisan dan teksturnya berpadu.',
        ],
        sources: [
          { label: 'Katalog Indikasi Geografis DJKI', href: 'https://dgip.go.id/unduhan/download/katalog-produk-indikasi-geografis-indonesia-67-2026#page=83' },
          { label: 'Pilihan proses Arabika Bandung', href: '/green-coffee' },
        ],
      },
      {
        heading: 'Apa yang perlu diperiksa sebelum membeli?',
        paragraphs: [
          'Jika Anda membeli dalam bentuk biji kopi hijau, mintalah sampel yang mewakili lot yang akan dikirim. Saat cupping, perhatikan apakah rasa tetap bersih dan seimbang ketika seduhan mulai dingin. Cicipi lebih dari satu mangkuk untuk menilai konsistensi, lalu cocokkan kode sampel dengan kode lot pada penawaran. Tanyakan juga kadar air, hasil pemeriksaan cacat biji, volume yang tersedia, dan perkiraan waktu pengiriman.',
          'Palapa Coffee berfokus pada Arabika dari kawasan Bandung, termasuk Pangalengan dan Ciwidey. Jika Anda sedang mencari kopi Jawa Barat untuk menu single origin atau pasokan roastery, beri tahu kami profil rasa, proses, dan volume yang Anda butuhkan. Kami dapat membantu mencocokkan kebutuhan Anda dengan lot yang tersedia.',
        ],
        sources: [
          { label: 'Panduan evaluasi sampel kopi hijau', href: '/insights/evaluate-indonesian-green-coffee-sample' },
          { label: 'Tanyakan lot dan sampel', href: '/request-quote' },
        ],
      },
    ],
  },
  {
    slug: 'el-nino-2026-indonesian-coffee-production',
    author: 'Palapa Coffee',
    title: 'El Niño in 2026: What It Means for Indonesian Coffee Production',
    description: 'How the 2026 El Niño could affect coffee flowering, harvest timing, and green coffee availability in Indonesia, with a focus on Bandung Arabica.',
    category: 'Coffee origin',
    published: '2026-12-02',
    updated: '2026-12-02',
    readTime: '3 min read',
    image: '/images/cultivated.jpeg',
    imageAlt: 'Coffee plants growing in the Bandung Highlands',
    intro: 'For coffee growers, the timing of rain matters as much as the amount. A shower after a dry spell can help coffee flowers open. If the soil dries out again while cherries are developing, the same trees can come under stress. That timing is what makes the 2026 El Niño worth watching for growers and buyers of Indonesian green coffee.',
    sections: [
      {
        heading: 'What Indonesia’s climate agency observed',
        paragraphs: [
          'In its November 2026 climate bulletin, Indonesia’s Meteorology, Climatology and Geophysics Agency (BMKG) reported that sea surface temperatures in the central equatorial Pacific’s Niño 3.4 region were 3.09°C above average in October. BMKG classified this as a very strong El Niño. Its seasonal outlook also projected a later start to the rainy season across much of Indonesia, with many areas expected to enter it in November or December.',
          'Conditions still vary from farm to farm. Elevation, shade, soil moisture and access to water all influence how coffee trees experience a dry spell. For a buyer sourcing from West Java, the national outlook is a reason to ask about local rainfall and flowering before committing to a delivery window.',
        ],
        sources: [
          { label: 'BMKG November climate bulletin', href: 'https://www.bmkg.go.id/iklim/buletin-iklim/buletin-informasi-iklim-november-2026' },
          { label: 'BMKG rainy-season outlook', href: 'https://www.bmkg.go.id/iklim/prediksi-musim-hujan-2026-2027-di-indonesia' },
        ],
      },
      {
        heading: 'How a longer dry spell can affect coffee',
        paragraphs: [
          'Flowering and harvest timing. Research on Arabica shows that rewetting after a dry period can trigger mature flower buds to open. When rain returns in separate bursts, flowering can occur in several rounds. Cherries from those rounds can ripen at different times, which may mean more picking passes and a longer harvest window.',
          'Cherry development and yield. Prolonged water stress during fruit development can put yield at risk. In a field experiment in northwest Vietnam, five Arabica genotypes responded differently when researchers reduced the amount of rain reaching the soil. That variation helps explain why the same seasonal forecast can have different implications for two farms, even within one growing region.',
          'Drying and lot readiness. Processors need enough suitable drying days after picking. If rain returns while coffee is on the drying beds, an otherwise promising lot can take longer to finish. For buyers, it helps to ask for two separate estimates: when cherries are likely to be picked and when the green coffee is expected to be ready for sampling or shipment.',
        ],
        sources: [
          { label: 'Coffee flowering experiment', href: 'https://doi.org/10.1093/treephys/10.2.127' },
          { label: 'Field study on flowering and cherry ripening', href: 'https://www.sciencedirect.com/science/article/abs/pii/S1474706509000655' },
          { label: 'Arabica field experiment under reduced rainfall', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11500665/' },
        ],
      },
      {
        heading: 'What this could mean for Bandung Arabica',
        paragraphs: [
          'At Palapa Coffee, we use April as a planning reference for the main harvest in our Bandung-area sourcing, including Pangalengan and Ciwidey. For the 2027 crop, we would look at when flowering took place, whether follow-up rains supported cherry development, and how evenly the cherries are ripening. Those observations can help refine the calendar as the harvest approaches. A national climate bulletin alone cannot tell us how many tonnes either area will produce.',
          'If you’re planning a West Java purchase, ask your supplier four questions:',
        ],
        bullets: [
          'When did the main flowering occur, and did most trees flower together?',
          'What picking and shipment windows are realistic for this lot?',
          'How much green coffee is available to commit after drying and grading?',
          'When can you receive a representative sample and the lot’s moisture and quality results?',
        ],
        sources: [
          { label: 'Bandung Arabica harvest guide', href: '/insights/bandung-arabica-harvest-calendar' },
          { label: 'How to evaluate a green coffee sample', href: '/insights/evaluate-indonesian-green-coffee-sample' },
        ],
      },
    ],
  },
  {
    slug: 'import-green-coffee-from-indonesia',
    title: 'How to Import Green Coffee Beans from Indonesia',
    description: 'A practical buyer checklist for sourcing lots, evaluating samples, confirming specifications, and planning an Indonesian green coffee shipment.',
    category: 'Buyer guide', published: '2026-09-27', updated: '2026-09-27', readTime: '6 min read',
    image: '/images/bandung-green-coffee-beans.jpeg',
    imageAlt: 'Indonesian Arabica green coffee beans prepared for buyer evaluation',
    intro: 'Importing green coffee works best when the buyer and exporter define the coffee, commercial requirements, and shipment responsibilities before an order is confirmed. This guide outlines the questions a professional buyer should resolve.',
    sections: [
      { heading: 'Start with a precise buying brief', paragraphs: ['A useful inquiry identifies the destination country, expected volume, target quality, preferred process, packaging, and required timeline. These details help an exporter match current lots instead of responding with a generic product list.'], bullets: ['Destination country and port', 'Expected volume', 'Arabica or Robusta requirement', 'Process and cup-profile target', 'Packaging and shipment timing'] },
      { heading: 'Evaluate a current lot, not a permanent promise', paragraphs: ['Coffee changes by producer, harvest, and preparation. Ask for the current crop year, variety, moisture, density, screen distribution, defect count, cupping information, available volume, and sample reference. The commercial offer should identify the same lot evaluated by the buyer.'] },
      { heading: 'Confirm samples and logistics', paragraphs: ['Palapa Coffee offers coffee samples without charging for the coffee itself; courier and logistics costs are paid by the buyer. Sample quantity, supporting information, destination, and courier arrangements are confirmed before dispatch.'] },
      { heading: 'Agree the shipment framework', paragraphs: ['Palapa Coffee currently works from an FOB Tanjung Priok starting point. Final preparation time, payment conditions, document set, inspection requirements, and shipment responsibilities are confirmed in writing for the selected lot and destination.'], bullets: ['FOB Tanjung Priok, Jakarta', 'L/C or T/T by commercial agreement', 'Phytosanitary Certificate and Certificate of Origin as starting documents', 'Other destination-specific documents reviewed where possible'] },
    ],
  },
  {
    slug: 'bandung-highlands-coffee-buyer-guide',
    title: 'Bandung Highlands Coffee: A Buyer’s Origin Guide',
    description: 'An introduction to Arabica green coffee from Pangalengan and Ciwidey in West Java, including altitude, processing, and lot-specific buying information.',
    category: 'Coffee origin', published: '2026-10-04', updated: '2026-10-04', readTime: '5 min read',
    image: '/images/west-java-coffee-farm.jpeg',
    imageAlt: 'Arabica coffee farm in the Bandung highlands of West Java',
    intro: 'The Bandung area is one of West Java’s established highland coffee regions. For buyers, the value of an origin name depends on the specific producer, elevation, process, harvest, preparation, and cup result attached to a current lot.',
    sections: [
      { heading: 'Published origin scope', paragraphs: ['Palapa Coffee’s current published range focuses on Arabica from Pangalengan and Ciwidey in the Bandung area of West Java. The stated elevation range is 1,200–1,700 metres above sea level, with exact farm and lot information confirmed when available.'] },
      { heading: 'Processing and partners', paragraphs: ['The published range includes natural, washed, and honey processes according to availability. Palapa Coffee works with Koma Coffee and Panga Tilu as processing partners. Process details should still be checked against the lot sheet because preparation can vary between harvests.'] },
      { heading: 'What to request before buying', paragraphs: ['An origin story is not a substitute for quality data. Professional buyers should review the current lot specification and evaluate a representative sample before confirming a commercial order.'], bullets: ['Producer or processing partner', 'Harvest and variety', 'Physical analysis', 'Cupping result', 'Available volume and packaging', 'Sample and shipment reference'] },
    ],
  },
  {
    slug: 'fob-green-coffee-tanjung-priok',
    title: 'FOB Green Coffee from Tanjung Priok: Buyer Checklist',
    description: 'What importers should confirm when discussing an FOB Indonesian green coffee shipment from Tanjung Priok, Jakarta.',
    category: 'Export guide', published: '2026-10-11', updated: '2026-10-11', readTime: '5 min read',
    image: '/images/bandung-coffee-drying-process.jpeg',
    imageAlt: 'Coffee drying and preparation in Bandung, West Java',
    intro: 'FOB is a commercial framework, not a complete shipment specification. Buyers and sellers still need to agree the coffee, price, preparation, packaging, timing, documents, vessel coordination, and transfer of responsibility in writing.',
    sections: [
      { heading: 'Define the commercial offer', paragraphs: ['The quotation should identify the selected coffee, quantity, price basis, packaging, preparation, payment conditions, validity period, and expected readiness. Palapa Coffee’s current working term is FOB Tanjung Priok, subject to the final written agreement.'] },
      { heading: 'Plan preparation and capacity', paragraphs: ['The current preparation estimate is approximately one to two months after the lot and commercial terms are confirmed. Peak-harvest capacity can reach 20 metric tons of green coffee, subject to actual lot availability and existing commitments.'] },
      { heading: 'Confirm documents by destination', paragraphs: ['The starting document set includes a Phytosanitary Certificate and Certificate of Origin. Requirements vary by importing country, buyer, product, and shipment, so additional documents must be reviewed before the order is finalized.'] },
      { heading: 'Record responsibilities', paragraphs: ['The sales contract or proforma invoice should identify who arranges inspection, inland handling, export clearance, ocean freight, insurance, destination clearance, duties, and other charges. Third-party inspection is not currently standard for Palapa Coffee but can be arranged by agreement.'] },
    ],
  },
  {
    slug: 'indonesian-coffee-export-documents',
    title: 'Indonesian Coffee Export Documents: A Buyer Overview',
    description: 'A practical overview of documents international buyers should discuss when sourcing and shipping green coffee from Indonesia.',
    category: 'Export guide', published: '2026-10-18', updated: '2026-10-18', readTime: '6 min read',
    image: '/images/bandung-green-coffee-sorting.jpeg',
    imageAlt: 'Green coffee sorting and preparation in West Java, Indonesia',
    intro: 'Coffee export documents depend on the destination, shipment, trade agreement, and buyer requirements. This overview helps buyers ask the right questions without treating a generic checklist as legal advice or a final document commitment.',
    sections: [
      { heading: 'Start with the destination requirements', paragraphs: ['The importer should confirm current customs, food-safety, plant-health, labelling, and documentary requirements with its broker or competent authority. The exporter can then review what is applicable to the selected lot and shipment.'] },
      { heading: 'Palapa Coffee’s starting document set', paragraphs: ['For a planned FOB shipment, Palapa Coffee starts discussions with the Phytosanitary Certificate and Certificate of Origin. The final invoice, packing list, transport documents, and any destination-specific supporting documents are confirmed in the shipment file.'], bullets: ['Phytosanitary Certificate', 'Certificate of Origin (COO)', 'Commercial invoice and packing list', 'Transport and shipment documents as applicable'] },
      { heading: 'Match every document to the commercial agreement', paragraphs: ['Company names, product description, quantity, weights, packaging, lot references, port, Incoterm, and dates should remain consistent across the quotation, sales agreement, invoice, packing list, and shipment documents.'] },
      { heading: 'Confirm before the coffee is prepared', paragraphs: ['Document requirements can affect cost and timing. Buyers should share their complete requirements before order confirmation, especially when third-party inspection, laboratory testing, legalization, or special destination forms are needed.'] },
    ],
  },
  {
    slug: 'bandung-arabica-harvest-calendar',
    title: 'Bandung Arabica Harvest Calendar for Green Coffee Buyers',
    description: 'How buyers can plan samples, lot selection, preparation, and FOB shipment around the Bandung Arabica harvest in West Java.',
    category: 'Coffee origin', published: '2026-10-25', updated: '2026-10-25', readTime: '5 min read',
    image: '/images/cultivated.jpeg',
    imageAlt: 'Arabica coffee plants in the highlands of Bandung, West Java',
    intro: 'A harvest calendar is a planning tool, not a guarantee of availability. Weather, elevation, farm conditions, processing, and existing commitments can shift both timing and volume, so buyers should confirm each current lot.',
    sections: [
      { heading: 'Published harvest reference', paragraphs: ['Palapa Coffee currently uses April as the main harvest reference for its Bandung-area sourcing. Exact picking, processing, resting, grading, and readiness dates are confirmed with the relevant producer or processing partner.'] },
      { heading: 'Plan backward from the target shipment', paragraphs: ['Buyers should allow time for a clear buying brief, current-lot matching, sample dispatch and evaluation, commercial confirmation, preparation, document review, and vessel coordination. Palapa Coffee’s current preparation estimate is approximately one to two months after lot and commercial confirmation.'] },
      { heading: 'Ask for current-lot evidence', paragraphs: ['Before buying, request the harvest reference, producer or processing partner, process, physical analysis, cupping result, sample code, available volume, and anticipated readiness.'], bullets: ['Harvest and processing dates', 'Representative sample reference', 'Physical and sensory results', 'Available and committed volume', 'Estimated preparation date'] },
    ],
  },
  {
    slug: 'natural-vs-washed-indonesian-coffee',
    title: 'Natural vs Washed Indonesian Green Coffee',
    description: 'A buyer-focused comparison of natural and washed Indonesian Arabica, including evaluation questions for samples and current lots.',
    category: 'Coffee quality', published: '2026-11-01', updated: '2026-11-01', readTime: '6 min read',
    image: '/images/processed.jpeg',
    imageAlt: 'Coffee processing and green bean sorting in Indonesia',
    intro: 'Process names help buyers navigate an offer, but they do not predict quality by themselves. Producer practice, cherry selection, drying, storage, preparation, and the individual lot all influence the final cup.',
    sections: [
      { heading: 'Natural process', paragraphs: ['In natural processing, coffee is dried with the fruit around the seed before the dried cherry is removed. Buyers may encounter fruit-led sweetness and fuller texture, but should evaluate cleanliness, uniformity, moisture, water activity where available, and sample stability.'] },
      { heading: 'Washed process', paragraphs: ['Washed coffees have the fruit removed before or during fermentation and washing, followed by drying. Buyers often look for clarity and structure, while still checking fermentation control, drying consistency, physical preparation, and cup quality.'] },
      { heading: 'Compare representative samples', paragraphs: ['Use the same roast approach, rest period, water, grind, and cupping protocol when comparing lots. Record fragrance, aroma, flavor, aftertaste, acidity, body, balance, sweetness, uniformity, clean cup, and defects.'] },
      { heading: 'Buy the lot, not the label', paragraphs: ['Palapa Coffee publishes natural, washed, and honey-process Bandung Arabica according to availability. The buyer receives lot-specific origin, harvest, physical, sensory, volume, packaging, and commercial information before confirmation.'] },
    ],
  },
  {
    slug: 'evaluate-indonesian-green-coffee-sample',
    title: 'How to Evaluate an Indonesian Green Coffee Sample',
    description: 'A repeatable checklist for importers and roasters assessing physical quality, roasting behavior, cup profile, and commercial fit.',
    category: 'Buyer guide', published: '2026-11-08', updated: '2026-11-08', readTime: '7 min read',
    image: '/images/prepared.jpeg',
    imageAlt: 'Indonesian green coffee beans prepared for buyer sample evaluation',
    intro: 'A sample should answer two questions: what is the quality of this coffee, and is it representative of the commercial lot being offered? A consistent evaluation process makes the buying decision easier to explain and repeat.',
    sections: [
      { heading: 'Verify sample identity', paragraphs: ['Record the exporter, sample code, origin, producer or processing partner, harvest, process, variety when known, lot size, available volume, and date received. Ask whether the sample is drawn from the prepared lot or is a type sample.'] },
      { heading: 'Inspect the green coffee', paragraphs: ['Review odor, color, moisture, density, screen distribution, defects, and visible consistency using the method relevant to your market and contract. Do not compare figures produced with different methods as though they were identical.'] },
      { heading: 'Use a controlled roast and cup protocol', paragraphs: ['Keep sample weight, roast approach, rest, grind, water, temperature, and cupping timing consistent. Cup more than one bowl and note both positive attributes and any inconsistency or defect.'] },
      { heading: 'Connect quality to the commercial decision', paragraphs: ['Confirm that the offered quantity, preparation, packaging, price basis, shipment timing, and sample reference match the coffee evaluated. Retain a reference sample when possible and put acceptance criteria in writing.'], bullets: ['Sample and lot reference match', 'Quality and preparation agreed', 'Volume and packaging confirmed', 'FOB price and payment agreed', 'Shipment and document plan recorded'] },
    ],
  },
];

export function getInsightPost(slug: string) { return insightPosts.find((post) => post.slug === slug); }
