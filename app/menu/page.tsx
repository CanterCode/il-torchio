"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";


function SectionDivider({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-10 mt-16 first:mt-0">
      <div className="w-full h-px mb-6" style={{ backgroundColor: "var(--border)" }} />
      <p className="section-label mb-1">{subtitle}</p>
      <h2
        className="text-3xl md:text-4xl italic"
        style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
      >
        {title}
      </h2>
    </div>
  );
}

function MenuItem({
  name,
  price,
  description,
  note,
}: {
  name: string;
  price: string;
  description: string;
  note?: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-20px" }}
      className="py-6 border-b"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="flex items-start justify-between gap-4 mb-2">
        <h3
          className="text-xl"
          style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
        >
          {name}
          {note && (
            <span className="text-sm ml-2 italic" style={{ color: "var(--cream-muted)" }}>
              {note}
            </span>
          )}
        </h3>
        <span
          className="text-base whitespace-nowrap font-medium"
          style={{ color: "var(--gold)", fontFamily: "var(--font-inter)" }}
        >
          {price}
        </span>
      </div>
      <p className="text-sm leading-relaxed" style={{ color: "var(--cream-muted)" }}>
        {description}
      </p>
    </motion.div>
  );
}

function WineTable({
  wines,
  byGlass,
}: {
  wines: { producer: string; region: string; vintage: string; glass?: string; bottle: string }[];
  byGlass: boolean;
}) {
  return (
    <div className="overflow-x-auto mb-8">
      <table className="w-full text-sm min-w-[500px]">
        <thead>
          <tr style={{ borderBottom: "1px solid var(--border)" }}>
            <th className="text-left py-3 pr-4" style={{ color: "var(--gold)", fontFamily: "var(--font-inter)", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>
              Producer &amp; Wine
            </th>
            <th className="text-left py-3 pr-4" style={{ color: "var(--gold)", fontFamily: "var(--font-inter)", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>
              Region
            </th>
            <th className="text-left py-3 pr-4" style={{ color: "var(--gold)", fontFamily: "var(--font-inter)", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>
              Vintage
            </th>
            {byGlass && (
              <th className="text-right py-3 pr-4" style={{ color: "var(--gold)", fontFamily: "var(--font-inter)", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>
                Glass
              </th>
            )}
            <th className="text-right py-3" style={{ color: "var(--gold)", fontFamily: "var(--font-inter)", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>
              Bottle
            </th>
          </tr>
        </thead>
        <tbody>
          {wines.map((wine, i) => (
            <tr
              key={i}
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              <td className="py-4 pr-4" style={{ color: "var(--cream)", fontFamily: "var(--font-playfair)" }}>
                {wine.producer}
              </td>
              <td className="py-4 pr-4" style={{ color: "var(--cream-muted)" }}>
                {wine.region}
              </td>
              <td className="py-4 pr-4" style={{ color: "var(--cream-muted)" }}>
                {wine.vintage}
              </td>
              {byGlass && (
                <td className="py-4 pr-4 text-right" style={{ color: "var(--cream)" }}>
                  {wine.glass}
                </td>
              )}
              <td className="py-4 text-right" style={{ color: "var(--cream)" }}>
                {wine.bottle}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function MenuPage() {
  const foodRef = useRef<HTMLDivElement>(null);
  const cocktailsRef = useRef<HTMLDivElement>(null);
  const wineRef = useRef<HTMLDivElement>(null);

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      const y = ref.current.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Hero */}
      <section
        className="pt-40 pb-16 px-6 text-center"
        style={{ backgroundColor: "var(--surface)" }}
      >
        <p className="section-label mb-4">Il Torchio</p>
        <h1
          className="text-5xl md:text-6xl italic"
          style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
        >
          Our Menu
        </h1>
        <div className="w-16 h-px mx-auto mt-6" style={{ backgroundColor: "var(--gold)" }} />
      </section>

      {/* Sticky tabs */}
      <div
        className="sticky top-[80px] z-30 overflow-x-auto"
        style={{ backgroundColor: "rgba(17,17,17,0.97)", borderBottom: "1px solid var(--border)", backdropFilter: "blur(12px)" }}
      >
        <div className="flex min-w-max mx-auto px-6">
          {[
            { label: "Food", ref: foodRef },
            { label: "Cocktails", ref: cocktailsRef },
            { label: "Wine", ref: wineRef },
          ].map(({ label, ref }) => (
            <button
              key={label}
              onClick={() => scrollTo(ref)}
              className="px-8 py-5 text-xs tracking-widest uppercase transition-colors"
              style={{ fontFamily: "var(--font-inter)", color: "var(--cream-muted)" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--gold)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--cream-muted)")}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* FOOD */}
        <div ref={foodRef}>
          {/* Sourcing note */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-14 p-6 border-l-2"
            style={{ borderColor: "var(--gold)", backgroundColor: "var(--surface)" }}
          >
            <p className="text-sm italic leading-relaxed" style={{ color: "var(--cream-muted)" }}>
              All pasta is made fresh daily using 00 flour imported from Mulino Marino, Piemonte, Italy. Produce is sourced from local Texas farms and DFW farmers markets. Beef from 44 Farms (Cameron, TX). Heritage pork from Yonder Way Farm (Brenham, TX). We make everything — from the bread to the cannoli shells — in-house.
            </p>
          </motion.div>

          <SectionDivider title="Antipasti Caldi" subtitle="Hot Appetizers" />
          <MenuItem name="Polpette al Sugo" price="$18" description="House-made veal & Heritage pork meatballs, San Marzano pomodoro, Grana Padano, fresh basil, grilled sourdough" />
          <MenuItem name="Calamari Fritti" price="$17" description="Crispy fried Gulf squid, lemon aioli, Calabrian chili oil, pickled pepperoncini" />
          <MenuItem name="Cozze al Vino Bianco" price="$19" description="Prince Edward Island mussels, white wine, shallot, garlic, Calabrian chili, fennel frond, grilled sourdough" />
          <MenuItem name="Arancini di Riso" price="$16" description="Saffron risotto fritters, 48-hour braised beef short rib, fontina, San Marzano dipping sauce" />
          <MenuItem name="Costine di Maiale" price="$22" description="Slow-braised Yonder Way Heritage Farm pork ribs, salsa verde gremolata, pickled cherry peppers" />

          <SectionDivider title="Antipasti Freddi" subtitle="Cold Appetizers" />
          <MenuItem name="Carpaccio di Manzo" price="$21" description="Thinly sliced 44 Farms grass-fed beef tenderloin, baby arugula, shaved Parmigiano Reggiano, capers, lemon oil" />
          <MenuItem name="Burrata e Pomodoro" price="$19" description="Imported Pugliese burrata, heirloom tomatoes, cold-pressed Sicilian olive oil, aged balsamic, fresh basil, fleur de sel" />
          <MenuItem name="Crudo di Tonno" price="$23" description="Sashimi-grade bluefin tuna, ponzu, micro cucumber, avocado, radish, finishing salt" />
          <MenuItem name="Insalata di Polpo" price="$24" description="Grilled Spanish octopus, fingerling potatoes, Castelvetrano olives, celery, lemon-herb vinaigrette" />
          <MenuItem name="Tagliere di Salumi" price="$28" description="Chef's selection of imported and house-cured salumi, artisan Italian and Texas cheeses, local honeycomb, fig mostarda, grilled crostini" />

          <SectionDivider title="Insalate" subtitle="Salads" />
          <MenuItem name="Cesare" price="$16" description="Romaine hearts, house Caesar dressing, White Sonora wheat croutons, white anchovies, Parmigiano Reggiano" />
          <MenuItem name="Rucola e Pere" price="$17" description="Baby arugula, poached Bosc pear, candied walnuts, Gorgonzola Dolce, Champagne vinaigrette" />
          <MenuItem name="Tricolore" price="$15" description="Radicchio, Belgian endive, arugula, shaved fennel, blood orange supremes, Parmigiano, lemon-herb dressing" />
          <MenuItem name="Caprese di Stagione" price="$18" description="Seasonal heirloom tomatoes, buffalo mozzarella, fresh basil, cold-pressed Sicilian olive oil, fleur de sel" />

          <SectionDivider title="Paste" subtitle="Pastas" />
          <div className="mb-4">
            <p className="text-sm italic" style={{ color: "var(--cream-muted)" }}>
              All pasta made fresh daily with 00 flour imported from Mulino Marino, Piemonte.
            </p>
          </div>
          <MenuItem name="Tagliatelle al Ragù" price="$28" description="Hand-rolled tagliatelle, 48-hour Bolognese of grass-fed 44 Farms beef and Yonder Way pork, Parmigiano Reggiano" />
          <MenuItem name="Cacio e Pepe" price="$24" description="Tonnarelli, Pecorino Romano DOP, Parmigiano Reggiano, coarsely cracked black pepper" />
          <MenuItem name="Rigatoni all'Amatriciana" price="$26" description="Rigatoni, house-cured guanciale, San Marzano tomato, Pecorino Romano, Calabrian chili" />
          <MenuItem name="Gnocchi di Patate" price="$27" description="House-made potato gnocchi, slow-braised short rib sugo, gremolata, whipped ricotta" />
          <MenuItem name="Pappardelle ai Funghi" price="$29" description="Pappardelle, wild mushroom ragù (porcini, shiitake, hen-of-the-woods), black truffle, Parmigiano" />
          <MenuItem name="Linguine alle Vongole" price="$32" description="Linguine, Littleneck clams, white wine, garlic, bottarga, fresh Italian parsley" />
          <MenuItem name="Tortelloni di Ricotta" price="$26" description="Hand-folded tortelloni, house-made ricotta & lemon, brown butter, sage, toasted walnuts" />
          <MenuItem name="Risotto al Tartufo" price="$38" note="(seasonal)" description="Carnaroli rice, black truffle, aged Parmigiano Reggiano, chive" />

          <SectionDivider title="Pesce" subtitle="Fish & Seafood" />
          <MenuItem name="Branzino al Forno" price="$44" description="Whole roasted Mediterranean sea bass, lemon, capers, Castelvetrano olives, fingerling potatoes, broccolini" />
          <MenuItem name="Salmone in Crosta" price="$38" description="Pan-seared Scottish salmon, pistachio crust, fennel purée, blood orange beurre blanc, watercress" />
          <MenuItem name="Capesante" price="$42" description="Diver scallops, cauliflower crema, crispy pancetta, golden raisin agrodolce, micro herbs" />
          <MenuItem name="Orata alla Pugliese" price="$40" description="Pan-roasted gilt-head bream, burst cherry tomatoes, Castelvetrano olives, white wine, garlic, fresh herbs" />
          <MenuItem name="Aragosta Gratinata" price="MP" description="Half cold-water lobster, herb breadcrumb gratin, drawn lemon butter, charred lemon, arugula" />

          <SectionDivider title="Carne" subtitle="Meat & Poultry" />
          <MenuItem name="Filetto di Manzo" price="$58" description="8oz 44 Farms grass-fed beef tenderloin, roasted bone marrow butter, crispy fingerling potatoes, seasonal vegetable, red wine jus" />
          <MenuItem name="Bistecca alla Fiorentina" price="$145 (for two)" description="28oz dry-aged T-bone, arugula, lemon, shaved Parmigiano, rosemary oil" note="— 24-hour advance notice requested" />
          <MenuItem name="Pollo al Mattone" price="$36" description="Half Joyce Farms free-range chicken, brick-pressed, lemon-herb pan sauce, roasted cipollini onions, charred seasonal vegetables" />
          <MenuItem name="Costata di Agnello" price="$52" description="Colorado rack of lamb, mint pistou, fregola sarda, roasted heirloom carrots, lamb jus" />
          <MenuItem name="Maiale in Porchetta" price="$38" description="Yonder Way Heritage pork belly, porchetta preparation, roasted apple mostarda, creamy polenta, braised greens" />
          <MenuItem name="Ossobuco alla Milanese" price="$54" note="(Thursday–Sunday only)" description="Veal shank, saffron risotto Milanese, classic gremolata" />

          <SectionDivider title="Dolci" subtitle="Desserts" />
          <MenuItem name="Tiramisù della Casa" price="$14" description="Classic tiramisù, house-made ladyfingers, Illy espresso, Marsala, mascarpone — made in-house daily" />
          <MenuItem name="Panna Cotta al Limone" price="$12" description="Meyer lemon panna cotta, macerated strawberries, candied pistachios, wildflower honey" />
          <MenuItem name="Tortino al Cioccolato" price="$15" description="Warm dark chocolate fondant, Tahitian vanilla gelato, hazelnut praline, fleur de sel" />
          <MenuItem name="Cannoli Siciliani" price="$13" description="House-rolled shells, sheep's milk ricotta, candied orange, dark chocolate, crushed pistachio" />
          <MenuItem name="Gelato e Sorbetto" price="$11" description="Three scoops of house-made gelato or sorbet — ask your server for today's selections" />
          <MenuItem name="Selezione di Formaggi" price="$22" description="Artisan Italian and local Texas cheeses, local honeycomb, seasonal fruit compote, walnut crostini" />

          {/* Allergen note */}
          <p className="text-xs mt-8 italic" style={{ color: "var(--cream-muted)" }}>
            Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness, especially if you have certain medical conditions. Please inform your server of any dietary restrictions or allergies.
          </p>
        </div>

        {/* COCKTAILS */}
        <div ref={cocktailsRef} className="mt-24">
          <div className="mb-10">
            <div className="w-full h-px mb-6" style={{ backgroundColor: "var(--border)" }} />
            <p className="section-label mb-1">The Bar</p>
            <h2
              className="text-3xl md:text-4xl italic mb-4"
              style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
            >
              Cocktails
            </h2>
            <p className="text-sm italic" style={{ color: "var(--cream-muted)" }}>
              All cocktails crafted in-house. We make our own syrups, bitters, and infusions.
            </p>
          </div>

          <MenuItem name="Il Torchio Negroni" price="$18" description="Campari, Carpano Antica Formula, Aviation American Gin, house blood orange bitters, torched orange" />
          <MenuItem name="Amalfi Spritz" price="$16" description="Limoncello, Aperol, Mionetto Prosecco, sparkling water, fresh basil, lemon wheel" />
          <MenuItem name="Truffle Old Fashioned" price="$20" description="Michter's Small Batch Bourbon, black truffle honey syrup, Angostura bitters, large format ice, orange peel" />
          <MenuItem name="La Dolce Vita" price="$17" description="Ketel One Vodka, fresh white peach purée, St-Germain elderflower, lemon juice, Prosecco float" />
          <MenuItem name="Sicilian Sour" price="$16" description="Averna Amaro, fresh lemon, local Texas honey syrup, egg white, Angostura float" />
          <MenuItem name="Grappa Smash" price="$18" description="Nonino Grappa, muddled blackberry & fresh thyme, lemon, wildflower honey, sparkling water" />
          <MenuItem name="Calabrese Mule" price="$15" description="Calabrian chili-infused Tequila Ocho Plata, Fever-Tree Ginger Beer, lime, house-pickled jalapeño, copper mug" />
          <MenuItem name="Barolo Sour" price="$19" description="Barolo Chinato, Sazerac Rye Whiskey, lemon, simple syrup, egg white, Barolo float" />
          <MenuItem name="Nocino Bianco" price="$17" description="Nocino walnut liqueur, Dolin Blanc vermouth, Hendrick's Gin, cucumber ribbon, grapefruit twist" />
          <MenuItem name="Analcolico" price="$12" description="House citrus cordial, Fever-Tree Elderflower tonic, sparkling water, fresh herbs, lemon — non-alcoholic" />
        </div>

        {/* WINE */}
        <div ref={wineRef} className="mt-24">
          <div className="mb-10">
            <div className="w-full h-px mb-6" style={{ backgroundColor: "var(--border)" }} />
            <p className="section-label mb-1">The Cellar</p>
            <h2
              className="text-3xl md:text-4xl italic mb-4"
              style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}
            >
              Wine
            </h2>
            <p className="text-sm italic" style={{ color: "var(--cream-muted)" }}>
              Our wine program celebrates the regions of Italy while honoring exceptional producers from around the world. Ask your server about our reserve selections and wine pairing options for the full tasting experience.
            </p>
          </div>

          <h3 className="text-2xl italic mb-4 mt-10" style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}>
            Bianchi — Whites
          </h3>
          <p className="section-label mb-4">By the Glass</p>
          <WineTable
            byGlass={true}
            wines={[
              { producer: "Santa Margherita Pinot Grigio", region: "Alto Adige DOC, Italy", vintage: "2023", glass: "$16", bottle: "$62" },
              { producer: "Argiolas 'Costamolino' Vermentino", region: "Sardinia IGT, Italy", vintage: "2023", glass: "$15", bottle: "$58" },
              { producer: "Pieropan Soave Classico", region: "Veneto DOC, Italy", vintage: "2022", glass: "$16", bottle: "$62" },
              { producer: "Sonoma-Cutrer Chardonnay", region: "Russian River Ranches, CA", vintage: "2022", glass: "$17", bottle: "$68" },
              { producer: "Duckhorn Sauvignon Blanc", region: "Napa Valley, CA", vintage: "2022", glass: "$18", bottle: "$72" },
            ]}
          />

          <p className="section-label mb-4 mt-8">Bottle Selection</p>
          <WineTable
            byGlass={false}
            wines={[
              { producer: "La Scolca 'Black Label' Gavi di Gavi DOCG", region: "Piedmont, Italy", vintage: "2022", bottle: "$85" },
              { producer: "Feudi di San Gregorio Greco di Tufo DOCG", region: "Campania, Italy", vintage: "2022", bottle: "$78" },
              { producer: "Mastroberardino Fiano di Avellino DOCG", region: "Campania, Italy", vintage: "2021", bottle: "$92" },
              { producer: "Domaine Laroche Chablis Premier Cru", region: "Burgundy, France", vintage: "2021", bottle: "$110" },
              { producer: "Louis Jadot Meursault", region: "Côte de Beaune, France", vintage: "2020", bottle: "$145" },
            ]}
          />

          <h3 className="text-2xl italic mb-4 mt-12" style={{ fontFamily: "var(--font-playfair)", color: "var(--cream)" }}>
            Rossi — Reds
          </h3>
          <p className="section-label mb-4">By the Glass</p>
          <WineTable
            byGlass={true}
            wines={[
              { producer: "Masciarelli Montepulciano d'Abruzzo", region: "Abruzzo DOC, Italy", vintage: "2021", glass: "$14", bottle: "$54" },
              { producer: "A to Z Wineworks Pinot Noir", region: "Willamette Valley, OR", vintage: "2022", glass: "$16", bottle: "$62" },
              { producer: "Antinori 'Pèppoli' Chianti Classico Riserva", region: "Tuscany DOCG, Italy", vintage: "2020", glass: "$18", bottle: "$72" },
              { producer: "Jordan Cabernet Sauvignon", region: "Alexander Valley, CA", vintage: "2019", glass: "$20", bottle: "$80" },
              { producer: "Duckhorn Merlot", region: "Napa Valley, CA", vintage: "2021", glass: "$22", bottle: "$88" },
            ]}
          />

          <p className="section-label mb-4 mt-8">Bottle Selection</p>
          <WineTable
            byGlass={false}
            wines={[
              { producer: "Matteo Correggia Nebbiolo", region: "Langhe DOC, Italy", vintage: "2021", bottle: "$95" },
              { producer: "Pax 'Alder Springs' Syrah", region: "Mendocino County, CA", vintage: "2021", bottle: "$110" },
              { producer: "Pio Cesare Barolo DOCG", region: "Piedmont, Italy", vintage: "2018", bottle: "$145" },
              { producer: "Caymus Cabernet Sauvignon", region: "Napa Valley, CA", vintage: "2021", bottle: "$160" },
              { producer: "Bruno Giacosa Barbaresco DOCG", region: "Piedmont, Italy", vintage: "2019", bottle: "$165" },
              { producer: "Catena Zapata 'Adrianna Vineyard' Malbec", region: "Mendoza, Argentina", vintage: "2020", bottle: "$175" },
              { producer: "Masi 'Costasera' Amarone della Valpolicella", region: "Veneto DOCG, Italy", vintage: "2018", bottle: "$175" },
              { producer: "Banfi Brunello di Montalcino DOCG", region: "Tuscany, Italy", vintage: "2017", bottle: "$195" },
              { producer: "Antinori Tignanello IGT", region: "Tuscany, Italy", vintage: "2019", bottle: "$220" },
              { producer: "Ornellaia", region: "Bolgheri DOC, Italy", vintage: "2019", bottle: "$285" },
            ]}
          />
        </div>
      </div>
    </>
  );
}
