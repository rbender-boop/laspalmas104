// Las Palmas 104 — Cap Cana attractions map (MapLibre GL + OpenFreeMap, no API key)
// Points of interest are the same set as the espadavilla.com Cap Cana map. Popup thumbnails are served from
// espadavilla.com. LOT coordinate is the surveyed pin for Las Palmas 104.
(function(){
  var LOT = [-68.41853240469841, 18.46082744092435];   // lng,lat — surveyed pin, Las Palmas 104
  var IMGBASE = 'https://www.espadavilla.com/images/map/';
  var COLORS = {golf:'#2f7d5b',beach:'#2b7ea1',marina:'#b08d3e',restaurant:'#b3453e',adventure:'#c2703d',hotel:'#7d6b9e',beyond:'#6b7280'};
  var NAMES  = {golf:'Golf',beach:'Beach',marina:'Marina',restaurant:'Restaurant',adventure:'Adventure',hotel:'Resort',beyond:'Beyond Cap Cana'};
  var POIS = [
    {id:'punta-espada', name:'Punta Espada Golf Club', cat:'golf', lat:18.4548625, lng:-68.4152344, img:'punta-espada.jpg', dist:'On your doorstep', desc:'Jack Nicklaus Signature, par 72 — ranked the #1 course in the Caribbean and Mexico by GolfWeek for eight consecutive years, with 8 holes on the Caribbean Sea.'},
    {id:'las-iguanas', name:'Las Iguanas Golf Course', cat:'golf', lat:18.464039483421274, lng:-68.41348795960758, img:'las-iguanas.jpg', dist:'~3 min', desc:"Cap Cana's second Jack Nicklaus Signature course, opening in phases — the back nine is open now, including the oceanside holes, and the front nine is expected around spring 2027 (no official date announced)."},
    {id:'la-cana', name:'La Cana Golf Club', cat:'golf', lat:18.5262851, lng:-68.3643435, img:'la-cana.jpg', desc:'27 holes by P.B. Dye at Puntacana Resort, with a stretch of dramatic oceanfront holes.'},
    {id:'corales', name:'Corales Golf Course', cat:'golf', lat:18.5652850, lng:-68.3399070, img:'corales.jpg', desc:'Tom Fazio clifftop design and host of the PGA Tour Corales Puntacana Championship.'},
    {id:'teeth-of-the-dog', name:'Teeth of the Dog · Casa de Campo', cat:'golf', lat:18.4121426, lng:-68.9341029, img:'teeth-of-the-dog.jpg', desc:"Pete Dye's legendary oceanside layout at Casa de Campo — a classic day-trip round for serious golfers."},
    {id:'dye-fore', name:'Dye Fore · Casa de Campo', cat:'golf', lat:18.4110, lng:-68.8790, desc:"Pete Dye's 27-hole cliff-top course above the Chavón River gorge at Casa de Campo."},
    {id:'the-links', name:'The Links · Casa de Campo', cat:'golf', lat:18.4180, lng:-68.9250, desc:"Pete Dye's Scottish-links-style course at Casa de Campo."},
    {id:'la-estancia', name:'La Estancia Golf & Country Club', cat:'golf', lat:18.4010, lng:-68.8650, desc:"P.B. Dye course in the La Romana / Bayahibe corridor."},
    {id:'pga-oceans-4', name:"PGA Ocean's 4", cat:'golf', lat:18.3820, lng:-69.0300, desc:"PGA of America-branded 18-hole championship course plus a 9-hole executive layout at Playa Nueva Romana."},
    {id:'catalonia-caribe', name:'Catalonia Caribe Golf Club', cat:'golf', lat:18.6300, lng:-68.4235, desc:"18-hole resort course at Cabeza de Toro (Alberto Solá with Jack Corrie)."},
    {id:'cabeza-de-toro', name:'Cabeza de Toro Golf Club', cat:'golf', lat:18.6335, lng:-68.4180, desc:"9-hole executive course at the Catalonia complex."},
    {id:'the-lakes-barcelo', name:'The Lakes Barceló Golf Course', cat:'golf', lat:18.6470, lng:-68.4275, desc:"P.B. Dye course at the Barceló Bávaro complex."},
    {id:'cocotal', name:'Cocotal Golf & Country Club', cat:'golf', lat:18.6885, lng:-68.4110, desc:"27 holes by José \u2018Pepe\u2019 Gancedo in Bávaro."},
    {id:'iberostar-bavaro', name:'Iberostar Bávaro Golf Club', cat:'golf', lat:18.6790, lng:-68.4380, desc:"P.B. Dye course at Iberostar Bávaro."},
    {id:'punta-blanca', name:'Punta Blanca Golf Club', cat:'golf', lat:18.7045, lng:-68.4470, desc:"Nick Price design at Arena Gorda / Bávaro."},
    {id:'hard-rock-cana-bay', name:'Hard Rock Golf Club at Cana Bay', cat:'golf', lat:18.7380, lng:-68.4610, desc:"Nicklaus Design course behind the Hard Rock Hotel at Cana Bay."},
    {id:'los-marlins', name:'Los Marlins · Metro Country Club', cat:'golf', lat:18.4285, lng:-69.2850, desc:"Charles Ankrom design at Metro Country Club, Juan Dolio — the outer edge of the two-hour radius."},
    {id:'guavaberry', name:'Guavaberry Golf & Country Club', cat:'golf', lat:18.4370, lng:-69.2580, desc:"Gary Player design in Juan Dolio — the outer edge of the two-hour radius."},
    {id:'juanillo-beach', name:'Juanillo Beach', cat:'beach', lat:18.4785564, lng:-68.3954106, img:'juanillo-beach.jpg', dist:'~8 min', desc:"Cap Cana's signature white-sand beach — calm turquoise water, palm groves and the Juanillo Beach Club for lunch and cocktails."},
    {id:'caleton-beach-club', name:'Caletón Beach Club by Eden Roc', cat:'beach', lat:18.4513357, lng:-68.4224900, img:'caleton-beach-club.jpg', dist:'~5 min', desc:'An intimate cove beach club with pool, Blue Grill dining and daybeds.'},
    {id:'api-beach', name:'Api Beach', cat:'beach', lat:18.5011196, lng:-68.3766264, img:'api-beach.jpg', desc:'Laid-back beach house near the Marina — pool, ocean-front tables and a family-friendly vibe.'},
    {id:'bavaro-beach', name:'Bávaro Beach', cat:'beach', lat:18.6654185, lng:-68.3959708, img:'bavaro-beach.jpg', desc:"Punta Cana's famous miles-long white-sand strip — worth a day trip for beachfront restaurants and water sports."},
    {id:'cap-cana-marina', name:'Cap Cana Marina', cat:'marina', lat:18.5020236, lng:-68.3831150, img:'cap-cana-marina.jpg', dist:'~12 min', desc:'Protected-harbor marina and gateway to legendary blue-marlin waters — yacht charters, deep-sea fishing, boutiques and waterfront dining.'},
    {id:'casino-dominic', name:'Casino Dominic · Marina', cat:'marina', lat:18.50639, lng:-68.3817375, desc:"Boutique casino and lounge on Boulevard Fishing Lodge at the Marina — blackjack, American roulette, poker and slots with a lively cocktail bar, open nightly from 7:30pm into the small hours."},
    {id:'scape-park', name:'Scape Park · Hoyo Azul', cat:'adventure', lat:18.4840414, lng:-68.4406678, img:'scape-park.jpg', dist:'~7 min', desc:'Natural adventure park inside Cap Cana — the Hoyo Azul cenote, zip lines, caves and jungle expeditions.'},
    {id:'el-dorado-park', name:'El Dorado Park', cat:'adventure', lat:18.4977401, lng:-68.4123189, img:'el-dorado-park.jpg', dist:'~12 min', desc:"Cap Cana's water park and crystal lagoon — slides, wave pool and an artificial beach the kids will not want to leave."},
    {id:'lago-azul', name:'Lago Azul Cap Cana', cat:'adventure', lat:18.5001957, lng:-68.3904184, img:'lago-azul.jpg', desc:"A free freshwater swimming lake in the heart of Cap Cana — crystal-clear water up to 20 ft deep, with complimentary kayaks, paddleboards and life jackets, Balinese day-beds, hammocks and food trucks on site. Open Tuesday to Sunday, 9am to 5:45pm."},
    {id:'los-establos', name:'Los Establos Equestrian Center', cat:'adventure', lat:18.4866606, lng:-68.4276993, img:'los-establos.jpg', dist:'~10 min', desc:'World-class stables inside Cap Cana — riding lessons, polo grounds and horseback excursions.'},
    {id:'racquet-village', name:'Racquet Village · Copa Cap Cana', cat:'adventure', lat:18.4786731, lng:-68.4172589, img:'racquet-village.jpg', dist:'~6 min', desc:'Hard-court venue of the Copa Cap Cana ATP Challenger tennis tournament, held each March.'},
    {id:'st-regis', name:'The St. Regis Cap Cana', cat:'hotel', lat:18.4560625, lng:-68.4153125, img:'st-regis.jpg', dist:'~3 min', desc:'Marriott\u2019s flagship luxury resort in Cap Cana, moments from the Punta Espada clubhouse.'},
    {id:'eden-roc', name:'Eden Roc Cap Cana', cat:'hotel', lat:18.4576053, lng:-68.4255599, img:'eden-roc.jpg', dist:'~5 min', desc:'Relais & Châteaux boutique resort with the Caletón cove, spa and Mediterraneo fine dining.'},
    {id:'margaritaville', name:'Margaritaville Island Reserve Cap Cana', cat:'hotel', lat:18.4744892, lng:-68.4021301, img:'margaritaville.jpg', desc:'Adults-only all-inclusive with a relaxed, festive personality.'},
    {id:'sanctuary', name:'Sanctuary Cap Cana', cat:'hotel', lat:18.4728065, lng:-68.3997176, img:'sanctuary.jpg', desc:'Adults-only all-inclusive set on a dramatic stretch of coast.'},
    {id:'hyatt-zilara', name:'Hyatt Zilara Cap Cana', cat:'hotel', lat:18.4808053, lng:-68.3964576, img:'hyatt-zilara.jpg', dist:'~8 min', desc:'Adults-only all-inclusive on Juanillo Beach, sister property to Hyatt Ziva.'},
    {id:'hyatt-ziva', name:'Hyatt Ziva Cap Cana', cat:'hotel', lat:18.4823946, lng:-68.3956174, img:'hyatt-ziva.jpg', desc:'Family-friendly all-inclusive on Juanillo Beach with the Canapolis water park.'},
    {id:'secrets', name:'Secrets Cap Cana Resort & Spa', cat:'hotel', lat:18.4848125, lng:-68.3965625, img:'secrets.jpg', desc:'Adults-only all-inclusive at the north end of Juanillo Beach.'},
    {id:'puj-airport', landmark:'PUJ Airport · 25–35 min', name:'Punta Cana International Airport (PUJ)', cat:'beyond', lat:18.5623134, lng:-68.3676862, img:'puj-airport.jpg', dist:'~20 min', desc:'One of the most-connected airports in the Caribbean, with nonstop service from many major US and Canadian cities. Private transfer included with every stay.'},
    {id:'blue-mall', name:'BlueMall Puntacana', cat:'beyond', lat:18.5569906, lng:-68.3830412, img:'blue-mall.jpg', desc:'Luxury shopping minutes from the airport — international boutiques, dining and a supermarket.'},
    {id:'coco-bongo', name:'Coco Bongo · Downtown Punta Cana', cat:'beyond', lat:18.6349375, lng:-68.3951875, img:'coco-bongo.jpg', desc:'The famous show-and-disco spectacle, in the Downtown Punta Cana dining and shopping district.'},
    {id:'indigenous-eyes', name:'Indigenous Eyes Ecological Reserve', cat:'beyond', lat:18.5137242, lng:-68.3791346, desc:'A 1,500-acre nature reserve at Puntacana Resort with 12 crystal-clear freshwater lagoons — several open for swimming — plus walking trails, turtles and iguanas. Pairs perfectly with a golf day at La Cana or Corales.'},
    {id:'bavaro-adventure-park', name:'Bávaro Adventure Park', cat:'beyond', lat:18.6080798, lng:-68.386905, desc:'A 110-acre eco-adventure park: dune buggies and Polaris 4x4s through an abandoned mine, a 6-line zipline circuit with a Mega Splash water landing, horseback trails, a jungle river and a Blue Lagoon cenote.'},
    {id:'caribbean-lake-park', name:'Caribbean Lake Park', cat:'beyond', lat:18.64022, lng:-68.3924573, desc:'An extreme water-sports park built around a huge lake in Downtown Punta Cana — cable wakeboarding, aqua karts, jet skis, flyboarding, a 200 m zipline over the water, an inflatable obstacle course and off-road buggy trails.'},
    {id:'monkeyland', name:'Monkeyland (Anamuya Hills)', cat:'beyond', lat:18.6980833, lng:-68.6701111, desc:'A squirrel-monkey sanctuary in the Anamuya hills near Higüey — free-roaming monkeys climb right onto visitors, combined with a coffee, cocoa and Dominican farm experience.'},
    {id:'bayahibe-saona', name:'Bayahibe · Saona Island departure', cat:'beyond', lat:18.3687086, lng:-68.8396888, desc:'The fishing village where Saona Island trips leave by speedboat, with a stop at a shallow natural pool on the way out and a catamaran ride back.'},
    {id:'santo-domingo', name:'Santo Domingo Colonial City', cat:'beyond', lat:18.4714798, lng:-69.8868222, desc:'The UNESCO World Heritage Colonial City of the capital, with the Catedral Primada de América (built 1512–1540, the oldest cathedral in the Americas) and the Alcázar de Colón. Shared tours run Tuesday to Saturday.'},
    {id:'nina', name:'NINA by Chef Diego Muñoz · St. Regis', cat:'restaurant', lat:18.4563281, lng:-68.4152484, desc:"Fine-dining flagship at The St. Regis Cap Cana by chef Diego Muñoz — tasting-menu cooking, dry-aged wagyu and one of the most celebrated tables in Cap Cana."},
    {id:'marola', name:'Marola Pool Bar & Grill · St. Regis', cat:'restaurant', lat:18.4563492, lng:-68.4145092, desc:"Mediterranean poolside bar and grill at the St. Regis — paella, fresh seafood and steaks with an ocean view."},
    {id:'cassava', name:'Cassava · St. Regis', cat:'restaurant', lat:18.4575351, lng:-68.4147171, desc:"The St. Regis all-day restaurant — breakfast buffet plus à la carte lunch and dinner, indoor or poolside."},
    {id:'punta-espada-rest', name:'Punta Espada Restaurant · Golf Clubhouse', cat:'restaurant', lat:18.4548323, lng:-68.4150107, desc:"Terrace restaurant at the Punta Espada clubhouse (by Eden Roc) — breakfast, lunch and dinner overlooking the Nicklaus course and the Caribbean Sea."},
    {id:'mediterraneo', name:'Mediterráneo · Eden Roc', cat:'restaurant', lat:18.4575876, lng:-68.4256411, desc:"Eden Roc's Italian-Mediterranean fine-dining room, led by a well-travelled Italian chef."},
    {id:'la-palapa', name:'La Palapa by Eden Roc', cat:'restaurant', lat:18.4506092, lng:-68.4220581, desc:"Beachfront restaurant at Eden Roc's Caletón cove — wood-fired seafood, paella and Italian dishes, often with live music."},
    {id:'blue-grill', name:'Blue Grill & Bar by Eden Roc', cat:'restaurant', lat:18.451168, lng:-68.422556, desc:"Caletón beach-club grill at Eden Roc — sushi, grilled fish, burgers and salads with a cove view."},
    {id:'sanctuary-town', name:'Sanctuary Town', cat:'restaurant', lat:18.473622, lng:-68.3998005, desc:"Open-air dining village at Sanctuary Cap Cana — a Mediterranean-style town of themed restaurants, sushi, pizza, burgers and bars."},
    {id:'toura', name:'Toura Steakhouse · Sanctuary', cat:'restaurant', lat:18.4748141, lng:-68.4003294, desc:"Well-regarded steakhouse at Sanctuary Cap Cana — prime cuts, short rib and grilled octopus."},
    {id:'wok-sanctuary', name:'Wok Pan-Asian · Sanctuary', cat:'restaurant', lat:18.4741616, lng:-68.3978459, desc:"Pan-Asian restaurant at Sanctuary Cap Cana — sushi, bao buns and wok dishes."},
    {id:'juanillo-grill', name:'Juanillo Grill & Beach Club', cat:'restaurant', lat:18.4786934, lng:-68.3959884, desc:"Beachfront grill on Juanillo Beach — pizzas, quesadillas and cold drinks, with loungers and cabanas on the sand."},
    {id:'noah-marina', name:'Noah Marina', cat:'restaurant', lat:18.5043789, lng:-68.3803192, desc:"Lively seafood restaurant in the heart of Cap Cana Marina — grilled octopus, mahi-mahi and marina views day and night."},
    {id:'casa-costa', name:'Casa Costa', cat:'restaurant', lat:18.5055108, lng:-68.38253, desc:"Upscale Mediterranean-seafood spot in the Fishing Lodge marina village — ceviche, octopus and branzino, among the area's best-rated kitchens."},
    {id:'barbudo', name:'Barbudo', cat:'restaurant', lat:18.506306, lng:-68.3820567, desc:"Popular marina restaurant with an Italian lean — fresh pastas, risotto and wood-fired mains on the waterfront."},
    {id:'bohemian', name:'Bohemian Tapas & Wine Bar', cat:'restaurant', lat:18.5046745, lng:-68.3802909, desc:"Intimate tapas-and-wine bar in the marina fusing Mediterranean, Middle-Eastern and Argentine flavors."},
    {id:'dolce-italia', name:'Dolce Italia', cat:'restaurant', lat:18.5048281, lng:-68.3805059, desc:"Casual Italian in the marina for wood-fired pizza, pasta and gelato — an easy family stop."},
    {id:'helios', name:'Helios · TRS Cap Cana', cat:'restaurant', lat:18.5029448, lng:-68.3768392, desc:"Ibiza-style seafood restaurant at the TRS Cap Cana Waterfront & Marina Hotel — cooked-to-order seafood and lobster with cocktails and live shows near the Marina. Dinner only, closed Tuesdays and Thursdays; primarily for TRS guests."},
    {id:'la-yola', name:'La Yola · Puntacana Resort Marina', cat:'restaurant', lat:18.5048605, lng:-68.375929, desc:"AAA Three Diamond icon at the neighboring Puntacana Resort Marina — built like a fishing boat perched over the water, with a glass floor to the sea life below. Caribbean-Mediterranean seafood at dinner nightly, with live music Saturdays."}
  ];

  // a point with no hand-set drive time gets its straight-line distance from the lot
  function km(p){ var R=6371,r=Math.PI/180,dl=(p.lat-LOT[1])*r,dn=(p.lng-LOT[0])*r;
    var a=Math.sin(dl/2)*Math.sin(dl/2)+Math.cos(LOT[1]*r)*Math.cos(p.lat*r)*Math.sin(dn/2)*Math.sin(dn/2);
    var d=2*R*Math.asin(Math.sqrt(a)); return (d<10?d.toFixed(1):Math.round(d))+' km'; }
  POIS.forEach(function(p){ if(!p.dist) p.dist = km(p); });

  var el = document.getElementById('ccmap');
  if(!el) return;
  if(!window.maplibregl){ el.innerHTML = '<p style="padding:40px;text-align:center;color:#666">Map could not load. See the distances list below.</p>'; return; }

  var HOME = {center:LOT,zoom:13.0};
  var map = new maplibregl.Map({container:'ccmap',style:'https://tiles.openfreemap.org/styles/positron',center:HOME.center,zoom:HOME.zoom,attributionControl:false});
  map.addControl(new maplibregl.NavigationControl({showCompass:false}),'bottom-right');
  map.scrollZoom.disable();
  map.on('click',function(){ map.scrollZoom.enable(); });

  // move the clicked pin low enough in the frame that its popup opens fully inside the map
  function reveal(lngLat){ var h = el.clientHeight; map.easeTo({center:lngLat, offset:[0, Math.max(0, Math.min(170, h/2 - 40))], duration:500}); }

  function popup(p){
    var img = p.img ? '<img src="'+IMGBASE+p.img+'" alt="'+p.name+'" style="width:100%;height:130px;object-fit:cover;display:block" loading="lazy" onerror="this.style.display=\'none\'">' : '';
    return img + '<div class="pb"><span class="pop-tag">'+NAMES[p.cat]+' · '+p.dist+'</span><h4>'+p.name+'</h4><p>'+p.desc+'</p></div>';
  }
  var markers = {};
  POIS.forEach(function(p){
    var m = document.createElement('div'); m.className='mk'; m.style.background=COLORS[p.cat]; m.setAttribute('aria-label',p.name);
    var pop = new maplibregl.Popup({offset:14}).setHTML(popup(p));
    markers[p.id] = new maplibregl.Marker({element:m}).setLngLat([p.lng,p.lat]).setPopup(pop).addTo(map);
    markers[p.id]._cat = p.cat;
    m.addEventListener('click', function(){ reveal([p.lng,p.lat]); });
  });

  // Lot hero marker
  var lotEl = document.createElement('div'); lotEl.className='mk-lot';
  new maplibregl.Marker({element:lotEl}).setLngLat(LOT).setPopup(
    new maplibregl.Popup({offset:20}).setHTML('<div class="pb"><span class="pop-tag">The Opportunity</span><h4>Las Palmas 104</h4><p>3,008.71 m² prime lot on Punta Espada with permanent, unobstructed 270° views — the parcel toward the road is Cap Cana-owned and non-buildable.</p></div>')
  ).addTo(map);
  lotEl.addEventListener('click', function(){ reveal(LOT); });

  document.querySelectorAll('.chip').forEach(function(chip){
    var c = chip.getAttribute('data-cat');
    var n = POIS.filter(function(p){ return c==='all' || p.cat===c; }).length;
    chip.insertAdjacentHTML('beforeend',' <span class="chip-n">'+n+'</span>');
    chip.addEventListener('click', function(){
      document.querySelectorAll('.chip').forEach(function(c){c.classList.remove('active');});
      chip.classList.add('active');
      var cat = chip.getAttribute('data-cat');
      var b = new maplibregl.LngLatBounds(); b.extend(LOT);
      Object.keys(markers).forEach(function(id){
        var show = (cat==='all' || markers[id]._cat===cat);
        var mk = markers[id];
        if(mk.getPopup().isOpen()) mk.togglePopup();
        mk.getElement().style.display = show ? '' : 'none';
        if(show) b.extend(mk.getLngLat());
      });
      if(cat==='all'){ map.easeTo({center:HOME.center,zoom:HOME.zoom,duration:900}); }
      else { map.fitBounds(b,{padding:{top:60,bottom:50,left:60,right:60},maxZoom:14.5,duration:900}); }
    });
  });
  // Card list under the map (only on pages that have #poi-list). "View on map" opens the pin.
  var list = document.getElementById('poi-list');
  if(list){
    var HEADS = {golf:'Golf',beach:'Beaches & Clubs',marina:'Marina',restaurant:'Restaurants',adventure:'Adventure & Family',hotel:'Hotels & Resorts',beyond:'Beyond Cap Cana'};
    var esc = function(t){ return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;'); };
    var h = '';
    Object.keys(HEADS).forEach(function(c){
      var ps = POIS.filter(function(p){ return p.cat===c; });
      if(!ps.length) return;
      h += '<h3 class="poi-h">'+esc(HEADS[c])+' <small>'+ps.length+'</small></h3><div class="poi-grid">';
      ps.forEach(function(p){
        h += '<div class="poi"><span class="poi-n">'+esc(p.name)+'</span><span class="poi-d">'+esc(p.dist||'')+'</span><button type="button" class="poi-go" data-id="'+p.id+'">View on map</button></div>';
      });
      h += '</div>';
    });
    list.innerHTML = h;
    list.addEventListener('click', function(e){
      var b = e.target.closest ? e.target.closest('.poi-go') : null; if(!b) return;
      var mk = markers[b.getAttribute('data-id')]; if(!mk) return;
      Object.keys(markers).forEach(function(id){ if(markers[id].getPopup().isOpen()) markers[id].togglePopup(); });
      mk.getElement().style.display = '';
      document.getElementById('ccmap').scrollIntoView({behavior:'smooth',block:'center'});
      map.easeTo({center:mk.getLngLat(),zoom:Math.max(map.getZoom(),13.5),duration:900});
      if(!mk.getPopup().isOpen()) mk.togglePopup();
    });
  }
})();
