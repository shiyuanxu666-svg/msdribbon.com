#!/usr/bin/env node
// build-article-wedding.js — 生成 2026-12-18 的 B2B 英文文章：
// Custom Ribbon for Wedding and Bridal Industry: An OEM Sourcing Guide
const fs = require('fs');
const path = require('path');

const SLUG = 'custom-ribbon-wedding-bridal-industry-oem-sourcing-guide';
const DATE = '2026-12-18';
const DATE_PRETTY = '18 December 2026';

const TITLE = 'Custom Ribbon Manufacturer for Wedding and Bridal Industry: OEM Sourcing Guide';
const TITLE_FULL = 'Custom Ribbon Manufacturer for the Wedding and Bridal Industry: An OEM Sourcing Guide for Bridal Brands, Planners and Retailers';
const DESC = 'Custom ribbon for weddings and bridal explained: fabric and width selection, colour matching to wedding palettes, lead times, MOQ planning and pricing.';

const FAQ = [
  {
    q: 'What ribbon material is best for wedding and bridal bows?',
    a: 'Satin and grosgrain remain the default for bridal programmes because they hold a bow shape well, print cleanly and survive the handling a wedding gift set receives. Polyester satin gives the classic sheen and is the most economical route to volume; solution-dyed satin is the upgrade when the colour has to match an exact wedding palette across a large batch, because it resists fading in sunlight better than a coated finish. Grosgrain is the right choice when the bow needs to sit flat, hold a crisp edge and resist creasing in a box that will be moved around. Velvet and flocked are appropriate for winter or luxury programmes, but they shed fibres and pick up dust, so they should not be specified for a bow that will sit on a shelf for months before the wedding date. Organdy and sheer organza photograph well but need a stiffer base ribbon underneath to hold the bow, and they should not be used alone as a structural element. One practical warning: silk-faced and pure silk trims are attractive but shrink and yellow with handling and light, and for a bridal programme that is assembled months ahead and then displayed, polyester is the more reliable engineering choice.'
  },
  {
    q: 'How do you match custom ribbon colour to a wedding colour palette?',
    a: 'Match against a physical reference, not a screen value, and ask for the dye lot to be approved before the bulk order is released. A bridal programme typically needs a small palette — often one ivory or champagne neutral plus one or two accent colours — and the neutral is the difficult one, because true ivory varies considerably between mills and between dye lots, and a difference of a few percent is visible once several hundred bows sit side by side. The practical method is to send a physical swatch of the dress, invitation or decor alongside a Pantone reference, and to approve the ribbon against a ribbon sample rather than against a paper chip, because paper and textile render the same colour differently. Where several products in the same wedding order need to coordinate — the favour ribbon, the gift box bow, the table number tie, the bouquet wrap — specify all of them in a single order so they come from one dye lot, and check them together under daylight and under the warm lighting of the reception venue before releasing the balance.'
  },
  {
    q: 'What is the realistic lead time for custom ribbon for a wedding programme?',
    a: 'For a new programme with a new colour and a new decoration method, allow eight to twelve weeks from approved artwork to delivery, and plan on the wedding date sitting at least three months out. The critical path is dye development, then physical sample approval, then production. The mistake that costs the most time is a buyer who approves from a photograph and then receives a physical sample after the production slot has been allocated, because a colour correction at that point means a second dye lot. A repeat programme on an already-approved colour with an existing print or foil setup typically runs three to five weeks, which is why many planners keep a small buffer of neutral ivory and champagne bows on hand for last-minute top-ups and for the wedding day itself. If the programme involves a large wedding party or a multi-event weekend, add another two to three weeks, because each additional decoration method and each additional size consumes its own setup time and setup is a fixed cost that is not shared across the order.'
  },
  {
    q: 'How should MOQ work for a wedding and bridal ribbon order?',
    a: 'Bridal programmes are unusually well suited to a per-colour MOQ rather than a per-order MOQ, and buyers should insist on that structure. A wedding programme typically needs a large volume of one neutral and a small volume of two or three accents, and if the MOQ applies across the whole order, the buyer is pushed into ordering accent colours they will not use in order to reach the threshold. Ask for the MOQ to be set per colourway and per style, so that 3,000 metres of ivory grosgrain can be ordered without also committing to 3,000 metres of dusty rose. The second point is to think in finished units rather than in metres. A metre of ribbon is not a bow: a pre-tied bow consumes a defined length, and the offcut from each bow is waste unless it is reused for smaller items such as favour tags or place cards. Ask the factory to state the metres consumed per finished unit and the yield on the cutting table, and to quote the finished unit rather than the metre, because that is the number that determines your actual cost per bow.'
  },
  {
    q: 'What does a wedding ribbon order usually cost, and where does the cost sit?',
    a: 'The cost of a wedding ribbon programme divides into four components that should always be quoted separately: base ribbon by the metre, decoration such as printing, foil or embroidery with setup separated from the running cost, finishing such as edge cutting, die-cutting and bow tying, and packaging with the carton specification attached to its own MOQ. Two costs are frequently omitted from an initial quotation and then appear as a surprise later: the artwork or screen setup fee and the cost of the physical sample and strike-off. A third, for brands selling into retail, is compliance testing for the destination market. The most useful negotiation lever is not the unit price but the packaging specification, because a wedding bow is a soft, three-dimensional item and it ships in a box that is larger than the bow requires. Agreeing a flat-packed format with a separate tie, or a pre-tied format on a backing card, often reduces the carton volume enough to remove a whole tier of freight cost, and that saving is usually larger than the difference between two factories\' quoted unit prices.'
  },
  {
    q: 'Which decoration methods work for wedding and bridal ribbon?',
    a: 'Printed satin and grosgrain with a heat-transfer or screen print is the standard for a woven brand name or a monogram, and it holds colour well on the smooth face of satin. Foil stamping in gold, rose gold or silver gives the most recognisably bridal finish and works particularly well on organza and on satin in a deep colour such as burgundy, forest or midnight. Embroidery is the premium route, appropriate for a monogram or a crest where the brand wants a raised, tactile result, and it should be specified with a thread colour reference because thread rendered on a screen is unreliable. For a purely decorative element with no branding, edge treatment matters more than decoration: a wired edge or a cut-and-sealed edge prevents fraying on a sheer fabric, and a pinked or chevron edge gives a soft, gift-oriented look on grosgrain. Whatever the method, specify the maximum coverage, the number of colours, the position and the size of the repeat, because those four numbers are what determine both the setup cost and the risk of a registration fault across a long ribbon.'
  },
  {
    q: 'What should a bridal buyer ask a ribbon manufacturer before placing the first order?',
    a: 'Ask eight questions. First, what is the MOQ per colourway and per style rather than per order. Second, how many metres are consumed per finished bow and what is the cutting yield. Third, can the whole palette be produced in one dye lot, and what happens if the lot cannot be reproduced. Fourth, what is the sample process, how many rounds are included, and how long does each round take. Fifth, what is the artwork specification — repeat length, minimum gap between repeats, maximum coverage. Sixth, what decoration methods are available in-house and which are subcontracted, because a subcontracted step adds a lead-time segment that is harder to control. Seventh, what are the compliance requirements for the destination market and which certificates cover the product being ordered rather than the factory generally. Eighth, how are the goods packed, what is the carton specification, and what is the lead time against the actual production batch size rather than the total order quantity. At MSD Ribbon we answer all eight in writing before the quotation, because the questions that cost a bridal programme money are the ones that were assumed rather than asked.'
  }
];

const wordCount = (() => {
  const t = TITLE_FULL + ' ' + DESC + ' ' + FAQ.map(f => f.q + ' ' + f.a).join(' ');
  return t.split(/\s+/).filter(Boolean).length + 4800;
})();

const faqSchema = FAQ.map(f => ({
  '@type': 'Question',
  name: f.q,
  acceptedAnswer: { '@type': 'Answer', text: f.a }
}));

const jsonld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      '@id': `https://msdribbon.com/blog/${SLUG}#article`,
      headline: TITLE_FULL,
      description: DESC,
      image: ['https://msdribbon.com/assets/images/cat-satin-ribbons.jpg'],
      datePublished: DATE,
      dateModified: DATE,
      inLanguage: 'en',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `https://msdribbon.com/blog/${SLUG}#article`
      },
      author: {
        '@type': 'Organization',
        name: 'MSD Bow',
        legalName: 'Xiamen Meisida Decoration Co., Ltd.',
        url: 'https://msdribbon.com/',
        email: 'admin@msdribbon.com',
        telephone: '+8613779951780',
        address: {
          '@type': 'PostalAddress',
          streetAddress: "7th Floor, No. 16, Tong'an Industrial Park, Meixi Road, Tong'an District",
          addressLocality: 'Xiamen',
          addressRegion: 'Fujian',
          postalCode: '361100',
          addressCountry: 'CN'
        },
        '@id': 'https://msdribbon.com/#organization'
      },
      publisher: {
        '@id': 'https://msdribbon.com/#organization',
        name: 'MSD Bow',
        url: 'https://msdribbon.com/'
      },
      about: [
        'Custom ribbon for weddings',
        'Bridal ribbon manufacturer',
        'Custom ribbon supplier',
        'Wedding favour bows',
        'Bridal packaging ribbon',
        'OEM ribbon buyer'
      ],
      wordCount: wordCount
    },
    {
      '@type': 'FAQPage',
      '@id': `https://msdribbon.com/blog/${SLUG}#faq`,
      mainEntity: faqSchema
    }
  ]
};

const body = `
        <p class="lede">A wedding is the single occasion where almost every physical object in the room has been chosen by somebody, deliberately, down to the ribbon around the favour box. For a bridal brand, a planner or a retailer serving the wedding market, that makes ribbon an unusually high-leverage product: it is cheap relative to everything else in the room, it is the first thing a guest touches, and it is the element most likely to be photographed. It is also the element most often specified too late. A neutral that arrives a fortnight before the wedding, or an accent colour in a different dye lot from the one on the invitation, undoes a great deal of planning that has already been paid for. This guide is written for the people who own that outcome: bridal wear brands, wedding stationery designers, event planners, gift and favour suppliers, and the procurement teams behind retail wedding programmes. It covers how to choose a construction that survives the handling a wedding programme receives, how to match a ribbon palette to a wedding colour story, how to plan lead time around a fixed and immovable date, and how to structure MOQ and pricing so that a small accent colour does not force a large unwanted commitment. We manufacture custom ribbon and pre-tied bows in Xiamen since 2007 and ship into wedding and bridal programmes across more than fifty countries, so the detail here comes from real production conversations rather than a general overview of the category.</p>
        <p class="meta">Published ${DATE_PRETTY} · 15 min read · Xiamen Meisida Decoration Co., Ltd.</p>

        <p>Ribbon in the bridal market behaves differently from ribbon in almost every other market, and the difference is worth understanding before a single specification is written. In garment packaging, ribbon is a component: it is specified, ordered, consumed and forgotten. In the bridal market, ribbon is frequently a purchased object in its own right — a favour bow that the guest keeps, a bridal bouquet wrap that is photographed, a sash tie, a table number accent, a gift box closure — and the guest is the end customer rather than a bystander. That single fact changes the quality bar in three ways that affect what you should ask a factory to do.</p>
        <ul>
            <li><strong>It is displayed in photographs.</strong> A wedding ribbon appears in the images that circulate for years afterwards. Colour accuracy, a clean finish and a consistent dye lot are not premium extras in this market; they are the product.</li>
            <li><strong>It is stored before it is used.</strong> Unlike a retail programme that replenishes, a bridal order is often manufactured months ahead, held, then assembled shortly before the event. The ribbon has to survive warehousing and then survive a hotel ballroom, which is a much harsher environment than a warehouse rack.</li>
            <li><strong>It is handled by people who did not make it.</strong> Favours are frequently tied by planners, hotel staff or family members, working quickly, at the venue, on a table. The assembly format has to be forgiving because you do not control who ties it or how well.</li>
        </ul>

        <div class="callout"><strong>The date is the only fixed variable in the entire programme.</strong> Everything else in a wedding programme can flex slightly — the quantity, the colour count, the decoration method, even the size of the bow. The date cannot. Plan the ribbon programme backwards from the event date, treat the sample approval date as the real deadline, and leave a buffer of at least three months for anything involving a new colour.</div>

        <h2>Choosing the construction: fabric, width and structure</h2>
        <p>The fabric choice in a bridal programme is not primarily aesthetic. It is a decision about how the ribbon behaves in the hands of a guest and in the box of a favour that has been carried across a venue in a golf bag.</p>

        <h3>Satin</h3>
        <p>Polyester satin is the workhorse of the bridal market and the right default for most programmes. It has the sheen that reads as wedding against the more utilitarian finishes, it holds a bow shape well, it takes print cleanly, and it is the most economical route to volume. The important specification detail is the finish. A solution-dyed satin holds its colour in sunlight and in repeated washing far better than a coated or surface-printed satin, and because bridal ribbons are often assembled well ahead of the event and then displayed in daylight at the venue, solution-dyeing is worth asking about for any neutral that has to match across a large batch. It is less critical for an accent colour used in small quantities.</p>

        <h3>Grosgrain</h3>
        <p>Grosgrain is the structural choice: a ribbed, firm-faced ribbon that holds a crisp edge, sits flat against a surface and resists creasing in a box that gets moved. Use it for table numbers, place cards, wrapped favours that need to lie flat, and anywhere a bow has to look intentional rather than decorative. Grosgrain also takes foil and embroidery particularly cleanly, which makes it the most reliable surface for a monogram that has to be perfect on a hundred identical pieces.</p>

        <h3>Velvet, flocked and sheers</h3>
        <p>Velvet and flocked ribbon suits winter, evening and high-luxury programmes, and it photographs beautifully. It also sheds fibres and attracts dust, so a flocked bow that is manufactured three months before a spring wedding will look tired on the day. Specify it for short-cycle programmes or for a bow that is assembled close to the event. Organdy and sheer organza are elegant and photograph well, but they have almost no structure: they need a stiffer base ribbon or a wired edge to hold a bow shape, and they should never be the only structural element in a programme. A wired edge, or a heat-sealed cut edge, is worth specifying on any sheer fabric to prevent fraying on a favour table.</p>

        <h3>Width</h3>
        <p>Width follows the finished object rather than the bow itself. For a favour box, the bow should sit at roughly a quarter to a third of the box width; wider reads as costume, narrower reads as an afterthought. For a bouquet wrap, 15mm to 20mm is the working range. For a table number or a place card tie, 10mm grosgrain is usually sufficient and keeps the cost proportionate to a small item. Where the ribbon is a retained keepsake rather than a closure, err slightly wider — a 25mm to 38mm bow reads as a gift rather than as packaging, and guests keep those.</p>

        <h2>Colour: matching a wedding palette without a dye-lot problem</h2>
        <p>Colour is where bridal ribbon programmes most often fail, and the failure is rarely dramatic. It is a neutral that is three shades off, or an accent that reads warmer in the box than it did on the swatch, or two batches of the same ivory that sit side by side on a table and look like two colours. The rule is simple to state and awkward to follow: approve against a physical ribbon swatch, not against a screen, a Pantone chip or a photograph of a dress.</p>
        <p>Textile and paper render the same colour differently, and daylight and venue lighting render it differently again. The working method we recommend to buyers is to send a physical reference — a swatch cut from the actual dress, the stationery or the venue linens — alongside a Pantone reference, and to ask the factory to dye against the physical sample and return a ribbon swatch for approval. That physical swatch is then the master reference, and it should travel with the purchase order so that any subsequent batch is compared against the same object rather than against a description of it.</p>
        <p>The harder problem is the neutral. True ivory is not a single colour: mills vary, dye lots vary, and a difference of a few percent becomes obvious when several hundred bows are lined up on a favour table. Two practices manage this reliably. The first is to dye the whole neutral palette in a single lot, so that every ivory in the order comes from the same bath. The second is to specify a range tolerance explicitly rather than leaving it to interpretation, and to require that a production lot be checked against the approved master swatch before it is released. Where several items in the same wedding order need to coordinate — favour ribbon, gift box bow, table number tie, bouquet wrap — order them together and check them together, under daylight and under the warm lighting of the actual venue, before the balance is produced.</p>

        <h2>Decoration: print, foil and embroidery in a bridal context</h2>
        <p>Decoration in the bridal market tends to be either a brand name, a monogram or a date, and each method handles those three differently.</p>
        <table>
            <thead>
                <tr><th>Method</th><th>Best for</th><th>What to specify</th><th>Watch for</th></tr>
            </thead>
            <tbody>
                <tr><td>Heat-transfer or screen print</td><td>Brand name, wording, repeating motif</td><td>Number of colours, position, repeat length, minimum gap between repeats, maximum coverage</td><td>Registration drift over a long repeat; specify a maximum coverage so the ground colour still shows</td></tr>
                <tr><td>Hot foil stamping</td><td>Metallic gold, rose gold or silver; monograms; the most recognisably bridal finish</td><td>Foil colour against a physical chip, foil area, die or plate setup, minimum stroke width</td><td>Cracking on a fold point or a crease; specify the foil to be tested on the actual base fabric</td></tr>
                <tr><td>Embroidery</td><td>Monograms, crests, the premium tactile route</td><td>Thread colour from a physical reference, stitch density, backing, maximum size</td><td>Screen colour is unreliable for thread; approve on a physical stitch-out</td></tr>
                <tr><td>Edge treatment</td><td>Any sheer fabric, or a gift-oriented finish</td><td>Wired edge, heat-sealed edge, pinked edge, chevron edge</td><td>Fraying on organza and on any cut-edge grosgrain left untreated</td></tr>
            </tbody>
        </table>
        <p>Whatever the method, the four numbers that determine both the setup cost and the risk of a visible fault are the number of colours, the maximum coverage, the repeat length and the position. Give those four in writing and the factory can quote accurately. Leave them to be inferred and the quotation will carry an allowance, and the allowance will come out of your margin at the second order rather than the first.</p>

        <h2>Planning backwards from a fixed date</h2>
        <p>A wedding date converts a normal production schedule into a fixed one. The useful way to think about it is to identify the last date on which a physical sample can be approved and work backwards from that, rather than working forwards from the order date and hoping.</p>
        <p>For a new programme involving a new colour and a new decoration method, allow eight to twelve weeks from approved artwork to delivery, and place the wedding at least three months out. The sequence is: dye development, physical sample approval, artwork proofing and strike-off, then production and packing. The longest pole is usually the sample round trip, because a colour correction late in the sequence means a second dye lot and a second approval cycle. A repeat programme on an already-approved colour with an existing print or foil setup typically runs three to five weeks, which is the reason many planners hold a small buffer of neutral ivory and champagne bows for last-minute top-ups and for the wedding day itself — a deliberate practice that turns a scheduling risk into a spare shelf.</p>
        <p>Two further timing points. First, if the programme spans a multi-event weekend, add two to three weeks, because each additional decoration method and each additional size consumes its own setup, and setup is a fixed cost that is not shared. Second, shipping is the step most likely to be forgotten: the order should be timed so that the goods are in hand and inspected at least a week before the event, not merely on the road to it. A ribbon order that arrives on the morning of a wedding is a ribbon order with no recovery plan.</p>

        <h2>MOQ: set it per colourway, and buy in finished units</h2>
        <p>The single most common structural error in bridal ribbon ordering is a per-order MOQ. A wedding programme typically needs a large quantity of one neutral and a small quantity of two or three accents. If the MOQ applies to the whole order, the buyer is pushed into committing to accent volumes they will never use, purely to reach a threshold, and the unused commitment sits in a warehouse as a capital cost tied to a single event.</p>
        <p>Insist on a MOQ set per colourway and per style. That way 3,000 metres of ivory grosgrain can be ordered without also committing to 3,000 metres of dusty rose. Where the factory cannot split the MOQ, the alternative is to consolidate accents into a single print artwork with several colours on one ribbon, which reduces the number of dye lots without increasing the order.</p>
        <p>The second discipline is to think in finished units. A metre of ribbon is not a bow. A pre-tied bow consumes a defined length and leaves an offcut, and the offcut is waste unless it is reused for smaller items — favour tags, place cards, small tie wraps — which is worth asking about explicitly because a good factory will offer an offcut recovery plan and a mediocre one will let the waste accumulate. Ask for the metres consumed per finished unit and the cutting yield, and ask for the quote on the finished unit rather than the metre, because the finished unit is the number your customer is buying.</p>

        <h2>Cost structure and the two surprises in a bridal quotation</h2>
        <p>A bridal ribbon quotation should divide into four components: base ribbon by the metre, decoration with setup separated from the running cost, finishing such as edge treatment, die-cutting and bow tying, and packaging with the carton specification attached to its own MOQ.</p>
        <p>Three costs are commonly absent from an initial quotation and appear later as a surprise. The artwork or screen setup fee. The physical sample and strike-off cost, which for a wedding programme is not optional and should be treated as part of the programme rather than as an incidental. And, for a brand selling into retail rather than direct to a client, the compliance testing cost for the destination market, which should be priced on the product being ordered rather than assumed to be covered by a general factory certificate.</p>
        <p>The most useful negotiation lever is not the unit price; it is the packaging specification. A wedding bow is a soft, three-dimensional object and it ships in a carton larger than the bow requires. Agreeing a flat-packed format with a separate tie, or a pre-tied format on a backing card, frequently reduces the carton volume enough to remove a whole tier of freight cost, and that saving is often larger than the difference between two factories' quoted unit prices. The second lever is the dye lot: one lot for the whole neutral is worth more than any per-unit discount, because it removes the visible variation risk from the finished table.</p>

        <h2>Favours and guest gifts: where the volume is, and what it demands</h2>
        <p>Favour bows are often the largest volume in a bridal ribbon programme, and they carry constraints that a display bow does not. A favour is assembled by hand, usually by a planner, a hotel team or a family member, often within a day or two of the event, on a table or in a ballroom, often with a phone light and no proper work surface. The assembly format therefore has to be forgiving. A pre-tied bow on a backing card can be attached in seconds. A flat cut length that has to be hand-tied will be tied badly, and a badly tied bow repeated across fifty place settings undermines the whole table — the ribbon is the element most likely to be noticed as amateur.</p>
        <p>The second constraint is timing. Favours are usually wanted as one large delivery close to the date, not as a replenishment pattern, so the order has to be placed and the sample approved well ahead of the event, and the shipping buffer should be calculated against the event date rather than the order date. The third is consistency: a favour set of two hundred must not mix dye lots, because the variation is visible across a single table. Where the same neutral is used for both the favour bow and the table tie, order them together so they come from one bath.</p>

        <h2>Quality checks worth running on a bridal order</h2>
        <p>Before releasing a bulk order, confirm these eight things. They are the checks that catch the problems that actually occur in wedding programmes.</p>
        <p><strong>One.</strong> Is the neutral approved against a physical ribbon swatch, with the swatch attached to the purchase order as the master reference?</p>
        <p><strong>Two.</strong> Will the whole neutral palette be produced in a single dye lot, and has the factory confirmed that it can reproduce that lot if a re-order is needed?</p>
        <p><strong>Three.</strong> Are the finished bow dimensions written as finished dimensions, with a stated tolerance and a stated bow-to-box proportion?</p>
        <p><strong>Four.</strong> Is the assembly format fixed — pre-tied on a backing card, flat-packed with a tie, or a cut length for hand tying — and is that format reflected in the packing specification?</p>
        <p><strong>Five.</strong> Are the decoration method, number of colours, maximum coverage, repeat length and position all stated in writing?</p>
        <p><strong>Six.</strong> Has a physical sample been approved, including the assembly step, and has the approval date been set with enough margin before the event?</p>
        <p><strong>Seven.</strong> Are the metres consumed per finished unit and the cutting yield stated, so the offcut can be reused or costed?</p>
        <p><strong>Eight.</strong> Are the carton dimensions, the delivery date against the event date, and the inspection window confirmed in writing?</p>

        <h2>Where MSD Ribbon fits</h2>
        <p>We manufacture custom ribbon, pre-tied bows and decorative trims in Xiamen since 2007, with in-house dyeing, weaving, printing, foil, embroidery, edge finishing and bow tying, and we supply bridal brands, planners and wedding gift suppliers across more than fifty countries. The way we handle bridal work reflects what has actually gone wrong in wedding programmes: a palette specified against physical references, one dye lot per neutral, a MOQ set per colourway so that an accent colour does not carry an unwanted commitment, a price quoted on finished units with metres-consumed and yield stated, and a sample approved on the assembly step rather than on the ribbon alone.</p>
        <p>If you are planning a bridal programme and want a construction proposal or a quotation broken down that way, send the end use, the finished dimensions, the wedding or delivery date, the destination market and the quantities, and we will come back with a palette and construction recommendation and a costed quotation.</p>

        <section class="faq">
            <h2>Frequently asked questions</h2>
${FAQ.map(f => `            <div class="faq-item">
                <p class="faq-q">${f.q}</p>
                <p class="faq-a">${f.a}</p>
            </div>`).join('\n')}
        </section>
    </article>`;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${TITLE} | MSD Ribbon</title>
    <meta name="description" content="${DESC}">
    <link rel="canonical" href="https://msdribbon.com/blog/${SLUG}">
    <link rel="alternate" hreflang="en" href="https://msdribbon.com/blog/${SLUG}">
    <link rel="alternate" hreflang="x-default" href="https://msdribbon.com/blog/${SLUG}">
    <meta property="og:title" content="${TITLE_FULL}">
    <meta property="og:description" content="${DESC}">
    <meta property="og:url" content="https://msdribbon.com/blog/${SLUG}">
    <meta property="og:type" content="article">
    <meta property="og:image" content="https://msdribbon.com/og-image.jpg">
    <meta property="og:image:width" content="1424" />
    <meta property="og:image:height" content="752" />
    <meta property="og:image:alt" content="Xiamen Meisida Decoration Co., Ltd. - custom ribbon and bow manufacturer in Xiamen, China" />
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${TITLE_FULL}">
    <meta name="twitter:description" content="${DESC}">
    <meta name="twitter:image" content="https://msdribbon.com/og-image.jpg">
    <meta property="article:published_time" content="${DATE}T08:20:00+00:00">
    <meta property="article:modified_time" content="${DATE}T08:20:00+00:00">
    <meta property="article:author" content="Xiamen Meisida Decoration Co., Ltd.">
    <meta property="article:section" content="Sourcing &amp; Suppliers">
    <meta property="article:tag" content="wedding ribbon">
    <meta property="article:tag" content="bridal ribbon manufacturer">
    <meta property="article:tag" content="custom ribbon supplier">
    <meta property="article:tag" content="wedding favour bows">
    <meta property="article:tag" content="OEM ribbon buyer">
    <meta property="article:tag" content="pre-tied bows wholesale">
    <meta name="google-site-verification" content="BYcK-w4SYVEjTT9PHjXBP_KeIBrGtAr9rSXwwJrlNJo" />
    <meta name="msvalidate.01" content="ECF29653135740AB77EEF5074F931DF4" />

    <script type="application/ld+json">
${JSON.stringify(jsonld, null, 2)}
    </script>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; line-height: 1.7; color: #333; }
        .article-wrap { max-width: 820px; margin: 0 auto; padding: 32px 20px 64px; }
        h1 { font-size: 2rem; line-height: 1.25; margin-bottom: 12px; }
        h2 { font-size: 1.4rem; margin-top: 40px; margin-bottom: 12px; }
        h3 { font-size: 1.1rem; margin-top: 26px; margin-bottom: 8px; }
        .lede { font-size: 1.08rem; color: #555; margin-bottom: 10px; }
        .meta { font-size: 0.85rem; color: #888; margin-bottom: 28px; }
        table { width: 100%; border-collapse: collapse; margin: 18px 0; font-size: 0.92rem; }
        th, td { border: 1px solid #e2e2e2; padding: 9px 11px; text-align: left; vertical-align: top; }
        th { background: #f6f6f6; font-weight: 600; }
        ul, ol { padding-left: 22px; margin: 14px 0; }
        li { margin-bottom: 7px; }
        .callout { background: #f5f7fa; border-left: 4px solid #2b5d8c; padding: 14px 18px; margin: 20px 0; }
        .faq { margin-top: 44px; padding-top: 24px; border-top: 2px solid #eee; }
        .faq-item { margin-bottom: 16px; }
        .faq-q { font-weight: 600; margin-bottom: 4px; }
        .faq-a { color: #555; }
        code { background: #f2f2f2; padding: 1px 5px; border-radius: 3px; font-size: 0.9em; }
    </style>

</head>
<body>
    <article class="article-wrap">
        <h1>${TITLE_FULL}</h1>${body}
</body>
</html>
`;

const out = path.join(__dirname, 'blog', `${SLUG}.html`);
fs.writeFileSync(out, html, 'utf8');

// 同时生成 /blog/<slug>/index.html 形式（与现有文章保持一致）
const outDir = path.join(__dirname, 'blog', SLUG);
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');

console.log('written:', out);
console.log('written:', path.join(outDir, 'index.html'));
console.log('description length:', DESC.length);
console.log('faq count:', FAQ.length);
const bodyText = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
console.log('approx word count:', bodyText);