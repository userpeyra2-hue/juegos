var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,n)=>{let r=Object.setPrototypeOf({},null);for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n&1||t(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)},c=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},l=(n,r,o)=>(o=n==null?{}:e(i(n)),c(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var u=[{id:`hibiki`,name:`Hibiki R2`,desc:`Coupé compacta de los 90. Liviana y equilibrada: la ideal para aprender a derrapar.`,price:0,mass:960,weightFront:.53,grip:1,steerAngle:50,wheelbase:2.45,track:1.46,cgHeight:.48,wheelRadius:.31,engine:`i4t`,engineTune:.75,enginePos:-1,gears:[3.5,2.15,1.5,1.15,.92,.76],finalDrive:4.1,dragCoef:.36,color:`#e8e4da`,body:{length:4.25,width:1.7,height:1.3,profile:[[0,.28],[0,.72],[.04,.88],[.3,1],[.78,1],[.97,.96],[1,.75],[1,.28]],cabin:[.3,.45,.7,.86],cabinWidth:.86,doors:2}},{id:`ostwerk`,name:`Ostwerk S4`,desc:`Sedán deportivo de cuatro puertas. Pesado y estable, con muchísimo torque.`,price:18e3,mass:1300,weightFront:.52,grip:1.05,steerAngle:46,wheelbase:2.85,track:1.56,cgHeight:.52,wheelRadius:.33,engine:`v6`,engineTune:1.3,enginePos:-1,gears:[3.9,2.3,1.6,1.2,.95,.78],finalDrive:3.6,dragCoef:.32,color:`#2b3a55`,body:{length:4.75,width:1.84,height:1.42,profile:[[0,.3],[0,.74],[.03,.9],[.28,1],[.86,1],[.98,.95],[1,.75],[1,.3]],cabin:[.27,.4,.7,.84],cabinWidth:.88,doors:4}},{id:`rampart`,name:`Rampart 68`,desc:`Muscle car con un V8 enorme. Potencia brutal y muy poco agarre: hay que domarlo.`,price:26e3,mass:1300,weightFront:.56,grip:.86,steerAngle:44,wheelbase:2.75,track:1.58,cgHeight:.55,wheelRadius:.34,engine:`v8`,engineTune:1.2,enginePos:-1,gears:[2.9,1.9,1.4,1,.8],finalDrive:3.7,dragCoef:.4,color:`#c22a1c`,body:{length:4.8,width:1.9,height:1.34,profile:[[0,.3],[0,.82],[.02,.94],[.36,1],[.86,1],[.99,.97],[1,.8],[1,.3]],cabin:[.36,.5,.66,.86],cabinWidth:.84,doors:2}},{id:`volette`,name:`Volette RS`,desc:`Hatchback europeo convertido a tracción trasera. Muy ágil, aunque con poca potencia.`,price:12e3,mass:860,weightFront:.55,grip:1.02,steerAngle:52,wheelbase:2.42,track:1.45,cgHeight:.5,wheelRadius:.3,engine:`i4t`,engineTune:.62,enginePos:-1,gears:[3.6,2.2,1.55,1.2,.97,.8],finalDrive:4.3,dragCoef:.35,color:`#f2c230`,body:{length:3.95,width:1.72,height:1.42,profile:[[0,.3],[0,.72],[.04,.88],[.27,1],[.97,1],[1,.92],[1,.3]],cabin:[.27,.42,.88,.97],cabinWidth:.88,doors:2}},{id:`kumo`,name:`Kumo SR`,desc:`Fastback japonés con motor rotativo. Muy liviano y revoluciona altísimo.`,price:32e3,mass:930,weightFront:.5,grip:1.06,steerAngle:50,wheelbase:2.43,track:1.48,cgHeight:.45,wheelRadius:.31,engine:`rotary`,engineTune:1,enginePos:-1,gears:[3.5,2.2,1.55,1.2,.98,.82],finalDrive:4.3,dragCoef:.31,color:`#2fa86b`,body:{length:4.3,width:1.76,height:1.24,profile:[[0,.26],[0,.66],[.05,.84],[.32,1],[.9,1],[.99,.97],[1,.72],[1,.26]],cabin:[.33,.48,.6,.93],cabinWidth:.84,doors:2}},{id:`dingo`,name:`Dingo Ute`,desc:`Pickup con caja, pesada y robusta. En tierra y ripio se siente como en casa.`,price:22e3,mass:1450,weightFront:.55,grip:.98,steerAngle:44,wheelbase:3,track:1.6,cgHeight:.62,wheelRadius:.35,engine:`v8`,engineTune:1.05,enginePos:-1,gears:[3.2,2,1.45,1.05,.84],finalDrive:3.9,dragCoef:.42,color:`#d96a1d`,body:{length:5,width:1.9,height:1.5,profile:[[0,.32],[0,.78],[.03,.92],[.3,1],[1,1],[1,.32]],cabin:[.3,.42,.55,.6],cabinWidth:.9,doors:2,bed:!0}},{id:`fulgore`,name:`Fulgore M1`,desc:`Superdeportivo de motor central. El más caro y el más rápido... y el más difícil de controlar.`,price:9e4,mass:1080,weightFront:.42,grip:1.15,steerAngle:42,wheelbase:2.65,track:1.64,cgHeight:.42,wheelRadius:.34,engine:`v8`,engineTune:1.65,enginePos:1,gears:[3.1,2.1,1.6,1.28,1.05,.88,.75],finalDrive:3.6,dragCoef:.3,color:`#7b2fd6`,body:{length:4.55,width:1.98,height:1.14,profile:[[0,.24],[0,.6],[.06,.76],[.3,.9],[.42,1],[.95,1],[1,.9],[1,.24]],cabin:[.26,.42,.55,.78],cabinWidth:.78,doors:2}}],d=[{id:`i4t`,name:`I4 Turbo`,desc:`Liviano y con mucho empuje arriba. Muy bueno en asfalto, pero tiene turbo-lag.`,price:6e3,mass:135,idle:900,redline:7800,inertia:.16,curve:[[800,115],[2500,165],[4e3,195],[5500,205],[7e3,188],[7800,165]],turbo:{boost:.5,lag:.75},electric:null,surface:{asphalt:1.08,wet:1,cobble:1,dirt:.92,gravel:.9,sand:.86,grass:.9},sound:{kind:`i4`,cylinders:4}},{id:`v6`,name:`V6 Atmosférico`,desc:`Curva lineal y predecible. Equilibrado en cualquier terreno.`,price:8e3,mass:165,idle:800,redline:7200,inertia:.2,curve:[[800,225],[2500,275],[4e3,305],[5500,315],[6500,298],[7200,270]],turbo:null,electric:null,surface:{asphalt:1,wet:1,cobble:1,dirt:1,gravel:1,sand:1,grass:1},sound:{kind:`v6`,cylinders:6}},{id:`v8`,name:`V8 Gran Cilindrada`,desc:`Torque enorme desde abajo. Ideal para tierra y ripio, pero pesado.`,price:12e3,mass:225,idle:700,redline:6800,inertia:.28,curve:[[700,410],[2e3,480],[3200,520],[4500,505],[5800,455],[6800,395]],turbo:null,electric:null,surface:{asphalt:.97,wet:.95,cobble:1,dirt:1.12,gravel:1.12,sand:1.08,grass:1.05},sound:{kind:`v8`,cylinders:8}},{id:`rotary`,name:`Rotativo`,desc:`Revoluciona altísimo y pesa poco. El mejor en asfalto liso, el peor en tierra.`,price:14e3,mass:105,idle:1100,redline:9300,inertia:.12,curve:[[1e3,105],[3e3,158],[5e3,192],[7e3,212],[8500,204],[9300,186]],turbo:null,electric:null,surface:{asphalt:1.13,wet:1,cobble:.95,dirt:.82,gravel:.8,sand:.78,grass:.84},sound:{kind:`rotary`,cylinders:2}},{id:`electric`,name:`Eléctrico`,desc:`Torque instantáneo y sin cambios. Rinde bien en superficies mixtas, pero pierde potencia si se recalienta.`,price:2e4,mass:270,idle:0,redline:14e3,inertia:.08,curve:[[0,430],[6500,430],[9500,305],[14e3,190]],turbo:null,electric:{heatPerKw:.0042,cool:1.6,maxTemp:100},surface:{asphalt:1,wet:1.06,cobble:1.05,dirt:1.06,gravel:1.04,sand:1,grass:1.05},sound:{kind:`electric`,cylinders:0}}],f={frontBumper:[`Original`,`Labio deportivo`,`Aero agresivo`],rearBumper:[`Original`,`Difusor`,`Pista`],skirts:[`Ninguno`,`Faldón fino`,`Faldón ancho`],spoiler:[`Ninguno`,`Colita (ducktail)`,`Ala GT`,`Cuello de cisne`,`Ala alta`],hood:[`Original`,`Con tomas de aire`,`Fibra de carbono`],wheels:[`Cinco rayos`,`Malla`,`Turbina`,`Plato hondo`,`Seis rayos`,`Rayos finos`,`Tres rayos`,`Ocho rayos`,`Hexagonal`,`Disco`],finishes:{matte:`Mate`,gloss:`Brillante`,metallic:`Metalizado`,pearl:`Perlado`},decals:[`Franja`,`Doble franja`,`Número`,`Estrella`,`Círculo`,`Llamas`,`Rayo`,`Chevrón`,`Triángulos`,`Ola`,`Texto`],tires:{street:{name:`Calle`,price:0,desc:`Equilibrado en todo, sin destacar en nada.`,grip:{asphalt:1,wet:.95,cobble:1,dirt:.92,gravel:.9,sand:.88,grass:.92},falloff:.72},semislick:{name:`Semi-slick`,price:4e3,desc:`Muchísimo agarre en asfalto seco. Malo en mojado y tierra.`,grip:{asphalt:1.2,wet:.78,cobble:1.05,dirt:.74,gravel:.7,sand:.66,grass:.7},falloff:.66},drift:{name:`Drift`,price:3e3,desc:`Pierde agarre suave y progresivo: los derrapes largos son fáciles de sostener.`,grip:{asphalt:1.04,wet:.9,cobble:1,dirt:.9,gravel:.88,sand:.86,grass:.9},falloff:.86},dirt:{name:`Tierra`,price:3500,desc:`Tacos para tierra, ripio y arena. En asfalto se queda corto.`,grip:{asphalt:.86,wet:.86,cobble:.92,dirt:1.24,gravel:1.24,sand:1.2,grass:1.15},falloff:.8}},upgrades:{turbo:{name:`Turbo`,base:2500,desc:`Más presión de turbo: más potencia (y un poco más de lag).`},exhaust:{name:`Escape`,base:1200,desc:`Escape libre: algo más de potencia y más sonido.`},intake:{name:`Admisión`,base:1e3,desc:`Filtro y toberas: un poco más de potencia.`},ecu:{name:`ECU`,base:1800,desc:`Reprogramación: más potencia y corte de inyección más alto.`},gearbox:{name:`Caja de cambios`,base:1500,desc:`Cambios más rápidos.`},diff:{name:`Diferencial`,base:1600,desc:`Autoblocante con más rango de bloqueo.`},brakes:{name:`Frenos`,base:1100,desc:`Más potencia de frenado.`},suspension:{name:`Suspensión`,base:1700,desc:`Menos rolido y algo más de agarre.`},weight:{name:`Reducción de peso`,base:2e3,desc:`Saca peso: 4% menos por nivel.`}}},p=[{id:`ar`,country:`Argentina`,flag:`🇦🇷`,lat:-32.9,lon:-68.8,name:`Paso de los Cóndores`,desc:`Camino de montaña en la precordillera: ripio, asfalto viejo y horquillas que trepan la ladera.`,time:`afternoon`,theme:`andes`,shoulder:`gravel`,wall:`rock`,laps:2,points:[[0,0,0,10,`asphalt`],[0,-110,2],[25,-185,5],[90,-215,9,10,`gravel`],[180,-200,13],[285,-185,17],[325,-205,19],[318,-248,21],[270,-262,23],[195,-268,26],[160,-290,28],[170,-322,30],[230,-335,33,10,`asphalt`],[330,-340,37],[400,-320,40],[440,-260,38],[455,-160,32,11,`gravel`],[430,-60,24],[380,20,16],[300,60,10,10,`asphalt`],[180,70,6],[80,60,3],[20,40,1]]},{id:`br`,country:`Brasil`,flag:`🇧🇷`,lat:-22.9,lon:-43.2,name:`Circuito da Orla`,desc:`Circuito urbano frente al mar, con subidas empinadas y las favelas de fondo.`,time:`noon`,theme:`favela`,shoulder:`cobble`,wall:`concrete`,laps:3,points:[[-150,0,0,12,`asphalt`],[0,5,0],[150,0,0],[250,-5,0],[295,-35,3],[305,-110,14,10,`cobble`],[290,-185,24],[240,-225,27],[150,-225,26,11,`asphalt`],[80,-195,22],[70,-150,18],[110,-120,15],[90,-80,10],[20,-65,7],[-70,-90,6],[-170,-95,4],[-235,-60,2],[-230,-15,0]]},{id:`pt`,country:`Portugal`,flag:`🇵🇹`,lat:41.2,lon:-8.3,name:`Rota dos Eucaliptos`,desc:`Tramo de rally entre bosques de eucaliptos: tierra suelta y adoquín en la aldea.`,time:`morning`,theme:`forest`,shoulder:`grass`,wall:`fence`,laps:2,points:[[0,60,0,9,`dirt`],[0,-40,1],[40,-100,3],[40,-170,5],[-20,-230,8],[-20,-300,11,9,`cobble`],[40,-345,12],[130,-340,11],[170,-280,9,9,`dirt`],[230,-235,8],[305,-250,9],[365,-200,7],[355,-120,5],[295,-70,4],[255,0,3],[285,80,2],[225,145,1,9,`cobble`],[130,150,0],[60,120,0,9,`dirt`]]},{id:`ca`,country:`EE.UU. · California`,flag:`🇺🇸`,lat:36.3,lon:-121.9,name:`Mirador del Pacífico`,desc:`Paso de montaña costero, con horquillas al borde de los acantilados y el mar abajo.`,time:`noon`,theme:`coast`,shoulder:`dirt`,wall:`rail`,laps:2,points:[[0,0,30,10,`asphalt`],[0,-120,34],[-20,-230,40],[10,-330,44],[70,-380,46],[150,-370,48],[220,-330,52],[240,-272,55],[330,-262,58],[362,-232,60],[330,-203,62],[250,-195,64],[214,-168,65],[240,-138,64],[340,-130,60],[385,-60,52],[345,30,42],[240,70,35],[120,62,31],[40,40,30]]},{id:`la`,country:`EE.UU. · Los Ángeles`,flag:`🇺🇸`,lat:34.05,lon:-118.25,name:`Ciudad de Neón`,desc:`La ciudad de noche: autopista elevada, centro, un estacionamiento enorme y el puerto industrial.`,time:`night`,theme:`city`,shoulder:`asphalt`,wall:`concrete`,laps:2,points:[[0,0,6,14,`asphalt`],[200,-20,8],[380,-80,10],[480,-200,10],[470,-330,8],[400,-390,4,11],[300,-390,2],[260,-350,2],[260,-270,2],[200,-240,2,30],[120,-240,2],[60,-270,2],[0,-262,2,12],[-60,-220,1,12,`wet`],[-80,-150,1],[-140,-120,1],[-150,-60,1],[-90,-25,2,14,`asphalt`]]},{id:`es`,country:`España`,flag:`🇪🇸`,lat:36.7,lon:-5.2,name:`Pueblo Blanco`,desc:`Calles angostas de adoquín entre casas blancas y un tramo rápido por la sierra.`,time:`afternoon`,theme:`village`,shoulder:`dirt`,wall:`concrete`,laps:2,points:[[0,0,10,10,`asphalt`],[100,-30,14],[180,-100,20],[190,-190,24],[140,-250,27],[60,-260,28,8,`cobble`],[20,-228,28],[-20,-262,29],[-60,-228,29],[-100,-252,30],[-135,-210,28,14],[-122,-160,26,8],[-160,-120,24],[-140,-70,20,10,`asphalt`],[-180,-10,16],[-150,60,12],[-80,70,10]]},{id:`it`,country:`Italia`,flag:`🇮🇹`,lat:46.5,lon:10.4,name:`Passo delle Aquile`,desc:`Puerto de montaña alpino con curvas en zigzag, de atardecer.`,time:`sunset`,theme:`alps`,shoulder:`grass`,wall:`rail`,laps:2,points:[[30,30,0,9,`asphalt`],[150,30,2],[187,2,4],[150,-25,6],[30,-25,9],[-7,-52,11],[30,-80,13],[150,-80,16],[187,-107,18],[150,-135,20],[30,-135,23],[-7,-162,25],[30,-190,27],[170,-195,29],[260,-200,31],[330,-150,30],[360,-60,24],[340,40,16],[280,110,8],[180,130,4],[60,110,1],[0,70,0]]},{id:`ng`,country:`Nigeria`,flag:`🇳🇬`,lat:6.5,lon:3.4,name:`Circuito de la Laguna`,desc:`Por Lagos: avenida junto a la laguna, tierra roja y calles de mercado.`,time:`afternoon`,theme:`lagos`,shoulder:`dirt`,wall:`tires`,laps:2,points:[[0,0,2,11,`asphalt`],[150,0,2],[280,-10,2],[340,-60,3,11,`dirt`],[330,-140,5],[270,-180,6],[200,-160,6,9,`asphalt`],[150,-200,6],[160,-260,6],[100,-300,6],[20,-280,6],[-20,-230,5,10,`dirt`],[-80,-210,4],[-120,-150,3],[-100,-80,2],[-60,-30,2,11,`asphalt`]]},{id:`au`,country:`Australia`,flag:`🇦🇺`,lat:-23.7,lon:133.9,name:`Polvo Rojo`,desc:`Outback: tierra roja, una recta eterna y un sector técnico de arena.`,time:`noon`,theme:`outback`,shoulder:`sand`,wall:`tires`,laps:2,points:[[0,0,0,12,`dirt`],[300,0,0],[600,10,1],[700,-40,2],[720,-130,3,11,`sand`],[670,-180,3],[690,-240,4],[630,-290,4],[560,-250,3],[500,-300,3],[430,-260,2,12,`dirt`],[300,-230,2],[150,-200,1,12,`gravel`],[40,-160,1],[-60,-110,0],[-80,-40,0,12,`dirt`]]},{id:`mx`,country:`México`,flag:`🇲🇽`,lat:23.6,lon:-100.9,name:`Cañón del Sol`,desc:`Camino por el desierto entre cañones, hasta un pueblo colonial.`,time:`dawn`,theme:`canyon`,shoulder:`sand`,wall:`rock`,laps:2,points:[[0,0,5,10,`asphalt`],[0,-150,8],[-40,-260,12,10,`gravel`],[10,-340,15],[-30,-420,18],[20,-500,20],[110,-520,20,10,`sand`],[190,-470,18],[230,-380,16,10,`asphalt`],[200,-300,14],[240,-230,12,8,`cobble`],[300,-220,12],[310,-160,12],[260,-120,12],[250,-60,10,10,`asphalt`],[200,10,8],[110,40,6],[40,40,5]]},{id:`test`,country:`Pista de prueba`,flag:`🏁`,lat:0,lon:0,name:`Zona de pruebas`,desc:`Un circuito ancho y plano para practicar sin presión.`,time:`noon`,theme:`test`,shoulder:`asphalt`,wall:`tires`,laps:3,points:[[0,0,0,34,`asphalt`],[150,0,0],[230,-60,0],[210,-170,0],[110,-210,0],[-20,-180,0,34,`wet`],[-80,-90,0,34,`asphalt`]]}],m=u,h=d,g=p,_=g.filter(e=>e.id!==`test`),v=f,y=e=>m.find(t=>t.id===e)??m[0],b=e=>h.find(t=>t.id===e)??h[0],x=e=>g.find(t=>t.id===e)??g[0],S=(e,t)=>v.upgrades[e].base*t,C={asphalt:`Asfalto`,wet:`Asfalto mojado`,cobble:`Adoquín`,dirt:`Tierra`,gravel:`Ripio`,sand:`Arena`,grass:`Pasto`},w={dawn:`Amanecer`,morning:`Mañana`,noon:`Mediodía`,afternoon:`Tarde`,sunset:`Atardecer`,night:`Noche`},T=[`asphalt`,`wet`,`cobble`,`dirt`,`gravel`,`sand`,`grass`],E=[`turbo`,`exhaust`,`intake`,`ecu`,`gearbox`,`diff`,`brakes`,`suspension`,`weight`],D=2.6,O=1,k=class{def;reversed;n;x;z;y;half;tx;tz;curv;surf;length;zones=[];clips=[];checkpoints=[];lineOff;lineSpeed;bounds;grid=new Map;cell=12;constructor(e,t=!1){this.def=e,this.reversed=t;let n=M(e.points);if(t){n.reverse(),n.unshift(n.pop());let e=n.map(e=>e.s),t=n.map(e=>e.w);for(let r=0;r<n.length;r++)n[r].s=e[(r+1)%n.length],n[r].w=t[r]}let r=[],i=n.length;for(let e=0;e<i;e++){let t=n[(e-1+i)%i],a=n[e],o=n[(e+1)%i],s=n[(e+2)%i],c=Math.hypot(o.x-a.x,o.z-a.z),l=Math.max(8,Math.ceil(c/.5));for(let e=0;e<l;e++){let n=e/l,[i,c]=N(t,a,o,s,n),u=n;r.push({x:i,z:c,y:a.y+(o.y-a.y)*u,w:a.w+(o.w-a.w)*u,s:a.s})}}let a=[0];for(let e=1;e<=r.length;e++){let t=r[e-1],n=r[e%r.length];a.push(a[e-1]+Math.hypot(n.x-t.x,n.z-t.z))}let o=a[r.length],s=Math.max(50,Math.round(o/O));this.n=s,this.length=o,this.x=new Float64Array(s),this.z=new Float64Array(s),this.y=new Float64Array(s),this.half=new Float64Array(s),this.tx=new Float64Array(s),this.tz=new Float64Array(s),this.curv=new Float64Array(s),this.surf=new Uint8Array(s);let c=0;for(let e=0;e<s;e++){let t=e/s*o;for(;a[c+1]<t;)c++;let n=r[c],i=r[(c+1)%r.length],l=(t-a[c])/Math.max(1e-9,a[c+1]-a[c]);this.x[e]=n.x+(i.x-n.x)*l,this.z[e]=n.z+(i.z-n.z)*l,this.y[e]=n.y+(i.y-n.y)*l,this.half[e]=(n.w+(i.w-n.w)*l)/2,this.surf[e]=T.indexOf(n.s)}P(this.y,14),P(this.half,10);let l=new Float64Array(s);for(let e=0;e<s;e++){let t=(e-1+s)%s,n=(e+1)%s,r=this.x[n]-this.x[t],i=this.z[n]-this.z[t],a=Math.hypot(r,i)||1;this.tx[e]=r/a,this.tz[e]=i/a,l[e]=Math.atan2(this.tx[e],this.tz[e])}let u=new Float64Array(s);for(let e=0;e<s;e++){let t=(e-4+s)%s,n=(e+4)%s;u[e]=ee(l[n]-l[t])/8}for(let e=0;e<s;e++){let t=0;for(let n=-6;n<=6;n++)t+=u[(e+n+s)%s];this.curv[e]=t/13}let d=1/0,f=-1/0,p=1/0,m=-1/0,h=1/0,g=-1/0;for(let e=0;e<s;e++){d=Math.min(d,this.x[e]),f=Math.max(f,this.x[e]),p=Math.min(p,this.z[e]),m=Math.max(m,this.z[e]),h=Math.min(h,this.y[e]),g=Math.max(g,this.y[e]);let t=this.key(Math.floor(this.x[e]/this.cell),Math.floor(this.z[e]/this.cell)),n=this.grid.get(t);n||this.grid.set(t,n=[]),n.push(e)}this.bounds={minX:d,maxX:f,minZ:p,maxZ:m,minY:h,maxY:g};for(let e=0;e<10;e++)this.checkpoints.push(Math.floor(e/10*s));this.findZones(),this.lineOff=new Float64Array(s),this.lineSpeed=new Float64Array(s),this.computeLine()}key(e,t){return(e+4096)*8192+(t+4096)}surfaceAt(e){return T[this.surf[(e%this.n+this.n)%this.n]]}nearest(e,t,n=-1){let r=this.n;if(n>=0){let i=-1,a=1/0;for(let o=-30;o<=30;o++){let s=(n+o+r)%r,c=(this.x[s]-e)**2+(this.z[s]-t)**2;c<a&&(a=c,i=s)}let o=this.half[i]+D+6;if(a<o*o)return i}let i=Math.floor(e/this.cell),a=Math.floor(t/this.cell),o=0,s=1/0;for(let n=0;n<6;n++){for(let r=-n;r<=n;r++)for(let c=-n;c<=n;c++){if(Math.max(Math.abs(r),Math.abs(c))!==n)continue;let l=this.grid.get(this.key(i+r,a+c));if(l)for(let n of l){let r=(this.x[n]-e)**2+(this.z[n]-t)**2;r<s&&(s=r,o=n)}}if(s<(n*this.cell)**2)break}if(s===1/0)for(let n=0;n<r;n++){let r=(this.x[n]-e)**2+(this.z[n]-t)**2;r<s&&(s=r,o=n)}return o}query(e,t,n=-1){let r=this.n,i=this.nearest(e,t,n),a=e-this.x[i],o=t-this.z[i],s=a*this.tx[i]+o*this.tz[i],c=a*this.tz[i]-o*this.tx[i],l=s>=0?(i+1)%r:(i-1+r)%r,u=Math.min(1,Math.abs(s)/O),d=this.y[i]+(this.y[l]-this.y[i])*u,f=this.half[i]+(this.half[l]-this.half[i])*u,p=Math.abs(c)<=f;return{i,d:c,y:d,half:f,wall:f+D,surface:p?this.surfaceAt(i):this.def.shoulder,onRoad:p}}point(e,t=0){let n=(Math.round(e)%this.n+this.n)%this.n;return{x:this.x[n]+this.tz[n]*t,z:this.z[n]-this.tx[n]*t,y:this.y[n]}}headingAt(e){let t=(Math.round(e)%this.n+this.n)%this.n;return Math.atan2(this.tx[t],this.tz[t])}gridSlot(e){let t=12+Math.floor(e/2)*9,n=(this.n-Math.round(t/O))%this.n,r=(e%2==0?1:-1)*Math.min(this.half[n]*.45,3);return{...this.point(n,r),heading:this.headingAt(n),i:n}}ahead(e,t){return((t-e)%this.n+this.n)%this.n*O}findZones(){let e=this.n,t=e=>Math.abs(this.curv[e])>.014285714285714285,n=0;for(;n<e&&t(n);)n++;n>=e&&(n=0);let r=0,i=0;for(;r<e;){let a=(n+r)%e;if(!t(a)){r++;continue}let o=r,s=Math.sign(this.curv[a]),c=a,l=0;for(;o<e&&t((n+o)%e)&&Math.sign(this.curv[(n+o)%e])===s;){let t=(n+o)%e;Math.abs(this.curv[t])>l&&(l=Math.abs(this.curv[t]),c=t),o++}if(o-r>=14){let t=(n+r-10+e)%e,a=(n+o+10)%e,l=this.zones[this.zones.length-1];l&&this.ahead(l.end,t)<25&&this.ahead(l.end,t)<e/2?l.end=a:this.zones.push({id:i++,start:t,end:a,apex:c,dir:s});let u=-s*(this.half[c]+D-1.2),d=this.point(c,u);this.clips.push({i:c,x:d.x,z:d.z,y:d.y,side:-s,zone:this.zones.length-1})}r=o+1}}zoneAt(e){for(let t of this.zones)if(this.ahead(t.start,e)<=this.ahead(t.start,t.end))return t;return null}computeLine(){let e=this.n,t=this.lineOff,n=new Float64Array(e),r=new Float64Array(e);for(let i=0;i<160;i++){for(let i=0;i<e;i++){let e=this.point(i,t[i]);n[i]=e.x,r[i]=e.z}for(let i=0;i<e;i++){let a=(i-8+e)%e,o=(i+8)%e,s=(n[a]+n[o])/2,c=(r[a]+r[o])/2,l=(s-this.x[i])*this.tz[i]-(c-this.z[i])*this.tx[i],u=Math.max(0,this.half[i]-1.6);t[i]=Math.max(-u,Math.min(u,t[i]+(l-t[i])*.5))}}for(let i=0;i<e;i++){let e=this.point(i,t[i]);n[i]=e.x,r[i]=e.z}let i=this.lineSpeed;for(let t=0;t<e;t++){let a=(t-6+e)%e,o=(t+6)%e,s=Math.atan2(n[t]-n[a],r[t]-r[a]),c=Math.atan2(n[o]-n[t],r[o]-r[t]),l=Math.abs(ee(c-s))/6+1e-4,u=A[this.surfaceAt(t)];i[t]=Math.min(58,Math.sqrt(u*9.81*.95/l))}for(let t=0;t<2;t++){for(let t=2*e;t>0;t--){let n=t%e,r=(t+1)%e;i[n]=Math.min(i[n],Math.sqrt(i[r]**2+14))}for(let t=0;t<2*e;t++){let n=(t+1)%e,r=t%e;i[n]=Math.min(i[n],Math.sqrt(i[r]**2+9))}}}},A={asphalt:1,wet:.7,cobble:.86,dirt:.74,gravel:.64,sand:.52,grass:.5},j={asphalt:.012,wet:.014,cobble:.018,dirt:.03,gravel:.035,sand:.09,grass:.06};function M(e){let t=10,n=`asphalt`;return e.map(e=>(e[3]!==void 0&&(t=e[3]),e[4]!==void 0&&(n=e[4]),{x:e[0],z:e[1],y:e[2],w:t,s:n}))}function N(e,t,n,r,i){let a=(e,t)=>Math.max(1e-4,Math.hypot(t.x-e.x,t.z-e.z)**.5),o=0+a(e,t),s=o+a(t,n),c=s+a(n,r),l=o+(s-o)*i,u=(e,t,n,r)=>{let i=(l-n)/(r-n);return{x:e.x+(t.x-e.x)*i,z:e.z+(t.z-e.z)*i}},d=u(e,t,0,o),f=u(t,n,o,s),p=u(n,r,s,c),m=u(u(d,f,0,s),u(f,p,o,c),o,s);return[m.x,m.z]}function P(e,t){let n=e.length,r=Float64Array.from(e);for(let i=0;i<n;i++){let a=0;for(let e=-t;e<=t;e++)a+=r[(i+e+n)%n];e[i]=a/(2*t+1)}}function ee(e){for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;return e}function te(e){let t=(Math.PI-Math.asin(Math.min(.95,Math.max(.3,e))))/(Math.PI/2);return{B:Math.tan(Math.PI/(2*t)),C:t}}function ne(e,t){return Math.sin(e.C*Math.atan(e.B*t))}function re(e,t,n,r,i,a,o,s){let c=Math.max(Math.abs(t),3),l=(r-t)/c,u=Math.atan2(n,Math.max(Math.abs(t),1.5)),d=l/o,f=Math.tan(u)/Math.tan(a),p=Math.hypot(d,f);if(p<1e-6||i<=0)return s.fx=0,s.fy=0,s.slide=0,s;let m=i*ne(e,p);return s.fx=m*d/p,s.fy=-m*f/p,s.slide=Math.hypot(r-t,n),s}var ie=1/120,ae=9.81,oe={throttle:0,brake:0,steer:0,handbrake:0,clutch:0,shiftUp:!1,shiftDown:!1,drift:0},se=1.1,ce=e=>e>=2.6?3:e>=1.6?2:+(e>=.8),le=[0,.7,1.2,1.8],ue=7;function de(e,t){let n=()=>({w:0,angle:0,load:0,slide:0,surface:`asphalt`,fx:0,fy:0,onRoad:!0});return{x:t.x,y:t.y,z:t.z,vx:0,vy:0,vz:0,heading:t.heading,yawRate:0,steer:0,wheels:[n(),n(),n(),n()],engineW:0,gear:1,shiftTimer:0,pendingGear:1,clutchIn:!0,boost:0,temp:20,axS:0,ayS:0,grounded:!0,lastGroundY:t.y,hint:t.i,reverseTimer:0,shiftCool:0,driftOn:!1,stab:1,driftDir:0,driftCharge:0,boostTime:0,driftT:0,speed:0,slipAngle:0,wallHit:0,wallGap:99,trackD:0,limiter:!1}}function fe(e,t){let n=e.curve;if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<=n[e][0]){let r=(t-n[e-1][0])/(n[e][0]-n[e-1][0]);return n[e-1][1]+(n[e][1]-n[e-1][1])*r}return n[n.length-1][1]}var pe=60/(2*Math.PI),me=new Map,he={fx:0,fy:0,slide:0};function ge(e,t,n,r,i){let a=ie,o=me.get(t.falloff);o||me.set(t.falloff,o=te(t.falloff));let s=Math.sin(e.heading),c=Math.cos(e.heading),l=e.vx*s+e.vz*c,u=e.vx*c-e.vz*s,d=Math.hypot(l,u),f=!!r.arcade,p=n.drift??0,m=p>.5;if(f&&(m&&e.driftDir===0&&Math.abs(n.steer)>.3&&d>9&&e.grounded&&(e.driftDir=n.steer>0?-1:1,e.driftCharge=0,e.driftT=0),e.driftDir!==0&&(!m||d<6))){let t=ce(e.driftCharge);!m&&t>0&&(e.boostTime=le[t]),e.driftDir=0,e.driftCharge=0}e.stab=(f?e.driftDir!==0||n.handbrake>.1:m||n.handbrake>.1)?0:Math.min(1,e.stab+a/(f?.35:.7)),!f&&m&&!e.driftOn&&d>6&&e.grounded&&(e.yawRate+=-n.steer*.8),e.driftOn=m;let h=i.query(e.x,e.z,e.hint);e.hint=h.i,e.trackD=h.d;let g=h.y;if(e.vy-=ae*a,e.y+=e.vy*a,e.y<=g+.001){let t=(g-e.lastGroundY)/a;e.y=g,e.vy=Math.max(e.vy,Math.min(t,30)),e.grounded=!0}else e.grounded=e.y-g<.05;e.lastGroundY=g;let _=h.i,v=i.n,y=(i.y[(_+2)%v]-i.y[(_-2+v)%v])/4*(i.tx[_]*s+i.tz[_]*c),b=t.gears.length;e.shiftTimer>0&&(e.shiftTimer-=a,e.shiftTimer<=0&&(e.gear=e.pendingGear));let x=n=>{n===e.gear||e.shiftTimer>0||(e.pendingGear=n,e.shiftTimer=t.shiftTime,n<=0&&(e.gear=n,e.shiftTimer=0),e.shiftCool=.8)},S=n.throttle,C=n.brake;if(e.shiftCool>0&&(e.shiftCool-=a),r.autoGear&&e.shiftCool<=0){if(e.gear===-1)S=n.brake,C=n.throttle,n.throttle>.1&&l>-1&&x(1);else{let r=t.gears[e.gear-1]*t.final,i=Math.max(0,l)/t.radius*r*pe,o=e.engineW*pe;if(e.gear<b&&(i>t.engine.redline*.92||o>t.engine.redline*.97&&i>t.engine.redline*.74)&&n.clutch<.5)x(e.gear+1);else if(e.gear>1){let n=t.gears[e.gear-2]*t.final,r=Math.max(0,l)/t.radius*n*pe;i<t.engine.redline*.45&&r<t.engine.redline*.85&&x(e.gear-1)}n.brake>.3&&n.throttle<.1&&l<.6?(e.reverseTimer+=a,e.reverseTimer>.35&&(x(-1),e.reverseTimer=0)):e.reverseTimer=0}}else if(!r.autoGear&&(n.shiftUp&&x(e.gear===-1?0:Math.min(b,(e.shiftTimer>0?e.pendingGear:e.gear)+1)),n.shiftDown)){let t=e.shiftTimer>0?e.pendingGear:e.gear;t>1?x(t-1):t===1?x(0):t===0&&Math.abs(l)<3&&x(-1)}let w=e.shiftTimer>0?0:e.gear,T=w>0?t.gears[w-1]*t.final:w<0?-t.reverse*t.final:0,E=t.engine,D=E.idle/pe,O=E.redline/pe,k=e.engineW*pe;if(E.turboBoost>0){let t=S*Math.min(1,Math.max(0,(k-2200)/2600));e.boost+=(t-e.boost)*Math.min(1,a/(t>e.boost?E.turboLag:.25))}let M=1;E.electric&&(M=1-Math.min(.6,Math.max(0,(e.temp-E.electric.maxTemp*.7)/(E.electric.maxTemp*.3))*.6));let N=E.surface[e.wheels[2].surface]*.5+E.surface[e.wheels[3].surface]*.5;if(e.limiter=e.engineW>=O,f&&e.stab>.5&&S>0&&e.gear>0&&l>6){let n=((e.wheels[2].w+e.wheels[3].w)/2*t.radius-l)/Math.max(4,Math.abs(l));n>.12&&(S*=Math.max(.4,1-(n-.12)*4*e.stab))}e.shiftTimer>0&&(S=0);let P=fe(E,k)*(1+E.turboBoost*e.boost)*M*N*S;e.limiter&&(P=0);let ee=E.curve.reduce((e,t)=>Math.max(e,t[1]),0),ne=Math.max(n.clutch,+(e.shiftTimer>0)),oe=T!==0&&ne<.5,de=t.a+t.b,ge=Math.min(1,a*t.transferRate),ve=t.mass,ye=ve*ae*t.b/de-ve*e.axS*t.cgh/de,be=ve*ae*t.a/de+ve*e.axS*t.cgh/de,xe=ve*e.ayS*t.cgh/t.track,Se=[ye/2-xe*t.rollFront,ye/2+xe*t.rollFront,be/2-xe*(1-t.rollFront),be/2+xe*(1-t.rollFront)],Ce=d>2?Math.atan2(u,Math.abs(l)):0,F=-n.steer*t.steerMax+r.countersteer*Ce*(1-Math.abs(n.steer)*.35);F=Math.max(-t.steerMax,Math.min(t.steerMax,F));let we=f?9:5.5;e.steer+=Math.max(-we*a,Math.min(we*a,F-e.steer));let Te=t.track/2,Ee=[[t.a,Te],[t.a,-Te],[-t.b,Te],[-t.b,-Te]],I=[e.steer-t.toeF,e.steer+t.toeF,-t.toeR,t.toeR],De=0,L=0,R=0,Oe=t.radius,ke=[0,0,0,0],z=[0,0,0,0],Ae=[0,0,0,0];for(let n=0;n<4;n++){let r=e.wheels[n],[a,o]=Ee[n],d=l-e.yawRate*o,m=u+e.yawRate*a,g=Math.cos(I[n]),v=Math.sin(I[n]);ke[n]=d*g+m*v,z[n]=-d*v+m*g;let y=a*s+o*c,b=a*c-o*s,x=h.d+y*i.tz[_]-b*i.tx[_];r.onRoad=Math.abs(x)<=h.half,r.surface=r.onRoad?i.surfaceAt(_):i.def.shoulder;let S=e.grounded?Math.max(30,Se[n]):0;r.load=S;let C=(n<2?t.muF:t.muR)*A[r.surface]*t.surfaceGrip[r.surface];f&&(C*=n<2?1.3:1.18),!f&&n>=2&&p>0&&(C*=1-.4*p);let w=1-.12*(S/(ve*ae/4)-1);Ae[n]=C*S*Math.max(.6,w)}let je=o,Me=o,Ne=(e,n)=>(re(e<2?Me:je,ke[e],z[e],n*Oe,Ae[e],e<2?t.alphaPeakF:t.alphaPeakR,t.kappaPeak,he),he.fx),Pe=(e,t,n,r,i)=>{let o=o=>{let s=0;for(let t of e)s+=Ne(t,o);return i*(o-t)-a*(n-Oe*s-r*Math.sign(o))},s=a*(Math.abs(n)+r+Oe*e.reduce((e,t)=>e+Ae[t],0))/i+1,c=t-s,l=t+s;for(;o(c)>0&&s<1e4;)s*=2,c=t-s;for(;o(l)<0&&s<1e4;)s*=2,l=t+s;for(let e=0;e<22;e++){let e=(c+l)/2;o(e)>0?l=e:c=e}let u=(c+l)/2;return Math.abs(u)<.001?0:u},Fe=C*t.brakeTorque,Ie=e=>Math.min((e<2?Fe*t.brakeBias:Fe*(1-t.brakeBias))/2,Oe*Ae[e]*.9)+(e>=2&&n.handbrake>.1?n.handbrake*t.handbrakeTorque/2:0);for(let t=0;t<2;t++){let n=e.wheels[t];n.w=Pe([t],n.w,0,Ie(t),se)}let B=e.wheels[2],Le=e.wheels[3],Re=(B.w+Le.w)/2,ze=(1+E.turboBoost*e.boost)*M*N,Be=ee*(1+E.turboBoost)*1.3,Ve=(e,n)=>{if(t.diff===`locked`){let t=2*se+n;B.w=Le.w=Pe([2,3],Re,e,Ie(2)+Ie(3),t);return}let r=se+n/2;if(B.w=Pe([2],B.w,e/2,Ie(2),r),Le.w=Pe([3],Le.w,e/2,Ie(3),r),t.diff===`lsd`){let n=B.w-Le.w,i=60+t.diffLock*Math.abs(e)*.9+t.diffLock*400,o=Math.min(Math.abs(n),i*a*2/r),s=(B.w+Le.w)/2,c=n-Math.sign(n)*o;B.w=s+c/2,Le.w=s-c/2}},He=e=>e>=E.redline?0:fe(E,e)*ze*S,Ue=e=>E.electric?.04*ee:(.08+.22*(e/E.redline))*ee*(1-S),We=0;if(oe){let t=Re*T;if(!E.electric&&t<D*1.05){let t=E.idle+S*(E.redline*.42-E.idle);We=He(t)*T*.9,Ve(We,0),e.engineW=t/pe,e.clutchIn=!1}else if(e.clutchIn){let n=Math.max(0,t)*pe;We=(He(n)-Ue(n))*T*.9,Ve(We,E.inertia*T*T),e.engineW=Math.max(0,(B.w+Le.w)/2*T)}else{let n=e.engineW-t,r=Be*Math.sign(n);We=r*T*.9,Ve(We,0),e.engineW+=(P-Ue(k)-r)/E.inertia*a;let i=e.engineW-(B.w+Le.w)/2*T;(Math.sign(i)!==Math.sign(n)||Math.abs(i)<3)&&(e.clutchIn=!0,e.engineW=Math.max(0,(B.w+Le.w)/2*T))}}else if(e.clutchIn=!1,Ve(0,0),e.shiftTimer>0&&e.pendingGear>0){let n=Math.abs(Re*t.gears[e.pendingGear-1]*t.final);e.engineW+=(Math.max(D,n)-e.engineW)*Math.min(1,a*18)}else e.engineW+=(P-Ue(k)*2.2)/E.inertia*a;if(e.engineW=Math.max(E.electric?0:D,Math.min(O*1.02,e.engineW)),E.electric){let t=Math.abs(We)*Math.abs(Re)/1e3;e.temp+=(t*E.electric.heatPerKw*10-E.electric.cool*((e.temp-20)/80))*a,e.temp=Math.max(20,e.temp)}for(let n=0;n<4;n++){let r=e.wheels[n];re(n<2?Me:je,ke[n],z[n],r.w*Oe,Ae[n],n<2?t.alphaPeakF:t.alphaPeakR,t.kappaPeak,he);let i=he.fy,o=ve/4*Math.abs(z[n])/a*.5;i=Math.max(-o,Math.min(o,i));let s=he.fx;r.fx=s,r.fy=i,r.slide=e.grounded?he.slide:0,r.angle+=r.w*a;let c=Math.cos(I[n]),l=Math.sin(I[n]),u=s*c-i*l,d=s*l+i*c;De+=u,L+=d,R+=Ee[n][0]*d-Ee[n][1]*u}let Ge=e.grounded?(j[e.wheels[2].surface]+j[e.wheels[0].surface])/2:0;De-=t.dragK*l*d+Math.sign(l)*Math.min(1,Math.abs(l))*Ge*ve*ae,L-=t.dragK*u*d*3,e.grounded&&(De-=ve*ae*y),e.axS+=(De/ve-e.axS)*ge,e.ayS+=(L/ve-e.ayS)*ge;let Ke=(De*s+L*c)/ve,qe=(De*c-L*s)/ve;if(e.vx+=Ke*a,e.vz+=qe*a,e.yawRate+=R/t.iz*a,f&&e.grounded&&d>2&&e.stab>0){let n=1.3*ae/Math.max(1,Math.abs(l)),r=Math.max(-n,Math.min(n,l*Math.tan(e.steer)/(t.a+t.b)));e.yawRate+=(r-e.yawRate)*Math.min(1,10*e.stab*a);let i=(e.vx*c-e.vz*s)*(1-Math.min(1,6*e.stab*a)),o=e.vx*s+e.vz*c;e.vx=o*s+i*c,e.vz=o*c-i*s}if(f&&e.driftDir!==0){let r=e.driftDir,i=Math.max(-1,Math.min(1,-n.steer*r)),o=Math.hypot(e.vx,e.vz);e.driftT+=a;let u=Math.min(1,e.driftT/.6),f=u*u*(3-2*u),p=1.3*ae/Math.max(1,Math.abs(l)),m=Math.max(-p,Math.min(p,l*Math.tan(e.steer)/(t.a+t.b))),h=m+(r*(.4+.3*(i+1))*Math.min(2.4,17/Math.max(5,o))-m)*f;e.yawRate+=(h-e.yawRate)*Math.min(1,4*a);let g=e.vx*s+e.vz*c,_=e.vx*c-e.vz*s,v=Math.atan2(_,Math.max(.5,g)),y=v+(-r*.42*f-v)*Math.min(1,3*a),b=n.throttle>.3?Math.max(o,d*(1-.1*a)):o;e.vx=b*(Math.cos(y)*s+Math.sin(y)*c),e.vz=b*(Math.cos(y)*c-Math.sin(y)*s),e.grounded&&(e.driftCharge+=a*(.7+.5*Math.max(0,i)))}e.boostTime>0&&(e.boostTime-=a,e.vx+=s*ue*a,e.vz+=c*ue*a),e.grounded||(e.yawRate*=.999),d<1&&Math.abs(e.yawRate)<.5&&(e.yawRate*=.9),e.heading+=e.yawRate*a,e.x+=e.vx*a,e.z+=e.vz*a,e.wallHit=0,_e(e,t,i),l=e.vx*Math.sin(e.heading)+e.vz*Math.cos(e.heading),u=e.vx*Math.cos(e.heading)-e.vz*Math.sin(e.heading),e.speed=Math.hypot(l,u),e.slipAngle=e.speed>3?Math.atan2(u,Math.max(.1,l)):0}function _e(e,t,n){let r=n.query(e.x,e.z,e.hint),i=r.i,a=n.tz[i],o=-n.tx[i],s=Math.sin(e.heading),c=Math.cos(e.heading),l=t.length/2,u=t.width/2,d=-1/0,f=1/0,p=0,m=0;for(let[e,t]of[[l,u],[l,-u],[-l,u],[-l,-u]]){let n=e*s+t*c,i=e*c-t*s,l=r.d+n*a+i*o;for(let t of[1,-1]){let n=t*l-r.wall;f=Math.min(f,-n),n>d&&(d=n,p=e,m=t)}}if(e.wallGap=f,d<=0)return;let h=m*a,g=m*o;e.x-=h*d,e.z-=g*d;let _=e.vx*h+e.vz*g;if(_>0){e.vx-=1.25*_*h,e.vz-=1.25*_*g;let t=-g,n=h,r=e.vx*t+e.vz*n,i=Math.min(1,_*.06);e.vx-=t*r*i*.5,e.vz-=n*r*i*.5;let a=Math.sin(e.heading)*h+Math.cos(e.heading)*g;e.yawRate+=-m*Math.sign(p)*_*.18*(1-Math.abs(a)*.5),e.wallHit=_}}var ve=e=>e.engineW*pe,ye=Math.PI/180;function be(e){return{pressureF:30,pressureR:30,camberF:-2,camberR:-1,toeF:0,toeR:.1,springF:5,springR:5,damperF:5,damperR:5,arbF:5,arbR:5,finalDrive:e.finalDrive,gearSpread:1,diffType:`lsd`,diffLock:.5,steerAngle:e.steerAngle,brakeBias:.62}}function xe(e){return{color1:e.color,color2:`#22262e`,finish:`gloss`,frontBumper:0,rearBumper:0,skirts:0,spoiler:0,hood:0,wheel:0,wheelColor:`#c9ced6`,wheelSize:17,rideHeight:0,camber:0,tint:.35,headlight:`#fff6e0`,underglow:``,decals:[]}}function Se(e){let t=y(e),n=Object.fromEntries(E.map(e=>[e,0]));return{carId:e,engine:t.engine,upgrades:n,tires:`street`,tuning:be(t),visual:xe(t),setups:[]}}var Ce={pressureF:[20,40,.5],pressureR:[20,40,.5],camberF:[-6,1,.1],camberR:[-5,1,.1],toeF:[-1,1,.05],toeR:[-1,1,.05],springF:[1,10,.5],springR:[1,10,.5],damperF:[1,10,.5],damperR:[1,10,.5],arbF:[1,10,.5],arbR:[1,10,.5],finalDrive:[2.6,5.5,.05],gearSpread:[.8,1.2,.01],diffLock:[0,1,.05],steerAngle:[30,70,1],brakeBias:[.4,.75,.01]};function F(e){let t=y(e.carId),n=b(e.engine);return(t.mass+n.mass)*(1-.04*e.upgrades.weight)}function we(e){let t=y(e.carId),n=b(e.engine),r=b(t.engine),i=e.upgrades,a=e.tuning,o=t.mass+r.mass,s=n.mass-r.mass,c=t.enginePos<0?.85:.25,l=Math.min(.62,Math.max(.36,(t.weightFront*o+s*c)/(o+s))),u=F(e),d=t.wheelbase,f=d*(1-l),p=d*l,m=!!n.electric,h=t.engineTune*(1+.03*i.exhaust+.03*i.intake+.04*i.ecu),g=n.turbo?.boost??0,_=n.turbo?.lag??.6;m?h*=1+.05*i.turbo:n.turbo?(g+=.12*i.turbo,_+=.04*i.turbo):i.turbo>0&&(g=.1*i.turbo,_=.65);let x=n.redline+(m?0:150*i.ecu),S=n.curve.map(([e,t])=>[e,t*h]);!m&&i.ecu>0&&S.push([x,S[S.length-1][1]*.92]);let C=v.tires[e.tires],w=1+.02*i.suspension,T=e=>1-((e-30)/10)**2*.08,E=e=>1+.025*Math.min(-e,3)-.035*Math.max(0,-e-3)-.05*Math.max(0,e),D=1.05*t.grip*w,O=m?[1]:t.gears.map((e,t,n)=>{let r=n[Math.floor(n.length/2)];return r*(e/r)**+a.gearSpread}),k=m?7.6*(a.finalDrive/t.finalDrive):a.finalDrive,A=Math.min(a.steerAngle,t.steerAngle+18)*ye,j=.45+.14*i.diff,M=(a.springF+a.springR)/2,N=(a.damperF+a.damperR)/2;return{mass:u,iz:u*((f*f+p*p)/2+.35),a:f,b:p,track:t.track,cgh:t.cgHeight*(1-.02*i.suspension),radius:t.wheelRadius,steerMax:A,gears:O,reverse:3.3,final:k,shiftTime:.24-.04*i.gearbox,engine:{curve:S,idle:n.idle,redline:x,inertia:n.inertia,turboBoost:m?0:g,turboLag:_,electric:n.electric,surface:n.surface},diff:a.diffType,diffLock:Math.min(j,a.diffLock),brakeTorque:u*3.3*(1+.12*i.brakes),brakeBias:a.brakeBias,handbrakeTorque:3200,muF:D*T(a.pressureF)*E(a.camberF),muR:D*T(a.pressureR)*E(a.camberR),surfaceGrip:C.grip,falloff:C.falloff,alphaPeakF:7.5*ye*(1-(a.pressureF-30)*.01),alphaPeakR:8.5*ye*(1-(a.pressureR-30)*.01),kappaPeak:.1,toeF:a.toeF*ye,toeR:a.toeR*ye,rollFront:Math.min(.72,Math.max(.28,.5+(a.arbF-a.arbR)*.03+(a.springF-a.springR)*.012)),transferRate:5+M*.9+N*.6+i.suspension,rollGain:Math.max(.02,.085-M*.005-i.suspension*.006),dragK:.6*t.dragCoef*2*(1+(e.visual.spoiler>0?.05:0)),length:t.body.length,width:t.body.width}}function Te(e){let t=we(e),n=t.engine,r=0,i=0;for(let e=Math.max(500,n.idle);e<=n.redline;e+=100){let t=fe(n,e)*(1+n.turboBoost);i=Math.max(i,t),r=Math.max(r,t*e/9549)}let a=Math.cbrt(r*1e3*.85/t.dragK),o=t.gears[t.gears.length-1]*t.final,s=n.redline/60*2*Math.PI/o*t.radius,c=Math.min(a,s)*3.6,l=r/(t.mass/1e3),u=(t.muF+t.muR)/2,d=e=>Math.max(.3,Math.min(10,e)),f=d((v.tires[e.tires].falloff-.6)*18+(t.steerMax/ye-35)*.12+Math.min(4,l/45)+(t.diff===`open`?-1:t.diff===`locked`?1:.5)),p={power:d(r/42),weight:d(10-(t.mass-850)/110),grip:d((u-.85)*22+2),accel:d(l/32),speed:d((c-150)/16),drift:f},m=Math.round(Math.max(100,Math.min(999,100+l*1.5+(u-1)*500+(c-200)*.8+p.drift*5))),h=m<400?`D`:m<500?`C`:m<600?`B`:m<700?`A`:`S`;return{kw:r,hp:r*1.341,torque:i,mass:t.mass,weightFront:t.b/(t.a+t.b),topSpeed:c,bars:p,pi:m,cls:h}}var Ee=[`D`,`C`,`B`,`A`,`S`],I=(e,t)=>Ee.indexOf(e)<=Ee.indexOf(t),De=`derrape.`;function L(e,t){try{let n=localStorage.getItem(De+e);return n?{...t,...JSON.parse(n)}:t}catch{return t}}function R(e,t){try{localStorage.setItem(De+e,JSON.stringify(t))}catch{}}var Oe=5e3;function ke(){let e=m[0].id;return{v:1,money:Oe,cars:{[e]:Se(e)},current:e,career:{},records:{},name:`Piloto`+Math.floor(Math.random()*900+100)}}var z=L(`save`,ke());z.cars[z.current]||(z.current=Object.keys(z.cars)[0]??m[0].id),z.cars[z.current]||(z.cars[z.current]=Se(z.current));for(let e of Object.keys(z.cars)){let t=Se(z.cars[e].carId),n=z.cars[e];z.cars[e]={...t,...n,upgrades:{...t.upgrades,...n.upgrades},tuning:{...t.tuning,...n.tuning},visual:{...t.visual,...n.visual},setups:n.setups??[]}}function Ae(){R(`save`,z)}function je(e){e(z),Ae()}var Me=()=>z.cars[z.current];function Ne(){z=ke(),Ae()}var Pe=(e,t,n)=>`${e}:${t?`inv`:`nor`}:${n}`;function Fe(e,t){try{let n=localStorage.getItem(`${De}ghost.${e}.${t?`inv`:`nor`}`);return n?JSON.parse(n):null}catch{return null}}function Ie(e,t,n){try{localStorage.setItem(`${De}ghost.${e}.${t?`inv`:`nor`}`,JSON.stringify({...n,frames:n.frames.map(e=>Math.round(e*100)/100)}))}catch{}}var B={quality:`medium`,resScale:1,shadows:!0,fpsMax:0,volMaster:.8,volMusic:.5,volEngine:.8,volSfx:.8,autoGear:!0,countersteer:.5,arcade:!0,camera:`chase`,showMinimap:!0,showGhost:!0,...L(`settings`,{})};function Le(e){B={...B,...e},R(`settings`,B)}var Re=null,ze,Be,Ve,He,Ue;function We(){if(Re)return Re;try{Re=new AudioContext}catch{return null}ze=Re.createGain(),ze.connect(Re.destination),Be=Re.createGain(),Be.connect(ze),Ve=Re.createGain(),Ve.connect(ze),He=Re.createGain(),He.connect(ze),Ue=Re.createBuffer(1,Re.sampleRate*2,Re.sampleRate);let e=Ue.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;return Ke(),Re}function Ge(){let e=We();e&&e.state===`suspended`&&e.resume()}function Ke(){Re&&(ze.gain.value=B.volMaster,Be.gain.value=B.volMusic*.5,Ve.gain.value=B.volEngine*.6,He.gain.value=B.volSfx)}function qe(){let e=Re.createBufferSource();return e.buffer=Ue,e.loop=!0,e.loopStart=Math.random(),e}function Je(e){let t=Re.createWaveShaper(),n=new Float32Array(256);for(let t=0;t<256;t++){let r=t/255*2-1;n[t]=Math.tanh(r*e)}return t.curve=n,t}var Ye=class{oscs=[];out;filter;body;turbo=null;turboGain=null;lope=null;lopeOsc=null;pan;kind;lastBoost=0;lastThrottle=0;stopped=!1;constructor(e,t){let n=We();this.kind=e,this.out=n.createGain(),this.out.gain.value=0,this.pan=n.createStereoPanner(),this.out.connect(this.pan).connect(Ve),this.filter=n.createBiquadFilter(),this.filter.type=`lowpass`,this.filter.Q.value=e===`rotary`?6:1.2,this.body=n.createGain();let r=Je(e===`v8`?3:e===`electric`?1:2.2);this.body.connect(r).connect(this.filter).connect(this.out);let i=(e,t,r=0)=>{let i=n.createOscillator();i.type=e,i.detune.value=r;let a=n.createGain();a.gain.value=t,i.connect(a).connect(this.body),i.start(),this.oscs.push(i)};if(e===`electric`)i(`sine`,.5),i(`sine`,.18),i(`triangle`,.08);else if(e===`rotary`)i(`square`,.35),i(`sawtooth`,.3,8),i(`sawtooth`,.15,-1200);else if(e===`v8`){i(`sawtooth`,.45),i(`sawtooth`,.35,-1200),i(`square`,.12,7),this.lope=n.createGain(),this.lopeOsc=n.createOscillator(),this.lopeOsc.type=`sine`;let e=n.createGain();e.gain.value=.35,this.lopeOsc.connect(e).connect(this.lope.gain),this.lopeOsc.start()}else e===`v6`?(i(`sawtooth`,.4),i(`triangle`,.3,-1200),i(`sawtooth`,.12,12)):(i(`sawtooth`,.4),i(`square`,.25,-1200),i(`sawtooth`,.1,5));t&&(this.turbo=n.createOscillator(),this.turbo.type=`sine`,this.turboGain=n.createGain(),this.turboGain.gain.value=0,this.turbo.connect(this.turboGain).connect(this.out),this.turbo.start())}update(e,t,n=0){if(!Re||this.stopped)return;let r=Re.currentTime,i=Math.max(this.kind===`electric`?300:600,e.rpm),a=this.kind===`v8`?4:this.kind===`v6`?3:this.kind===`electric`?6:2,o=i/60*a,s=this.kind===`electric`?[1,2,3.01]:[1,1,1];this.oscs.forEach((e,t)=>e.frequency.setTargetAtTime(o*s[t]*(this.kind,1),r,.02)),this.lopeOsc&&this.lopeOsc.frequency.setTargetAtTime(i/120,r,.05);let c=.35+.65*e.throttle,l=(this.kind===`electric`?2e3:500)+e.throttle*2600+i/9e3*1800+e.exhaust*300;this.filter.frequency.setTargetAtTime(l,r,.04);let u=t*c*(.55+e.exhaust*.06);e.limiter&&(u*=.6+Math.random()*.4),this.out.gain.setTargetAtTime(u*.5,r,.03),this.pan.pan.setTargetAtTime(Math.max(-1,Math.min(1,n)),r,.05),this.turbo&&this.turboGain&&(this.turbo.frequency.setTargetAtTime(1800+e.boost*4200,r,.05),this.turboGain.gain.setTargetAtTime(e.boost*.05*t,r,.05),this.lastBoost>.4&&e.throttle<.2&&this.lastThrottle>.6&&Xe(t)),this.kind!==`electric`&&this.lastThrottle>.8&&e.throttle<.1&&i>5e3&&Math.random()<.5+e.exhaust*.1&&Ze(t*(.5+e.exhaust*.15)),this.lastBoost=e.boost,this.lastThrottle=e.throttle}stop(){if(this.stopped)return;this.stopped=!0;let e=Re.currentTime;this.out.gain.setTargetAtTime(0,e,.05),setTimeout(()=>{this.oscs.forEach(e=>e.stop()),this.turbo?.stop(),this.lopeOsc?.stop(),this.out.disconnect()},300)}};function Xe(e){let t=Re,n=qe(),r=t.createBiquadFilter();r.type=`bandpass`,r.frequency.value=3e3,r.Q.value=1.5;let i=t.createGain(),a=t.currentTime;i.gain.setValueAtTime(.18*e,a),i.gain.exponentialRampToValueAtTime(.001,a+.35),r.frequency.exponentialRampToValueAtTime(900,a+.35),n.connect(r).connect(i).connect(He),n.start(),n.stop(a+.4)}function Ze(e){let t=Re,n=t.currentTime,r=2+Math.floor(Math.random()*3);for(let i=0;i<r;i++){let r=qe(),a=t.createBiquadFilter();a.type=`lowpass`,a.frequency.value=700;let o=t.createGain(),s=n+.05+i*(.06+Math.random()*.05);o.gain.setValueAtTime(0,s),o.gain.linearRampToValueAtTime(.35*e,s+.005),o.gain.exponentialRampToValueAtTime(.001,s+.07),r.connect(a).connect(o).connect(He),r.start(s),r.stop(s+.1)}}var Qe=class{squeal;squealF;crunch;crunchF;wind;srcs=[];constructor(){let e=We(),t=(t,n,r)=>{let i=qe(),a=e.createBiquadFilter();a.type=t,a.frequency.value=n,a.Q.value=r;let o=e.createGain();return o.gain.value=0,i.connect(a).connect(o).connect(He),i.start(),this.srcs.push(i),{f:a,g:o}},n=t(`bandpass`,1100,7);this.squeal=n.g,this.squealF=n.f;let r=t(`lowpass`,500,.7);this.crunch=r.g,this.crunchF=r.f,this.wind=t(`lowpass`,400,.5).g}update(e,t,n,r){if(!Re)return;let i=Re.currentTime,a=n===`asphalt`||n===`wet`||n===`cobble`,o=Math.min(1,Math.max(0,(e-2)/10)),s=n===`wet`?.4:1;this.squeal.gain.setTargetAtTime(a?o*.22*r*s:0,i,.05),this.squealF.frequency.setTargetAtTime(900+o*500+Math.sin(i*7)*60,i,.05);let c=a?n===`cobble`?.15:0:1,l=Math.min(1,t/30);this.crunch.gain.setTargetAtTime((l*.12+o*.3)*c*r,i,.06),this.crunchF.frequency.setTargetAtTime(n===`gravel`?1400:n===`sand`?450:800,i,.1),this.wind.gain.setTargetAtTime(Math.min(1,t/60)**2*.25*r,i,.1)}stop(){this.srcs.forEach(e=>{try{e.stop()}catch{}}),this.squeal.disconnect(),this.crunch.disconnect(),this.wind.disconnect()}};function $e(e,t=1){let n=We();if(!n)return;let r=n.currentTime,i=(e,t,i=`sine`,a=.2,o=0,s=0)=>{let c=n.createOscillator();c.type=i,c.frequency.setValueAtTime(e,r+o),s&&c.frequency.exponentialRampToValueAtTime(e*s,r+o+t);let l=n.createGain();l.gain.setValueAtTime(0,r+o),l.gain.linearRampToValueAtTime(a,r+o+.01),l.gain.exponentialRampToValueAtTime(.001,r+o+t),c.connect(l).connect(He),c.start(r+o),c.stop(r+o+t+.05)};switch(e){case`click`:i(900,.05,`square`,.06);break;case`shift`:i(180,.06,`square`,.08);break;case`hit`:{let e=qe(),a=n.createBiquadFilter();a.type=`lowpass`,a.frequency.value=600;let o=n.createGain();o.gain.setValueAtTime(Math.min(.8,.2+t*.06),r),o.gain.exponentialRampToValueAtTime(.001,r+.35),e.connect(a).connect(o).connect(He),e.start(),e.stop(r+.4),i(70,.25,`sine`,Math.min(.6,t*.05));break}case`money`:i(1320,.12,`square`,.07),i(1760,.25,`square`,.07,.08);break;case`combo`:i(660,.1,`triangle`,.12),i(990,.18,`triangle`,.12,.07);break;case`clip`:i(1200,.08,`square`,.08),i(1800,.12,`square`,.08,.05);break;case`lost`:i(300,.35,`sawtooth`,.1,0,.5);break;case`countdown`:i(660,.15,`square`,.1);break;case`go`:i(1320,.4,`square`,.12);break;case`checkpoint`:i(880,.08,`triangle`,.1),i(1175,.1,`triangle`,.1,.06);break;case`finish`:[523,659,784,1047].forEach((e,t)=>i(e,.3,`square`,.08,t*.1))}}var et=0,tt=!1,nt=[[57,60,64],[53,57,60],[55,59,62],[52,55,59]];function rt(){let e=We();if(!e||tt)return;tt=!0;let t=0,n=e.currentTime+.1,r=60/104/4,i=e=>440*2**((e-69)/12),a=(t,n,r,i,a,o=3e3)=>{let s=e.createOscillator();s.type=i,s.frequency.value=t;let c=e.createBiquadFilter();c.type=`lowpass`,c.frequency.value=o;let l=e.createGain();l.gain.setValueAtTime(0,n),l.gain.linearRampToValueAtTime(a,n+.01),l.gain.exponentialRampToValueAtTime(.001,n+r),s.connect(c).connect(l).connect(Be),s.start(n),s.stop(n+r+.05)},o=(t,n)=>{if(n===`k`){a(110,t,.18,`sine`,.5);return}let r=qe(),i=e.createBiquadFilter();i.type=n===`h`?`highpass`:`bandpass`,i.frequency.value=n===`h`?7e3:1800;let o=e.createGain();o.gain.setValueAtTime(n===`h`?.05:.18,t),o.gain.exponentialRampToValueAtTime(.001,t+(n===`h`?.04:.15)),r.connect(i).connect(o).connect(Be),r.start(t),r.stop(t+.2)},s=()=>{if(tt){for(;n<e.currentTime+.25;){let e=Math.floor(t/16)%4,s=t%16,c=nt[e];s%4==0&&o(n,`k`),(s===4||s===12)&&o(n,`s`),s%2==1&&o(n,`h`),s%2==0&&a(i(c[0]-24),n,r*1.6,`sawtooth`,.12,500),s===0&&c.forEach(e=>a(i(e),n,r*15,`sawtooth`,.035,1800)),[0,3,6,10,12].includes(s)&&t%64>=32&&a(i(c[s/3%3|0]+12),n,r*2,`square`,.03,2500),n+=r,t++}et=window.setTimeout(s,60)}};s()}function it(){tt=!1,clearTimeout(et)}var at=[`throttle`,`brake`,`left`,`right`,`drift`,`handbrake`,`shiftUp`,`shiftDown`,`clutch`,`camera`,`lookBack`,`reset`,`pause`,`chat`],ot={throttle:`Acelerar`,brake:`Frenar / reversa`,left:`Girar a la izquierda`,right:`Girar a la derecha`,drift:`Derrapar`,handbrake:`Freno de mano`,shiftUp:`Subir cambio`,shiftDown:`Bajar cambio`,clutch:`Embrague`,camera:`Cambiar cámara`,lookBack:`Mirar atrás (mantener)`,reset:`Volver al último checkpoint`,pause:`Pausa`,chat:`Chat (online)`},st={keyboard:{throttle:[`KeyW`,`ArrowUp`],brake:[`KeyS`,`ArrowDown`],left:[`KeyA`,`ArrowLeft`],right:[`KeyD`,`ArrowRight`],drift:[`ShiftLeft`,`ShiftRight`],handbrake:[`Space`],shiftUp:[`KeyE`],shiftDown:[`KeyQ`],clutch:[`KeyF`],camera:[`KeyC`],lookBack:[`ControlLeft`,`ControlRight`],reset:[`KeyR`],pause:[`Escape`,`KeyP`],chat:[`KeyT`]},gamepad:{throttle:[`b7`],brake:[`b6`],left:[`a0-`],right:[`a0+`],drift:[`b4`],handbrake:[`b0`],shiftUp:[`b5`],shiftDown:[`b2`],clutch:[`b1`],camera:[`b3`],lookBack:[`b10`],reset:[`b8`],pause:[`b9`],chat:[]},deadzone:.12,curve:1.6,triggerSens:1,steerMode:`progressive`,keySteerSpeed:5,vibration:.7},ct=`derrape.controls`;function lt(){try{let e=localStorage.getItem(ct);if(!e)return structuredClone(st);let t=JSON.parse(e),n=(e,n)=>{let r=st,i=[[t.keyboard,r.keyboard,e],[t.gamepad??{},r.gamepad,n]];for(let[e,t,n]of i)for(let r of Object.keys(e))e[r]=e[r].filter(e=>!n.includes(e)),!e[r].length&&t[r]&&(e[r]=[...t[r]].filter(e=>!n.includes(e)))};return t.keyboard&&!t.keyboard.drift&&(t.gamepad?.handbrake&&(t.gamepad.handbrake=t.gamepad.handbrake.filter(e=>e!==`b2`)),n([`ShiftLeft`,`ShiftRight`],[`b4`])),t.keyboard&&!t.keyboard.lookBack&&n([`ControlLeft`,`ControlRight`],[`b10`]),{...structuredClone(st),...t,keyboard:{...st.keyboard,...t.keyboard},gamepad:{...st.gamepad,...t.gamepad}}}catch{return structuredClone(st)}}var ut=lt();function dt(e){ut=e,localStorage.setItem(ct,JSON.stringify(e))}function ft(e){let t=structuredClone(ut),n=structuredClone(st);(e===`keyboard`||e===`all`)&&(t.keyboard=n.keyboard),(e===`gamepad`||e===`all`)&&(t.gamepad=n.gamepad,t.deadzone=n.deadzone,t.curve=n.curve,t.triggerSens=n.triggerSens,t.vibration=n.vibration),e===`all`&&(t.steerMode=n.steerMode,t.keySteerSpeed=n.keySteerSpeed),dt(t)}var pt=[`A`,`B`,`X`,`Y`,`LB`,`RB`,`LT`,`RT`,`Back`,`Start`,`LS`,`RS`,`↑ cruceta`,`↓ cruceta`,`← cruceta`,`→ cruceta`,`Guía`],mt=[`✕`,`○`,`□`,`△`,`L1`,`R1`,`L2`,`R2`,`Share`,`Options`,`L3`,`R3`,`↑`,`↓`,`←`,`→`,`PS`];function ht(e,t){if(!e)return`—`;if(t===`gamepad`){let t=/playstation|dualshock|dualsense|054c/i.test(yt);if(e.startsWith(`b`))return(t?mt:pt)[Number(e.slice(1))]??`Botón ${e.slice(1)}`;let n=Number(e.slice(1,-1)),r=e.slice(-1);return`${[`Stick izq. ←→`,`Stick izq. ↑↓`,`Stick der. ←→`,`Stick der. ↑↓`][n]??`Eje `+n} ${r===`+`?`+`:`−`}`}let n={Space:`Espacio`,ArrowUp:`↑`,ArrowDown:`↓`,ArrowLeft:`←`,ArrowRight:`→`,Escape:`Esc`,Enter:`Enter`,ShiftLeft:`Shift`,ShiftRight:`Shift der.`,ControlLeft:`Ctrl`,ControlRight:`Ctrl der.`,AltLeft:`Alt`,AltRight:`AltGr`,Tab:`Tab`,Backspace:`⌫`,CapsLock:`Bloq Mayús`};return n[e]?n[e]:e.startsWith(`Key`)?e.slice(3):e.startsWith(`Digit`)?e.slice(5):e.startsWith(`Numpad`)?`Num `+e.slice(6):e}function gt(e){return ht((vt===`gamepad`?ut.gamepad:ut.keyboard)[e].find(Boolean)??``,vt)}var _t=new Set,vt=`keyboard`,yt=``,bt=new Set,xt=()=>vt;function St(e){return bt.add(e),()=>bt.delete(e)}function Ct(e){e!==vt&&(vt=e,document.body.dataset.device=e,bt.forEach(t=>t(e)))}var wt=null,Tt=`keyboard`;function Et(e){return Tt=e,new Promise(e=>{wt=t=>{wt=null,e(t===`\0`?null:t)}})}function Dt(){wt&&wt(`\0`)}window.addEventListener(`keydown`,e=>{if(Ct(`keyboard`),wt){if(e.preventDefault(),e.stopPropagation(),Tt!==`keyboard`){e.code===`Escape`&&wt(`\0`);return}wt(e.code===`Escape`?`\0`:e.code===`Delete`||e.code===`Backspace`?``:e.code)}else e.target?.closest?.(`input, textarea, select`)||(_t.add(e.code),Ot&&At(e.code)&&e.preventDefault())},!0),window.addEventListener(`keyup`,e=>_t.delete(e.code)),window.addEventListener(`blur`,()=>_t.clear()),window.addEventListener(`mousemove`,()=>Ct(`keyboard`)),window.addEventListener(`gamepadconnected`,e=>{yt=e.gamepad.id});var Ot=!1;function kt(e){Ot=e,e||_t.clear()}function At(e){return at.some(t=>ut.keyboard[t].includes(e))||e===`Space`||e.startsWith(`Arrow`)}function jt(){let e=navigator.getGamepads?.()??[];for(let t of e)if(t&&t.connected)return yt=t.id,t;return null}var Mt=[],Nt=[];function Pt(e,t){if(t.startsWith(`b`)){let n=e.buttons[Number(t.slice(1))];return n?Math.max(n.value,+!!n.pressed):0}let n=e.axes[Number(t.slice(1,-1))]??0,r=t.endsWith(`+`)?1:-1;return Math.max(0,n*r)}function Ft(e,t){let n=0,r=0;for(let t of ut.keyboard[e])t&&_t.has(t)&&(n=1);if(t)for(let n of ut.gamepad[e])n&&(r=Math.max(r,Pt(t,n)));return{key:n,pad:r}}var It={},Lt={};function Rt(){let e=jt();if(e){let t=e.buttons.map(e=>e.pressed||e.value>.4?1:0),n=e.axes.some((e,t)=>Math.abs(e-(Nt[t]??0))>.35&&Math.abs(e)>.5);if((t.some((e,t)=>e&&!Mt[t])||n)&&Ct(`gamepad`),wt&&Tt===`gamepad`){let n=t.findIndex((e,t)=>e&&!Mt[t]);if(n>=0)wt(`b`+n);else{let t=e.axes.findIndex((e,t)=>Math.abs(e)>.7&&Math.abs(Nt[t]??0)<=.7);t>=0&&wt(`a${t}${e.axes[t]>0?`+`:`-`}`)}}Mt=t,Nt=[...e.axes]}for(let t of at){let n=Ft(t,wt?null:e),r=!!((n.key||n.pad>.5)&&!wt);It[t]=r&&!Lt[t],Lt[t]=r}}var zt=e=>!!It[e],Bt=e=>!!Lt[e],Vt=0;function Ht(e,t){let n=jt(),r=Ft(`throttle`,n),i=Ft(`brake`,n),a=Ft(`left`,n),o=Ft(`right`,n),s=Ft(`handbrake`,n),c=Ft(`clutch`,n),l=Ft(`drift`,n),u=e=>Math.min(1,e**(1/ut.triggerSens)),d=o.pad-a.pad,f=0;if(Math.abs(d)>.001&&!a.key&&!o.key){let e=Math.abs(d),t=e<=ut.deadzone?0:((e-ut.deadzone)/(1-ut.deadzone))**ut.curve;f=Math.sign(d)*t,Vt=f}else{let t=o.key-a.key,n=ut.keySteerSpeed*(t===0||Math.sign(t)!==Math.sign(Vt)?1.6:1);Vt+=Math.max(-n*e,Math.min(n*e,t-Vt)),f=Vt}return ut.steerMode===`progressive`&&(f*=1/(1+Math.max(0,t-15)*.012)),{throttle:Math.max(r.key,u(r.pad)),brake:Math.max(i.key,u(i.pad)),steer:Math.max(-1,Math.min(1,f)),handbrake:Math.max(s.key,+(s.pad>.3)),clutch:Math.max(c.key,+(c.pad>.3)),drift:Math.max(l.key,+(l.pad>.3)),shiftUp:zt(`shiftUp`),shiftDown:zt(`shiftDown`)}}function Ut(e,t,n){let r=jt(),i=ut.vibration;!r?.vibrationActuator||i<=0||r.vibrationActuator.playEffect(`dual-rumble`,{duration:n,strongMagnitude:Math.min(1,e*i),weakMagnitude:Math.min(1,t*i)}).catch(()=>{})}function Wt(e,t,n){if(!t)return null;let r=e===`keyboard`?ut.keyboard:ut.gamepad;for(let e of at)if(e!==n&&r[e].includes(t))return e;return null}var Gt=new Map,Kt,qt=void 0;function Jt(e){Kt=e,document.addEventListener(`pointerdown`,Ge,{once:!1}),document.addEventListener(`keydown`,Ge,{once:!1}),requestAnimationFrame(sn)}function Yt(e,t){Gt.set(e,t)}function Xt(e,t={}){typeof qt==`function`&&qt(),qt=void 0,tn(),Kt.innerHTML=``;let n=Gt.get(e);if(!n)throw Error(`Pantalla desconocida: `+e);qt=n(Kt,t),un=performance.now()+250,an()}function Zt(e,t=``,n=``){let r=document.createElement(e);return t&&(r.className=t),n&&(r.innerHTML=n),r}var V=e=>String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),Qt=e=>`$`+Math.round(e).toLocaleString(`es-AR`);function $t(e,t=`info`){let n=document.querySelector(`.avisos`);n||(n=Zt(`div`,`avisos`),document.body.appendChild(n));let r=Zt(`div`,`aviso `+t);r.textContent=e,n.appendChild(r),setTimeout(()=>r.classList.add(`fuera`),2600),setTimeout(()=>r.remove(),3100)}var en=null;function tn(){en?.remove(),en=null}function nn(e,t){tn();let n=Zt(`div`,`modal-fondo`),r=Zt(`div`,`modal`,e),i=Zt(`div`,`modal-botones`);for(let e of t){let t=Zt(`button`,`btn `+(e.cls??``),V(e.text));t.addEventListener(`click`,()=>{H(),e.action?.()!==!0&&tn()}),i.appendChild(t)}return r.appendChild(i),n.appendChild(r),document.body.appendChild(n),en=n,un=performance.now()+250,an(r),r}function H(){$e(`click`)}function rn(e=en??Kt){return[...e.querySelectorAll(`button:not([disabled]), [data-nav], input, select, a[href]`)].filter(e=>e.offsetParent!==null&&!e.closest(`[data-nonav]`))}function an(e){xt()===`gamepad`&&setTimeout(()=>rn(e)[0]?.focus(),30)}var on=0;function sn(e){requestAnimationFrame(sn);let t=document.body.dataset.ingame===`1`;t||Rt();let n=[...navigator.getGamepads?.()??[]].find(e=>e&&e.connected);if(!n)return;let r=!!n.buttons[0]?.pressed,i=!!n.buttons[1]?.pressed,a=r&&!cn,o=i&&!ln;if(cn=r,ln=i,t&&!en)return;let s=rn();if(!s.length)return;let c=document.activeElement,l=s.indexOf(c),u=n.axes[0]??0,d=n.axes[1]??0,f=n.buttons[12]?.pressed||d<-.6,p=n.buttons[13]?.pressed||d>.6,m=n.buttons[14]?.pressed||u<-.6,h=n.buttons[15]?.pressed||u>.6;if((f||p||m||h)&&e>on){if(on=e+170,c?.tagName===`INPUT`&&c.type===`range`&&(m||h)){let e=c,t=Number(e.step)||1;e.value=String(Number(e.value)+(h?t:-t)),e.dispatchEvent(new Event(`input`,{bubbles:!0})),e.dispatchEvent(new Event(`change`,{bubbles:!0}));return}l=l<0?0:(l+(p||h?1:-1)+s.length)%s.length,s[l].focus(),s[l].scrollIntoView({block:`nearest`})}else f||p||m||h||(on=0);e<un||(a&&c&&s.includes(c)?(un=e+200,c.click()):(!t&&zt(`pause`)||o)&&(un=e+200,document.querySelector(`.modal [data-back], [data-back]`)?.click()))}var cn=!0,ln=!0,un=0,dn=1e3,fn=1001,pn=1002,mn=1003,hn=1004,gn=1005,_n=1006,vn=1007,yn=1008,bn=1009,xn=1010,Sn=1011,Cn=1012,wn=1013,Tn=1014,En=1015,Dn=1016,On=1017,kn=1018,An=1020,jn=35902,Mn=35899,Nn=1021,Pn=1022,Fn=1023,In=1026,Ln=1027,Rn=1028,zn=1029,Bn=1030,Vn=1031,Hn=1033,Un=33776,Wn=33777,Gn=33778,Kn=33779,qn=35840,Jn=35841,Yn=35842,Xn=35843,Zn=36196,Qn=37492,$n=37496,er=37488,tr=37489,nr=37490,rr=37491,ir=37808,ar=37809,or=37810,sr=37811,cr=37812,lr=37813,ur=37814,dr=37815,fr=37816,pr=37817,mr=37818,hr=37819,gr=37820,_r=37821,vr=36492,yr=36494,br=36495,xr=36283,Sr=36284,Cr=36285,wr=36286,Tr=2300,Er=2301,Dr=2302,Or=2303,kr=2400,Ar=2401,jr=2402,Mr=3200,Nr=`srgb`,Pr=`srgb-linear`,Fr=`linear`,Ir=`srgb`,Lr=7680,Rr=35044,zr=2e3;function Br(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Vr(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Hr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ur(){let e=Hr(`canvas`);return e.style.display=`block`,e}var Wr={};function Gr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Kr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=Kr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function W(...e){e=Kr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function qr(...e){let t=e.join(` `);t in Wr||(Wr[t]=!0,U(...e))}function Jr(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Yr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Xr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Zr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Qr=Math.PI/180,$r=180/Math.PI;function ei(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Zr[e&255]+Zr[e>>8&255]+Zr[e>>16&255]+Zr[e>>24&255]+`-`+Zr[t&255]+Zr[t>>8&255]+`-`+Zr[t>>16&15|64]+Zr[t>>24&255]+`-`+Zr[n&63|128]+Zr[n>>8&255]+`-`+Zr[n>>16&255]+Zr[n>>24&255]+Zr[r&255]+Zr[r>>8&255]+Zr[r>>16&255]+Zr[r>>24&255]).toLowerCase()}function ti(e,t,n){return Math.max(t,Math.min(n,e))}function ni(e,t){return(e%t+t)%t}function ri(e,t,n){return(1-n)*e+n*t}function ii(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ai(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function oi(e,t){if(t.constructor===Float32Array)return e;let n=ai(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function si(e,t){if(t.constructor===Float32Array)return e;let n=ai(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ti(this.x,e.x,t.x),this.y=ti(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ti(this.x,e,t),this.y=ti(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ti(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ti(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ci=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ti(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ui.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ui.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ti(this.x,e.x,t.x),this.y=ti(this.y,e.y,t.y),this.z=ti(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ti(this.x,e,t),this.y=ti(this.y,e,t),this.z=ti(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ti(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return li.copy(this).projectOnVector(e),this.sub(li)}reflect(e){return this.sub(li.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ti(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},li=new K,ui=new ci,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return qr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(di.makeScale(e,t)),this}rotate(e){return qr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(di.makeRotation(-e)),this}translate(e,t){return qr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(di.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},di=new q,fi=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pi=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mi(){let e={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=gi(e.r),e.g=gi(e.g),e.b=gi(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=_i(e.r),e.g=_i(e.g),e.b=_i(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Fr:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Pr]:{primaries:t,whitePoint:r,transfer:Fr,toXYZ:fi,fromXYZ:pi,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Nr},outputColorSpaceConfig:{drawingBufferColorSpace:Nr}},[Nr]:{primaries:t,whitePoint:r,transfer:Ir,toXYZ:fi,fromXYZ:pi,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Nr}}}),e}var hi=mi();function gi(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function _i(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var vi,yi=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vi===void 0&&(vi=Hr(`canvas`)),vi.width=e.width,vi.height=e.height;let t=vi.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=vi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Hr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=gi(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(gi(t[e]/255)*255):t[e]=gi(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},bi=0,xi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bi++}),this.uuid=ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Si(r[t].image)):e.push(Si(r[t]))}else e=Si(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Si(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?yi.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var Ci=0,wi=new K,Ti=class e extends Xr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=fn,i=fn,a=_n,o=yn,s=Fn,c=bn,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ci++}),this.uuid=ei(),this.name=``,this.source=new xi(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wi).x}get height(){return this.source.getSize(wi).y}get depth(){return this.source.getSize(wi).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dn:e.x-=Math.floor(e.x);break;case fn:e.x=e.x<0?0:1;break;case pn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case dn:e.y-=Math.floor(e.y);break;case fn:e.y=e.y<0?0:1;break;case pn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ti.DEFAULT_IMAGE=null,Ti.DEFAULT_MAPPING=300,Ti.DEFAULT_ANISOTROPY=1;var Ei=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ti(this.x,e.x,t.x),this.y=ti(this.y,e.y,t.y),this.z=ti(this.z,e.z,t.z),this.w=ti(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ti(this.x,e,t),this.y=ti(this.y,e,t),this.z=ti(this.z,e,t),this.w=ti(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ti(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Di=class extends Xr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ei(0,0,e,t),this.scissorTest=!1,this.viewport=new Ei(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Ti({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new xi(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Oi=class extends Di{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ki=class extends Ti{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ai=class extends Ti{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=mn,this.minFilter=mn,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ji=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Mi.setFromMatrixColumn(e,0).length(),i=1/Mi.setFromMatrixColumn(e,1).length(),a=1/Mi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pi,e,Fi)}lookAt(e,t,n){let r=this.elements;return Ri.subVectors(e,t),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),Ii.crossVectors(n,Ri),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),Ii.crossVectors(n,Ri)),Ii.normalize(),Li.crossVectors(Ri,Ii),r[0]=Ii.x,r[4]=Li.x,r[8]=Ri.x,r[1]=Ii.y,r[5]=Li.y,r[9]=Ri.y,r[2]=Ii.z,r[6]=Li.z,r[10]=Ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Mi.set(r[0],r[1],r[2]).length(),o=Mi.set(r[4],r[5],r[6]).length(),s=Mi.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Ni.copy(this);let c=1/a,l=1/o,u=1/s;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=l,Ni.elements[5]*=l,Ni.elements[6]*=l,Ni.elements[8]*=u,Ni.elements[9]*=u,Ni.elements[10]*=u,t.setFromRotationMatrix(Ni),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=zr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=zr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Mi=new K,Ni=new ji,Pi=new K(0,0,0),Fi=new K(1,1,1),Ii=new K,Li=new K,Ri=new K,zi=new ji,Bi=new ci,Vi=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ti(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ti(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ti(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ti(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ti(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ti(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bi.setFromEuler(this),this.setFromQuaternion(Bi,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER=`XYZ`;var Hi=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Ui=0,Wi=new K,Gi=new ci,Ki=new ji,qi=new K,Ji=new K,Yi=new K,Xi=new ci,Zi=new K(1,0,0),Qi=new K(0,1,0),$i=new K(0,0,1),ea={type:`added`},ta={type:`removed`},na={type:`childadded`,child:null},ra={type:`childremoved`,child:null},ia=class e extends Xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ui++}),this.uuid=ei(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new Vi,r=new ci,i=new K(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ji},normalMatrix:{value:new q}}),this.matrix=new ji,this.matrixWorld=new ji,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.premultiply(Gi),this}rotateX(e){return this.rotateOnAxis(Zi,e)}rotateY(e){return this.rotateOnAxis(Qi,e)}rotateZ(e){return this.rotateOnAxis($i,e)}translateOnAxis(e,t){return Wi.copy(e).applyQuaternion(this.quaternion),this.position.add(Wi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zi,e)}translateY(e){return this.translateOnAxis(Qi,e)}translateZ(e){return this.translateOnAxis($i,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qi.copy(e):qi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Ji,qi,this.up):Ki.lookAt(qi,Ji,this.up),this.quaternion.setFromRotationMatrix(Ki),r&&(Ki.extractRotation(r.matrixWorld),Gi.setFromRotationMatrix(Ki),this.quaternion.premultiply(Gi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(W(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ea),na.child=e,this.dispatchEvent(na),na.child=null):W(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ta),ra.child=e,this.dispatchEvent(ra),ra.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ea),na.child=e,this.dispatchEvent(na),na.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,e,Yi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,Xi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ia.DEFAULT_UP=new K(0,1,0),ia.DEFAULT_MATRIX_AUTO_UPDATE=!0,ia.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var aa=class extends ia{constructor(){super(),this.isGroup=!0,this.type=`Group`}},oa={type:`move`},sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new aa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new aa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new aa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(oa)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new aa;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ca={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},la={h:0,s:0,l:0},ua={h:0,s:0,l:0};function da(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,hi.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=hi.workingColorSpace){return this.r=e,this.g=t,this.b=n,hi.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=hi.workingColorSpace){if(e=ni(e,1),t=ti(t,0,1),n=ti(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=da(i,r,e+1/3),this.g=da(i,r,e),this.b=da(i,r,e-1/3)}return hi.colorSpaceToWorking(this,r),this}setStyle(e,t=Nr){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nr){let n=ca[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nr){return hi.workingToColorSpace(fa.copy(this),e),Math.round(ti(fa.r*255,0,255))*65536+Math.round(ti(fa.g*255,0,255))*256+Math.round(ti(fa.b*255,0,255))}getHexString(e=Nr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=hi.workingColorSpace){hi.workingToColorSpace(fa.copy(this),t);let n=fa.r,r=fa.g,i=fa.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=hi.workingColorSpace){return hi.workingToColorSpace(fa.copy(this),t),e.r=fa.r,e.g=fa.g,e.b=fa.b,e}getStyle(e=Nr){hi.workingToColorSpace(fa.copy(this),e);let t=fa.r,n=fa.g,r=fa.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(la),this.setHSL(la.h+e,la.s+t,la.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(la),e.getHSL(ua);let n=ri(la.h,ua.h,t),r=ri(la.s,ua.s,t),i=ri(la.l,ua.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fa=new J;J.NAMES=ca;var pa=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new J(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ma=class extends ia{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ha=new K,ga=new K,_a=new K,va=new K,ya=new K,ba=new K,xa=new K,Sa=new K,Ca=new K,wa=new K,Ta=new Ei,Ea=new Ei,Da=new Ei,Oa=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ha.subVectors(e,t),r.cross(ha);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ha.subVectors(r,t),ga.subVectors(n,t),_a.subVectors(e,t);let a=ha.dot(ha),o=ha.dot(ga),s=ha.dot(_a),c=ga.dot(ga),l=ga.dot(_a),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,va)!==null&&va.x>=0&&va.y>=0&&va.x+va.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,va)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,va.x),s.addScaledVector(a,va.y),s.addScaledVector(o,va.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Ta.setScalar(0),Ea.setScalar(0),Da.setScalar(0),Ta.fromBufferAttribute(e,t),Ea.fromBufferAttribute(e,n),Da.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ta,i.x),a.addScaledVector(Ea,i.y),a.addScaledVector(Da,i.z),a}static isFrontFacing(e,t,n,r){return ha.subVectors(n,t),ga.subVectors(e,t),ha.cross(ga).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ha.subVectors(this.c,this.b),ga.subVectors(this.a,this.b),ha.cross(ga).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ya.subVectors(r,n),ba.subVectors(i,n),Sa.subVectors(e,n);let s=ya.dot(Sa),c=ba.dot(Sa);if(s<=0&&c<=0)return t.copy(n);Ca.subVectors(e,r);let l=ya.dot(Ca),u=ba.dot(Ca);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ya,a);wa.subVectors(e,i);let f=ya.dot(wa),p=ba.dot(wa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ba,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return xa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(xa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ya,a).addScaledVector(ba,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ka=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ja.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ja.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ja.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ja):ja.fromBufferAttribute(r,t),ja.applyMatrix4(e.matrixWorld),this.expandByPoint(ja);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Ma.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ma.copy(e.boundingBox)),Ma.applyMatrix4(e.matrixWorld),this.union(Ma)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ja),ja.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(za),Ba.subVectors(this.max,za),Na.subVectors(e.a,za),Pa.subVectors(e.b,za),Fa.subVectors(e.c,za),Ia.subVectors(Pa,Na),La.subVectors(Fa,Pa),Ra.subVectors(Na,Fa);let t=[0,-Ia.z,Ia.y,0,-La.z,La.y,0,-Ra.z,Ra.y,Ia.z,0,-Ia.x,La.z,0,-La.x,Ra.z,0,-Ra.x,-Ia.y,Ia.x,0,-La.y,La.x,0,-Ra.y,Ra.x,0];return!Ua(t,Na,Pa,Fa,Ba)||(t=[1,0,0,0,1,0,0,0,1],!Ua(t,Na,Pa,Fa,Ba))?!1:(Va.crossVectors(Ia,La),t=[Va.x,Va.y,Va.z],Ua(t,Na,Pa,Fa,Ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ja).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ja).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Aa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Aa=[new K,new K,new K,new K,new K,new K,new K,new K],ja=new K,Ma=new ka,Na=new K,Pa=new K,Fa=new K,Ia=new K,La=new K,Ra=new K,za=new K,Ba=new K,Va=new K,Ha=new K;function Ua(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ha.fromArray(e,a);let o=i.x*Math.abs(Ha.x)+i.y*Math.abs(Ha.y)+i.z*Math.abs(Ha.z),s=t.dot(Ha),c=n.dot(Ha),l=r.dot(Ha);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Wa=new K,Ga=new G,Ka=0,qa=class extends Xr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ka++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Rr,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=e===void 0?void 0:ai(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix3(e),this.setXY(t,Ga.x,Ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXYZ(t,Wa.x,Wa.y,Wa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix4(e),this.setXYZ(t,Wa.x,Wa.y,Wa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wa.fromBufferAttribute(this,t),Wa.applyNormalMatrix(e),this.setXYZ(t,Wa.x,Wa.y,Wa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wa.fromBufferAttribute(this,t),Wa.transformDirection(e),this.setXYZ(t,Wa.x,Wa.y,Wa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?oi(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?si(e,this.array):Math.round(e*t)}},Ja=class extends qa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ya=class extends qa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Xa=class extends qa{constructor(e,t,n){super(new Float32Array(e),t,n)}},Za=new ka,Qa=new K,$a=new K,eo=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Za.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qa.subVectors(e,this.center);let t=Qa.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Qa,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($a.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qa.copy(e.center).add($a)),this.expandByPoint(Qa.copy(e.center).sub($a))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},to=0,no=new ji,ro=new ia,io=new K,ao=new ka,oo=new ka,so=new K,co=class e extends Xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:to++}),this.uuid=ei(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Br(e)?Ya:Ja)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return no.makeRotationFromQuaternion(e),this.applyMatrix4(no),this}rotateX(e){return no.makeRotationX(e),this.applyMatrix4(no),this}rotateY(e){return no.makeRotationY(e),this.applyMatrix4(no),this}rotateZ(e){return no.makeRotationZ(e),this.applyMatrix4(no),this}translate(e,t,n){return no.makeTranslation(e,t,n),this.applyMatrix4(no),this}scale(e,t,n){return no.makeScale(e,t,n),this.applyMatrix4(no),this}lookAt(e){return ro.lookAt(e),ro.updateMatrix(),this.applyMatrix4(ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Xa(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ka);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ao.setFromBufferAttribute(n),this.morphTargetsRelative?(so.addVectors(this.boundingBox.min,ao.min),this.boundingBox.expandByPoint(so),so.addVectors(this.boundingBox.max,ao.max),this.boundingBox.expandByPoint(so)):(this.boundingBox.expandByPoint(ao.min),this.boundingBox.expandByPoint(ao.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&W(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new eo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(ao.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];oo.setFromBufferAttribute(n),this.morphTargetsRelative?(so.addVectors(ao.min,oo.min),ao.expandByPoint(so),so.addVectors(ao.max,oo.max),ao.expandByPoint(so)):(ao.expandByPoint(oo.min),ao.expandByPoint(oo.max))}ao.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)so.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(so));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)so.fromBufferAttribute(a,t),o&&(io.fromBufferAttribute(e,t),so.add(io)),r=Math.max(r,n.distanceToSquared(so))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&W(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){W(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new qa(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new qa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)so.fromBufferAttribute(e,t),so.normalize(),e.setXYZ(t,so.x,so.y,so.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new qa(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},lo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Rr,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=uo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=uo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function uo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ei()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var fo=new K,po=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ai(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix4(e),this.setXYZ(t,fo.x,fo.y,fo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.applyNormalMatrix(e),this.setXYZ(t,fo.x,fo.y,fo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.transformDirection(e),this.setXYZ(t,fo.x,fo.y,fo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Gr(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new qa(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Gr(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?oi(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?si(e,this.data.array):Math.round(e*t)}},mo=new K,ho=new K,go=new q,_o=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=mo.subVectors(n,t).cross(ho.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(mo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||go.getNormalMatrix(e),r=this.coplanarPoint(mo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vo=0,yo=class extends Xr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vo++}),this.uuid=ei(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lr,this.stencilZFail=Lr,this.stencilZPass=Lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new _o().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},bo=class extends yo{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xo,So=new K,Co=new K,wo=new K,To=new G,Eo=new G,Do=new ji,Oo=new K,ko=new K,Ao=new K,jo=new G,Mo=new G,No=new G,Po=class extends ia{constructor(e=new bo){if(super(),this.isSprite=!0,this.type=`Sprite`,xo===void 0){xo=new co;let e=new lo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);xo.setIndex([0,1,2,0,2,3]),xo.setAttribute(`position`,new po(e,3,0,!1)),xo.setAttribute(`uv`,new po(e,2,3,!1))}this.geometry=xo,this.material=e,this.center=new G(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&W(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Co.setFromMatrixScale(this.matrixWorld),Do.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),wo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Co.multiplyScalar(-wo.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Fo(Oo.set(-.5,-.5,0),wo,a,Co,r,i),Fo(ko.set(.5,-.5,0),wo,a,Co,r,i),Fo(Ao.set(.5,.5,0),wo,a,Co,r,i),jo.set(0,0),Mo.set(1,0),No.set(1,1);let o=e.ray.intersectTriangle(Oo,ko,Ao,!1,So);if(o===null&&(Fo(ko.set(-.5,.5,0),wo,a,Co,r,i),Mo.set(0,1),o=e.ray.intersectTriangle(Oo,Ao,ko,!1,So),o===null))return;let s=e.ray.origin.distanceTo(So);s<e.near||s>e.far||t.push({distance:s,point:So.clone(),uv:Oa.getInterpolation(So,Oo,ko,Ao,jo,Mo,No,new G),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Fo(e,t,n,r,i,a){To.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Eo.copy(To):(Eo.x=a*To.x-i*To.y,Eo.y=i*To.x+a*To.y),e.copy(t),e.x+=Eo.x,e.y+=Eo.y,e.applyMatrix4(Do)}var Io=new K,Lo=new K,Ro=new K,zo=new K,Bo=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Io)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Io.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Io.copy(this.origin).addScaledVector(this.direction,t),Io.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Lo.copy(e).add(t).multiplyScalar(.5),Ro.copy(t).sub(e).normalize(),zo.copy(this.origin).sub(Lo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ro),o=zo.dot(this.direction),s=-zo.dot(Ro),c=zo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Lo).addScaledVector(Ro,d),f}intersectSphere(e,t){if(e.radius<0)return null;Io.subVectors(e.center,this.origin);let n=Io.dot(this.direction),r=Io.dot(Io)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Io)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,ne=T-P*D,re=E-ee*D,ie=O-P*A,ae=k-ee*A,oe=j-P*N,se=M-ee*N,ce=oe*ae-se*ie,le=ne*se-re*oe,ue=ie*re-ae*ne;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=te*(ce*D+le*A+ue*N);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vo=class extends yo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ho=new ji,Uo=new Bo,Wo=new eo,Go=new K,Ko=new K,qo=new K,Jo=new K,Yo=new K,Xo=new K,Zo=new K,Qo=new K,Y=class extends ia{constructor(e=new co,t=new Vo){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Xo.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Yo.fromBufferAttribute(s,e),a?Xo.addScaledVector(Yo,r):Xo.addScaledVector(Yo.sub(t),r))}t.add(Xo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(i),Uo.copy(e.ray).recast(e.near),Wo.containsPoint(Uo.origin)===!1&&(Uo.intersectSphere(Wo,Go)===null||Uo.origin.distanceToSquared(Go)>(e.far-e.near)**2)||(Ho.copy(i).invert(),Uo.copy(e.ray).applyMatrix4(Ho),(n.boundingBox===null||Uo.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Uo)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=es(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=es(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=es(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=es(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function $o(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Qo.copy(s),Qo.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Qo);return l<n.near||l>n.far?null:{distance:l,point:Qo.clone(),object:e}}function es(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Ko),e.getVertexPosition(c,qo),e.getVertexPosition(l,Jo);let u=$o(e,t,n,r,Ko,qo,Jo,Zo);if(u){let e=new K;Oa.getBarycoord(Zo,Ko,qo,Jo,e),i&&(u.uv=Oa.getInterpolatedAttribute(i,s,c,l,e,new G)),a&&(u.uv1=Oa.getInterpolatedAttribute(a,s,c,l,e,new G)),o&&(u.normal=Oa.getInterpolatedAttribute(o,s,c,l,e,new K),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new K,materialIndex:0};Oa.getNormal(Ko,qo,Jo,t.normal),u.face=t,u.barycoord=e}return u}var ts=class extends Ti{constructor(e=null,t=1,n=1,r,i,a,o,s,c=mn,l=mn,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ns=class extends qa{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rs=new ji,is=new ji,as=[],os=new ka,ss=new ji,cs=new Y,ls=new eo,us=class extends Y{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ss)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ka),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rs),os.copy(e.boundingBox).applyMatrix4(rs),this.boundingBox.union(os)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new eo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rs),ls.copy(e.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(ls)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(cs.geometry=this.geometry,cs.material=this.material,cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ls.copy(this.boundingSphere),ls.applyMatrix4(n),e.ray.intersectsSphere(ls)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,rs),is.multiplyMatrices(n,rs),cs.matrixWorld=is,cs.raycast(e,as);for(let e=0,n=as.length;e<n;e++){let n=as[e];n.instanceId=i,n.object=this,t.push(n)}as.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ts(new Float32Array(r*this.count),r,this.count,Rn,En));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ds=new eo,fs=new G(.5,.5),ps=new K,ms=class{constructor(e=new _o,t=new _o,n=new _o,r=new _o,i=new _o,a=new _o){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){return ds.center.set(0,0,0),ds.radius=.7071067811865476+fs.distanceTo(e.center),ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ps.x=r.normal.x>0?e.max.x:e.min.x,ps.y=r.normal.y>0?e.max.y:e.min.y,ps.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ps)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hs=new ji,gs=class e{constructor(){this.coordinateSystem=zr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];hs.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ms),n[e].setFromProjectionMatrix(hs,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ms),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},_s=class extends yo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vs=new ji,ys=new Bo,bs=new eo,xs=new K,Ss=class extends ia{constructor(e=new co,t=new _s){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bs.copy(n.boundingSphere),bs.applyMatrix4(r),bs.radius+=i,e.ray.intersectsSphere(bs)===!1)return;vs.copy(r).invert(),ys.copy(e.ray).applyMatrix4(vs);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);xs.fromBufferAttribute(l,n),Cs(xs,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)xs.fromBufferAttribute(l,a),Cs(xs,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Cs(e,t,n,r,i,a,o){let s=ys.distanceSqToPoint(e);if(s<n){let n=new K;ys.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ws=class extends Ti{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ts=class extends Ti{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Es=class extends Ti{constructor(e,t,n=Tn,r,i,a,o=mn,s=mn,c,l=In,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ds=class extends Es{constructor(e,t=Tn,n=301,r,i,a=mn,o=mn,s,c=In){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Os=class extends Ti{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ks=class e extends co{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Xa(c,3)),this.setAttribute(`normal`,new Xa(l,3)),this.setAttribute(`uv`,new Xa(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},As=class e extends co{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new K,l=new G;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Xa(a,3)),this.setAttribute(`normal`,new Xa(o,3)),this.setAttribute(`uv`,new Xa(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},js=class e extends co{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Xa(u,3)),this.setAttribute(`normal`,new Xa(d,3)),this.setAttribute(`uv`,new Xa(f,2));function _(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ms=class e extends js{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ns=class e extends co{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Xa(i,3)),this.setAttribute(`normal`,new Xa(i.slice(),3)),this.setAttribute(`uv`,new Xa(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new K,r=new K,i=new K;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new K;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new K;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new K,t=new K,n=new K,r=new K,o=new G,s=new G,c=new G;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Ps=class e extends Ns{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Fs=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){U(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new G:new K);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new ji;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ti(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ti(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Is=class extends Fs{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new G){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ls=class extends Is{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Rs(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var zs=new K,Bs=new K,Vs=new Rs,Hs=new Rs,Us=new Rs,Ws=class extends Fs{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Bs.subVectors(r[0],r[1]).add(r[0]),c=Bs);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(zs.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=zs),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Vs.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Hs.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Us.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Vs.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Hs.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Us.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Vs.calc(s),Hs.calc(s),Us.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gs(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Ks(e,t){let n=1-e;return n*n*t}function qs(e,t){return 2*(1-e)*e*t}function Js(e,t){return e*e*t}function Ys(e,t,n,r){return Ks(e,t)+qs(e,n)+Js(e,r)}function Xs(e,t){let n=1-e;return n*n*n*t}function Zs(e,t){let n=1-e;return 3*n*n*e*t}function Qs(e,t){return 3*(1-e)*e*e*t}function $s(e,t){return e*e*e*t}function ec(e,t,n,r,i){return Xs(e,t)+Zs(e,n)+Qs(e,r)+$s(e,i)}var tc=class extends Fs{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ec(e,r.x,i.x,a.x,o.x),ec(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nc=class extends Fs{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ec(e,r.x,i.x,a.x,o.x),ec(e,r.y,i.y,a.y,o.y),ec(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rc=class extends Fs{constructor(e=new G,t=new G){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ic=class extends Fs{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ac=class extends Fs{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ys(e,r.x,i.x,a.x),Ys(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oc=class extends Fs{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ys(e,r.x,i.x,a.x),Ys(e,r.y,i.y,a.y),Ys(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends Fs{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new G){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Gs(o,s.x,c.x,l.x,u.x),Gs(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this}},cc=Object.freeze({__proto__:null,ArcCurve:Ls,CatmullRomCurve3:Ws,CubicBezierCurve:tc,CubicBezierCurve3:nc,EllipseCurve:Is,LineCurve:rc,LineCurve3:ic,QuadraticBezierCurve:ac,QuadraticBezierCurve3:oc,SplineCurve:sc}),lc=class extends Fs{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new cc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new cc[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},uc=class extends lc{constructor(e){super(),this.type=`Path`,this.currentPoint=new G,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new rc(this.currentPoint.clone(),new G(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ac(this.currentPoint.clone(),new G(e,t),new G(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new tc(this.currentPoint.clone(),new G(e,t),new G(n,r),new G(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new sc([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Is(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},dc=class extends uc{constructor(e){super(e),this.uuid=ei(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new uc().fromJSON(n))}return this}};function fc(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=pc(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=bc(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return hc(a,o,n,s,c,l,0),o}function pc(e,t,n,r,i){let a;if(i===Wc(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Vc(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Vc(i/r|0,e[i],e[i+1],a);return a&&Nc(a,a.next)&&(Hc(a),a=a.next),a}function mc(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Nc(n,n.next)||Mc(n.prev,n,n.next)===0)){if(Hc(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function hc(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Tc(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?_c(e,r,i,a):gc(e))t.push(c.i,e.i,l.i),Hc(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=vc(mc(e),t),hc(e,t,n,r,i,a,2)):o===2&&yc(e,t,n,r,i,a):hc(mc(e),t,n,r,i,a,1);break}}}function gc(e){let t=e.prev,n=e,r=e.next;if(Mc(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Ac(i,s,a,c,o,l,m.x,m.y)&&Mc(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function _c(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Mc(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Dc(p,m,t,n,r),v=Dc(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ac(s,u,c,d,l,f,y.x,y.y)&&Mc(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ac(s,u,c,d,l,f,b.x,b.y)&&Mc(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ac(s,u,c,d,l,f,y.x,y.y)&&Mc(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ac(s,u,c,d,l,f,b.x,b.y)&&Mc(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function vc(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Nc(r,i)&&Pc(r,n,n.next,i)&&Rc(r,i)&&Rc(i,r)&&(t.push(r.i,n.i,i.i),Hc(n),Hc(n.next),n=e=i),n=n.next}while(n!==e);return mc(n)}function yc(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&jc(o,e)){let s=Bc(o,e);o=mc(o,o.next),s=mc(s,s.next),hc(o,t,n,r,i,a,0),hc(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function bc(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=pc(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Oc(o))}i.sort(xc);for(let e=0;e<i.length;e++)n=Sc(i[e],n);return n}function xc(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Sc(e,t){let n=Cc(e,t);if(!n)return t;let r=Bc(n,e);return mc(r,r.next),mc(n,n.next)}function Cc(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Nc(e,n))return n;do{if(Nc(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&kc(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Rc(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&wc(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function wc(e,t){return Mc(e.prev,e,t.prev)<0&&Mc(t.next,e,e.next)<0}function Tc(e,t,n,r){let i=e;do i.z===0&&(i.z=Dc(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Ec(i)}function Ec(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Dc(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Oc(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function kc(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ac(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&kc(e,t,n,r,i,a,o,s)}function jc(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Lc(e,t)&&(Rc(e,t)&&Rc(t,e)&&zc(e,t)&&(Mc(e.prev,e,t.prev)||Mc(e,t.prev,t))||Nc(e,t)&&Mc(e.prev,e,e.next)>0&&Mc(t.prev,t,t.next)>0)}function Mc(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Nc(e,t){return e.x===t.x&&e.y===t.y}function Pc(e,t,n,r){let i=Ic(Mc(e,t,n)),a=Ic(Mc(e,t,r)),o=Ic(Mc(n,r,e)),s=Ic(Mc(n,r,t));return!!(i!==a&&o!==s||i===0&&Fc(e,n,t)||a===0&&Fc(e,r,t)||o===0&&Fc(n,e,r)||s===0&&Fc(n,t,r))}function Fc(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ic(e){return e>0?1:e<0?-1:0}function Lc(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Pc(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Rc(e,t){return Mc(e.prev,e,e.next)<0?Mc(e,t,e.next)>=0&&Mc(e,e.prev,t)>=0:Mc(e,t,e.prev)<0||Mc(e,e.next,t)<0}function zc(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Bc(e,t){let n=Uc(e.i,e.x,e.y),r=Uc(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Vc(e,t,n,r){let i=Uc(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Hc(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Uc(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wc(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Gc=class{static triangulate(e,t,n=2){return fc(e,t,n)}},Kc=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];qc(e),Jc(n,e);let a=e.length;t.forEach(qc);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Jc(n,t[e]);let o=Gc.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function qc(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Jc(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Yc=class e extends co{constructor(e=new dc([new G(.5,.5),new G(-.5,.5),new G(-.5,-.5),new G(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Xa(r,3)),this.setAttribute(`uv`,new Xa(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Xc:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new K,b=new K,x=new K}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Kc.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Kc.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||W(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new G(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new G(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let ee;if(p===0)ee=Kc.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ee=Kc.triangulateShape(e,t)}let te=ee.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}re(),ie();function re(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<te;e++){let n=ee[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<te;e++){let n=ee[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<te;e++){let t=ee[e];se(t[2],t[1],t[0])}for(let e=0;e<te;e++){let t=ee[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ie(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){le(e),le(t),le(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function ce(e,t,i,a){le(e),le(t),le(a),le(t),le(i),le(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function le(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Zc(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new cc[i.type]().fromJSON(i)),new e(r,t.options)}},Xc={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new G(a,o),new G(s,c),new G(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new G(o,1-c),new G(l,1-d),new G(f,1-m),new G(h,1-_)]:[new G(s,1-c),new G(u,1-d),new G(p,1-m),new G(g,1-_)]}};function Zc(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Qc=class e extends Ns{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},$c=class e extends co{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Xa(p,3)),this.setAttribute(`normal`,new Xa(m,3)),this.setAttribute(`uv`,new Xa(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},el=class e extends co{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Xa(p,3)),this.setAttribute(`normal`,new Xa(m,3)),this.setAttribute(`uv`,new Xa(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},tl=class e extends co{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new K,f=new K,p=new K;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Xa(c,3)),this.setAttribute(`normal`,new Xa(l,3)),this.setAttribute(`uv`,new Xa(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function nl(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(il(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(il(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function rl(e){let t={};for(let n=0;n<e.length;n++){let r=nl(e[n]);for(let e in r)t[e]=r[e]}return t}function il(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function al(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ol(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:hi.workingColorSpace}var sl={clone:nl,merge:rl},cl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ll=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ul=class extends yo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cl,this.fragmentShader=ll,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nl(e.uniforms),this.uniformsGroups=al(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Ei().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ji().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},dl=class extends ul{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},fl=class extends yo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pl=class extends fl{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new G(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ti(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new J(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new J(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new J(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return qr(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){qr(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ml=class extends yo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hl=class extends yo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Mr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gl=class extends yo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _l(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function vl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var yl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},bl=class extends yl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kr,endingEnd:kr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ar:i=e,o=2*t-n;break;case jr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ar:a=e,s=2*n-t;break;case jr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},xl=class extends yl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Sl=class extends yl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Cl=class extends yl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=El(n,t,g,y,r);i[p]=wl(x,o,_,b,m)}return i}};function wl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Tl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function El(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=wl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Tl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Dl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=_l(t,this.TimeBufferType),this.values=_l(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_l(e.times,Array),values:_l(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),vl(e.settings)&&(n.settings={inTangents:_l(e.settings.inTangents,Array),outTangents:_l(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Tr:t=this.InterpolantFactoryMethodDiscrete;break;case Er:t=this.InterpolantFactoryMethodLinear;break;case Dr:t=this.InterpolantFactoryMethodSmooth;break;case Or:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return Er;case this.InterpolantFactoryMethodSmooth:return Dr;case this.InterpolantFactoryMethodBezier:return Or}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;vl(this.settings)&&(Ol(this.settings.inTangents,e),Ol(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;vl(this.settings)&&(kl(this.settings.inTangents,e),kl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(W(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){W(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){W(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Vr(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){W(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Dr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,vl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ol(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function kl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Dl.prototype.ValueTypeName=``,Dl.prototype.TimeBufferType=Float32Array,Dl.prototype.ValueBufferType=Float32Array,Dl.prototype.DefaultInterpolation=Er;var Al=class extends Dl{constructor(e,t,n){super(e,t,n)}};Al.prototype.ValueTypeName=`bool`,Al.prototype.ValueBufferType=Array,Al.prototype.DefaultInterpolation=Tr,Al.prototype.InterpolantFactoryMethodLinear=void 0,Al.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Dl{constructor(e,t,n,r){super(e,t,n,r)}};jl.prototype.ValueTypeName=`color`;var Ml=class extends Dl{constructor(e,t,n,r){super(e,t,n,r)}};Ml.prototype.ValueTypeName=`number`;var Nl=class extends yl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ci.slerpFlat(i,0,a,c-o,a,c,s);return i}},Pl=class extends Dl{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Nl(this.times,this.values,this.getValueSize(),e)}};Pl.prototype.ValueTypeName=`quaternion`,Pl.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends Dl{constructor(e,t,n){super(e,t,n)}};Fl.prototype.ValueTypeName=`string`,Fl.prototype.ValueBufferType=Array,Fl.prototype.DefaultInterpolation=Tr,Fl.prototype.InterpolantFactoryMethodLinear=void 0,Fl.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends Dl{constructor(e,t,n,r){super(e,t,n,r)}};Il.prototype.ValueTypeName=`vector`;var Ll=class extends ia{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Rl=class extends Ll{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ia.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},zl=new ji,Bl=new K,Vl=new K,Hl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new ji,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new Ei(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bl),Vl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(zl,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ul=new K,Wl=new ci,Gl=new K,Kl=class extends ia{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ji,this.projectionMatrix=new ji,this.projectionMatrixInverse=new ji,this.coordinateSystem=zr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ul,Wl,Gl),Gl.x===1&&Gl.y===1&&Gl.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Wl,Gl.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ul,Wl,Gl),Gl.x===1&&Gl.y===1&&Gl.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Wl,Gl.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ql=new K,Jl=new G,Yl=new G,Xl=class extends Kl{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ql.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ql.x,ql.y).multiplyScalar(-e/ql.z),ql.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ql.x,ql.y).multiplyScalar(-e/ql.z)}getViewSize(e,t){return this.getViewBounds(e,Jl,Yl),t.subVectors(Yl,Jl)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zl=class extends Hl{constructor(){super(new Xl(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=$r*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ql=class extends Ll{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(ia.DEFAULT_UP),this.updateMatrix(),this.target=new ia,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Zl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},$l=class extends Hl{constructor(){super(new Xl(90,1,.5,500)),this.isPointLightShadow=!0}},eu=class extends Ll{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new $l}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},tu=class extends Kl{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nu=class extends Hl{constructor(){super(new tu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ru=class extends Ll{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ia.DEFAULT_UP),this.updateMatrix(),this.target=new ia,this.shadow=new nu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},iu=-90,au=1,ou=class extends ia{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Xl(iu,au,e,t);r.layers=this.layers,this.add(r);let i=new Xl(iu,au,e,t);i.layers=this.layers,this.add(i);let a=new Xl(iu,au,e,t);a.layers=this.layers,this.add(a);let o=new Xl(iu,au,e,t);o.layers=this.layers,this.add(o);let s=new Xl(iu,au,e,t);s.layers=this.layers,this.add(s);let c=new Xl(iu,au,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},su=class extends Xl{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},cu=`\\[\\]\\.:\\/`,lu=RegExp(`[\\[\\]\\.:\\/]`,`g`),uu=`[^\\[\\]\\.:\\/]`,du=`[^`+cu.replace(`\\.`,``)+`]`,fu=`((?:WC+[\\/:])*)`.replace(`WC`,uu),pu=`(WCOD+)?`.replace(`WCOD`,du),mu=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,uu),hu=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,uu),gu=RegExp(`^`+fu+pu+mu+hu+`$`),_u=[`material`,`materials`,`bones`,`map`],vu=class{constructor(e,t,n){let r=n||yu.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yu=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(lu,``)}static parseTrackName(e){let t=gu.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_u.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){W(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){W(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){W(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){W(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){W(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){W(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yu.Composite=vu,yu.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yu.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yu.prototype.GetterByBindingType=[yu.prototype._getValue_direct,yu.prototype._getValue_array,yu.prototype._getValue_arrayElement,yu.prototype._getValue_toArray],yu.prototype.SetterByBindingTypeAndVersioning=[[yu.prototype._setValue_direct,yu.prototype._setValue_direct_setNeedsUpdate,yu.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yu.prototype._setValue_array,yu.prototype._setValue_array_setNeedsUpdate,yu.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yu.prototype._setValue_arrayElement,yu.prototype._setValue_arrayElement_setNeedsUpdate,yu.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yu.prototype._setValue_fromArray,yu.prototype._setValue_fromArray_setNeedsUpdate,yu.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function bu(e,t,n,r){let i=xu(r);switch(n){case Nn:return e*t;case Rn:case zn:return e*t/i.components*i.byteLength;case Bn:case Vn:return e*t*2/i.components*i.byteLength;case Pn:return e*t*3/i.components*i.byteLength;case Fn:case Hn:return e*t*4/i.components*i.byteLength;case Un:case Wn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Gn:case Kn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Jn:case Xn:return Math.max(e,16)*Math.max(t,8)/4;case qn:case Yn:return Math.max(e,8)*Math.max(t,8)/2;case Zn:case Qn:case er:case tr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case $n:case nr:case rr:case ir:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ar:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case or:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case sr:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case cr:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case lr:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ur:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case dr:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case fr:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case pr:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case mr:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case hr:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case gr:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case _r:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case vr:case yr:case br:return Math.ceil(e/4)*Math.ceil(t/4)*16;case xr:case Sr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Cr:case wr:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function xu(e){switch(e){case bn:case xn:return{byteLength:1,components:1};case Cn:case Sn:case Dn:return{byteLength:2,components:1};case On:case kn:return{byteLength:2,components:4};case Tn:case wn:case En:return{byteLength:4,components:1};case jn:case Mn:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Su(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Cu(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var wu={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},X={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},Tu={basic:{uniforms:rl([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:wu.meshbasic_vert,fragmentShader:wu.meshbasic_frag},lambert:{uniforms:rl([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:wu.meshlambert_vert,fragmentShader:wu.meshlambert_frag},phong:{uniforms:rl([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wu.meshphong_vert,fragmentShader:wu.meshphong_frag},standard:{uniforms:rl([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wu.meshphysical_vert,fragmentShader:wu.meshphysical_frag},toon:{uniforms:rl([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new J(0)}}]),vertexShader:wu.meshtoon_vert,fragmentShader:wu.meshtoon_frag},matcap:{uniforms:rl([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:wu.meshmatcap_vert,fragmentShader:wu.meshmatcap_frag},points:{uniforms:rl([X.points,X.fog]),vertexShader:wu.points_vert,fragmentShader:wu.points_frag},dashed:{uniforms:rl([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wu.linedashed_vert,fragmentShader:wu.linedashed_frag},depth:{uniforms:rl([X.common,X.displacementmap]),vertexShader:wu.depth_vert,fragmentShader:wu.depth_frag},normal:{uniforms:rl([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:wu.meshnormal_vert,fragmentShader:wu.meshnormal_frag},sprite:{uniforms:rl([X.sprite,X.fog]),vertexShader:wu.sprite_vert,fragmentShader:wu.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wu.background_vert,fragmentShader:wu.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:wu.backgroundCube_vert,fragmentShader:wu.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wu.cube_vert,fragmentShader:wu.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wu.equirect_vert,fragmentShader:wu.equirect_frag},distance:{uniforms:rl([X.common,X.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wu.distance_vert,fragmentShader:wu.distance_frag},shadow:{uniforms:rl([X.lights,X.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:wu.shadow_vert,fragmentShader:wu.shadow_frag}};Tu.physical={uniforms:rl([Tu.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:wu.meshphysical_vert,fragmentShader:wu.meshphysical_frag};var Eu={r:0,b:0,g:0},Du=new ji,Ou=new q;Ou.set(-1,0,0,0,1,0,0,0,1);function ku(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Y(new ks(1,1,1),new ul({name:`BackgroundCubeMaterial`,uniforms:nl(Tu.backgroundCube.uniforms),vertexShader:Tu.backgroundCube.vertexShader,fragmentShader:Tu.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Du.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ou),l.material.toneMapped=hi.getTransfer(i.colorSpace)!==Ir,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Y(new $c(2,2),new ul({name:`BackgroundMaterial`,uniforms:nl(Tu.background.uniforms),vertexShader:Tu.background.vertexShader,fragmentShader:Tu.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=hi.getTransfer(i.colorSpace)!==Ir,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Eu,ol(e)),n.buffers.color.setClear(Eu.r,Eu.g,Eu.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Au(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function ju(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Mu(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(U(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Nu(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _o,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Pu=class extends Oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ws(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ks(5,5,5),i=new ul({name:`CubemapFromEquirect`,uniforms:nl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Y(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=_n),new ou(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Fu=256,Iu=3,Lu=20,Ru=256,zu=16,Bu=3,Vu=new K,Hu=new J,Uu=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ou(1,10,null),this._boxMesh=new Y(new ks(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Vu}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Hu));let h=new ou(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Fu,ii(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Fu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Wu(e,!1,!1),n=Math.log2(e)-Iu;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ku(),this._integrationMaterial=qu());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/zu);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Bu)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ru*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ju());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Wu(e,t,n){return new Pu(e,{minFilter:yn,generateMipmaps:t,type:Dn,colorSpace:Pr,depthBuffer:n})}function Gu(e,t,n){return new ul({name:e,uniforms:t,vertexShader:wu.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ku(){return Gu(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ru}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function qu(){return Gu(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ju(){return Gu(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Lu}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Yu(){return Gu(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Xu(){return Gu(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Zu(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Pu(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Uu(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Uu(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Qu(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&qr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function $u(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Ya:Ja)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function ed(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function td(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function nd(e,t,n){let r=new WeakMap,i=new Ei;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ki(h,p,m,u);g.type=En,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new G(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function rd(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var id={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ad(e,t,n,r,i,a){let o=new Oi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new co;u.setAttribute(`position`,new Xa([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Xa([0,2,0,0,2,0],2));let d=new dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Y(u,d),p=new tu(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Oi(t,n,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),c=new Oi(t,n,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Es(t,n),a===!0&&(l.format=Ln,l.type=An)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},hi.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=id[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var od=new Ti,sd=new Es(1,1),cd=new Ds(1),ld=new ki,ud=new Ai,dd=new ws,fd=[],pd=[],md=new Float32Array(16),hd=new Float32Array(9),gd=new Float32Array(4);function _d(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=fd[i];if(a===void 0&&(a=new Float32Array(i),fd[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function vd(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function yd(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function bd(e,t){let n=pd[t];n===void 0&&(n=new Int32Array(t),pd[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function xd(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Sd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vd(n,t))return;e.uniform2fv(this.addr,t),yd(n,t)}}function Cd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(vd(n,t))return;e.uniform3fv(this.addr,t),yd(n,t)}}function wd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vd(n,t))return;e.uniform4fv(this.addr,t),yd(n,t)}}function Td(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vd(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),yd(n,t)}else{if(vd(n,r))return;gd.set(r),e.uniformMatrix2fv(this.addr,!1,gd),yd(n,r)}}function Ed(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vd(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),yd(n,t)}else{if(vd(n,r))return;hd.set(r),e.uniformMatrix3fv(this.addr,!1,hd),yd(n,r)}}function Dd(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vd(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),yd(n,t)}else{if(vd(n,r))return;md.set(r),e.uniformMatrix4fv(this.addr,!1,md),yd(n,r)}}function Od(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function kd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vd(n,t))return;e.uniform2iv(this.addr,t),yd(n,t)}}function Ad(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vd(n,t))return;e.uniform3iv(this.addr,t),yd(n,t)}}function jd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vd(n,t))return;e.uniform4iv(this.addr,t),yd(n,t)}}function Md(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Nd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vd(n,t))return;e.uniform2uiv(this.addr,t),yd(n,t)}}function Pd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vd(n,t))return;e.uniform3uiv(this.addr,t),yd(n,t)}}function Fd(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vd(n,t))return;e.uniform4uiv(this.addr,t),yd(n,t)}}function Id(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Ld(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Id(sd):od,n.setTexture2D(t||a,i)}function Rd(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ud,i)}function zd(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Id(cd):dd,n.setTextureCube(t||a,i)}function Bd(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ld,i)}function Vd(e){switch(e){case 5126:return xd;case 35664:return Sd;case 35665:return Cd;case 35666:return wd;case 35674:return Td;case 35675:return Ed;case 35676:return Dd;case 5124:case 35670:return Od;case 35667:case 35671:return kd;case 35668:case 35672:return Ad;case 35669:case 35673:return jd;case 5125:return Md;case 36294:return Nd;case 36295:return Pd;case 36296:return Fd;case 35678:case 36198:case 36298:case 36306:case 35682:return Ld;case 35679:case 36299:case 36307:return Rd;case 35680:case 36300:case 36308:case 36293:return zd;case 36289:case 36303:case 36311:case 36292:return Bd}}function Hd(e,t){e.uniform1fv(this.addr,t)}function Ud(e,t){let n=_d(t,this.size,2);e.uniform2fv(this.addr,n)}function Wd(e,t){let n=_d(t,this.size,3);e.uniform3fv(this.addr,n)}function Gd(e,t){let n=_d(t,this.size,4);e.uniform4fv(this.addr,n)}function Kd(e,t){let n=_d(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function qd(e,t){let n=_d(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Jd(e,t){let n=_d(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Yd(e,t){e.uniform1iv(this.addr,t)}function Xd(e,t){e.uniform2iv(this.addr,t)}function Zd(e,t){e.uniform3iv(this.addr,t)}function Qd(e,t){e.uniform4iv(this.addr,t)}function $d(e,t){e.uniform1uiv(this.addr,t)}function ef(e,t){e.uniform2uiv(this.addr,t)}function tf(e,t){e.uniform3uiv(this.addr,t)}function nf(e,t){e.uniform4uiv(this.addr,t)}function rf(e,t,n){let r=this.cache,i=t.length,a=bd(n,i);vd(r,a)||(e.uniform1iv(this.addr,a),yd(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Id(sd):od;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function af(e,t,n){let r=this.cache,i=t.length,a=bd(n,i);vd(r,a)||(e.uniform1iv(this.addr,a),yd(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ud,a[e])}function of(e,t,n){let r=this.cache,i=t.length,a=bd(n,i);vd(r,a)||(e.uniform1iv(this.addr,a),yd(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Id(cd):dd;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function sf(e,t,n){let r=this.cache,i=t.length,a=bd(n,i);vd(r,a)||(e.uniform1iv(this.addr,a),yd(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ld,a[e])}function cf(e){switch(e){case 5126:return Hd;case 35664:return Ud;case 35665:return Wd;case 35666:return Gd;case 35674:return Kd;case 35675:return qd;case 35676:return Jd;case 5124:case 35670:return Yd;case 35667:case 35671:return Xd;case 35668:case 35672:return Zd;case 35669:case 35673:return Qd;case 5125:return $d;case 36294:return ef;case 36295:return tf;case 36296:return nf;case 35678:case 36198:case 36298:case 36306:case 35682:return rf;case 35679:case 36299:case 36307:return af;case 35680:case 36300:case 36308:case 36293:return of;case 36289:case 36303:case 36311:case 36292:return sf}}var lf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vd(t.type)}},uf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cf(t.type)}},df=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ff=/(\w+)(\])?(\[|\.)?/g;function pf(e,t){e.seq.push(t),e.map[t.id]=t}function mf(e,t,n){let r=e.name,i=r.length;for(ff.lastIndex=0;;){let a=ff.exec(r),o=ff.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){pf(n,l===void 0?new lf(s,e,t):new uf(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new df(s),pf(n,e)),n=e}}}var hf=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);mf(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function gf(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var _f=37297,vf=0;function yf(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var bf=new q;function xf(e){hi._getMatrix(bf,hi.workingColorSpace,e);let t=`mat3( ${bf.elements.map(e=>e.toFixed(4))} )`;switch(hi.getTransfer(e)){case Fr:return[t,`LinearTransferOETF`];case Ir:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Sf(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+yf(e.getShaderSource(t),r)}return i}function Cf(e,t){let n=xf(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var wf={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Tf(e,t){let n=wf[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ef=new K;function Df(){return hi.getLuminanceCoefficients(Ef),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ef.x.toFixed(4)}, ${Ef.y.toFixed(4)}, ${Ef.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Of(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(jf).join(`
`)}function kf(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Af(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function jf(e){return e!==``}function Mf(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nf(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Pf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ff(e){return e.replace(Pf,If)}function If(e,t){let n=wu[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ff(n)}var Lf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(e){return e.replace(Lf,zf)}function zf(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Bf(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Vf={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Hf(e){return Vf[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Uf={302:`ENVMAP_MODE_REFRACTION`};function Wf(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Uf[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Gf={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Kf(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Gf[e.combine]||`ENVMAP_BLENDING_NONE`}function qf(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Hf(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Wf(n),d=Kf(n),f=Of(n),p=kf(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(jf).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(jf).join(`
`),g.length>0&&(g+=`
`)):(h=[Bf(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(jf).join(`
`),g=[Bf(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:wu.tonemapping_pars_fragment,n.toneMapping===0?``:Tf(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,wu.colorspace_pars_fragment,Cf(`linearToOutputTexel`,n.outputColorSpace),Df(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(jf).join(`
`)),o=Ff(o),o=Mf(o,n),o=Nf(o,n),s=Ff(s),s=Mf(s,n),s=Nf(s,n),o=Rf(o),s=Rf(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=gf(i,i.VERTEX_SHADER,v),x=gf(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Sf(i,b,`vertex`),n=Sf(i,x,`fragment`);W(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new hf(i,m),w=Af(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,_f)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=vf++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Jf=0,Yf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xf(e),t.set(e,n)),n}},Xf=class{constructor(e){this.id=Jf++,this.code=e,this.usedTimes=0}};function Zf(e){return e===1030||e===37490||e===36285}function Qf(e,t,n,r,i,a){let o=new Hi,s=new Yf,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Tu[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,ee=!!i.matcap,te=!!b,ne=te&&b.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,F=ge&&!!i.iridescenceMap,we=ge&&!!i.iridescenceThicknessMap,Te=_e&&!!i.sheenColorMap,Ee=_e&&!!i.sheenRoughnessMap,I=!!i.specularMap,De=!!i.specularColorMap,L=!!i.specularIntensityMap,R=ve&&!!i.transmissionMap,Oe=ve&&!!i.thicknessMap,ke=!!i.gradientMap,z=!!i.alphaMap,Ae=i.alphaTest>0,je=!!i.alphaHash,Me=!!i.extensions,Ne=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let Pe=ne?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Fe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:hi.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:ee,envMap:te,envMapMode:te&&b.mapping,envMapPMREM:ne,envMapMaxLod:ne?Pe.length-1:null,envMapSize:ne?Pe[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&Zf(i.normalMap.format),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:F,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:I,specularColorMap:De,specularIntensityMap:L,transmission:ve,transmissionMap:R,thicknessMap:Oe,gradientMap:ke,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:z,alphaTest:Ae,alphaHash:je,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:F&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:I&&p(i.specularMap.channel),specularColorMapUv:De&&p(i.specularColorMap.channel),specularIntensityMapUv:L&&p(i.specularIntensityMap.channel),transmissionMapUv:R&&p(i.transmissionMap.channel),thicknessMapUv:Oe&&p(i.thicknessMap.channel),alphaMapUv:z&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(oe||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||z),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&hi.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&hi.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Me&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Tu[t];n=sl.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new qf(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function $f(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function ep(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function tp(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function np(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||ep),r.length>1&&r.sort(t||tp),i.length>1&&i.sort(t||tp)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function rp(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new np,e.set(t,[i])):n>=r.length?(i=new np,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ip(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new J};break;case`SpotLight`:n={position:new K,direction:new K,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function ap(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var op=0;function sp(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function cp(e){let t=new ip,n=ap(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new K);let i=new K,a=new ji,o=new ji;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(sp);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=op++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function lp(e){let t=new cp(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function up(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new lp(e),t.set(n,[a])):r>=i.length?(a=new lp(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var dp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fp=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,pp=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],mp=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],hp=new ji,gp=new K,_p=new K;function vp(e,t,n){let r=new ms,i=new G,a=new G,o=new Ei,s=new hl,c=new gl,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ul({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:dp,fragmentShader:fp}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new co;m.setAttribute(`position`,new qa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Y(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){U(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Oi(i.x,i.y,{format:Bn,type:Dn,minFilter:_n,magFilter:_n,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Es(i.x,i.y,En),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=In,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=mn,d.map.depthTexture.magFilter=mn}else l.isPointLight?(d.map=new Pu(i.x),d.map.depthTexture=new Ds(i.x,Tn)):(d.map=new Oi(i.x,i.y),d.map.depthTexture=new Es(i.x,i.y,Tn)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=In,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=_n,d.map.depthTexture.magFilter=_n):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=mn,d.map.depthTexture.magFilter=mn);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),gp.setFromMatrixPosition(l.matrixWorld),e.position.copy(gp),_p.copy(e.position),_p.add(pp[t]),e.up.copy(mp[t]),e.lookAt(_p),e.updateMatrixWorld(),n.makeTranslation(-gp.x,-gp.y,-gp.z),hp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(hp,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Oi(i.x,i.y,{format:Bn,type:Dn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function yp(e,t){function n(){let t=!1,n=new Ei,r=null,i=new Ei(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Yr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new J(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(ee)[1]),N=P>=1);let te=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new Ei().fromArray(re),oe=new Ei().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),le(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),le(e.CULL_FACE),ge(0);function le(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(le(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(N&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+M-1),te!==t&&(e.activeTexture(t),te=t)}function F(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+M-1:te);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function we(){let t=ne[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function I(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function De(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function L(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function R(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Oe(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function ke(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function z(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ae(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function je(t){return d[t]===void 0?e.getParameter(t):d[t]}function Me(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ne(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function Pe(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Fe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ie(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function B(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},te=null,ne={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new J(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:le,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:F,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:z,texImage3D:Ae,pixelStorei:Me,getParameter:je,updateUBOMapping:Fe,uniformBlockBinding:Ie,texStorage2D:Oe,texStorage3D:ke,texSubImage2D:I,texSubImage3D:De,compressedTexSubImage2D:L,compressedTexSubImage3D:R,scissor:Ne,viewport:Pe,reset:B}}function bp(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new G,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Hr(`canvas`)}function v(e,t,n){let r=1,i=xe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Fr:hi.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function ee(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function te(t,i){let a=r.get(t);if(t.isVideoTexture&&ye(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ue(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ne(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let re={[dn]:e.REPEAT,[fn]:e.CLAMP_TO_EDGE,[pn]:e.MIRRORED_REPEAT},ie={[mn]:e.NEAREST,[hn]:e.NEAREST_MIPMAP_NEAREST,[gn]:e.NEAREST_MIPMAP_LINEAR,[_n]:e.LINEAR,[vn]:e.LINEAR_MIPMAP_NEAREST,[yn]:e.LINEAR_MIPMAP_LINEAR},ae={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function oe(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&U(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,re[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,re[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,re[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ie[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ie[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ae[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ee(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function le(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ce(n.start,r.width,4),c=ce(t.start,r.width,4);n.start<=i+1&&a===c&&ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ue(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=se(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=hi.getPrimaries(hi.workingColorSpace),r=o.colorSpace===``?null:hi.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=be(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);oe(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===Ln,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&le(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=bu(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=bu(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=xe(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=xe(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,o,s){if(o.image.length!==6)return;let c=se(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=hi.getPrimaries(hi.workingColorSpace),r=o.colorSpace===``?null:hi.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=be(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);oe(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===Ln,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=xe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ve(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,_e(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function pe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ve(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ve(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function me(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ne(i.depthTexture,0):te(i.depthTexture,0);let u=c.__webglTexture,d=_e(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ve(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ve(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function he(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)me(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?me(i.__webglFramebuffer[0],t,0):me(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),pe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),pe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ge=[];function _e(e){return Math.min(i.maxSamples,e.samples)}function ve(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ye(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function be(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(hi.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function xe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=te,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ne,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&fe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&he(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ve(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=_e(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),pe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),oe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)fe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else fe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),oe(c,a),fe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),oe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)fe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else fe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&he(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ve(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ge.length=0,ge.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ge.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ge))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ve,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function xp(e,t){function n(n,r=``){let i,a=hi.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Sp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cp=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,wp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Os(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ul({vertexShader:Sp,fragmentShader:Cp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Y(new $c(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tp=class extends Xr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new wp,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new G,C=null,w=null,T=new Xl;T.viewport=new Ei;let E=new Xl;E.viewport=new Ei;let D=[T,E],O=new su,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new sa,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new sa,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new sa,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Ln:In,a=_.stencil?An:Tn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Oi(d.textureWidth,d.textureHeight,{format:Fn,type:bn,depthTexture:new Es(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Oi(f.framebufferWidth,f.framebufferHeight,{format:Fn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ee(e,O,i)};function ee(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=$r*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null;function ne(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Xl,o.layers.enable(n),o.viewport=new Ei,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Os,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let re=new Su;re.setAnimationLoop(ne),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},Ep=new ji,Dp=new q;Dp.set(-1,0,0,0,1,0,0,0,1);function Op(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ol(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ep.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Dp),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function kp(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Ap=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jp=null;function Mp(){return jp===null&&(jp=new ts(Ap,16,16,Bn,Dn),jp.name=`DFG_LUT`,jp.minFilter=_n,jp.magFilter=_n,jp.wrapS=fn,jp.wrapT=fn,jp.generateMipmaps=!1,jp.needsUpdate=!0),jp}var Np=class{constructor(e={}){let{canvas:t=Ur(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=bn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Hn,Vn,zn]),g=new Set([bn,Tn,Cn,An,On,kn]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Nr;let j=0,M=0,N=null,P=-1,ee=null,te=new Ei,ne=new Ei,re=null,ie=new J(0),ae=0,oe=t.width,se=t.height,ce=1,le=null,ue=null,de=new Ei(0,0,oe,se),fe=new Ei(0,0,oe,se),pe=!1,me=new ms,he=new gs,ge=!1,_e=!1,ve=new ji,ye=new K,be=new Ei,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ce(){return N===null?ce:1}let F=n;function we(e,n){return t.getContext(e,n)}let Te,Ee,I,De,L,R,Oe,ke,z,Ae,je,Me,Ne,Pe,Fe,Ie,B,Le,Re,ze,Be,Ve,He;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Ge,!1),t.addEventListener(`webglcontextrestored`,Ke,!1),t.addEventListener(`webglcontextcreationerror`,qe,!1),F===null){let t=`webgl2`;if(F=we(t,e),F===null)throw we(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Ue()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ge,!1),t.removeEventListener(`webglcontextrestored`,Ke,!1),t.removeEventListener(`webglcontextcreationerror`,qe,!1),W(`WebGLRenderer: `+e.message),e}function Ue(){Te=new Qu(F),Te.init(),Be=new xp(F,Te),Ee=new Mu(F,Te,e,Be),I=new yp(F,Te),Ee.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),O=F.createFramebuffer(),k=F.createFramebuffer(),A=F.createFramebuffer(),De=new td(F),L=new $f,R=new bp(F,Te,I,L,Ee,Be,De),Oe=new Zu(T),ke=new Cu(F),Ve=new Au(F,ke),z=new $u(F,ke,De,Ve),Ae=new rd(F,z,ke,Ve,De),Le=new nd(F,Ee,R),Fe=new Nu(L),je=new Qf(T,Oe,Te,Ee,Ve,Fe),Me=new Op(T,L),Ne=new rp,Pe=new up(Te),B=new ku(T,Oe,I,Ae,p,s),Ie=new vp(T,Ae,Ee),He=new kp(F,De,Ee,I),Re=new ju(F,Te,De),ze=new ed(F,Te,De),De.programs=je.programs,T.capabilities=Ee,T.extensions=Te,T.properties=L,T.renderLists=Ne,T.shadowMap=Ie,T.state=I,T.info=De}m!==1009&&(w=new ad(m,t.width,t.height,o,r,i));let We=new Tp(T,F);this.xr=We,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(e){e!==void 0&&(ce=e,this.setSize(oe,se,!1))},this.getSize=function(e){return e.set(oe,se)},this.setSize=function(e,n,r=!0){We.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,se=n,t.width=Math.floor(e*ce),t.height=Math.floor(n*ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*ce,se*ce).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,se=n,ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)W(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(de)},this.setViewport=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),I.viewport(te.copy(de).multiplyScalar(Ce()).round())},this.getScissor=function(e){return e.copy(fe)},this.setScissor=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),I.scissor(ne.copy(fe).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(e){I.setScissorTest(pe=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){ue=e},this.getClearColor=function(e){return e.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=B.getClearColor(),r=B.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ge,!1),t.removeEventListener(`webglcontextrestored`,Ke,!1),t.removeEventListener(`webglcontextcreationerror`,qe,!1),B.dispose(),Ne.dispose(),Pe.dispose(),R.dispose(),L.dispose(),Oe.dispose(),Ae.dispose(),z.dispose(),Ve.dispose(),He.dispose(),je.dispose(),We.dispose(),We.removeEventListener(`sessionstart`,et),We.removeEventListener(`sessionend`,tt),nt.stop()};function Ge(e){e.preventDefault(),Gr(`WebGLRenderer: Context Lost.`),E=!0}function Ke(){Gr(`WebGLRenderer: Context Restored.`),E=!1;let e=De.autoReset,t=Ie.enabled,n=Ie.autoUpdate,r=Ie.needsUpdate,i=Ie.type;Ue(),De.autoReset=e,Ie.enabled=t,Ie.autoUpdate=n,Ie.needsUpdate=r,Ie.type=i}function qe(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Je(e){let t=e.target;t.removeEventListener(`dispose`,Je),Ye(t)}function Ye(e){Xe(e),L.remove(e)}function Xe(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){je.releaseProgram(e)}),e.isShaderMaterial&&je.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=xe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=pt(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=z.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ve.setup(i,r,s,n,c);let h,g=Re;if(c!==null&&(h=ke.get(c),g=ze,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Ce()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Ce()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Te.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ke.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ze(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ge===!0&&Fe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,lt(e,t,r),e.side=0,e.needsUpdate=!0,lt(e,t,r),e.side=2):lt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Pe.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),_e=this.localClippingEnabled,ge=Fe.init(this.clippingPlanes,_e),ge===!0&&Fe.setGlobalState(this.clippingPlanes,t),D!==null&&Ie.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Ze(o,n,t,e),r.add(o)}else Ze(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Te.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Qe=null;function $e(e){Qe&&Qe(e)}function et(){nt.stop()}function tt(){nt.start()}let nt=new Su;nt.setAnimationLoop($e),typeof self<`u`&&nt.setContext(self),this.setAnimationLoop=function(e){Qe=e,We.setAnimationLoop(e),e===null?nt.stop():nt.start()},We.addEventListener(`sessionstart`,et),We.addEventListener(`sessionend`,tt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=We.enabled===!0&&We.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),We.enabled===!0&&We.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(We.cameraAutoUpdate===!0&&We.updateCamera(t),t=We.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Pe.get(e,C.length),x.init(t),x.state.textureUnits=R.getTextureUnits(),C.push(x),ve.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?he.setFromArrayCamera(t):me.setFromProjectionMatrix(ve,zr,t.reversedDepth),_e=this.localClippingEnabled,ge=Fe.init(this.clippingPlanes,_e),b=Ne.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,We.enabled===!0&&We.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&rt(e,t,-1/0,T.sortObjects)}rt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(le,ue),Se=We.enabled===!1||We.isPresenting===!1||We.hasDepthSensing()===!1,Se&&B.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ge===!0&&Fe.beginShadows();let i=x.state.shadowsArray;if(Ie.render(i,e,t),ge===!0&&Fe.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)at(n,r,e,i[t]);Se&&B.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];it(b,e,n,n.viewport)}}else r.length>0&&at(n,r,e,t),Se&&B.render(e),it(b,e,t)}N!==null&&M===0&&(R.updateMultisampleRenderTarget(N),R.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ve.resetDefaultState(),P=-1,ee=null,C.pop(),C.length>0?(x=C[C.length-1],R.setTextureUnits(x.state.textureUnits),ge===!0&&Fe.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function rt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&be.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ve);let i=Ae.update(e),a=e.material;a.visible&&b.push(e,i,a,n,be.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ae.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),be.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),be.copy(e.boundingSphere.center)),be.applyMatrix4(e.matrixWorld).applyMatrix4(ve)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,be.z,s,t)}}else a.visible&&b.push(e,i,a,n,be.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)rt(i[e],t,n,r)}function it(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ge===!0&&Fe.setGlobalState(T.clippingPlanes,n),r&&I.viewport(te.copy(r)),i.length>0&&ot(i,t,n),a.length>0&&ot(a,t,n),o.length>0&&ot(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function at(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Te.has(`EXT_color_buffer_half_float`)||Te.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Oi(1,1,{generateMipmaps:!0,type:e?Dn:bn,minFilter:yn,samples:Math.max(4,Ee.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:hi.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),ae=T.getClearAlpha(),ae<1&&T.setClearColor(0xffffff,.5),T.clear(),Se&&B.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ge===!0&&Fe.setGlobalState(T.clippingPlanes,r),ot(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),Te.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,st(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function ot(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&st(o,t,n,s,l,c)}}function st(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ct(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function lt(e,t,n){t.isScene!==!0&&(t=xe);let r=L.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=je.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=je.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Oe.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Je),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ft(e,s),d}else s.uniforms=je.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=je.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Fe.uniform),ft(e,s),r.needsLights=ht(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ct(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ut(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=lt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=hf.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ft(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function pt(e,t,n,r,i){t.isScene!==!0&&(t=xe),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:hi.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Oe.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),b=x.state.lights;if(ge===!0&&(_e===!0||e!==ee)){let t=e===ee&&r.id===P;Fe.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Fe.numPlanes||v.numIntersection!==Fe.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ct(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?ut(r,t,i,s,h):lt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(I.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==P&&(P=r.id,O=!0),E||ee!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(F,`projectionMatrix`,e.projectionMatrix),A.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(F,ye.setFromMatrixPosition(e.matrixWorld)),Ee.logarithmicDepthBuffer&&A.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(F,`sunShadowMap`,b.state.sunShadowMap,R),b.state.directionalShadowMap.length>0&&A.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,R),b.state.spotShadowMap.length>0&&A.setValue(F,`spotShadowMap`,b.state.spotShadowMap,R),b.state.pointShadowMap.length>0&&A.setValue(F,`pointShadowMap`,b.state.pointShadowMap,R)),i.isSkinnedMesh){A.setOptional(F,i,`bindMatrix`),A.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(A.setOptional(F,i,`batchingTexture`),A.setValue(F,`batchingTexture`,i._matricesTexture,R),A.setOptional(F,i,`batchingIdTexture`),A.setValue(F,`batchingIdTexture`,i._indirectTexture,R),A.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Le.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=Mp()),O){if(A.setValue(F,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&mt(j,k),a&&r.fog===!0&&Me.refreshFogUniforms(j,a),Me.refreshMaterialUniforms(j,r,ce,se,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}hf.upload(F,dt(v),j,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(hf.upload(F,dt(v),j,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(F,`center`,i.center),A.setValue(F,`modelViewMatrix`,i.modelViewMatrix),A.setValue(F,`normalMatrix`,i.normalMatrix),A.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];He.update(n,w),He.bind(n,w)}}return w}function mt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function ht(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,I.viewport(te),I.scissor(ne),I.setScissorTest(re),P=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else te.copy(de).multiplyScalar(ce).floor(),ne.copy(fe).multiplyScalar(ce).floor(),re=pe;if(n!==0&&(r=O),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(te),I.scissor(ne),I.setScissorTest(re),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}P=-1};function gt(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ee.textureFormatReadable(e.format),t.__typeReadable=Ee.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=gt(o);if(u.__formatReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,Be.convert(c),Be.convert(l),a)}finally{let e=N===null?null:L.get(N).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=gt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,Be.convert(l),Be.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=N===null?null:L.get(N).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Jr(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Be.convert(t.format),_=Be.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,k),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,I.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return zr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=hi._getDrawingBufferColorSpace(e),t.unpackColorSpace=hi._getUnpackColorSpace()}},Pp=[],Z=e=>(Pp.push(e),e);function Fp(e,t){let n=new pl({color:e,flatShading:!0});switch(t){case`matte`:n.roughness=.85,n.metalness=0;break;case`gloss`:n.roughness=.32,n.metalness=.05,n.clearcoat=1,n.clearcoatRoughness=.06;break;case`metallic`:n.roughness=.28,n.metalness=.75,n.clearcoat=.7,n.clearcoatRoughness=.1;break;case`pearl`:n.roughness=.25,n.metalness=.25,n.clearcoat=1,n.clearcoatRoughness=.04,n.iridescence=1,n.iridescenceIOR=1.7,n.iridescenceThicknessRange=[180,520],n.sheen=.6,n.sheenColor=new J(`#ffffff`)}return n}function Ip(e,t){let n=0;for(let r=0;r<e.length;r++){let i=e[r],a=e[(r+1)%e.length],o=Math.min(i[0],a[0]),s=Math.max(i[0],a[0]);if(t<o||t>s||s===o)continue;let c=(t-i[0])/(a[0]-i[0]);n=Math.max(n,i[1]+(a[1]-i[1])*c)}return n}var Lp=new Map;function Rp(e,t=``){let n=e+`|`+t,r=Lp.get(n);if(r)return r;let i=document.createElement(`canvas`);i.width=256,i.height=256;let a=i.getContext(`2d`);a.fillStyle=`#fff`,a.strokeStyle=`#fff`,a.translate(128,128);let o=(e,t,n)=>{a.beginPath();for(let r=0;r<n*2;r++){let i=r%2?t:e,o=r/(n*2)*Math.PI*2-Math.PI/2;a.lineTo(Math.cos(o)*i,Math.sin(o)*i)}a.closePath(),a.fill()};switch(e){case`Franja`:a.fillRect(-128,-26,256,52);break;case`Doble franja`:a.fillRect(-128,-50,256,30),a.fillRect(-128,20,256,30);break;case`Número`:a.beginPath(),a.arc(0,0,110,0,Math.PI*2),a.fill(),a.globalCompositeOperation=`destination-out`,a.font=`bold 150px Impact, Arial Black, sans-serif`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillText(t||`7`,0,8);break;case`Estrella`:o(120,50,5);break;case`Círculo`:a.lineWidth=26,a.beginPath(),a.arc(0,0,100,0,Math.PI*2),a.stroke();break;case`Llamas`:a.beginPath(),a.moveTo(-128,60);for(let e=0;e<5;e++){let t=-128+e*60;a.quadraticCurveTo(t+20,-40-e*12,t+45,-100+e*18),a.quadraticCurveTo(t+40,0,t+60,30)}a.lineTo(128,60),a.closePath(),a.fill();break;case`Rayo`:a.beginPath(),a.moveTo(30,-128),a.lineTo(-60,10),a.lineTo(0,10),a.lineTo(-30,128),a.lineTo(60,-20),a.lineTo(0,-20),a.closePath(),a.fill();break;case`Chevrón`:a.beginPath(),a.moveTo(-110,-90),a.lineTo(0,0),a.lineTo(110,-90),a.lineTo(110,-30),a.lineTo(0,60),a.lineTo(-110,-30),a.closePath(),a.fill();break;case`Triángulos`:for(let e=0;e<4;e++)a.beginPath(),a.moveTo(-120+e*62,60),a.lineTo(-90+e*62,-60),a.lineTo(-60+e*62,60),a.closePath(),a.fill();break;case`Ola`:a.lineWidth=22,a.beginPath();for(let e=-128;e<=128;e+=4)a.lineTo(e,Math.sin(e/26)*45);a.stroke();break;default:a.font=`bold 88px Impact, Arial Black, sans-serif`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillText((t||`DRIFT`).slice(0,10),0,0,250)}let s=new Ts(i);return s.colorSpace=Nr,Lp.set(n,s),s}function zp(e,t,n,r,i,a){let o=new aa,s=new Y(Z(new js(t,t,r,18,1)),a);s.rotation.z=Math.PI/2,o.add(s);let c=new aa;c.position.x=r/2+.002,o.add(c);let l=(e,t,n,r=18)=>{let i=new Y(Z(new js(e,e,t,r)),n);return i.rotation.z=Math.PI/2,i},u=l(n,r*1.02,i);u.position.x=-r/2,c.add(u);let d=new fl({color:`#15171c`,roughness:.6});Z(d);let f=l(n*.82,.02,d);c.add(f);let p=(e,t,r=n*.95,a=0)=>{for(let n=0;n<e;n++){let o=new Y(Z(new ks(.03,r,t)),i),s=n/e*Math.PI*2;o.position.set(.02,Math.cos(s)*r/2,Math.sin(s)*r/2),o.rotation.x=-s+a,c.add(o)}};switch(e%10){case 0:p(5,n*.28);break;case 1:p(10,n*.08),p(10,n*.06,n*.95,.3);break;case 2:p(12,n*.12,n*.95,.45);break;case 3:{let e=l(n*.95,.03,i);e.position.x=-.03,c.add(e),p(6,n*.1,n*.6);break}case 4:p(6,n*.2);break;case 5:p(16,n*.05);break;case 6:p(3,n*.38);break;case 7:p(8,n*.14);break;case 8:{let e=l(n*.92,.03,i,6);c.add(e),p(6,n*.06);break}case 9:{let e=l(n*.95,.04,i,24);c.add(e);break}}let m=l(n*.16,.05,i,10);return m.position.x=.03,c.add(m),o}function Bp(e,t,n={}){let r=e.body,i=r.length,a=r.width,o=r.height,s=e.wheelRadius,c=.12+t.rideHeight*.06,l=(o-c)*.56,u=new aa,d=new aa;u.add(d);let f=e.wheelbase*(1-e.weightFront),p=e.wheelbase*e.weightFront,m=(f-p)/2,h=e=>m+i/2-e*i,g=Z(Fp(t.color1,t.finish)),_=Z(Fp(t.color2,t.finish===`pearl`?`gloss`:t.finish)),v=Z(new fl({color:`#141519`,roughness:.7,flatShading:!0})),y=Z(new fl({color:`#23252b`,roughness:.35,metalness:.4,flatShading:!0})),b=Z(new pl({color:new J(`#9fb6c9`).lerp(new J(`#05070a`),t.tint),roughness:.05,metalness:.3,transparent:!0,opacity:.55+t.tint*.4,flatShading:!0})),x=Z(new fl({color:t.headlight,emissive:t.headlight,emissiveIntensity:n.lights?2.5:.6})),S=Z(new fl({color:`#ff2030`,emissive:`#ff1020`,emissiveIntensity:.6})),C=new dc;r.profile.forEach(([e,t],n)=>{let r=h(e),i=c+t*l;n===0?C.moveTo(r,i):C.lineTo(r,i)});let w=Z(new Yc(C,{depth:a,bevelEnabled:!0,bevelSize:.05,bevelThickness:.06,bevelSegments:1,steps:1}));w.rotateY(-Math.PI/2),w.translate(a/2,0,0);let T=new Y(w,g);d.add(T);let[E,D,O,k]=r.cabin,A=a*r.cabinWidth,j=c+(o-c),M=e=>c+Ip(r.profile,e)*l,N=new dc;N.moveTo(h(E),M(E)-.02),N.lineTo(h(D),j-.04),N.lineTo(h(O),j-.04),N.lineTo(h(k),M(k)-.02);let P=Z(new Yc(N,{depth:A,bevelEnabled:!0,bevelSize:.03,bevelThickness:.04,bevelSegments:1}));P.rotateY(-Math.PI/2),P.translate(A/2,0,0),d.add(new Y(P,b));let ee=new Y(Z(new ks(A*.98,.06,(O-D)*i+.1)),(t.color2,t.color1,g));ee.position.set(0,j,h((D+O)/2)),d.add(ee);let te=(e,t,n,r,i)=>{let a=h(e),o=h(t),s=new Y(Z(new ks(.07,Math.hypot(a-o,n-r),.09)),g);s.position.set(i*A/2,(n+r)/2,(a+o)/2),s.rotation.x=Math.atan2(o-a,r-n),d.add(s)};for(let e of[1,-1])te(E,D,M(E),j,e),te(k,O,M(k),j,e),r.doors===4&&te((D+O)/2,(D+O)/2+.001,M((D+O)/2),j,e);if(r.bed){let e=new Y(Z(new ks(a*.86,.05,(1-k)*i-.25)),v);e.position.set(0,c+l*.98,h((k+1)/2)+.05),d.add(e)}let ne=new Y(Z(new ks(a+.02,.1,i*.62)),_);ne.position.set(0,c+.06,m),d.add(ne);for(let e of[1,-1]){let t=new Y(Z(new ks(a*.22,.07,.05)),x);t.position.set(e*a*.3,M(.02)-.08,h(0)+.04),d.add(t);let n=new Y(Z(new ks(a*.24,.08,.05)),S);n.position.set(e*a*.3,M(.98)-.1,h(1)-.05),d.add(n)}for(let e of[1,-1]){let t=new Y(Z(new ks(.16,.09,.12)),_);t.position.set(e*(A/2+.1),M(E)+.12,h(E)-.25),d.add(t)}let re=h(0),ie=h(1);if(t.frontBumper===1){let e=new Y(Z(new ks(a*.96,.04,.22)),y);e.position.set(0,c-.01,re-.02),d.add(e)}else if(t.frontBumper===2){let e=new Y(Z(new ks(a*1.02,.12,.3)),_);e.position.set(0,c+.02,re-.02),d.add(e);for(let e of[1,-1]){let t=new Y(Z(new ks(.2,.03,.18)),y);t.position.set(e*a*.5,c+.18,re-.08),t.rotation.z=e*.25,d.add(t)}}if(t.rearBumper===1){for(let e=-2;e<=2;e++){let t=new Y(Z(new ks(.02,.12,.3)),y);t.position.set(e*a*.15,c+.02,ie+.05),d.add(t)}let e=new Y(Z(new ks(a*.8,.03,.32)),y);e.position.set(0,c-.03,ie+.05),d.add(e)}else if(t.rearBumper===2){let e=new Y(Z(new ks(+a,.16,.18)),v);e.position.set(0,c+.06,ie-.02),d.add(e)}if(t.skirts>0)for(let n of[1,-1]){let r=new Y(Z(new ks(t.skirts===2?.12:.06,.1,e.wheelbase*.72)),t.skirts===2?_:g);r.position.set(n*(a/2+.03),c+.02,m),d.add(r)}if(t.hood===1)for(let e of[1,-1]){let t=new Y(Z(new ks(a*.18,.04,i*.1)),v);t.position.set(e*a*.17,M(E*.5)+.02,h(E*.5)),t.rotation.x=.08,d.add(t)}else if(t.hood===2){let e=E*i*.9,t=new Y(Z(new ks(a*.84,.025,e)),y);t.position.set(0,M(E*.5)+.015,h(E*.5)),t.rotation.x=+Math.atan2(M(E*.9)-M(E*.1),e),d.add(t)}if(t.spoiler>0){let e=M(.97),n=ie+.18;if(t.spoiler===1){let t=new Y(Z(new ks(a*.9,.06,.22)),g);t.position.set(0,e+.03,ie+.12),t.rotation.x=.35,d.add(t)}else{let r=t.spoiler===2?.22:t.spoiler===3?.3:.5,i=new Y(Z(new ks(a*(t.spoiler===4?1:.95),.035,.32)),t.spoiler===2?_:y);i.position.set(0,e+r,n),i.rotation.x=-.12,d.add(i);for(let i of[1,-1]){let o=new Y(Z(new ks(.02,.18,.36)),y);o.position.set(i*a*.48,e+r,n),d.add(o);let s=new Y(Z(new ks(.03,r,.08)),v);s.position.set(i*a*.3,e+r/2+(t.spoiler===3?.1:0),n+(t.spoiler===3?-.08:0)),t.spoiler===3&&(s.rotation.x=.5),d.add(s)}}}for(let e of t.decals)Vp(d,e,{L:i,W:a,clear:c,beltH:l,zOf:h,topF:M,cabin:r.cabin,cw:A,roofY:j});let ae=Z(new fl({color:t.wheelColor,roughness:.3,metalness:.8,flatShading:!0})),oe=Z(new fl({color:`#16171b`,roughness:.92,flatShading:!0})),se=Math.min(s*.86,t.wheelSize*.0254/2),ce=[],le=[];[[e.track/2,f],[-e.track/2,f],[e.track/2,-p],[-e.track/2,-p]].forEach(([e,n],r)=>{let i=new aa;i.position.set(e,s,n);let a=e>0,o=new aa;o.rotation.z=(a?-1:1)*(t.camber*Math.PI)/180,i.add(o);let c=zp(t.wheel,s,se,.23,ae,oe);a||(c.rotation.y=Math.PI);let l=new aa;l.add(c),o.add(l),u.add(i),ce.push(l),le.push(r<2?i:new aa)});let ue=null;if(t.underglow){let e=document.createElement(`canvas`);e.width=64,e.height=64;let n=e.getContext(`2d`),r=n.createRadialGradient(32,32,4,32,32,32);r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=r,n.fillRect(0,0,64,64);let o=Z(new Ts(e)),s=Z(new Vo({color:t.underglow,map:o,transparent:!0,blending:2,depthWrite:!1,opacity:.9}));ue=new Y(Z(new $c(a*2.2,i*1.5)),s),ue.rotation.x=-Math.PI/2,ue.position.set(0,.03,m),u.add(ue);let l=new Y(Z(new ks(a*.9,.02,i*.7)),Z(new Vo({color:t.underglow})));l.position.set(0,c-.02,m),d.add(l)}d.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),u.traverse(e=>{e.isMesh&&e!==ue&&(e.castShadow=!0)});let de=Pp.splice(0);return{group:u,body:d,wheels:ce,steerPivots:le,brakeLights:S,headLights:x,underglow:ue,dispose:()=>{de.forEach(e=>e.dispose()),u.removeFromParent()}}}function Vp(e,t,n){let r=Z(new fl({map:Rp(t.shape,t.text),color:t.color,transparent:!0,alphaTest:.3,roughness:.4,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1})),i=.25+t.scale*1.1,a=Z(new $c(i*(t.shape.includes(`ranja`)||t.shape===`Texto`||t.shape===`Llamas`||t.shape===`Ola`?2.2:1),i)),o=t.rot*Math.PI/180;if(t.zone===`side`)for(let i of[1,-1]){let s=new Y(a,r),c=.08+t.x*.84;s.position.set(i*(n.W/2+.065),n.clear+(.15+t.y*.7)*n.beltH,n.zOf(c)),s.rotation.y=i>0?Math.PI/2:-Math.PI/2,s.rotateZ(i>0?o:-o),e.add(s)}else if(t.zone===`hood`){let i=.04+t.x*(n.cabin[0]-.08),s=new Y(a,r);s.position.set((t.y-.5)*n.W*.7,n.topF(i)+.065,n.zOf(i)),s.rotation.x=-Math.PI/2,s.rotateZ(o+Math.PI),s.scale.setScalar(.6),e.add(s)}else{let i=n.cabin[1]+t.x*(n.cabin[2]-n.cabin[1]),s=new Y(a,r);s.position.set((t.y-.5)*n.cw*.7,n.roofY+.04,n.zOf(i)),s.rotation.x=-Math.PI/2,s.rotateZ(o+Math.PI),s.scale.setScalar(.5),e.add(s)}}var Hp=class extends ma{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new ks;e.deleteAttribute(`uv`);let t=new fl({side:1}),n=new fl,r=new eu(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new Y(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new us(e,n,6),o=new ia;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new Y(e,Up(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new Y(e,Up(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new Y(e,Up(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new Y(e,Up(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Y(e,Up(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Y(e,Up(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Up(e){return new ml({color:0,emissive:0xffffff,emissiveIntensity:e})}var Wp=null,Gp=null;function Kp(){if(Wp)return Wp;Wp=new Np({antialias:B.quality!==`low`,powerPreference:`high-performance`}),Wp.outputColorSpace=Nr,Wp.toneMapping=4,Wp.toneMappingExposure=1,Wp.shadowMap.enabled=!0,Wp.shadowMap.type=2,Wp.domElement.className=`lienzo-3d`,Jp();let e=new Uu(Wp);return Gp=e.fromScene(new Hp,.04).texture,e.dispose(),Wp}function qp(){return Kp(),Gp}function Jp(){if(!Wp)return;let e=Math.min(window.devicePixelRatio||1,B.quality===`high`?2:B.quality===`medium`?1.5:1);Wp.setPixelRatio(e*B.resScale),Wp.shadowMap.enabled=B.shadows}function Yp(e,t){let n=Kp(),r=e.clientWidth||window.innerWidth,i=e.clientHeight||window.innerHeight;(n.domElement.width!==Math.floor(r*n.getPixelRatio())||n.domElement.height!==Math.floor(i*n.getPixelRatio()))&&n.setSize(r,i,!1),t.aspect=r/i,t.updateProjectionMatrix()}var Xp=0;function Zp(e){let t=B.fpsMax;if(!t)return Xp=e,!0;let n=1e3/t-.5;return e-Xp>=n&&(Xp=e,!0)}var Qp=class{scene=new ma;camera=new Xl(38,1,.1,200);model=null;container;raf=0;yaw=.7;pitch=.22;dist=8.5;targetDist=8.5;auto;drag=!1;lx=0;ly=0;idle=0;disposed=!1;turntable;focus=new K(0,.6,0);constructor(e,t={}){this.container=e,this.auto=t.autoRotate??!0;let n=this.scene;n.background=new J(`#0a0d15`),n.fog=new pa(`#0a0d15`,18,45),n.environment=qp(),n.environmentIntensity=.9,n.add(new Rl(`#8fa6ff`,`#201820`,.6));let r=new ru(`#ffffff`,2.4);r.position.set(6,10,5),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.bias=-4e-4,r.shadow.normalBias=.03;let i=r.shadow.camera;i.left=-6,i.right=6,i.top=6,i.bottom=-6,n.add(r);let a=new eu(`#ff3b6b`,40,20);a.position.set(-5,3,-5),n.add(a);let o=new eu(`#4dc3ff`,30,20);o.position.set(5,2,-6),n.add(o);let s=new Y(new As(40,64),new fl({color:`#0e111a`,roughness:.75,metalness:0,envMapIntensity:.15}));s.rotation.x=-Math.PI/2,s.position.y=-.12,s.receiveShadow=!0,n.add(s),this.turntable=new Y(new js(3.6,3.7,.12,64),new fl({color:`#1b2030`,roughness:.5,metalness:.2,envMapIntensity:.3})),this.turntable.position.y=-.06,this.turntable.receiveShadow=!0,n.add(this.turntable);let c=new Y(new tl(3.66,.03,8,96),new Vo({color:`#ff3b6b`}));c.rotation.x=-Math.PI/2,c.position.y=.01,n.add(c),t.offsetX&&(this.camera.filmOffset=t.offsetX*3);let l=Kp();e.appendChild(l.domElement),l.domElement.addEventListener(`pointerdown`,this.down),window.addEventListener(`pointerup`,this.up),window.addEventListener(`pointermove`,this.move),l.domElement.addEventListener(`wheel`,this.wheel,{passive:!0}),this.raf=requestAnimationFrame(this.loop)}setCar(e){this.model?.dispose(),this.model=Bp(y(e.carId),e.visual,{lights:!0}),this.model.group.position.y=0,this.scene.add(this.model.group);for(let e of this.model.steerPivots)e.rotation.y=.25}down=e=>{this.drag=!0,this.lx=e.clientX,this.ly=e.clientY,this.idle=0};up=()=>{this.drag=!1};move=e=>{this.drag&&(this.yaw-=(e.clientX-this.lx)*.008,this.pitch=Math.max(.02,Math.min(1.2,this.pitch+(e.clientY-this.ly)*.005)),this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.lx=e.clientX,this.ly=e.clientY)};wheel=e=>{this.targetDist=Math.max(4.5,Math.min(14,this.targetDist+e.deltaY*.01))};targetYaw=.7;targetPitch=.22;look(e,t,n){let r=e-this.yaw;r=Math.atan2(Math.sin(r),Math.cos(r)),this.targetYaw=this.yaw+r,this.targetPitch=t,this.targetDist=n,this.idle=0,this.auto=!1}setAutoRotate(e){this.auto=e,this.idle=0}loop=e=>{if(this.disposed||(this.raf=requestAnimationFrame(this.loop),!Zp(e)))return;this.idle+=1/60,this.auto&&!this.drag&&this.idle>2.5?(this.yaw+=.003,this.targetYaw=this.yaw):this.drag||(this.yaw+=(this.targetYaw-this.yaw)*.08,this.pitch+=(this.targetPitch-this.pitch)*.08),this.dist+=(this.targetDist-this.dist)*.1;let t=this.camera;Yp(this.container,t),t.position.set(this.focus.x+Math.sin(this.yaw)*Math.cos(this.pitch)*this.dist,this.focus.y+Math.sin(this.pitch)*this.dist,this.focus.z+Math.cos(this.yaw)*Math.cos(this.pitch)*this.dist),t.lookAt(this.focus),this.model&&this.model.wheels.forEach(e=>{e.rotation.x+=0}),Kp().render(this.scene,t)};dispose(){this.disposed=!0,cancelAnimationFrame(this.raf);let e=Kp();e.domElement.removeEventListener(`pointerdown`,this.down),window.removeEventListener(`pointerup`,this.up),window.removeEventListener(`pointermove`,this.move),e.domElement.removeEventListener(`wheel`,this.wheel),this.model?.dispose(),this.scene.traverse(e=>{let t=e;t.geometry?.dispose();let n=t.material;n&&!Array.isArray(n)&&n.dispose()}),e.domElement.remove()}};Yt(`menu`,e=>{let t=Zt(`div`,`pantalla`),n=Zt(`div`,`fondo-3d`);t.appendChild(n);let r=Me(),i=Te(r),a=Zt(`div`,`pantalla menu-principal capa`,`
    <h1 class="logo">Derrape<span>Rutas del mundo</span><small>DRIFT · 10 PAÍSES · ONLINE</small></h1>
    <div class="menu-botones">
      <button class="btn btn-pri" data-go="career">🏆 Modo carrera</button>
      <button class="btn" data-go="play">🌎 Elegir pista</button>
      <button class="btn" data-go="online">🌐 Online</button>
      <button class="btn" data-go="garage">🔧 Garage</button>
      <button class="btn" data-go="controls">🎮 Controles</button>
      <button class="btn" data-go="options">⚙ Opciones</button>
    </div>
    <div class="menu-pie"><span><b>${Qt(z.money)}</b></span><span translate="no">${V(y(r.carId).name)} · <span class="clase clase-${i.cls}">${i.cls}</span> ${i.pi}</span></div>`);t.appendChild(a),e.appendChild(t);let o=new Qp(n,{offsetX:-2.6});return o.setCar(r),rt(),a.addEventListener(`click`,e=>{let t=e.target.closest(`[data-go]`);t&&(H(),Xt(t.dataset.go))}),()=>o.dispose()});var $p=[[[-168,65],[-156,71],[-130,70],[-110,73],[-85,70],[-80,63],[-64,60],[-56,52],[-66,45],[-70,42],[-76,35],[-81,31],[-80,25],[-84,30],[-90,29],[-97,26],[-97,21],[-90,21],[-87,16],[-83,10],[-79,8],[-83,8],[-86,12],[-92,14],[-105,20],[-110,24],[-112,30],[-117,32],[-121,35],[-124,40],[-124,48],[-130,54],[-140,59],[-152,58],[-160,56],[-166,60]],[[-50,60],[-42,60],[-20,70],[-20,80],[-60,82],[-70,78],[-55,68]],[[-80,8],[-72,12],[-62,10],[-52,5],[-50,0],[-35,-5],[-35,-10],[-39,-15],[-40,-22],[-48,-26],[-53,-34],[-58,-38],[-65,-42],[-68,-50],[-70,-55],[-74,-52],[-74,-45],[-72,-35],[-71,-25],[-70,-18],[-76,-14],[-81,-6],[-80,0],[-78,4]],[[-10,36],[-9,43],[-2,43],[-5,48],[2,51],[8,54],[8,57],[5,62],[12,66],[20,70],[30,71],[40,68],[44,60],[40,50],[36,46],[28,45],[26,40],[22,37],[20,40],[16,38],[12,42],[8,44],[3,42],[0,38],[-5,36]],[[-5,50],[1,51],[2,53],[-2,57],[-5,58],[-6,56],[-3,54],[-5,52]],[[-17,15],[-17,21],[-13,28],[-6,35],[10,37],[20,32],[32,31],[34,28],[43,12],[51,12],[44,2],[40,-10],[40,-15],[35,-22],[33,-28],[27,-34],[18,-34],[15,-27],[12,-17],[13,-8],[9,-1],[9,4],[5,5],[-4,5],[-8,4],[-13,8],[-16,11]],[[44,-25],[47,-25],[50,-15],[49,-12],[44,-17]],[[26,40],[36,36],[35,30],[44,13],[52,15],[58,22],[56,26],[62,25],[67,24],[72,20],[77,8],[80,13],[80,20],[88,22],[92,20],[98,16],[100,8],[104,2],[104,10],[109,12],[108,20],[118,24],[122,30],[121,38],[126,40],[130,43],[135,44],[142,47],[142,53],[136,55],[143,59],[156,61],[162,58],[160,62],[175,65],[180,68],[180,71],[140,73],[112,76],[100,78],[80,73],[68,70],[60,69],[50,68],[44,60],[40,50],[36,46],[28,45]],[[130,31],[135,34],[140,36],[142,40],[141,45],[145,44],[140,41],[136,35],[131,34]],[[95,5],[106,-6],[115,-8],[120,-9],[125,-8],[118,-3],[110,2],[100,2]],[[114,-22],[114,-34],[118,-35],[124,-33],[130,-31],[136,-35],[140,-38],[147,-39],[150,-37],[153,-31],[153,-25],[146,-18],[145,-14],[142,-11],[141,-16],[136,-12],[130,-12],[126,-14],[122,-18]],[[172,-34],[178,-38],[174,-41],[171,-45],[167,-46],[170,-42]]];function em(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let[o,s]=e[i],[c,l]=e[a];s>n!=l>n&&t<(c-o)*(n-s)/(l-s)+o&&(r=!r)}return r}var tm=null;function nm(){if(tm)return tm;tm=[];for(let e=-58;e<=82;e+=2.5){let t=2.5/Math.max(.3,Math.cos(e*Math.PI/180));for(let n=-180;n<180;n+=t)$p.some(t=>em(t,n,e))&&tm.push([n,e])}return tm}var rm=[`ar`,`br`,`mx`,`la`,`ca`,`es`,`pt`,`it`,`ng`,`au`];function im(e){let t=x(e);return[{mode:`race`,reversed:!1,laps:t.laps,name:`Carrera`},{mode:`race`,reversed:!0,laps:t.laps,name:`Carrera (invertida)`},{mode:`tandem`,reversed:!1,laps:1,name:`Tándem contra la IA`}]}var am=e=>.15+Math.max(0,rm.indexOf(e))*.085,om={S:1.6,A:1.25,B:1,C:.15},sm={C:0,B:1,A:2,S:3},cm=e=>!!e&&sm[e]>=1,lm=e=>2200+rm.indexOf(e)*900,um=(e,t)=>Math.round(lm(e)*om[t]/50)*50;function dm(e){let t=z.career[e]??{};return Object.values(t).filter(e=>cm(e)).length}function fm(e){if(e===`test`)return!0;let t=rm.indexOf(e);return t<=0||dm(rm[t-1])>=2}function pm(e,t,n){let r=z.career[e]?.[t],i=!r||sm[n]>sm[r];if(!i)return{money:0,unlocked:null,improved:i};let a=rm.map(fm),o=um(e,n)-(r?um(e,r):0);je(r=>{r.career[e]={...r.career[e]??{},[t]:n},r.money+=o});let s=rm.findIndex((e,t)=>!a[t]&&fm(e));return{money:o,unlocked:s>=0?rm[s]:null,improved:i}}var mm=e=>({S:900,A:600,B:350,C:100})[e];function hm(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var gm=e=>{let t=0x811c9dc5;for(let n of e)t=Math.imul(t^n.charCodeAt(0),16777619);return t>>>0};function _m(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},s=i*i*(3-2*i),c=a*a*(3-2*a),l=o(n,r),u=o(n+1,r),d=o(n,r+1),f=o(n+1,r+1);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c}var vm=(e,t)=>_m(e,t)*.55+_m(e*2.1,t*2.1)*.28+_m(e*4.3,t*4.3)*.17,ym=new Map;function bm(e,t,n,r=!0){let i=ym.get(e);if(i)return i;let a=document.createElement(`canvas`);a.width=a.height=t,n(a.getContext(`2d`),t);let o=new Ts(a);return o.colorSpace=Nr,r&&(o.wrapS=o.wrapT=dn),o.anisotropy=4,ym.set(e,o),o}function xm(e,t,n,r,i,a){e.fillStyle=n,e.fillRect(0,0,t,t);let o=hm(gm(n));for(let n=0;n<i;n++){e.fillStyle=r[Math.floor(o()*r.length)];let n=a[0]+o()*(a[1]-a[0]);e.globalAlpha=.25+o()*.5,e.fillRect(o()*t,o()*t,n,n)}e.globalAlpha=1}var Sm={andes:{ground:`#a68d68`,ground2:`#8f7a5c`,rock:`#7a6a5a`,dirt:`#9c8063`,hills:35,mountains:{color:`#7a6658`,snow:!0,count:26,height:260},sea:null},favela:{ground:`#5e8f47`,ground2:`#4a7a3a`,rock:`#6e6a5e`,dirt:`#8a6d4e`,hills:30,mountains:{color:`#3f6b3a`,snow:!1,count:14,height:160},sea:{dir:[0,1],offset:45}},forest:{ground:`#5a7a3a`,ground2:`#476a30`,rock:`#6f6c60`,dirt:`#8b6a45`,hills:22,mountains:{color:`#4d6b45`,snow:!1,count:16,height:120},sea:null},coast:{ground:`#a3a065`,ground2:`#8b8a52`,rock:`#8a7f6e`,dirt:`#a08566`,hills:30,mountains:{color:`#7d7a5a`,snow:!1,count:14,height:180},sea:{dir:[-1,0],offset:45}},city:{ground:`#34363c`,ground2:`#2b2d33`,rock:`#45474d`,dirt:`#3a3c42`,hills:2,mountains:{color:`#1c2030`,snow:!1,count:10,height:140},sea:{dir:[-.6,-.8],offset:120}},village:{ground:`#b5a47a`,ground2:`#9c8c63`,rock:`#9a8e78`,dirt:`#a8916b`,hills:22,mountains:{color:`#8c7f68`,snow:!1,count:16,height:170},sea:null},alps:{ground:`#5e8e48`,ground2:`#4c7a3c`,rock:`#7c7a76`,dirt:`#7e6a52`,hills:40,mountains:{color:`#6e7078`,snow:!0,count:28,height:320},sea:null},lagos:{ground:`#8f5a3a`,ground2:`#5e7c3e`,rock:`#7a5a48`,dirt:`#a2552e`,hills:6,mountains:null,sea:{dir:[0,1],offset:35}},outback:{ground:`#b4562c`,ground2:`#a8643a`,rock:`#8f4524`,dirt:`#b85a2e`,hills:8,mountains:{color:`#a04a26`,snow:!1,count:6,height:70},sea:null},canyon:{ground:`#c78a55`,ground2:`#b77a48`,rock:`#a85f3a`,dirt:`#c48a5a`,hills:30,mountains:{color:`#b0683c`,snow:!1,count:18,height:150},sea:null},test:{ground:`#5a6e4c`,ground2:`#4e6342`,rock:`#6a6a66`,dirt:`#7a6a50`,hills:3,mountains:{color:`#5d6a78`,snow:!1,count:10,height:120},sea:null}},Cm={dawn:{elev:9,az:70,sun:`#ffb27a`,intensity:1.7,top:`#56679e`,horizon:`#ffb48a`,fog:`#e3a98e`,hemiSky:`#a6b2d8`,hemiGround:`#6b5040`,hemi:.9,fogFar:900,stars:!1},morning:{elev:24,az:110,sun:`#fff0d8`,intensity:2.3,top:`#5c9bd8`,horizon:`#d6e6f0`,fog:`#cfdde6`,hemiSky:`#cfe3ff`,hemiGround:`#5e6a44`,hemi:1,fogFar:600,stars:!1},noon:{elev:62,az:160,sun:`#ffffff`,intensity:2.9,top:`#2f7fd6`,horizon:`#c4e2ff`,fog:`#c8e0f5`,hemiSky:`#cfe6ff`,hemiGround:`#6a6450`,hemi:1,fogFar:1100,stars:!1},afternoon:{elev:30,az:240,sun:`#ffe6b8`,intensity:2.6,top:`#3f86d0`,horizon:`#f2d9b0`,fog:`#e6d6bd`,hemiSky:`#dbe6ff`,hemiGround:`#6e5c44`,hemi:.95,fogFar:1e3,stars:!1},sunset:{elev:6,az:275,sun:`#ff8a4a`,intensity:1.9,top:`#3a3d7e`,horizon:`#ff9a5c`,fog:`#d98a6a`,hemiSky:`#9a8ac0`,hemiGround:`#5a3e34`,hemi:.8,fogFar:850,stars:!1},night:{elev:40,az:200,sun:`#9fb7ff`,intensity:.35,top:`#04060d`,horizon:`#1d2644`,fog:`#0c1122`,hemiSky:`#3a4a80`,hemiGround:`#151820`,hemi:.45,fogFar:600,stars:!0}},wm=class{scene=new ma;sun;night;track;theme;center;seaLevel=-1e9;disposables=[];dec={x:[],z:[],i:[]};constructor(e,t){this.track=e;let n=e.def;this.theme=Sm[n.theme];let r=Cm[n.time];this.night=n.time===`night`;let i=e.bounds;this.center=[(i.minX+i.maxX)/2,(i.minZ+i.maxZ)/2];for(let t=0;t<e.n;t+=3)this.dec.x.push(e.x[t]),this.dec.z.push(e.z[t]),this.dec.i.push(t);this.theme.sea&&(this.seaLevel=i.minY-4);let a=this.scene;a.fog=new pa(r.fog,80,r.fogFar),a.background=new J(r.horizon);let o=new Rl(r.hemiSky,r.hemiGround,r.hemi);a.add(o),this.sun=new ru(r.sun,r.intensity);let s=r.elev*Math.PI/180,c=r.az*Math.PI/180;this.sun.position.set(Math.cos(s)*Math.sin(c)*200,Math.sin(s)*200,Math.cos(s)*Math.cos(c)*200),this.sun.castShadow=t.shadows;let l=t.quality===`high`?4096:t.quality===`medium`?2048:1024;this.sun.shadow.mapSize.set(l,l);let u=this.sun.shadow.camera;u.left=-55,u.right=55,u.top=55,u.bottom=-55,u.near=10,u.far=500,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.05,a.add(this.sun,this.sun.target),this.buildSky(r),this.buildRoad(t.quality),this.buildWalls(),this.buildMarkings(),this.buildTerrain(t.quality),this.theme.sea&&this.buildSea(),this.theme.mountains&&this.buildMountains(),this.buildScenery(t.quality)}follow(e,t,n){let r=this.sun.position.clone().normalize();this.sun.target.position.set(e,t,n),this.sun.position.set(e+r.x*200,t+r.y*200,n+r.z*200),this.sun.target.updateMatrixWorld()}dispose(){this.disposables.forEach(e=>e.dispose()),this.scene.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let n=t.material;Array.isArray(n)?n.forEach(e=>e.dispose()):n?.dispose()})}terrainHeight(e,t){let n=this.track,r=0,i=1/0,a=this.dec.x,o=this.dec.z;for(let n=0;n<a.length;n++){let s=(a[n]-e)**2+(o[n]-t)**2;s<i&&(i=s,r=this.dec.i[n])}for(let a=-3;a<=3;a++){let o=(r+a+n.n)%n.n,s=(n.x[o]-e)**2+(n.z[o]-t)**2;s<i&&(i=s,r=o)}let s=r,c=Math.abs((e-n.x[s])*n.tz[s]-(t-n.z[s])*n.tx[s]),l=Math.sqrt(i),u=n.half[s]+D,d=n.y[s]-.25,f=Math.max(c,l*.98);if(f<u+1.2)return d;let p=f-u-1.2,m=Math.min(1,p/45),h=d+(vm(e*.012,t*.012)-.35)*this.theme.hills*m*m+Math.min(p,30)*.02;if(this.theme.sea){let[n,r]=this.theme.sea.dir,i=(e-this.center[0])*n+(t-this.center[1])*r,a=this.shoreDist(i);a>0&&(h=Math.min(h,this.seaLevel+2-a*.35))}return h}shoreDist(e){let t=this.track,n=this.theme.sea,r=-1/0;for(let e=0;e<t.n;e+=10)r=Math.max(r,(t.x[e]-this.center[0])*n.dir[0]+(t.z[e]-this.center[1])*n.dir[1]);return this.shoreDist=e=>e-(r+n.offset),e-(r+n.offset)}buildSky(e){let t=new el(2500,24,12),n=new K(Math.cos(e.elev*Math.PI/180)*Math.sin(e.az*Math.PI/180),Math.sin(e.elev*Math.PI/180),Math.cos(e.elev*Math.PI/180)*Math.cos(e.az*Math.PI/180)).normalize(),r=new Y(t,new ul({side:1,depthWrite:!1,fog:!1,uniforms:{top:{value:new J(e.top)},horizon:{value:new J(e.horizon)},sunDir:{value:n},sunCol:{value:new J(e.sun)},night:{value:+!!this.night}},vertexShader:`varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position.z = gl_Position.w; }`,fragmentShader:`uniform vec3 top; uniform vec3 horizon; uniform vec3 sunDir; uniform vec3 sunCol; uniform float night; varying vec3 vDir;
        float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,45.164))) * 43758.5453); }
        void main(){ float y = max(vDir.y, 0.0); vec3 c = mix(horizon, top, pow(y, 0.55));
          float s = max(dot(vDir, sunDir), 0.0);
          c += sunCol * (pow(s, 900.0) * 3.0 + pow(s, 12.0) * 0.35) * (1.0 - night * 0.6);
          if (night > 0.5) { vec3 q = floor(vDir * 300.0); float st = step(0.9965, h(q)) * y; c += vec3(st); }
          if (vDir.y < 0.0) c = horizon * 0.9;
          gl_FragColor = vec4(c, 1.0); }`}));r.frustumCulled=!1,r.renderOrder=-1,r.onBeforeRender=(e,t,n)=>r.position.copy(n.position),this.scene.add(r)}surfaceMaterial(e){let t=this.theme,n=t.dirt,r,i=.95,a=0;switch(e){case`asphalt`:r=bm(`asphalt`,256,(e,t)=>xm(e,t,`#3b3e44`,[`#2b2e33`,`#50545b`,`#46494f`],2600,[1,3])),i=.88;break;case`wet`:r=bm(`wet`,256,(e,t)=>xm(e,t,`#22252b`,[`#1a1c21`,`#363a42`,`#4a5260`],2200,[1,4])),i=.18,a=.35;break;case`cobble`:r=bm(`cobble`,256,(e,t)=>{e.fillStyle=`#4a4540`,e.fillRect(0,0,t,t);let n=hm(7);for(let r=0;r<8;r++)for(let i=0;i<8;i++){let a=120+Math.floor(n()*50);e.fillStyle=`rgb(${a},${a-8},${a-18})`;let o=r%2*16;e.beginPath(),e.roundRect((i*32+o)%t+2,r*32+2,28,28,7),e.fill()}}),i=.8;break;case`dirt`:r=bm(`dirt`+n,256,(e,t)=>xm(e,t,n,[`#6b4c33`,`#a88a6a`,`#7d5d40`],3e3,[1,4]));break;case`gravel`:r=bm(`gravel`,256,(e,t)=>xm(e,t,`#8d8274`,[`#6d6458`,`#b3a896`,`#5a534a`,`#c9bfae`],5e3,[1,3]));break;case`sand`:r=bm(`sand`,256,(e,t)=>xm(e,t,`#d6b98a`,[`#c9a877`,`#e6cfa3`,`#b8996b`],2500,[1,3]));break;case`grass`:r=bm(`grass`+t.ground,256,(e,n)=>xm(e,n,t.ground,[`#3f6b2a`,`#6e9a4a`,`#567f38`],4e3,[1,3]))}return new fl({map:r,roughness:i,metalness:a})}buildRoad(e){let t=this.track,n=t.n,r=new Map;for(let e=0;e<n;e++){let n=t.surfaceAt(e);r.has(n)||r.set(n,[]),r.get(n).push(e)}let i=(e,r,i,a,o)=>{let s=[],c=[],l=[],u=0;for(let d of e){let e=(d+1)%n,f=t.point(d,r(d)),p=t.point(d,i(d)),m=t.point(e,r(e)),h=t.point(e,i(e));s.push(f.x,f.y+a,f.z,p.x,p.y+a,p.z,m.x,m.y+a,m.z,h.x,h.y+a,h.z);let g=d/6,_=(d+1)/6;c.push(0,g,o,g,0,_,o,_),l.push(u,u+2,u+1,u+1,u+2,u+3),u+=4}let d=new co;return d.setAttribute(`position`,new Xa(s,3)),d.setAttribute(`uv`,new Xa(c,2)),d.setIndex(l),d.computeVertexNormals(),d};for(let[e,n]of r){let r=new Y(i(n,e=>t.half[e],e=>-t.half[e],0,1.6),this.surfaceMaterial(e));r.receiveShadow=!0,this.scene.add(r)}let a=[...Array(n).keys()],o=this.surfaceMaterial(this.track.def.shoulder===`asphalt`?`gravel`:this.track.def.shoulder);o.color.set(`#d8d2c8`);for(let e of[1,-1]){let n=new Y(i(a,n=>e*t.half[n],n=>e*(t.half[n]+D+.4),-.03,.5),o);n.receiveShadow=!0,this.scene.add(n)}}buildMarkings(){let e=this.track,t=e.n,n=new fl({color:`#e8e8e0`,roughness:.6}),r=[],i=(n,i,a,o=1,s=.02)=>{let c=(n+o)%t,l=e.point(n,i),u=e.point(n,a),d=e.point(c,i),f=e.point(c,a);r.push(l.x,l.y+s,l.z,d.x,d.y+s,d.z,u.x,u.y+s,u.z,u.x,u.y+s,u.z,d.x,d.y+s,d.z,f.x,f.y+s,f.z)};for(let n=0;n<t;n++){let t=e.surfaceAt(n);if(t!==`asphalt`&&t!==`wet`)continue;let r=e.half[n];r>12||(i(n,r-.35,r-.5),i(n,-r+.5,-r+.35),n%9<4&&r<8&&i(n,.08,-.08))}if(r.length){let e=new co;e.setAttribute(`position`,new Xa(r,3)),e.computeVertexNormals();let t=new Y(e,n);t.receiveShadow=!0,this.scene.add(t)}let a=[],o=[],s=new J(`#d8262a`),c=new J(`#f1f1ea`);for(let n of e.zones){let r=e.ahead(n.start,n.end);for(let i=0;i<r;i++){let r=(n.start+i)%t,l=(r+1)%t,u=Math.floor(i/2)%2?s:c;for(let t of[1,-1]){let n=e.point(r,t*(e.half[r]-.2)),i=e.point(r,t*(e.half[r]+.8)),s=e.point(l,t*(e.half[l]-.2)),c=e.point(l,t*(e.half[l]+.8)),d=t>0?[n,s,i,i,s,c]:[n,i,s,i,c,s];for(let e of d)a.push(e.x,e.y+.035,e.z),o.push(u.r,u.g,u.b)}}}if(a.length){let e=new co;e.setAttribute(`position`,new Xa(a,3)),e.setAttribute(`color`,new Xa(o,3)),e.computeVertexNormals();let t=new Y(e,new fl({vertexColors:!0,roughness:.7}));t.receiveShadow=!0,this.scene.add(t)}let l=new Vo({color:`#ff8a1e`,transparent:!0,opacity:.45,depthWrite:!1}),u=new fl({color:`#ff8a1e`,emissive:`#ff6a00`,emissiveIntensity:1.2}),d=bm(`cliptext`,128,(e,t)=>{e.fillStyle=`#ff8a1e`,e.font=`bold 54px Impact, Arial Black, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`CLIP`,t/2,t/2)},!1);for(let n of e.clips){let r=new Y(new $c(5,5),l);r.rotation.set(-Math.PI/2,0,e.headingAt(n.i)),r.position.set(n.x,n.y+.05,n.z),this.scene.add(r);for(let r of[-2.5,2.5]){let i=(n.i+Math.round(r)+t)%t,a=e.point(i,n.side*(e.half[i]+D-.3)),o=new Y(new js(.08,.08,1.6,6),u);o.position.set(a.x,a.y+.8,a.z),this.scene.add(o)}let i=new Po(new bo({map:d,depthWrite:!1,transparent:!0}));i.position.set(n.x,n.y+3,n.z),i.scale.set(3,3,1),this.scene.add(i)}let f=bm(`checker`,64,(e,t)=>{for(let n=0;n<4;n++)for(let r=0;r<8;r++)e.fillStyle=(r+n)%2?`#111`:`#f2f2f2`,e.fillRect(r*t/8,n*t/4,t/8,t/4)}),p=new Y(new $c(e.half[0]*2,2),new fl({map:f}));p.position.set(e.x[0],e.y[0]+.03,e.z[0]),p.rotation.set(-Math.PI/2,0,e.headingAt(0)),this.scene.add(p);let m=bm(`banner`,512,(e,t)=>{e.fillStyle=`#10131a`,e.fillRect(0,0,t,t),e.fillStyle=`#ff3b6b`,e.fillRect(0,t*.38,t,t*.24),e.fillStyle=`#fff`,e.font=`bold 90px Impact, Arial Black, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`DERRAPE`,t/2,t/2+4)},!1),h=e.half[0]*2+4,g=new aa,_=new fl({color:`#20242c`});for(let e of[1,-1]){let t=new Y(new ks(.6,7,.6),_);t.position.set(e*h/2,3.5,0),t.castShadow=!0,g.add(t)}let v=new Y(new ks(h+.6,1.6,.4),[_,_,_,_,new fl({map:m,emissive:`#ffffff`,emissiveMap:m,emissiveIntensity:this.night?.8:.15}),new fl({map:m})]);v.position.y=7,v.castShadow=!0,g.add(v),g.position.set(e.x[0],e.y[0],e.z[0]),g.rotation.y=e.headingAt(0)+Math.PI,this.scene.add(g)}buildWalls(){let e=this.track,t=e.n,n=e.def.wall,r=n===`rock`?1.8:n===`rail`?.85:n===`fence`?1.1:.95,i=null,a=`#bdbdb6`;n===`tires`?i=bm(`tires`,128,(e,t)=>{for(let n=0;n<4;n++)e.fillStyle=n%2?`#d22`:`#eee`,e.fillRect(n*t/4,0,t/4,t);e.fillStyle=`rgba(0,0,0,.35)`;for(let n=0;n<4;n++)e.fillRect(0,n*t/4+t/8-3,t,6)}):n===`concrete`?i=bm(`concrete`,128,(e,t)=>xm(e,t,`#b9b8b0`,[`#a3a29a`,`#cfcec6`],800,[1,3])):n===`rock`?(i=bm(`rockwall`+this.theme.rock,128,(e,t)=>xm(e,t,this.theme.rock,[`#5a4e44`,`#9a8a78`,`#6e6052`],1500,[2,6])),a=`#ffffff`):n===`rail`?a=`#c9ced6`:n===`fence`&&(a=`#8a6a48`);let o=new fl({color:i?`#ffffff`:a,map:i,roughness:n===`rail`?.35:.9,metalness:n===`rail`?.7:0,side:2});for(let i of[1,-1]){let a=[],s=[];for(let o=0;o<t;o+=2){let c=(o+2)%t,l=i*(e.half[o]+D),u=i*(e.half[c]+D),d=e.point(o,l),f=e.point(c,u),p=n===`rail`?.4:0,m=r+(n===`rock`?vm(d.x*.3,d.z*.3)*.9:0),h=r+(n===`rock`?vm(f.x*.3,f.z*.3)*.9:0);a.push(d.x,d.y+p,d.z,f.x,f.y+p,f.z,d.x,d.y+m,d.z,d.x,d.y+m,d.z,f.x,f.y+p,f.z,f.x,f.y+h,f.z);let g=o/4,_=(o+2)/4;s.push(g,0,_,0,g,1,g,1,_,0,_,1)}let c=new co;c.setAttribute(`position`,new Xa(a,3)),c.setAttribute(`uv`,new Xa(s,2)),c.computeVertexNormals();let l=new Y(c,o);l.castShadow=!0,l.receiveShadow=!0,this.scene.add(l)}if(n===`rail`||n===`fence`){let r=new us(new ks(.12,n===`rail`?.9:1.2,.12),new fl({color:n===`rail`?`#7d828a`:`#6b4f35`}),Math.ceil(t/4)*2),i=new ji,a=0;for(let o=0;o<t;o+=4)for(let t of[1,-1]){let s=e.point(o,t*(e.half[o]+D+.1));i.makeTranslation(s.x,s.y+(n===`rail`?.45:.6),s.z),r.setMatrixAt(a++,i)}r.count=a,r.castShadow=!0,this.scene.add(r)}}buildTerrain(e){let t=this.track.bounds,n=e===`high`?5:e===`medium`?7:10,r=t.minX-260,i=t.minZ-260,a=Math.ceil((t.maxX-t.minX+520)/n),o=Math.ceil((t.maxZ-t.minZ+520)/n),s=new $c(a*n,o*n,a,o);s.rotateX(-Math.PI/2),s.translate(r+a*n/2,0,i+o*n/2);let c=s.attributes.position,l=new Float32Array(c.count*3),u=new J(this.theme.ground),d=new J(this.theme.ground2),f=new J(this.theme.rock),p=new J(`#d9c393`),m=new J;for(let e=0;e<c.count;e++){let t=c.getX(e),n=c.getZ(e),r=this.terrainHeight(t,n);c.setY(e,r)}s.computeVertexNormals();let h=s.attributes.normal;for(let e=0;e<c.count;e++){let t=c.getX(e),n=c.getZ(e),r=c.getY(e);m.copy(u).lerp(d,vm(t*.03,n*.03));let i=1-h.getY(e);i>.18&&m.lerp(f,Math.min(1,(i-.18)*4)),this.theme.sea&&r<this.seaLevel+2.5&&m.lerp(p,.8),l[e*3]=m.r,l[e*3+1]=m.g,l[e*3+2]=m.b}s.setAttribute(`color`,new qa(l,3));let g=new Y(s,new fl({vertexColors:!0,roughness:1,flatShading:!0}));g.receiveShadow=!0,this.scene.add(g)}buildSea(){let e=this.track.bounds,t=new $c(6e3,6e3);t.rotateX(-Math.PI/2);let n=new Y(t,new fl({color:this.night?`#0a1a33`:this.track.def.theme===`lagos`?`#2f6f6a`:`#1f6fa8`,roughness:.15,metalness:.4,transparent:!0,opacity:.92}));n.position.set((e.minX+e.maxX)/2,this.seaLevel,(e.minZ+e.maxZ)/2),this.scene.add(n)}buildMountains(){let e=this.theme.mountains,t=hm(gm(this.track.def.id+`mt`)),n=this.track.bounds,r=Math.max(n.maxX-n.minX,n.maxZ-n.minZ)/2+450,i=new fl({color:e.color,flatShading:!0,roughness:1}),a=new fl({color:`#f4f6fa`,flatShading:!0,roughness:.8}),o=this.track.def.theme===`canyon`;for(let s=0;s<e.count;s++){let c=s/e.count*Math.PI*2+t()*.3;if(this.theme.sea){let[e,t]=this.theme.sea.dir;if(Math.cos(c)*e+Math.sin(c)*t>.3)continue}let l=r+t()*500,u=e.height*(.5+t()*.8),d=u*(.9+t()*.8),f=new Y(o?new js(d*.55,d*.7,u*.6,7,1):new Ms(d,u,6+Math.floor(t()*3),1),i),p=(n.minX+n.maxX)/2+Math.cos(c)*l,m=(n.minZ+n.maxZ)/2+Math.sin(c)*l;if(f.position.set(p,n.minY-10+(o?u*.3:u/2),m),f.rotation.y=t()*Math.PI,this.scene.add(f),e.snow&&!o){let e=new Y(new Ms(d*.32,u*.32,6),a);e.position.set(p,f.position.y+u*.34+.5,m),e.rotation.y=f.rotation.y,this.scene.add(e)}}}buildScenery(e){let t=this.track,n=t.def.theme,r=hm(gm(t.def.id)),i=e===`high`?1.4:e===`medium`?1:.55,a=new Tm(this.scene,this.night);this.disposables.push(a);let o=(e,n,a,o,s)=>{let c=0,l=0,u=Math.round(e*i);for(;c<u&&l<u*6;){l++;let e=Math.floor(r()*t.n);if(s&&!s(e))continue;let i=r()<.5?1:-1,u=i*(t.half[e]+D+n+r()*(a-n)),d=t.point(e,u),f=t.query(d.x,d.z);if(Math.abs(f.d)<f.wall+n*.8)continue;let p=this.terrainHeight(d.x,d.z);this.theme.sea&&p<this.seaLevel+.5||(o(d.x,p,d.z,e,r,i),c++)}},s=e=>n=>t.surfaceAt(n)===e;switch(n){case`andes`:o(260,3,90,(e,t,n,r,i)=>a.bush(e,t,n,.6+i()*.8,`#7d7a46`)),o(120,4,120,(e,t,n,r,i)=>a.rock(e,t,n,.8+i()*2.5)),o(40,6,80,(e,t,n,r,i)=>a.cactus(e,t,n,1.4+i()*1.2)),o(18,8,40,(e,t,n,r,i)=>a.house(e,t,n,i,`#c9b79a`,`#8a5a3a`));break;case`favela`:o(70,3,30,(e,t,n,r,i)=>a.palm(e,t,n,5+i()*4)),o(260,12,140,(e,t,n,r,i)=>a.favela(e,t,n,i),e=>t.z[e]<-40),o(80,6,50,(e,t,n,r,i)=>a.building(e,t,n,i,10+i()*22,!1),e=>t.z[e]>-60),o(120,4,60,(e,t,n,r,i)=>a.tree(e,t,n,2+i()*2,`#3f7a35`));break;case`forest`:o(520,2,90,(e,t,n,r,i)=>a.eucalyptus(e,t,n,12+i()*10)),o(160,2,30,(e,t,n,r,i)=>a.bush(e,t,n,.8+i(),`#4b6b30`)),o(26,4,22,(e,t,n,r,i)=>a.house(e,t,n,i,`#bdb4a4`,`#a0482e`),s(`cobble`));break;case`coast`:o(200,3,100,(e,t,n,r,i)=>a.pine(e,t,n,7+i()*8,`#3c5a34`)),o(140,3,60,(e,t,n,r,i)=>a.bush(e,t,n,.7+i(),`#7c8048`)),o(80,4,80,(e,t,n,r,i)=>a.rock(e,t,n,1+i()*3));break;case`city`:o(260,6,90,(e,t,n,r,i)=>a.building(e,t,n,i,18+i()*70,!0),e=>t.surfaceAt(e)!==`wet`),o(140,4,40,(e,t,n,r,i)=>a.container(e,t,n,i),s(`wet`)),o(8,12,40,(e,t,n)=>a.crane(e,t,n),s(`wet`)),o(90,2,6,(e,t,n,r,i)=>a.palm(e,t,n,8+i()*5));break;case`village`:o(160,2,30,(e,t,n,r,i)=>a.house(e,t,n,i,`#f4f1ea`,`#b5552d`),s(`cobble`)),o(220,3,90,(e,t,n,r,i)=>a.tree(e,t,n,1.6+i()*1.2,`#6a7a3a`)),o(80,4,80,(e,t,n,r,i)=>a.rock(e,t,n,.8+i()*2));break;case`alps`:o(380,3,110,(e,t,n,r,i)=>a.pine(e,t,n,8+i()*10,`#2e4a2e`)),o(100,4,100,(e,t,n,r,i)=>a.rock(e,t,n,1+i()*3)),o(14,8,40,(e,t,n,r,i)=>a.house(e,t,n,i,`#e8dcc6`,`#5a3a2a`));break;case`lagos`:o(110,2,14,(e,t,n,r,i)=>a.stall(e,t,n,i),e=>t.surfaceAt(e)===`asphalt`&&t.half[e]<5),o(160,6,70,(e,t,n,r,i)=>a.building(e,t,n,i,6+i()*14,!1)),o(120,3,60,(e,t,n,r,i)=>a.palm(e,t,n,6+i()*5)),o(60,3,60,(e,t,n,r,i)=>a.tree(e,t,n,2.5+i()*2,`#3f7a35`));break;case`outback`:o(420,3,140,(e,t,n,r,i)=>a.bush(e,t,n,.5+i()*.7,`#9a9a52`)),o(60,5,120,(e,t,n,r,i)=>a.mound(e,t,n,1+i()*1.5)),o(40,6,120,(e,t,n,r,i)=>a.tree(e,t,n,2+i()*1.5,`#7f8a4a`));break;case`canyon`:o(180,3,100,(e,t,n,r,i)=>a.cactus(e,t,n,2+i()*3)),o(60,6,40,(e,t,n,r,i)=>a.rock(e,t,n,3+i()*6),e=>t.surfaceAt(e)===`gravel`||t.surfaceAt(e)===`sand`),o(50,2,22,(e,t,n,r,i)=>a.house(e,t,n,i,[`#e8b04a`,`#4aa0c8`,`#d8604a`,`#f0e6d0`][Math.floor(i()*4)],`#8a4a2a`),s(`cobble`)),o(2,10,30,(e,t,n)=>a.church(e,t,n),s(`cobble`));break;case`test`:o(80,2,40,(e,t,n,r,i)=>a.cone(e,t,n,i)),o(60,6,80,(e,t,n,r,i)=>a.tree(e,t,n,2+i()*2,`#3f6b35`))}if(this.night)for(let e=0;e<t.n;e+=28)a.lamp(t,e);a.flush()}},Tm=class{scene;night;batches=new Map;m4=new ji;q=new ci;v=new K;s=new K;extra=[];geos={box:new ks(1,1,1).translate(0,.5,0),cone:new Ms(.5,1,7).translate(0,.5,0),cyl:new js(.5,.5,1,7).translate(0,.5,0),ico:new Qc(.5,0),dodec:new Ps(.5,0),pyramid:new Ms(.72,1,4).rotateY(Math.PI/4).translate(0,.5,0)};mats={};constructor(e,t){this.scene=e,this.night=t,this.mats.std=new fl({roughness:.9,flatShading:!0});let n=bm(`windows`,128,(e,t)=>{e.fillStyle=`#1a1d24`,e.fillRect(0,0,t,t);let n=hm(3);for(let t=0;t<16;t++)for(let r=0;r<8;r++)e.fillStyle=n()<.45?n()<.5?`#ffd98a`:`#cfe6ff`:`#2a2e38`,e.fillRect(r*16+3,t*8+2,10,5)});this.mats.city=new fl({map:n,emissiveMap:n,emissive:`#ffffff`,emissiveIntensity:t?1.1:.05,roughness:.6}),this.mats.lamp=new fl({color:`#fff3c4`,emissive:`#ffdf8a`,emissiveIntensity:2})}add(e,t,n,r,i,a,o,s,c=0,l=`std`){let u=e+`|`+l,d=this.batches.get(u);d||this.batches.set(u,d={geo:this.geos[e],mat:this.mats[l],mats:[],colors:[]}),this.q.setFromAxisAngle(new K(0,1,0),c),this.m4.compose(this.v.set(n,r,i),this.q,this.s.set(a,o,s)),d.mats.push(this.m4.clone()),d.colors.push(new J(t))}flush(){for(let e of this.batches.values()){let t=new us(e.geo,e.mat,e.mats.length);e.mats.forEach((n,r)=>{t.setMatrixAt(r,n),t.setColorAt(r,e.colors[r])}),t.castShadow=!0,t.receiveShadow=!0,this.scene.add(t)}this.extra.forEach(e=>this.scene.add(e))}dispose(){Object.values(this.geos).forEach(e=>e.dispose()),Object.values(this.mats).forEach(e=>e.dispose())}tree(e,t,n,r,i){this.add(`cyl`,`#6b4a32`,e,t,n,r*.18,r*1.2,r*.18),this.add(`ico`,i,e,t+r*1.6,n,r*1.5,r*1.3,r*1.5)}pine(e,t,n,r,i){this.add(`cyl`,`#5a3e2a`,e,t,n,.35,r*.3,.35),this.add(`cone`,i,e,t+r*.2,n,r*.42,r*.85,r*.42)}eucalyptus(e,t,n,r){this.add(`cyl`,`#d8d2c2`,e,t,n,.35,r*.75,.35),this.add(`ico`,`#5d7a52`,e,t+r*.82,n,r*.32,r*.45,r*.32)}palm(e,t,n,r){this.add(`cyl`,`#8a6a4a`,e,t,n,.3,r,.3);for(let i=0;i<5;i++){let a=i/5*Math.PI*2;this.add(`box`,`#3f8a3a`,e+Math.cos(a)*1.3,t+r-.2,n+Math.sin(a)*1.3,2.8,.12,.7,-a)}}bush(e,t,n,r,i){this.add(`ico`,i,e,t+r*.35,n,r*1.6,r,r*1.6)}rock(e,t,n,r){this.add(`dodec`,`#8a8072`,e,t+r*.2,n,r*1.4,r,r*1.2,e*.1)}cactus(e,t,n,r){this.add(`cyl`,`#4e7a3a`,e,t,n,.45,r,.45),this.add(`cyl`,`#4e7a3a`,e+.5,t+r*.45,n,.3,r*.35,.3),this.add(`cyl`,`#4e7a3a`,e-.45,t+r*.3,n,.3,r*.3,.3)}mound(e,t,n,r){this.add(`cone`,`#b0582e`,e,t,n,r,r*2.2,r)}cone(e,t,n,r){this.add(`cone`,`#ff7a1a`,e,t,n,.4,.7,.4),r()<.5&&this.add(`cyl`,`#202020`,e+1.2,t,n,1.1,.5,1.1)}house(e,t,n,r,i,a){let o=5+r()*5,s=5+r()*4,c=3+r()*3,l=r()*Math.PI;this.add(`box`,i,e,t-.5,n,o,c+.5,s,l),this.add(`pyramid`,a,e,t+c,n,o*.75,2,s*.75,l)}favela(e,t,n,r){let i=[`#e86a4a`,`#f2c94c`,`#56b4d3`,`#9b59b6`,`#5fb36a`,`#f2a65a`,`#e8e0d0`],a=1+Math.floor(r()*3);for(let o=0;o<a;o++){let a=3+r()*3,s=2.6+r()*1.2;this.add(`box`,i[Math.floor(r()*i.length)],e+(r()-.5)*2,t-.5+o*s,n+(r()-.5)*2,a,s,3+r()*3,r()*.3)}}building(e,t,n,r,i,a){let o=10+r()*14,s=10+r()*14;a?this.add(`box`,`#ffffff`,e,t-1,n,o,i,s,r()*.4,`city`):this.add(`box`,[`#d8cfc0`,`#c8b8a0`,`#e0d8c8`,`#b0a898`][Math.floor(r()*4)],e,t-1,n,o,i,s,r()*Math.PI)}container(e,t,n,r){let i=[`#b83a2e`,`#2e6ab8`,`#2e9a5a`,`#d8a02e`,`#7a7a7a`],a=1+Math.floor(r()*3),o=Math.floor(r()*2)*Math.PI/2;for(let s=0;s<a;s++)this.add(`box`,i[Math.floor(r()*i.length)],e,t+s*2.6,n,2.5,2.6,12,o)}crane(e,t,n){this.add(`box`,`#d8a02e`,e,t,n,1.2,34,1.2),this.add(`box`,`#d8a02e`,e+12,t+33,n,34,1.4,1.4),this.add(`box`,`#d8a02e`,e,t,n+10,1.2,34,1.2)}stall(e,t,n,r){let i=[`#e84a4a`,`#f2c94c`,`#3aa86a`,`#4a7ae8`,`#f28a3a`],a=r()*Math.PI;this.add(`box`,`#7a5a3a`,e,t,n,2.6,1,2,a),this.add(`box`,i[Math.floor(r()*i.length)],e,t+2.1,n,3.2,.15,2.6,a),this.add(`cyl`,`#5a4a3a`,e+1.3,t,n+.9,.1,2.1,.1),this.add(`cyl`,`#5a4a3a`,e-1.3,t,n-.9,.1,2.1,.1)}church(e,t,n){this.add(`box`,`#f0e2c4`,e,t-.5,n,10,9,18),this.add(`box`,`#f0e2c4`,e,t-.5,n-8,4,18,4),this.add(`pyramid`,`#c86a3a`,e,t+17.5,n-8,3,4,3)}lamp(e,t){let n=t%56==0?1:-1,r=e.point(t,n*(e.half[t]+D+.6));this.add(`cyl`,`#3a3d44`,r.x,r.y,r.z,.15,7,.15);let i=e.point(t,n*(e.half[t]+D-1));if(this.add(`box`,`#ffffff`,i.x,r.y+7,i.z,.8,.2,.5,0,`lamp`),!this.night)return;let a=new Y(new As(6,16),new Vo({color:`#ffcf7a`,transparent:!0,opacity:.12,depthWrite:!1,blending:2}));a.rotation.x=-Math.PI/2,a.position.set(i.x,i.y+.06,i.z),this.extra.push(a)}},Em=1800,Dm={asphalt:{color:`#e6e6e6`,size:2.4,life:2.4,rise:.7,alpha:.42},wet:{color:`#c8d4e0`,size:1.6,life:.9,rise:.4,alpha:.3},cobble:{color:`#dcd8d0`,size:2,life:1.8,rise:.6,alpha:.35},dirt:{color:`#a8865e`,size:2.8,life:2.2,rise:.5,alpha:.45},gravel:{color:`#b8ab95`,size:2.4,life:1.8,rise:.4,alpha:.4},sand:{color:`#e0c890`,size:3,life:2.6,rise:.3,alpha:.42},grass:{color:`#8aa868`,size:1.4,life:.8,rise:.3,alpha:.3}},Om=class{points;pos=new Float32Array(Em*3);vel=new Float32Array(Em*3);col=new Float32Array(Em*3);size=new Float32Array(Em);alpha=new Float32Array(Em);life=new Float32Array(Em);maxLife=new Float32Array(Em);grow=new Float32Array(Em);a0=new Float32Array(Em);next=0;tmp=new J;redDirt=`#b85a2e`;constructor(e,t){let n=new co;n.setAttribute(`position`,new qa(this.pos,3)),n.setAttribute(`color`,new qa(this.col,3)),n.setAttribute(`size`,new qa(this.size,1)),n.setAttribute(`alpha`,new qa(this.alpha,1));let r=document.createElement(`canvas`);r.width=r.height=64;let i=r.getContext(`2d`),a=i.createRadialGradient(32,32,2,32,32,32);a.addColorStop(0,`rgba(255,255,255,1)`),a.addColorStop(.5,`rgba(255,255,255,.55)`),a.addColorStop(1,`rgba(255,255,255,0)`),i.fillStyle=a,i.fillRect(0,0,64,64);let o=new ul({transparent:!0,depthWrite:!1,fog:!0,uniforms:{map:{value:new Ts(r)},scale:{value:600*t},...X.fog},vertexShader:`attribute float size; attribute float alpha; varying float vA; varying vec3 vC;
        #include <fog_pars_vertex>
        uniform float scale;
        void main(){ vA = alpha; vC = color; vec4 mvPosition = modelViewMatrix * vec4(position,1.0);
          gl_PointSize = size * scale / -mvPosition.z; gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,fragmentShader:`uniform sampler2D map; varying float vA; varying vec3 vC;
        #include <fog_pars_fragment>
        void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC, t.a * vA);
          #include <fog_fragment>
        }`,vertexColors:!0});this.points=new Ss(n,o),this.points.frustumCulled=!1,e.add(this.points)}emit(e,t,n,r,i,a,o){let s=this.next;this.next=(this.next+1)%Em;let c=Dm[a];this.pos[s*3]=e+(Math.random()-.5)*.4,this.pos[s*3+1]=t+.2,this.pos[s*3+2]=n+(Math.random()-.5)*.4,this.vel[s*3]=r*.25+(Math.random()-.5)*1.5,this.vel[s*3+1]=c.rise*(.5+Math.random()),this.vel[s*3+2]=i*.25+(Math.random()-.5)*1.5,this.tmp.set(a===`dirt`?this.redDirt:c.color);let l=.9+Math.random()*.15;this.col[s*3]=this.tmp.r*l,this.col[s*3+1]=this.tmp.g*l,this.col[s*3+2]=this.tmp.b*l,this.maxLife[s]=this.life[s]=c.life*(.7+Math.random()*.5),this.size[s]=c.size*.5,this.grow[s]=c.size*1.6,this.a0[s]=c.alpha*Math.min(1,o)}spark(e,t,n,r,i,a){let o=this.next;this.next=(this.next+1)%Em,this.pos[o*3]=e+(Math.random()-.5)*.3,this.pos[o*3+1]=t+.15,this.pos[o*3+2]=n+(Math.random()-.5)*.3,this.vel[o*3]=r*.6+(Math.random()-.5)*3,this.vel[o*3+1]=1+Math.random()*2,this.vel[o*3+2]=i*.6+(Math.random()-.5)*3,this.tmp.set(a),this.col[o*3]=this.tmp.r,this.col[o*3+1]=this.tmp.g,this.col[o*3+2]=this.tmp.b,this.maxLife[o]=this.life[o]=.25+Math.random()*.2,this.size[o]=.35,this.grow[o]=-.2,this.a0[o]=1}update(e){for(let t=0;t<Em;t++){if(this.life[t]<=0){this.alpha[t]=0;continue}this.life[t]-=e;let n=1-this.life[t]/this.maxLife[t];this.pos[t*3]+=this.vel[t*3]*e,this.pos[t*3+1]+=this.vel[t*3+1]*e,this.pos[t*3+2]+=this.vel[t*3+2]*e,this.vel[t*3]*=1-e*1.5,this.vel[t*3+2]*=1-e*1.5,this.size[t]+=this.grow[t]*e/this.maxLife[t],this.alpha[t]=this.a0[t]*(n<.1?n/.1:1-(n-.1)/.9)}let t=this.points.geometry;t.attributes.position.needsUpdate=!0,t.attributes.size.needsUpdate=!0,t.attributes.alpha.needsUpdate=!0,t.attributes.color.needsUpdate=!0}dispose(){this.points.geometry.dispose(),this.points.material.dispose(),this.points.removeFromParent()}},km=7e3,Am={asphalt:[.05,.05,.06,.55],wet:[.03,.03,.04,.3],cobble:[.08,.07,.07,.35],dirt:[.28,.2,.13,.45],gravel:[.35,.32,.28,.4],sand:[.55,.45,.3,.45],grass:[.2,.28,.12,.45]},jm=class{mesh;pos=new Float32Array(km*4*3);col=new Float32Array(km*4*4);next=0;last=new Map;constructor(e){let t=new co;t.setAttribute(`position`,new qa(this.pos,3)),t.setAttribute(`color`,new qa(this.col,4));let n=new Uint32Array(km*6);for(let e=0;e<km;e++)n.set([e*4,e*4+2,e*4+1,e*4+1,e*4+2,e*4+3],e*6);t.setIndex(new qa(n,1)),this.mesh=new Y(t,new Vo({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,e.add(this.mesh)}add(e,t,n,r,i,a,o,s){let c=.13,l=-a*c,u=i*c,d=this.last.get(e);if(this.last.set(e,{x:t,y:n,z:r,lx:l,lz:u}),!d||(d.x-t)**2+(d.z-r)**2>9)return;let f=this.next;this.next=(this.next+1)%km;let p=.025,m=[d.x+d.lx,d.y+p,d.z+d.lz,d.x-d.lx,d.y+p,d.z-d.lz,t+l,n+p,r+u,t-l,n+p,r-u];this.pos.set(m,f*12);let h=Am[o],g=h[3]*Math.min(1,s);for(let e=0;e<4;e++)this.col.set([h[0],h[1],h[2],g],f*16+e*4);let _=this.mesh.geometry;_.attributes.position.needsUpdate=!0,_.attributes.color.needsUpdate=!0}lift(e){this.last.delete(e)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.removeFromParent()}},Mm=[`Vera Montes`,`Kenji Arata`,`Lola Ferraz`,`Tomás Quiroga`,`Ade Okafor`,`Mia Lindqvist`,`Rocco Bellini`,`Sana Haddad`,`Jules Moreau`,`Diego Salas`,`Nia Mensah`,`Ivo Kral`,`Paz Cardozo`,`Theo Brandt`],Nm=[`#e8204a`,`#1f8bff`,`#ffb000`,`#2ecc71`,`#9b59ff`,`#ff6a00`,`#00c2c7`,`#f4f4f4`,`#222428`,`#ff4fa3`,`#c9a227`,`#3d5afe`];function Pm(e,t){let n=[...Mm].sort(()=>Math.random()-.5),r=m.filter(e=>e.id!==`fulgore`||t>.6),i=[];for(let a=0;a<e;a++){let e=Se(r[(a+Math.floor(Math.random()*r.length))%r.length].id),o=e.visual;o.color1=Nm[(a*5+Math.floor(Math.random()*3))%Nm.length],o.color2=Nm[(a*7+3)%Nm.length],o.finish=[`gloss`,`metallic`,`pearl`,`matte`][a%4],o.spoiler=Math.floor(Math.random()*v.spoiler.length),o.wheel=Math.floor(Math.random()*v.wheels.length),o.frontBumper=Math.floor(Math.random()*3),o.decals=[{shape:`Número`,color:o.color2,x:.5,y:.5,scale:.45,rot:0,zone:`side`,text:String(a+2)}];let s=Math.round(t*3);for(let t of Object.keys(e.upgrades))e.upgrades[t]=Math.max(0,s-a%2);e.tires=`drift`;let c=.9+t*.07-a*.008+(Math.random()-.5)*.02;i.push({name:n[a%n.length],car:e,skill:c})}return i}var Fm=class{skill;lane=0;stuck=0;backing=0;wrong=0;needsReset=!1;pace=1;constructor(e){this.skill=e}drive(e,t,n,r){let i=t.n,a=e.hint,o=e.speed,s=Math.sin(e.heading),c=Math.cos(e.heading),l=0;for(let t of n){if(t===e)continue;let n=t.x-e.x,r=t.z-e.z,i=n*s+r*c,a=n*c-r*s;i>0&&i<10+o*.4&&Math.abs(a)<2.6&&o-(t.vx*s+t.vz*c)>-1&&(l=a>0?-2.8:2.8)}this.lane+=(l-this.lane)*Math.min(1,r*1.6);let u=Math.round(6+o*.5),d=(a+u)%i,f=Math.max(0,t.half[d]-1.5),p=Math.max(-f,Math.min(f,t.lineOff[d]+this.lane)),m=t.point(d,p),h=m.x-e.x,g=m.z-e.z,_=Math.atan2(h*c-g*s,h*s+g*c),v=Math.max(-1,Math.min(1,-_*2.4+e.yawRate*.08)),y=99;for(let e=0;e<=u+25;e+=3)y=Math.min(y,t.lineSpeed[(a+e)%i]);y*=1.26*this.skill*this.pace;let b=o<y?1:o<y+1.5?.35:0,x=o>y+2?Math.min(1,.3+(o-y)/8):0,S=e.vx*t.tx[a]+e.vz*t.tz[a],C=s*t.tx[a]+c*t.tz[a];return this.wrong=C<-.2?this.wrong+r:0,this.stuck=o<1.5?this.stuck+r:Math.max(0,this.stuck-r*2),this.stuck>1.2&&this.backing<=0&&(this.backing=1.1),this.backing>0&&(this.backing-=r,b=0,x=1,v=-v),(this.stuck>4||this.wrong>2.5||S<-3&&this.wrong>1)&&(this.needsReset=!0,this.stuck=0,this.wrong=0,this.backing=0),{...oe,throttle:b,brake:x,steer:v}}started(){this.stuck=0}};function Im(e,t){let n=t.width/2+.02,r=Math.max(0,t.length/2-n),i=Math.sin(e.heading),a=Math.cos(e.heading);return[-r,0,r].map(t=>[e.x+i*t,e.z+a*t,n])}function Lm(e){for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let r=e[t],i=e[n],a=r.s,o=i.s;if(Math.abs(a.x-o.x)>8||Math.abs(a.z-o.z)>8||Math.abs(a.y-o.y)>2)continue;let s=null;for(let[e,t,n]of Im(a,r.p))for(let[r,a,c]of Im(o,i.p)){let i=r-e,o=a-t,l=Math.hypot(i,o),u=n+c-l;u<=0||l<1e-4||(!s||u>s.pen)&&(s={nx:i/l,nz:o/l,pen:u,px:e+i/l*n,pz:t+o/l*n})}if(!s)continue;let{nx:c,nz:l,pen:u,px:d,pz:f}=s,p=r.p.mass,m=i.p.mass,h=m/(p+m),g=p/(p+m);a.x-=c*u*h,a.z-=l*u*h,o.x+=c*u*g,o.z+=l*u*g;let _=d-a.x,v=f-a.z,y=d-o.x,b=f-o.z,x=a.vx+a.yawRate*v,S=a.vz-a.yawRate*_,C=o.vx+o.yawRate*b,w=o.vz-o.yawRate*y,T=(C-x)*c+(w-S)*l;if(T>=0)continue;let E=v*c-_*l,D=b*c-y*l,O=-1.3*T/(1/p+1/m+E*E/r.p.iz+D*D/i.p.iz);a.vx-=O*c/p,a.vz-=O*l/p,o.vx+=O*c/m,o.vz+=O*l/m,a.yawRate-=O*E/r.p.iz,o.yawRate+=O*D/i.p.iz;let k=-T*.7;k>2&&(a.wallHit=Math.max(a.wallHit,k),o.wallHit=Math.max(o.wallHit,k),k>5&&(a.driftDir=0,a.driftCharge=0,o.driftDir=0,o.driftCharge=0))}}var Rm=180/Math.PI,zm=1.6,Bm=class{total=0;chain=0;combo=1;current=0;drifting=!1;driftTime=0;idle=0;bestDrift=0;bestCombo=1;maxAngle=0;totalDriftTime=0;clipsHit=0;zoneScores=new Map;tandemPoints=0;events=[];nearWall=!1;inZone=null;clipCooldown=new Set;track;hitCooldown=0;constructor(e){this.track=e}get multiplier(){return this.combo}get pending(){return Math.round(this.chain*this.combo)}update(e,t){this.hitCooldown>0&&(this.hitCooldown-=e);let n=Math.abs(t.slip)*Rm,r=t.speed*3.6,i=t.grounded&&n>12&&n<110&&r>28;if(this.inZone=this.track.zoneAt(t.trackI),t.wallHit>2.5&&this.hitCooldown<=0)this.hitCooldown=1,this.chain>0&&this.events.push({text:`¡Choque! Combo perdido`,kind:`bad`,points:-Math.round(this.chain*this.combo)}),this.chain=0,this.current=0,this.combo=1,this.drifting=!1,this.driftTime=0;else{if(i){this.drifting||(this.drifting=!0,this.driftTime=0,this.current=0,this.chain>0&&(this.combo=Math.min(5,this.combo+.5),this.bestCombo=Math.max(this.bestCombo,this.combo))),this.idle=0,this.driftTime+=e,this.totalDriftTime+=e,this.maxAngle=Math.max(this.maxAngle,n);let i=Math.min(n,65)/30,a=r/60,o=1+Math.min(this.driftTime,6)*.25,s=1;if(this.nearWall=t.wallGap<1.6,this.nearWall&&(s*=1+(1.6-Math.max(0,t.wallGap))/1.6),this.inZone&&(s*=1.5),t.tandemGap!==null&&t.tandemGap>2&&t.tandemGap<16){let n=1+(16-t.tandemGap)/10;s*=n,this.tandemPoints+=100*i*a*n*e}let c=100*i*a*o*s*e;this.current+=c,this.chain+=c,this.inZone&&this.zoneScores.set(this.inZone.id,(this.zoneScores.get(this.inZone.id)??0)+c*this.combo);for(let e of this.track.clips)if(!this.clipCooldown.has(e.i)&&(e.x-t.x)**2+(e.z-t.z)**2<17.64){let t=Math.round(250*Math.max(1,a));this.chain+=t,this.clipsHit++,this.clipCooldown.add(e.i),this.events.push({text:`¡CLIP!`,kind:`good`,points:t})}}else this.nearWall=!1,this.drifting&&(this.drifting=!1,this.bestDrift=Math.max(this.bestDrift,this.current)),this.chain>0&&(this.idle+=e,this.idle>zm&&this.bank());for(let e of this.clipCooldown){let n=this.track.clips.find(t=>t.i===e);(n.x-t.x)**2+(n.z-t.z)**2>3600&&this.clipCooldown.delete(e)}}}bank(){if(this.chain<=0)return;let e=Math.round(this.chain*this.combo);this.total+=e,e>300&&this.events.push({text:this.combo>1?`Combo x${this.combo.toFixed(1)}`:`Derrape`,kind:`good`,points:e}),this.chain=0,this.combo=1,this.idle=0}};function Vm(e,t){let n=e/Math.max(1,t);return n>=16?`S`:n>=9?`A`:n>=4.5?`B`:`C`}function Hm(e,t){let n=e/t;return n<=1.08?`S`:n<=1.2?`A`:n<=1.38?`B`:`C`}function Um(e){let t=0;for(let n=0;n<e.n;n++)t+=1/Math.max(5,e.lineSpeed[n]);return t}var Wm={S:`#ffd84d`,A:`#5dff8a`,B:`#4dc3ff`,C:`#b9c0cf`},Gm=[`chase`,`hood`,`free`],Km={chase:`Persecución`,hood:`Capó`,free:`Libre`},qm=class{camera=new Xl(62,16/9,.1,3e3);mode=`chase`;pos=new K;look=new K;yaw=0;orbitYaw=.6;orbitPitch=.35;orbitDist=8;dragging=!1;lastX=0;lastY=0;first=!0;el;constructor(e){this.el=e,e.addEventListener(`pointerdown`,this.down),window.addEventListener(`pointerup`,this.up),window.addEventListener(`pointermove`,this.move),e.addEventListener(`wheel`,this.wheel,{passive:!0})}dispose(){this.el.removeEventListener(`pointerdown`,this.down),window.removeEventListener(`pointerup`,this.up),window.removeEventListener(`pointermove`,this.move),this.el.removeEventListener(`wheel`,this.wheel)}down=e=>{this.mode===`free`&&(this.dragging=!0,this.lastX=e.clientX,this.lastY=e.clientY)};up=()=>{this.dragging=!1};move=e=>{this.dragging&&(this.orbitYaw-=(e.clientX-this.lastX)*.006,this.orbitPitch=Math.max(.05,Math.min(1.3,this.orbitPitch+(e.clientY-this.lastY)*.005)),this.lastX=e.clientX,this.lastY=e.clientY)};wheel=e=>{this.mode===`free`&&(this.orbitDist=Math.max(4,Math.min(25,this.orbitDist+e.deltaY*.01)))};orbitInput(e,t,n){this.mode===`free`&&(this.orbitYaw-=e*n*2.2,this.orbitPitch=Math.max(.05,Math.min(1.3,this.orbitPitch+t*n*1.5)))}snap(){this.first=!0}lookBack=!1;update(e,t,n=0){let r=this.camera,i=Math.sin(t.heading),a=Math.cos(t.heading);if(this.lookBack)r.fov=62,r.position.set(t.x+i*6.2,t.y+2.3,t.z+a*6.2),r.lookAt(t.x-i*2,t.y+.9,t.z-a*2),this.first=!0;else if(this.mode===`hood`)r.fov=72,r.position.set(t.x+i*.4,t.y+1.25,t.z+a*.4),r.lookAt(t.x+i*20,t.y+.9,t.z+a*20),this.first=!0;else if(this.mode===`free`){r.fov=60;let e=t.heading+Math.PI+this.orbitYaw;r.position.set(t.x+Math.sin(e)*Math.cos(this.orbitPitch)*this.orbitDist,t.y+1+Math.sin(this.orbitPitch)*this.orbitDist,t.z+Math.cos(e)*Math.cos(this.orbitPitch)*this.orbitDist),r.lookAt(t.x,t.y+.8,t.z),this.first=!0}else{let o=t.speed>3?Math.atan2(t.vx,t.vz):t.heading,s=t.heading+Jm(o-t.heading)*.55;this.first&&(this.yaw=s),this.yaw+=Jm(s-this.yaw)*Math.min(1,e*4.5),s=this.yaw;let c=6.2+Math.min(2.5,t.speed*.04),l=new K(t.x-Math.sin(s)*c,t.y+2.3,t.z-Math.cos(s)*c);this.first&&=(this.pos.copy(l),this.look.set(t.x,t.y+1,t.z),!1),this.pos.lerp(l,Math.min(1,e*8)),this.pos.y=Math.max(this.pos.y,t.y+1.2),this.look.lerp(new K(t.x+i*2,t.y+.9,t.z+a*2),Math.min(1,e*12)),r.fov=60+Math.min(14,t.speed*.22),r.position.copy(this.pos),n>0&&r.position.add(new K((Math.random()-.5)*n,(Math.random()-.5)*n,(Math.random()-.5)*n)),r.lookAt(this.look)}r.updateProjectionMatrix()}};function Jm(e){for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;return e}var Ym=class{s;v=0;drift=0;started=!1;track;pace;constructor(e,t,n=.8){this.track=e,this.s=t,this.pace=n}get lap(){return Math.floor(this.s/this.track.n)}step(e){if(!this.started)return;let t=this.track,n=t.n,r=(Math.floor(this.s)%n+n)%n,i=1/0;for(let e=0;e<30;e+=5)i=Math.min(i,t.lineSpeed[(r+e)%n]);i*=this.pace,this.v,this.v+=+Math.max(-7*e,Math.min(4*e,i-this.v)),this.v=Math.max(0,this.v),this.s+=this.v*e;let a=t.curv[r],o=this.v*this.v*a,s=Math.abs(o)>2.2&&this.v>9?Math.sign(a)*Math.min(.68,Math.abs(o)/9.81*.9):0;this.drift+=(s-this.drift)*Math.min(1,e*2.2)}pose(){let e=this.track,t=e.n,n=this.s-Math.floor(this.s),r=(Math.floor(this.s)%t+t)%t,i=(r+1)%t,a=e.lineOff[r]+(e.lineOff[i]-e.lineOff[r])*n,o=e.point(r,a),s=e.point(i,e.lineOff[i]),c=o.x+(s.x-o.x)*n,l=o.z+(s.z-o.z)*n;return{x:c,y:o.y+(s.y-o.y)*n,z:l,heading:Math.atan2(s.x-o.x,s.z-o.z)+this.drift,slip:-this.drift,speed:this.v}}},Xm=class{frames=[];acc=0;add(e,t){for(this.acc+=e;this.acc>=.05;)this.acc-=.05,this.frames.push(t.x,t.y,t.z,t.heading)}reset(){this.frames=[],this.acc=0}};function Zm(e,t){let n=t*20,r=Math.floor(n),i=e.frames.length/4;if(r<0||r>=i-1)return null;let a=n-r,o=r*4,s=o+4,c=e.frames,l=c[s+3]-c[o+3];for(;l>Math.PI;)l-=2*Math.PI;for(;l<-Math.PI;)l+=2*Math.PI;return{x:c[o]+(c[s]-c[o])*a,y:c[o+1]+(c[s+1]-c[o+1])*a,z:c[o+2]+(c[s+2]-c[o+2])*a,heading:c[o+3]+l*a,slip:0,speed:0}}var Qm={"Rutas del mundo":`World roads`,"DRIFT · 10 PAÍSES · ONLINE":`DRIFT · 10 COUNTRIES · ONLINE`,"Modo carrera":`Career`,"Elegir pista":`Choose track`,Online:`Online`,Garage:`Garage`,Controles:`Controls`,Opciones:`Options`,Carrera:`Race`,Premio:`Prize`,Gratis:`Free`,Tuyo:`Owned`,"En uso":`In use`,Comprar:`Buy`,"Usar este auto":`Use this car`,"Aprobá 2 de los 3 eventos de un país (nota B o mejor) para desbloquear el siguiente. Cuanto mejor la nota, más dinero.":`Pass 2 of the 3 events in a country (grade B or better) to unlock the next one. The better the grade, the more money.`,"¡Evento aprobado!":`Event passed!`,"Necesitás nota B o mejor para aprobar.":`You need a B or better to pass.`,"¡Desbloqueaste":`You unlocked`,"Desbloqueá este país en el modo carrera.":`Unlock this country in career mode.`,"Ir al modo carrera":`Go to career`,"Pista bloqueada":`Track locked`,"Todavía no corriste acá.":`You haven't raced here yet.`,CORRER:`RACE`,Recorrido:`Direction`,Normal:`Normal`,Invertido:`Reversed`,invertida:`reversed`,Modo:`Mode`,Vueltas:`Laps`,Vuelta:`Lap`,vuelta:`lap`,Mejor:`Best`,Récord:`Record`,"zonas de drift":`drift zones`,nota:`grade`,pts:`pts`,"Sin tiempo ni presión":`No timer, no pressure`,"Sumá puntos de drift":`Score drift points`,"Contra el reloj y tu fantasma":`Against the clock and your ghost`,"Seguí de cerca a la IA":`Chase the AI closely`,"Drift libre":`Free drift`,Contrarreloj:`Time attack`,"Ataque de drift":`Drift attack`,"Tándem contra la IA":`Tandem vs AI`,"Batalla de drift":`Drift battle`,Tándem:`Tandem`,"Contrarreloj (invertida)":`Time attack (reversed)`,Asfalto:`Asphalt`,"Asfalto mojado":`Wet asphalt`,Adoquín:`Cobblestone`,Tierra:`Dirt`,Ripio:`Gravel`,Arena:`Sand`,Pasto:`Grass`,Amanecer:`Dawn`,Mañana:`Morning`,Mediodía:`Noon`,Tarde:`Afternoon`,Atardecer:`Sunset`,Noche:`Night`,Brasil:`Brazil`,"EE.UU. · California":`USA · California`,"EE.UU. · Los Ángeles":`USA · Los Angeles`,España:`Spain`,Italia:`Italy`,México:`Mexico`,"Pista de prueba":`Test track`,"Zona de pruebas":`Proving ground`,"Camino de montaña en la precordillera: ripio, asfalto viejo y horquillas que trepan la ladera.":`Mountain road in the Andean foothills: gravel, old asphalt and hairpins climbing the slope.`,"Circuito urbano frente al mar, con subidas empinadas y las favelas de fondo.":`Seafront street circuit with steep climbs and the favelas in the background.`,"Tramo de rally entre bosques de eucaliptos: tierra suelta y adoquín en la aldea.":`Rally stage through eucalyptus forests: loose dirt and cobblestones in the village.`,"Paso de montaña costero, con horquillas al borde de los acantilados y el mar abajo.":`Coastal mountain pass with hairpins on the edge of the cliffs and the sea below.`,"La ciudad de noche: autopista elevada, centro, un estacionamiento enorme y el puerto industrial.":`The city at night: elevated highway, downtown, a huge parking lot and the industrial port.`,"Calles angostas de adoquín entre casas blancas y un tramo rápido por la sierra.":`Narrow cobblestone streets between white houses and a fast mountain section.`,"Puerto de montaña alpino con curvas en zigzag, de atardecer.":`Alpine mountain pass with zigzag bends, at sunset.`,"Por Lagos: avenida junto a la laguna, tierra roja y calles de mercado.":`Through Lagos: lagoon-side avenue, red dirt and market streets.`,"Outback: tierra roja, una recta eterna y un sector técnico de arena.":`Outback: red dirt, an endless straight and a technical sand section.`,"Camino por el desierto entre cañones, hasta un pueblo colonial.":`Desert road through canyons, up to a colonial town.`,"Un circuito ancho y plano para practicar sin presión.":`A wide, flat circuit to practice without pressure.`,"Coupé compacta de los 90. Liviana y equilibrada: la ideal para aprender a derrapar.":`Compact 90s coupé. Light and balanced: perfect to learn drifting.`,"Sedán deportivo de cuatro puertas. Pesado y estable, con muchísimo torque.":`Four-door sports sedan. Heavy and stable, with tons of torque.`,"Muscle car con un V8 enorme. Potencia brutal y muy poco agarre: hay que domarlo.":`Muscle car with a huge V8. Brutal power and very little grip: you have to tame it.`,"Hatchback europeo convertido a tracción trasera. Muy ágil, aunque con poca potencia.":`European hatchback converted to RWD. Very nimble, but low on power.`,"Fastback japonés con motor rotativo. Muy liviano y revoluciona altísimo.":`Japanese fastback with a rotary engine. Very light and revs sky-high.`,"Pickup con caja, pesada y robusta. En tierra y ripio se siente como en casa.":`Heavy, tough pickup. Feels right at home on dirt and gravel.`,"Superdeportivo de motor central. El más caro y el más rápido... y el más difícil de controlar.":`Mid-engine supercar. The most expensive and the fastest... and the hardest to control.`,"V6 Atmosférico":`Naturally aspirated V6`,"V8 Gran Cilindrada":`Big-block V8`,Rotativo:`Rotary`,Eléctrico:`Electric`,"Liviano y con mucho empuje arriba. Muy bueno en asfalto, pero tiene turbo-lag.":`Light with a strong top end. Great on asphalt, but has turbo lag.`,"Curva lineal y predecible. Equilibrado en cualquier terreno.":`Linear, predictable curve. Balanced on any surface.`,"Torque enorme desde abajo. Ideal para tierra y ripio, pero pesado.":`Huge low-end torque. Ideal for dirt and gravel, but heavy.`,"Revoluciona altísimo y pesa poco. El mejor en asfalto liso, el peor en tierra.":`Revs sky-high and weighs little. Best on smooth asphalt, worst on dirt.`,"Torque instantáneo y sin cambios. Rinde bien en superficies mixtas, pero pierde potencia si se recalienta.":`Instant torque, no gear changes. Good on mixed surfaces, but loses power when it overheats.`,Autos:`Cars`,Pintura:`Paint`,Piezas:`Parts`,Vinilos:`Decals`,Motor:`Engine`,Mejoras:`Upgrades`,Tuning:`Tuning`,Setups:`Setups`,Potencia:`Power`,Liviandad:`Lightness`,Agarre:`Grip`,Aceleración:`Acceleration`,"Vel. máx":`Top speed`,Drift:`Drift`,Torque:`Torque`,"Tus autos y la concesionaria":`Your cars and the dealership`,"¡Auto comprado!":`Car bought!`,"¿Comprar":`Buy`,"Auto elegido":`Car selected`,"No te alcanza el dinero":`Not enough money`,Acabado:`Finish`,"Color primario":`Primary color`,"Color secundario":`Secondary color`,"Color de llantas":`Rim color`,"Color de faros":`Headlight color`,"Neón debajo del auto":`Underglow`,Mate:`Matte`,Brillante:`Gloss`,Metalizado:`Metallic`,Perlado:`Pearl`,Apagado:`Off`,"Ajustes visuales":`Visual tweaks`,Altura:`Ride height`,"Paragolpes delantero":`Front bumper`,"Paragolpes trasero":`Rear bumper`,Faldones:`Side skirts`,Alerón:`Spoiler`,Capó:`Hood`,Llantas:`Wheels`,Techo:`Roof`,Costados:`Sides`,Original:`Stock`,"Labio deportivo":`Sport lip`,"Aero agresivo":`Aggressive aero`,Difusor:`Diffuser`,Pista:`Track`,Ninguno:`None`,"Faldón fino":`Slim skirt`,"Faldón ancho":`Wide skirt`,"Colita (ducktail)":`Ducktail`,"Ala GT":`GT wing`,"Cuello de cisne":`Swan neck`,"Ala alta":`High wing`,"Con tomas de aire":`Vented`,"Fibra de carbono":`Carbon fiber`,"Cinco rayos":`Five spoke`,Malla:`Mesh`,Turbina:`Turbine`,"Plato hondo":`Deep dish`,"Seis rayos":`Six spoke`,"Rayos finos":`Fine spoke`,"Tres rayos":`Three spoke`,"Ocho rayos":`Eight spoke`,Hexagonal:`Hexagonal`,Disco:`Disc`,Franja:`Stripe`,"Doble franja":`Double stripe`,Número:`Number`,Estrella:`Star`,Círculo:`Circle`,Llamas:`Flames`,Rayo:`Lightning`,Chevrón:`Chevron`,Triángulos:`Triangles`,Ola:`Wave`,Texto:`Text`,"Agregar vinilo":`Add decal`,"Hasta 8 vinilos. Elegí la forma, el lugar, la posición, el tamaño y la rotación.":`Up to 8 decals. Pick the shape, the place, the position, the size and the rotation.`,"Cualquier motor entra en cualquier auto. Cambia el peso, la curva de potencia, el sonido y cómo rinde en cada superficie.":`Any engine fits any car. It changes the weight, the power curve, the sound and how it performs on each surface.`,Instalar:`Install`,Instalado:`Installed`,"Motor instalado":`Engine installed`,Nivel:`Level`,"Al máximo":`Maxed out`,Neumáticos:`Tires`,Calle:`Street`,"Semi-slick":`Semi-slick`,"Equilibrado en todo, sin destacar en nada.":`Balanced at everything, great at nothing.`,"Muchísimo agarre en asfalto seco. Malo en mojado y tierra.":`Huge grip on dry asphalt. Bad in the wet and on dirt.`,"Pierde agarre suave y progresivo: los derrapes largos son fáciles de sostener.":`Loses grip softly and progressively: long drifts are easy to hold.`,"Tacos para tierra, ripio y arena. En asfalto se queda corto.":`Knobby tires for dirt, gravel and sand. Falls short on asphalt.`,Turbo:`Turbo`,Escape:`Exhaust`,Admisión:`Intake`,ECU:`ECU`,"Caja de cambios":`Gearbox`,Diferencial:`Differential`,Frenos:`Brakes`,Suspensión:`Suspension`,"Reducción de peso":`Weight reduction`,"Más presión de turbo: más potencia (y un poco más de lag).":`More boost: more power (and a bit more lag).`,"Escape libre: algo más de potencia y más sonido.":`Free-flow exhaust: a bit more power and more sound.`,"Filtro y toberas: un poco más de potencia.":`Filter and ducts: a little more power.`,"Reprogramación: más potencia y corte de inyección más alto.":`Remap: more power and a higher rev limit.`,"Cambios más rápidos.":`Faster shifts.`,"Autoblocante con más rango de bloqueo.":`LSD with a wider lock range.`,"Más potencia de frenado.":`More braking power.`,"Menos rolido y algo más de agarre.":`Less body roll and a bit more grip.`,"Saca peso: 4% menos por nivel.":`Strips weight: 4% less per level.`,Alineación:`Alignment`,"Caja y diferencial":`Gearbox and differential`,"Dirección y frenos":`Steering and brakes`,"Valores de fábrica":`Factory settings`,"Presión delantera":`Front pressure`,"Presión trasera":`Rear pressure`,"Camber delantero":`Front camber`,"Camber trasero":`Rear camber`,"Convergencia del.":`Front toe`,"Convergencia tras.":`Rear toe`,"Muelles delanteros":`Front springs`,"Muelles traseros":`Rear springs`,"Amortiguadores del.":`Front dampers`,"Amortiguadores tras.":`Rear dampers`,"Barra estabiliz. del.":`Front anti-roll bar`,"Barra estabiliz. tras.":`Rear anti-roll bar`,"Relación final":`Final drive`,Escalonamiento:`Gear spacing`,"Ángulo de dirección":`Steering angle`,"Reparto de frenada":`Brake bias`,Abierto:`Open`,Autoblocante:`LSD`,Bloqueado:`Locked`,corta:`short`,larga:`long`,"adel.":`front`,"Guardá distintos ajustes de tuning para este auto (por ejemplo, uno para asfalto y otro para tierra).":`Save different tuning setups for this car (for example, one for asphalt and one for dirt).`,"Guardar el actual":`Save current`,"Nombre del setup":`Setup name`,Cargar:`Load`,"Setup cargado":`Setup loaded`,"Setup guardado":`Setup saved`,"Todavía no guardaste ningún setup.":`You haven't saved any setups yet.`,VUELTA:`LAP`,TIEMPO:`TIME`,PUNTAJE:`SCORE`,POSICIÓN:`POSITION`,TEMP:`TEMP`,"ZONA DE DRIFT":`DRIFT ZONE`,"¡YA!":`GO!`,"¡AL MURO!":`WALL TAP!`,"¡CONTRAMANO!":`WRONG WAY!`,"¡Pegado!":`Close!`,"¡Te quedás atrás!":`Falling behind!`,"¡Terminaste!":`Finished!`,"¡mejor vuelta!":`best lap!`,"Esperando a los demás…":`Waiting for the others…`,"Distancia al líder":`Gap to leader`,Puestos:`Standings`,checkpoint:`checkpoint`,cámara:`camera`,"freno de mano":`handbrake`,pausa:`pause`,embrague:`clutch`,"Volviste al último checkpoint":`Back to the last checkpoint`,"Nuevo fantasma guardado":`New ghost saved`,Cámara:`Camera`,Persecución:`Chase`,Libre:`Free`,Puntaje:`Score`,"Puntos de tándem":`Tandem points`,"Tiempo total":`Total time`,"Mejor vuelta":`Best lap`,"Mejor combo":`Best combo`,"Ángulo máximo":`Max angle`,Clips:`Clips`,"¡Récord!":`Record!`,Reintentar:`Retry`,Continuar:`Continue`,"Volver a la sala":`Back to the room`,Pausa:`Pause`,Seguir:`Resume`,Reiniciar:`Restart`,Salir:`Quit`,"En el online la partida sigue mientras estás en pausa.":`Online, the race keeps going while you are paused.`,Teclado:`Keyboard`,Mando:`Gamepad`,"Usando mando":`Using gamepad`,"Usando teclado":`Using keyboard`,"Hacé clic en una casilla y presioná la tecla o el botón nuevo. Supr la deja vacía, Esc cancela.":`Click a slot and press the new key or button. Delete clears it, Esc cancels.`,"Restaurar este perfil":`Reset this profile`,"Restaurar todo":`Reset all`,"Controles restaurados":`Controls reset`,"Presioná una tecla…":`Press a key…`,Sensibilidad:`Sensitivity`,"Zona muerta del stick":`Stick deadzone`,"Curva del stick":`Stick curve`,"Más alto = más fino en el centro":`Higher = finer near the center`,"Sensibilidad de gatillos":`Trigger sensitivity`,"Giro con teclado":`Keyboard steering speed`,"Qué tan rápido gira el volante al apretar":`How fast the wheel turns when you press`,Vibración:`Vibration`,Dirección:`Steering`,"Progresiva: gira menos a alta velocidad.":`Progressive: turns less at high speed.`,Lineal:`Linear`,Progresiva:`Progressive`,"Probar vibración":`Test vibration`,"Esa tecla ya está en uso":`That key is already in use`,"ya se usa para":`is already used for`,Cancelar:`Cancel`,"Usarla igual":`Use it anyway`,Intercambiar:`Swap`,"Contra 7 pilotos de la IA":`Against 7 AI drivers`,"Carrera (invertida)":`Race (reversed)`,"¡GANASTE!":`YOU WON!`,"¡Turbo!":`Boost!`,"Tenés que llegar entre los 3 primeros para aprobar.":`You have to finish in the top 3 to pass.`,"Aprobá 2 de los 3 eventos de un país para desbloquear el siguiente. En las carreras tenés que llegar entre los 3 primeros; cuanto mejor el puesto, más dinero.":`Pass 2 of the 3 events in a country to unlock the next one. In races you must finish in the top 3; the better your position, the more money.`,"Más agarre y el auto va hacia donde apuntás. Para doblar cerrado, mantené derrapar mientras girás: cuanto más largo el derrape, más turbo al soltar. Apagado = simulación.":`More grip and the car goes where you point it. For tight turns, hold drift while steering: the longer the drift, the bigger the boost when you let go. Off = simulation.`,"Mirar atrás (mantener)":`Look back (hold)`,"mirar atrás":`look back`,Derrapar:`Drift`,derrapar:`drift`,"Manejo arcade":`Arcade handling`,"Más agarre y el auto se endereza solo, como en los juegos de mundo abierto. Para derrapar, mantené el botón de derrapar. Apagado = simulación.":`More grip and the car straightens itself, like in open-world games. Hold the drift button to drift. Off = simulation.`,Acelerar:`Throttle`,"Frenar / reversa":`Brake / reverse`,"Girar a la izquierda":`Steer left`,"Girar a la derecha":`Steer right`,"Freno de mano":`Handbrake`,"Subir cambio":`Shift up`,"Bajar cambio":`Shift down`,Embrague:`Clutch`,"Cambiar cámara":`Change camera`,"Volver al último checkpoint":`Back to last checkpoint`,"Chat (online)":`Chat (online)`,Gráficos:`Graphics`,Calidad:`Quality`,"Densidad de objetos, sombras y antialias (algunos cambios se aplican al reiniciar la página).":`Object density, shadows and antialiasing (some changes apply after reloading the page).`,Baja:`Low`,Media:`Medium`,Alta:`High`,Resolución:`Resolution`,Sombras:`Shadows`,"FPS máximos":`Max FPS`,"Sin límite":`Unlimited`,Audio:`Audio`,General:`Master`,Música:`Music`,Efectos:`Effects`,Conducción:`Driving`,"Caja automática":`Automatic gearbox`,"Con caja manual se usan las teclas de cambios y el embrague (clutch kick).":`With a manual gearbox you use the shift keys and the clutch (clutch kick).`,"Contravolante asistido":`Countersteer assist`,"Las ruedas delanteras apuntan solas hacia donde desliza el auto. Ideal para jugar con teclado.":`The front wheels point where the car slides by themselves. Great for keyboard play.`,Minimapa:`Minimap`,"Fantasma de tu mejor vuelta":`Ghost of your best lap`,Jugador:`Player`,Nombre:`Name`,Idioma:`Language`,"Borrar la partida":`Delete save`,"Dinero, autos, carrera y récords vuelven a cero.":`Money, cars, career and records reset to zero.`,Borrar:`Delete`,"¿Borrar la partida?":`Delete your save?`,"Perdés el dinero, los autos, el progreso de la carrera y los récords. No se puede deshacer.":`You lose your money, cars, career progress and records. This cannot be undone.`,"Borrar todo":`Delete everything`,"Partida borrada":`Save deleted`,Aceptar:`OK`,Sí:`Yes`,No:`No`,"Tu nombre":`Your name`,"Creá una sala y pasales el código a tus amigos. No hace falta abrir puertos ni instalar nada: la conexión es directa entre navegadores. Hasta 8 jugadores.":`Create a room and give the code to your friends. No ports to open and nothing to install: browsers connect directly. Up to 8 players.`,"Unirse a una sala":`Join a room`,Código:`Code`,Contraseña:`Password`,"Solo si la sala tiene.":`Only if the room has one.`,Entrar:`Join`,"Crear sala":`Create room`,Sentido:`Direction`,"Choques entre autos":`Car collisions`,Choques:`Collisions`,"Clase máxima":`Max class`,"Según el índice de rendimiento (PI) del auto.":`Based on the car's performance index (PI).`,"Jugadores máximos":`Max players`,"Vacía = cualquiera con el código puede entrar.":`Empty = anyone with the code can join.`,"(sin contraseña)":`(no password)`,"El código tiene 6 letras o números.":`The code has 6 letters or numbers.`,"Conectando…":`Connecting…`,"Creando sala…":`Creating room…`,"No se pudo entrar":`Couldn't join`,"No se pudo crear la sala":`Couldn't create the room`,"Sala de":`Room of`,"Código de la sala":`Room code`,Copiar:`Copy`,"Copiar código":`Copy code`,"Copiar enlace":`Copy link`,Copiado:`Copied`,Jugadores:`Players`,"Tu auto":`Your car`,Auto:`Car`,Partida:`Match`,Chat:`Chat`,"Escribí un mensaje…":`Type a message…`,Enviar:`Send`,"Con contraseña":`With password`,"Pasale el código a tus amigos para que entren.":`Give the code to your friends so they can join.`,Host:`Host`,Listo:`Ready`,Esperando:`Waiting`,vos:`you`,Echar:`Kick`,"¡Listo!":`Ready!`,"No estoy listo":`Not ready`,Empezar:`Start`,"Hay autos que superan la clase máxima.":`Some cars are above the max class.`,"Faltan jugadores listos.":`Some players are not ready.`,"Para cambiar pintura o piezas usá el garage antes de entrar.":`To change paint or parts, use the garage before joining.`,"Tu auto supera la clase máxima de la sala":`Your car is above the room's max class`,"Elegí otro.":`Pick another one.`,"¿Cerrar la sala?":`Close the room?`,"Si el host sale, la sala se cierra para todos.":`If the host leaves, the room closes for everyone.`,"Cerrar sala":`Close room`,"Sala cerrada":`Room closed`,"El host volvió a la sala.":`The host went back to the room.`,"Mensaje… (Enter envía, Esc cierra)":`Message… (Enter sends, Esc closes)`,"El host cerró la sala o se perdió la conexión.":`The host closed the room or the connection was lost.`,"El host te echó de la sala.":`The host kicked you from the room.`,"El host rechazó la conexión.":`The host refused the connection.`,"Contraseña incorrecta.":`Wrong password.`,"La sala está llena.":`The room is full.`,"No se pudo conectar con el host. Revisá el código o probá de nuevo.":`Couldn't connect to the host. Check the code or try again.`,"No existe una sala con ese código (o el host la cerró).":`There is no room with that code (or the host closed it).`,"No se pudo crear la sala. Probá de nuevo.":`Couldn't create the room. Try again.`,"Este navegador no permite jugar online.":`This browser can't play online.`,"No se pudo conectar al servicio online. Revisá tu conexión a internet.":`Couldn't reach the online service. Check your internet connection.`,"Error de conexión.":`Connection error.`,salió:`left`},$m=[[/^(.+) entró a la sala\.$/,e=>`${e[1]} joined the room.`],[/^(.+) salió de la sala\.$/,e=>`${e[1]} left the room.`],[/^(.+) fue expulsado\.$/,e=>`${e[1]} was kicked.`],[/^Sala de (.+)$/,e=>`${e[1]}'s room`],[/^([^\p{L}\d¿¡(]+)(.+)$/u,e=>e[1]+(Qm[e[2]]??e[2])],[/^([^:]+): (.+)$/,e=>`${Qm[e[1]]??e[1]}: ${Qm[e[2]]??e[2]}`]],eh={es:`Español`,en:`English`},th=`misjuegos.idioma`;function nh(){try{let e=localStorage.getItem(th);if(e===`es`||e===`en`)return e}catch{}return(navigator.language||`es`).toLowerCase().startsWith(`es`)?`es`:`en`}var rh=nh();function ih(e){localStorage.setItem(th,e),location.reload()}function Q(e){return rh===`es`?e:Qm[e]??e}function ah(e){if(rh===`es`)return e;let t=Qm[e];if(t!==void 0)return t;for(let[t,n]of $m){let r=e.match(t);if(r)return n(r)}return e}function oh(e){return!e||!!e.closest(`[translate="no"], script, style, textarea, canvas`)}function sh(e){if(oh(e.parentElement))return;let t=e.nodeValue??``,n=t.trim();if(!n||!/[a-zA-ZáéíóúñÁÉÍÓÚÑ]/.test(n))return;let r=ah(n);r!==n&&(e.nodeValue=t.replace(n,r))}function ch(e){if(!oh(e))for(let t of[`placeholder`,`title`,`aria-label`,`label`]){let n=e.getAttribute(t);if(n){let r=ah(n);r!==n&&e.setAttribute(t,r)}}}function lh(e){if(e.nodeType===Node.TEXT_NODE){sh(e);return}if(e.nodeType!==Node.ELEMENT_NODE)return;ch(e);let t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT),n;for(;n=t.nextNode();)n.nodeType===Node.TEXT_NODE?sh(n):ch(n)}function uh(e){document.documentElement.lang=rh,rh!==`es`&&(lh(e),new MutationObserver(e=>{for(let t of e)t.type===`childList`?t.addedNodes.forEach(lh):t.type===`characterData`?sh(t.target):t.type===`attributes`&&ch(t.target)}).observe(e,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:[`placeholder`,`title`,`aria-label`,`label`]}))}var dh=27,fh=[`#fff6d8`,`#4dc3ff`,`#ffb84d`,`#c86bff`];function ph(e){return[e.x,e.y,e.z,e.vx,e.vy,e.vz,e.heading,e.yawRate,e.steer,e.engineW,e.gear,e.shiftTimer,e.pendingGear,+!!e.clutchIn,e.boost,e.temp,e.axS,e.ayS,e.wheels[0].w,e.wheels[1].w,e.wheels[2].w,e.wheels[3].w,e.hint,+!!e.grounded,e.lastGroundY,e.shiftCool,e.reverseTimer,e.stab,+!!e.driftOn,e.driftDir,e.driftCharge,e.boostTime,e.driftT].map(e=>Math.round(e*1e4)/1e4)}function mh(e,t){if(!(e.length<dh)){[t.x,t.y,t.z,t.vx,t.vy,t.vz,t.heading,t.yawRate,t.steer,t.engineW,t.gear,t.shiftTimer,t.pendingGear]=e,t.clutchIn=e[13]===1,[t.boost,t.temp,t.axS,t.ayS]=e.slice(14,18);for(let n=0;n<4;n++)t.wheels[n].w=e[18+n];t.hint=e[22],t.grounded=e[23]===1,t.lastGroundY=e[24],t.shiftCool=e[25],t.reverseTimer=e[26],t.stab=e[27]??1,t.driftOn=e[28]===1,t.driftDir=e[29]??0,t.driftCharge=e[30]??0,t.boostTime=e[31]??0,t.driftT=e[32]??1}}var hh=e=>[e.throttle,e.brake,e.steer,e.handbrake,e.clutch,+!!e.shiftUp,+!!e.shiftDown,e.drift??0].map(e=>Math.round(e*100)/100),gh=e=>({throttle:e[0],brake:e[1],steer:e[2],handbrake:e[3],clutch:e[4],shiftUp:e[5]===1,shiftDown:e[6]===1,drift:e[7]??0}),_h={free:`Drift libre`,timeattack:`Contrarreloj`,driftattack:`Ataque de drift`,tandem:`Tándem contra la IA`,race:`Carrera`,battle:`Batalla de drift`},vh=e=>{if(!isFinite(e)||e<=0)return`--:--.---`;let t=Math.floor(e/60),n=e-t*60;return`${t}:${n<10?`0`:``}${n.toFixed(3)}`},yh=class{cfg;root;track;world;rig;cars=[];me;particles;skids;tire=null;score;leader=null;leaderModel=null;ghost=null;ghostModel=null;recorder=new Xm;headlight=null;hud;tacho;minimap;mapPath=null;mapXf={s:1,ox:0,oz:0};raf=0;last=0;acc=0;time=0;countdown=3.6;started=!1;paused=!1;finished=!1;disposed=!1;frameControls={...oe};edgeUsed=!1;seq=0;inputHistory=[];inputSendAcc=0;snapAcc=0;statusAcc=0;shake=0;resetCount=0;refLap;bestLap=1/0;emitAcc=0;events=[];standings=null;firstFinish=0;offDevice=null;lastBoost=0;constructor(e,t){this.cfg=t,this.root=e;let n=x(t.trackId);this.track=new k(n,t.reversed),this.world=new wm(this.track,{quality:B.quality,shadows:B.shadows}),this.world.scene.environment=qp(),this.world.scene.environmentIntensity=this.world.night?.25:.6,this.refLap=Um(this.track),this.score=new Bm(this.track),e.innerHTML=``;let r=Zt(`div`,`carrera`);e.appendChild(r);let i=Kp();if(r.appendChild(i.domElement),this.rig=new qm(i.domElement),this.rig.mode=B.camera,this.buildHud(r),this.particles=new Om(this.world.scene,i.getPixelRatio()),(n.theme===`outback`||n.theme===`lagos`)&&(this.particles.redDirt=`#c0623a`),this.skids=new jm(this.world.scene),t.online)for(let e of t.online.players){let n=e.id===t.online.localId?`local`:t.online.role===`host`?`sim`:`remote`;this.addCar(e.id,e.name,e.car,e.slot,n)}else if(t.mode===`race`){let e=Pm(7,t.difficulty??.4),n=0;for(let r=0;r<8;r++){if(r===5){this.addCar(`local`,t.name,t.car,r,`local`);continue}let i=e[n++],a=this.addCar(`ia`+n,i.name,i.car,r,`sim`);a.ai=new Fm(i.skill)}}else this.addCar(`local`,t.name,t.car,0,`local`);if(this.me=this.cars.find(e=>e.kind===`local`),t.mode===`tandem`){let e=this.me.state.hint+16;this.leader=new Ym(this.track,e,.78);let n=m.filter(e=>e.id!==t.car.carId)[Math.floor(Math.random()*(m.length-1))];this.leaderModel=Bp(n,{...this.me.owned.visual,color1:`#f4f4f4`,color2:`#e8204a`,decals:[{shape:`Franja`,color:`#e8204a`,x:.5,y:.5,scale:.4,rot:0,zone:`side`}],underglow:``,spoiler:2,wheel:4},{lights:this.world.night}),this.world.scene.add(this.leaderModel.group)}if(!t.online&&t.mode!==`tandem`&&t.mode!==`race`&&B.showGhost&&(this.ghost=Fe(t.trackId,t.reversed),this.ghost)){let e=y(this.ghost.carId);this.ghostModel=Bp(e,{...this.me.owned.visual,color1:this.ghost.color,decals:[],underglow:``}),this.ghostModel.group.traverse(e=>{let t=e;t.isMesh&&(t.material=new Vo({color:`#9fd8ff`,transparent:!0,opacity:.22,depthWrite:!1}),t.castShadow=!1)}),this.ghostModel.group.visible=!1,this.world.scene.add(this.ghostModel.group)}this.world.night&&(this.headlight=new Ql(`#fff2d6`,60,90,.55,.5,1.2),this.headlight.position.set(0,.8,1.6),this.headlight.target.position.set(0,0,20),this.me.model.group.add(this.headlight,this.headlight.target)),this.buildMinimap(),it(),Ke();try{this.tire=new Qe;for(let e of this.cars)if(e.kind===`local`||this.cars.indexOf(e)<5){let t=b(e.owned.engine);e.voice=new Ye(t.sound.kind,!!t.turbo||e.owned.upgrades.turbo>0)}}catch{}t.online&&(t.online.onMessage=(e,t)=>this.onNet(e,t),t.online.onLeave=e=>this.removeCar(e)),kt(!0),document.body.dataset.ingame=`1`,this.offDevice=St(()=>this.updatePrompts()),this.updatePrompts(),window.addEventListener(`resize`,this.onResize),this.last=performance.now(),this.raf=requestAnimationFrame(this.frame)}addCar(e,t,n,r,i){let a=y(n.carId),o=we(n),s=this.track.gridSlot(r),c=de(this.track,s),l=Bp(a,n.visual,{lights:this.world.night});l.group.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),this.world.scene.add(l.group);let u=null;i!==`local`&&(u=Zt(`div`,`etiqueta-jugador`),u.textContent=t,u.setAttribute(`translate`,`no`),this.hud.labels.appendChild(u));let d={id:e,name:t,owned:n,params:o,state:c,prev:{x:c.x,y:c.y,z:c.z,heading:c.heading},controls:{...oe},model:l,progress:{lapsDone:-1,nextCp:0,lastCp:s.i,lapStart:0,laps:[],finished:!1,finishTime:0,wrongWay:0},kind:i,ackSeq:0,snaps:[],voice:null,label:u,status:{score:0,combo:1,drift:0,lap:0,done:!1,time:0,tandem:0},visOffset:new K,visYaw:0,ai:null};return this.cars.push(d),d}removeCar(e){let t=this.cars.findIndex(t=>t.id===e);if(t<0)return;let n=this.cars[t];n.model.dispose(),n.voice?.stop(),n.label?.remove(),this.cars.splice(t,1),this.flash(`${n.name} ${Q(`salió`)}`,`info`)}frame=e=>{if(this.disposed)return;this.raf=requestAnimationFrame(this.frame);let t=Math.min(.1,(e-this.last)/1e3);if(this.last=e,Rt(),zt(`pause`)&&!this.finished&&this.togglePause(),this.paused){Zp(e)&&this.render(t,1);return}if(zt(`camera`)){let e=(Gm.indexOf(this.rig.mode)+1)%Gm.length;this.rig.mode=Gm[e],Le({camera:this.rig.mode}),this.flash(Q(`Cámara`)+`: `+Q(Km[this.rig.mode]),`info`)}zt(`reset`)&&this.started&&!this.finished&&this.resetToCheckpoint(),zt(`chat`)&&this.cfg.online&&this.openChat(),this.frameControls=Ht(t,this.me.state.speed),this.finished&&(this.frameControls={...oe,brake:.5}),this.edgeUsed=!1;let n=[...navigator.getGamepads?.()??[]].find(e=>e&&e.connected);n&&this.rig.orbitInput(Math.abs(n.axes[2])>.15?n.axes[2]:0,Math.abs(n.axes[3])>.15?n.axes[3]:0,t),this.simulate(t,30),this.updateHud(t),Zp(e)&&this.render(t,this.acc/ie)};simulate(e,t){this.acc+=e;let n=0;for(;this.acc>=.008333333333333333&&n<t;)this.step(),this.acc-=ie,n++;n>=t&&(this.acc=0)}bgTimer=window.setInterval(()=>{if(!document.hidden||!this.cfg.online||this.disposed)return;let e=performance.now(),t=Math.min(1.2,(e-this.last)/1e3);this.last=e,this.frameControls={...oe},this.simulate(t,150)},50);step(){let e=this.cfg.online;if(!this.started){let e=Math.ceil(this.countdown);this.countdown-=ie;let t=Math.ceil(this.countdown);t!==e&&t>0&&t<=3&&($e(`countdown`),this.bigText(String(t))),this.countdown<=0&&(this.started=!0,$e(`go`),this.bigText(Q(`¡YA!`)),this.leader&&(this.leader.started=!0))}let t={...this.frameControls};this.edgeUsed&&(t.shiftUp=!1,t.shiftDown=!1),this.edgeUsed=!0,this.started||(t.clutch=1,t.handbrake=1,t.brake=0),this.me.controls=t;for(let e of this.cars)e.prev.x=e.state.x,e.prev.y=e.state.y,e.prev.z=e.state.z,e.prev.heading=e.state.heading;let n=this.cars.map(e=>e.state),r=this.raceDist(this.me);for(let e of this.cars){if(!e.ai)continue;let t=r-this.raceDist(e);e.ai.pace=Math.max(.95,Math.min(1.05,1+t*3e-4)),e.controls=e.ai.drive(e.state,this.track,n,ie),e.ai.needsReset&&(e.ai.needsReset=!1,this.respawn(e))}for(let e of this.cars){if(e.kind===`remote`)continue;let n=e.kind===`local`?t:this.started?e.controls:{...e.controls,clutch:1,handbrake:1},r=e.ai?{autoGear:!0,countersteer:.5,arcade:!0}:{autoGear:e.kind!==`local`||B.autoGear,countersteer:B.countersteer,arcade:B.arcade};ge(e.state,e.params,n,r,this.track),e.kind===`sim`&&(e.controls.shiftUp=!1,e.controls.shiftDown=!1)}if(e?.role===`client`&&(this.seq++,this.inputHistory.push({seq:this.seq,c:t}),this.inputHistory.length>240&&this.inputHistory.shift()),(e?e.role===`host`&&e.collisions:this.cars.length>1)&&this.carCollisions(),this.leader&&this.started&&this.leaderCollision(),this.started){this.time+=ie;for(let e of this.cars)e.kind,this.updateProgress(e);let t=this.me.state,n=null;if(this.leader){this.leader.step(ie);let e=this.leader.pose(),r=Math.hypot(e.x-t.x,e.z-t.z);n=(e.x-t.x)*Math.sin(e.heading)+(e.z-t.z)*Math.cos(e.heading)>0?r:null}else if(e&&this.cfg.mode===`tandem`){let e=null;for(let n of this.cars){if(n===this.me)continue;let r=n.state.x-t.x,i=n.state.z-t.z,a=r*Math.sin(t.heading)+i*Math.cos(t.heading),o=Math.hypot(r,i);a>0&&(e===null||o<e)&&(e=o)}n=e}if(!this.finished){let e=this.score.chain;this.score.update(ie,{speed:t.speed,slip:t.slipAngle,grounded:t.grounded,wallGap:t.wallGap,wallHit:t.wallHit,x:t.x,z:t.z,trackI:t.hint,tandemGap:n}),e>0&&this.score.chain===0&&t.wallHit>2.5&&$e(`lost`),this.recorder.add(ie,t)}}let i=this.me.state.boostTime;i>this.lastBoost+.2&&($e(`go`),this.flash(Q(`¡Turbo!`),`good`),Ut(.5,.3,200)),this.lastBoost=i;let a=this.me.state.wallHit;a>1.5&&($e(`hit`,a),this.shake=Math.min(.5,a*.04),Ut(Math.min(1,a/10),.4,180)),e&&this.netTick()}carCollisions(){Lm(this.cars.map(e=>({s:e.state,p:e.params})))}leaderCollision(){let e=this.leader.pose(),t={x:e.x,z:e.z,heading:e.heading},n=this.me.state,r=this.me.params;for(let[i,a,o]of Im(n,r))for(let[s,c,l]of Im(t,r)){let t=i-s,r=a-c,u=Math.hypot(t,r),d=o+l-u;if(d<=0||u<1e-4)continue;let f=t/u,p=r/u;n.x+=f*d,n.z+=p*d;let m=Math.sin(e.heading)*e.speed,h=Math.cos(e.heading)*e.speed,g=(n.vx-m)*f+(n.vz-h)*p;g<0&&(n.vx-=1.3*g*f,n.vz-=1.3*g*p,-g>2&&(n.wallHit=Math.max(n.wallHit,-g*.7)));return}}raceDist(e){return e.progress.lapsDone*this.track.length+this.track.ahead(0,e.state.hint)}respawn(e){let t=this.track,n=e.state,r=n.hint,i=t.point(r,t.lineOff[r]*.5);Object.assign(n,de(t,{...i,heading:t.headingAt(r),i:r})),e.prev={x:n.x,y:n.y,z:n.z,heading:n.heading}}updateProgress(e){let t=e.progress;if(t.finished)return;let n=this.track,r=e.state,i=r.hint,a=n.checkpoints[t.nextCp];if(n.ahead(a,i)<25){if(t.lastCp=a,t.nextCp===0){if(t.lapsDone++,t.lapsDone>0){let n=this.time-t.lapStart;t.laps.push(n),e===this.me&&this.onLap(n)}t.lapStart=this.time,e===this.me&&this.recorder.reset(),this.cfg.mode!==`free`&&t.lapsDone>=this.cfg.laps&&(t.finished=!0,t.finishTime=this.time,e===this.me&&this.finishLocal())}else e===this.me&&$e(`checkpoint`);t.nextCp=(t.nextCp+1)%n.checkpoints.length}t.wrongWay=r.vx*n.tx[i]+r.vz*n.tz[i]<-4?t.wrongWay+ie:0}onLap(e){let t=e<this.bestLap;if(t&&(this.bestLap=e),this.flash(`${Q(`Vuelta`)} ${vh(e)}${t?` · `+Q(`¡mejor vuelta!`):``}`,t?`good`:`info`),!this.cfg.online&&this.recorder.frames.length>20){let t=Fe(this.cfg.trackId,this.cfg.reversed);(!t||e<t.lap)&&(Ie(this.cfg.trackId,this.cfg.reversed,{lap:e,carId:this.cfg.car.carId,color:this.cfg.car.visual.color1,frames:this.recorder.frames.slice()}),t&&this.flash(Q(`Nuevo fantasma guardado`),`info`))}}resetToCheckpoint(){let e=this.me.state,t=this.me.progress.lastCp,n=this.track,r=de(n,{...n.point(t,0),heading:n.headingAt(t),i:t});Object.assign(e,r),this.me.prev={x:e.x,y:e.y,z:e.z,heading:e.heading},this.score.chain=0,this.score.combo=1,this.score.current=0,this.score.drifting=!1,this.resetCount++;for(let e=0;e<4;e++)this.skids.lift(e);this.rig.snap(),this.flash(Q(`Volviste al último checkpoint`),`info`)}netTick(){let e=this.cfg.online;if(e.role===`client`){if(this.inputSendAcc+=ie,this.inputSendAcc>=1/60){this.inputSendAcc=0;let t=this.inputHistory.slice(-6);t.length&&e.send({t:`in`,seq:t[t.length-1].seq,c:t.map(e=>hh(e.c))},!0)}}else this.snapAcc+=ie,this.snapAcc>=1/30&&(this.snapAcc=0,e.send({t:`snap`,time:this.time,cars:this.cars.map(e=>({id:e.id,s:ph(e.state),seq:e.ackSeq}))},!0));if(this.statusAcc+=ie,this.statusAcc>=.2){this.statusAcc=0;let t={t:`st`,id:e.localId,score:this.score.total+this.score.pending,combo:this.score.combo,drift:Math.round(this.score.current),lap:Math.max(0,this.me.progress.lapsDone),done:this.me.progress.finished,time:this.me.progress.finishTime||this.time,tandem:Math.round(this.score.tandemPoints)};this.me.status={...t},e.send(t),e.role===`host`&&this.hostCheckEnd()}}onNet(e,t){let n=this.cfg.online;if(t.t===`in`&&n.role===`host`){let n=this.cars.find(t=>t.id===e);if(!n||t.seq<=n.ackSeq)return;let r=Math.min(t.c.length,t.seq-n.ackSeq),i=gh(t.c[t.c.length-1]);for(let e=t.c.length-r;e<t.c.length;e++){let n=gh(t.c[e]);n.shiftUp&&(i.shiftUp=!0),n.shiftDown&&(i.shiftDown=!0)}n.controls=i,n.ackSeq=t.seq}else if(t.t===`snap`&&n.role===`client`){let e=performance.now();for(let n of t.cars){let t=this.cars.find(e=>e.id===n.id);t&&(t===this.me?this.reconcile(n.s,n.seq):(t.snaps.push({at:e,s:n.s}),t.snaps.length>12&&t.snaps.shift()))}}else if(t.t===`st`){let e=this.cars.find(e=>e.id===t.id);e&&e!==this.me&&(e.status={score:t.score,combo:t.combo,drift:t.drift,lap:t.lap,done:t.done,time:t.time,tandem:t.tandem})}else t.t===`end`&&(this.standings=t.standings,this.finished?this.showResults():this.finishLocal())}reconcile(e,t){let n=this.me.state,r={x:n.x,y:n.y,z:n.z,h:n.heading};mh(e,n);let i=this.inputHistory.filter(e=>e.seq>t);for(let e of i)ge(n,this.me.params,e.c,{autoGear:B.autoGear,countersteer:B.countersteer,arcade:B.arcade},this.track);if(Math.hypot(n.x-r.x,n.z-r.z)>8)this.me.visOffset.set(0,0,0),this.me.visYaw=0,this.rig.snap();else{this.me.visOffset.x+=r.x-n.x,this.me.visOffset.y+=r.y-n.y,this.me.visOffset.z+=r.z-n.z;let e=r.h-n.heading;for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;this.me.visYaw+=e}this.me.prev={x:n.x,y:n.y,z:n.z,heading:n.heading}}hostCheckEnd(){if(this.standings||this.cfg.mode===`free`)return;let e=this.cars;if(e.some(e=>e.status.done||e.progress.finished)&&!this.firstFinish&&(this.firstFinish=this.time),e.every(e=>e.status.done||e.progress.finished)||this.firstFinish&&this.time-this.firstFinish>45){let e=this.computeStandings();this.cfg.online.send({t:`end`,standings:e}),this.onNet(this.cfg.online.localId,{t:`end`,standings:e})}}computeStandings(){let e=this.cars.map(e=>{let t=e===this.me?this.me.status:e.status,n=e.progress.finished||t.done;return{id:e.id,name:e.name,score:t.score,time:e.progress.finished?e.progress.finishTime:n?t.time:1/0,done:n,tandem:t.tandem,pos:0,dist:e.progress.lapsDone*this.track.n+this.track.ahead(0,e.state.hint)}}),t=this.cfg.mode;return e.sort((e,n)=>t===`race`?e.done===n.done?e.done?e.time-n.time:n.dist-e.dist:e.done?-1:1:t===`tandem`?n.tandem-e.tandem:n.score-e.score),e.map((e,t)=>({id:e.id,name:e.name,score:e.score,time:isFinite(e.time)?e.time:0,done:e.done,tandem:e.tandem,pos:t+1}))}finishLocal(){if(!this.finished||this.standings){if(this.finished=!0,this.score.bank(),$e(`finish`),this.cfg.online&&!this.standings)this.bigText(Q(`¡Terminaste!`)),this.flash(Q(`Esperando a los demás…`),`info`);else{if(!this.cfg.online&&this.cfg.mode===`race`){this.standings=this.computeStandings();let e=this.standings.find(e=>e.id===this.me.id)?.pos??8;this.bigText(e===1?Q(`¡GANASTE!`):`${e}º`)}setTimeout(()=>this.showResults(),1200)}}}result(){let e=this.me.progress,t=this.cfg.mode,n=this.track.length*Math.max(1,this.cfg.laps),r=e.finished?e.finishTime:this.time,i,a=this.standings?.find(e=>e.id===this.me.id)?.pos;return i=t===`race`&&a?a===1?`S`:a===2?`A`:a===3?`B`:`C`:t===`timeattack`||t===`race`?Hm(r,this.refLap*this.cfg.laps+4):Vm(t===`tandem`?this.score.tandemPoints*1.6:this.score.total,n),{mode:t,trackId:this.cfg.trackId,reversed:this.cfg.reversed,score:this.score.total,grade:i,time:r,bestLap:this.bestLap,laps:this.cfg.laps,tandem:Math.round(this.score.tandemPoints),clips:this.score.clipsHit,bestCombo:this.score.bestCombo,maxAngle:this.score.maxAngle,finished:e.finished,standings:this.standings??void 0}}showResults(){let e=this.result(),t=Pe(e.trackId,e.reversed,e.mode),n=z.records[t]??{},r=e.score>(n.score??0),i=isFinite(e.bestLap)&&e.bestLap<(n.lap??1/0);!this.cfg.online&&(r||i)&&je(n=>{let r=n.records[t]??{};n.records[t]={...r,score:Math.max(r.score??0,e.score),lap:Math.min(r.lap??1/0,e.bestLap),grade:e.grade}});let a=e.mode===`timeattack`||e.mode===`race`,o=e.standings?`<table class="tabla-pos" translate="no">${e.standings.map(e=>`<tr class="${e.id===this.me.id?`yo`:``}"><td>${e.pos}</td><td>${V(e.name)}</td><td>${this.cfg.mode===`race`?e.done?vh(e.time):`—`:this.cfg.mode===`tandem`?e.tandem.toLocaleString():e.score.toLocaleString()}</td></tr>`).join(``)}</table>`:``,s=nn(`
      <div class="resultado">
        <div class="nota" style="--c:${Wm[e.grade]}">${e.grade}</div>
        <div>
          <h2>${V(Q(_h[e.mode]))}</h2>
          ${this.cfg.careerLabel?`<p class="suave">${V(this.cfg.careerLabel)}</p>`:``}
          <dl class="datos">
            ${e.mode!==`timeattack`&&e.mode!==`race`?`<dt>${Q(`Puntaje`)}</dt><dd>${e.score.toLocaleString()}${r&&!this.cfg.online?` <b class="nuevo">`+Q(`¡Récord!`)+`</b>`:``}</dd>`:``}
            ${e.mode===`tandem`?`<dt>${Q(`Puntos de tándem`)}</dt><dd>${e.tandem.toLocaleString()}</dd>`:``}
            ${a?`<dt>${Q(`Tiempo total`)}</dt><dd>${vh(e.time)}</dd>`:``}
            <dt>${Q(`Mejor vuelta`)}</dt><dd>${vh(e.bestLap)}${i&&!this.cfg.online?` <b class="nuevo">`+Q(`¡Récord!`)+`</b>`:``}</dd>
            <dt>${Q(`Mejor combo`)}</dt><dd>x${e.bestCombo.toFixed(1)}</dd>
            <dt>${Q(`Ángulo máximo`)}</dt><dd>${Math.round(e.maxAngle)}°</dd>
            <dt>${Q(`Clips`)}</dt><dd>${e.clips}</dd>
          </dl>
          ${o}
          <div class="premio"></div>
        </div>
      </div>`,this.cfg.online?[{text:Q(`Volver a la sala`),cls:`btn-pri`,action:()=>this.exit(e,!1)}]:[{text:Q(`Reintentar`),cls:`btn-sec`,action:()=>this.exit(e,!0)},{text:Q(`Continuar`),cls:`btn-pri`,action:()=>this.exit(e,!1)}]);s.querySelector(`.modal-botones button:last-child`)?.setAttribute(`data-back`,``),this.resultBox=s}resultBox=null;exit(e,t){let n=this.cfg.onExit;this.dispose(),n(e,t)}togglePause(){if(this.paused=!this.paused,this.paused){for(let e of this.cars)e.voice?.update({rpm:0,throttle:0,boost:0,limiter:!1,exhaust:0},0);this.tire?.update(0,0,`asphalt`,0);let e=nn(`<h2>${Q(`Pausa`)}</h2><p class="suave">${V(x(this.cfg.trackId).name)} · ${Q(_h[this.cfg.mode])}</p>`,[{text:Q(`Seguir`),cls:`btn-pri`,action:()=>{this.paused=!1}},...this.cfg.online?[]:[{text:Q(`Reiniciar`),cls:`btn-sec`,action:()=>this.exit(null,!0)}],{text:Q(`Salir`),cls:`btn-sec`,action:()=>this.exit((this.cfg.online,null),!1)}]);e.querySelector(`.btn-pri`)?.setAttribute(`data-back`,``),this.cfg.online&&e.insertAdjacentHTML(`afterbegin`,`<p class="suave">${Q(`En el online la partida sigue mientras estás en pausa.`)}</p>`)}else tn();this.cfg.online&&this.paused&&(this.paused=!1)}openChat(){if(!this.cfg.online)return;let e=new CustomEvent(`derrape-chat`);window.dispatchEvent(e)}render(e,t){let n=Kp(),r=this.root.querySelector(`.carrera`);Yp(r,this.rig.camera);let i=performance.now(),a=this.world.night;for(let n of this.cars){let o,s,c,l,u=n.state;if(n.kind===`remote`){let t=i-110,r=n.snaps,a=r[0],d=r[0];for(let e=0;e<r.length-1;e++)if(r[e].at<=t&&r[e+1].at>=t){a=r[e],d=r[e+1];break}if(r.length&&t>r[r.length-1].at&&(a=d=r[r.length-1]),!a)continue;let f=d.at>a.at?(t-a.at)/(d.at-a.at):0,p=e=>a.s[e]+(d.s[e]-a.s[e])*f,m=d.s[6]-a.s[6];for(;m>Math.PI;)m-=2*Math.PI;for(;m<-Math.PI;)m+=2*Math.PI;mh(d.s,u),o=p(0),s=p(1),c=p(2),l=a.s[6]+m*f,u.x=o,u.y=s,u.z=c,u.heading=l;let h=u.vx*Math.sin(l)+u.vz*Math.cos(l),g=u.vx*Math.cos(l)-u.vz*Math.sin(l);u.speed=Math.hypot(h,g),u.slipAngle=u.speed>3?Math.atan2(g,Math.max(.1,h)):0;for(let t of u.wheels)t.angle+=t.w*e}else{o=n.prev.x+(u.x-n.prev.x)*t,s=n.prev.y+(u.y-n.prev.y)*t,c=n.prev.z+(u.z-n.prev.z)*t;let e=u.heading-n.prev.heading;for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;l=n.prev.heading+e*t}if(n.visOffset.multiplyScalar(Math.max(0,1-e*8)),n.visYaw*=Math.max(0,1-e*8),o+=n.visOffset.x,s+=n.visOffset.y,c+=n.visOffset.z,l+=n.visYaw,this.placeModel(n.model,n.params,u,o,s,c,l,n.kind===`remote`?u.wheels.map(()=>0):null,n===this.me?this.me.controls.brake>.1||this.me.controls.handbrake>.1:!1,a),u.grounded&&this.effects(n,o,s,c,l,e),n.label){let e=new K(o,s+2.2,c).project(this.rig.camera),t=e.z<1&&Math.abs(e.x)<1.1&&Math.abs(e.y)<1.1;n.label.style.display=t?``:`none`,t&&(n.label.style.transform=`translate(${(e.x*.5+.5)*r.clientWidth}px, ${(-e.y*.5+.5)*r.clientHeight}px) translate(-50%, -100%)`)}}if(this.leader&&this.leaderModel){let t=this.leader.pose(),n={...this.me.state,wheels:this.me.state.wheels.map(e=>({...e,w:t.speed/.33})),steer:-this.leader.drift*.9,axS:0,ayS:0};if(this.placeModel(this.leaderModel,this.me.params,n,t.x,t.y,t.z,t.heading,null,!1,a),Math.abs(this.leader.drift)>.15&&t.speed>8){this.emitAcc+=e;let n=Math.sin(t.heading),r=Math.cos(t.heading);if(Math.random()<.8)for(let e of[1,-1])this.particles.emit(t.x-n*1.3+r*e*.75,t.y,t.z-r*1.3-n*e*.75,0,0,this.track.surfaceAt(Math.floor(this.leader.s)),.9)}}if(this.ghost&&this.ghostModel&&this.started){let e=Zm(this.ghost,this.time-this.me.progress.lapStart);this.ghostModel.group.visible=!!e&&this.me.progress.lapsDone>=0,e&&(this.ghostModel.group.position.set(e.x,e.y,e.z),this.ghostModel.group.rotation.set(0,e.heading,0))}this.particles.update(e);let o=this.me,s=o.state,c=o.model.group.position;this.shake=Math.max(0,this.shake-e*1.5),this.rig.lookBack=Bt(`lookBack`)&&!this.paused,this.rig.update(e,{x:c.x,y:c.y,z:c.z,heading:o.model.group.rotation.y,vx:s.vx,vz:s.vz,speed:s.speed},this.shake),this.world.follow(c.x,c.y,c.z),this.updateAudio(),n.render(this.world.scene,this.rig.camera)}placeModel(e,t,n,r,i,a,o,s,c,l){let u=this.track,d=n.hint,f=u.n,p=(u.y[(d+3)%f]-u.y[(d-3+f)%f])/6,m=Math.sin(o)*u.tx[d]+Math.cos(o)*u.tz[d];e.group.position.set(r,i,a),e.group.rotation.order=`YXZ`,e.group.rotation.set(-Math.atan(p*m),o,0),e.body.rotation.x=-n.axS*.0045*(1+t.rollGain*6),e.body.rotation.z=n.ayS*t.rollGain*.05,e.body.position.y=Math.abs(n.ayS)*.002;for(let t=0;t<4;t++)e.wheels[t].rotation.x=n.wheels[t].angle;e.steerPivots[0].rotation.y=n.steer,e.steerPivots[1].rotation.y=n.steer,e.brakeLights.emissiveIntensity=c?3:l?1.2:.5}effects(e,t,n,r,i,a){let o=e.state,s=Math.sin(i),c=Math.cos(i),l=e.params,u=[[l.a,l.track/2],[l.a,-l.track/2],[-l.b,l.track/2],[-l.b,-l.track/2]],d=this.cars.indexOf(e)*4,f=(B.quality===`low`?.5:B.quality===`medium`?.8:1)*(e===this.me?1:.3);for(let l=0;l<4;l++){let p=o.wheels[l],[m,h]=u[l],g=t+s*m+c*h,_=r+c*m-s*h,v=e.kind===`remote`?Math.abs(o.slipAngle)>.2&&l>=2?Math.abs(o.slipAngle)*o.speed*.6:0:p.slide,y=p.surface===`dirt`||p.surface===`gravel`||p.surface===`sand`;v>(l<2?5:3.5)?this.skids.add(d+l,g,n,_,Math.sin(i),Math.cos(i),p.surface,Math.min(1,v/10)):this.skids.lift(d+l);let b=Math.min(1,(v-2.5)/9),x=v>2.5?b*45*f:0;y&&l>=2&&o.speed>8&&(x+=Math.min(25,o.speed)*.6*f);let S=x*a+Math.random();for(let e=0;e<Math.floor(S);e++)this.particles.emit(g,n,_,o.vx,o.vz,p.surface,Math.max(.35,b));if(l>=2&&o.driftDir!==0){let e=ce(o.driftCharge),t=e>0?3:1;for(let r=0;r<t;r++)this.particles.spark(g,n,_,o.vx,o.vz,fh[e])}}if(o.boostTime>0){let e=t-s*(l.b+.9),i=r-c*(l.b+.9);for(let t=0;t<4;t++)this.particles.spark(e,n+.25,i,-s*8,-c*8,t%2?`#ffd34d`:`#ff6a2a`)}}updateAudio(){let e=this.me,t=this.rig.camera.position;for(let n of this.cars){if(!n.voice)continue;let r=n.state,i=Math.hypot(r.x-t.x,r.z-t.z),a=n===e?1:Math.max(0,1-i/120)*.8,o=r.x-t.x,s=r.z-t.z,c=new K;this.rig.camera.getWorldDirection(c);let l=n===e?0:(o*-c.z+s*c.x)/Math.max(1,i)*-1;n.voice.update({rpm:ve(r),throttle:n===e?e.controls.throttle:Math.min(1,Math.abs(r.axS)/3+.3),boost:r.boost,limiter:r.limiter,exhaust:n.owned.upgrades.exhaust},a,l)}let n=Math.max(e.state.wheels[2].slide,e.state.wheels[3].slide,e.state.wheels[0].slide*.7);this.tire?.update(e.state.grounded?n:0,e.state.speed,e.state.wheels[2].surface,1),n>6&&Ut(0,Math.min(.6,n/25),60)}buildHud(e){let t=Zt(`div`,`hud`,`
      <div class="hud-izq">
        <div class="hud-caja"><small>${Q(`VUELTA`)}</small><b class="h-vuelta">-</b></div>
        <div class="hud-caja"><small>${Q(`TIEMPO`)}</small><b class="h-tiempo">0:00.000</b><small class="h-mejor"></small></div>
        <div class="hud-caja h-pos-caja" style="display:none"><small>${Q(`POSICIÓN`)}</small><b class="h-pos">-</b></div>
        <div class="h-tabla" translate="no"></div>
      </div>
      <div class="hud-centro">
        <div class="h-total"><small>${Q(`PUNTAJE`)}</small><b>0</b></div>
        <div class="h-drift"><b class="h-actual"></b><span class="h-combo"></span></div>
        <div class="h-zona"></div>
        <div class="h-eventos"></div>
      </div>
      <canvas class="h-mapa" width="220" height="220"></canvas>
      <div class="h-grande"></div>
      <div class="h-contramano">${Q(`¡CONTRAMANO!`)}</div>
      <div class="h-tandem"></div>
      <div class="hud-der">
        <canvas class="h-tacometro" width="260" height="260"></canvas>
      </div>
      <div class="hud-ayuda"></div>
      <div class="h-etiquetas"></div>`);e.appendChild(t);let n=e=>t.querySelector(e);this.hud={root:t,lap:n(`.h-vuelta`),time:n(`.h-tiempo`),best:n(`.h-mejor`),posBox:n(`.h-pos-caja`),pos:n(`.h-pos`),table:n(`.h-tabla`),total:n(`.h-total b`),drift:n(`.h-drift`),cur:n(`.h-actual`),combo:n(`.h-combo`),zone:n(`.h-zona`),events:n(`.h-eventos`),big:n(`.h-grande`),wrong:n(`.h-contramano`),tandem:n(`.h-tandem`),help:n(`.hud-ayuda`),labels:n(`.h-etiquetas`)},this.tacho=n(`.h-tacometro`),this.minimap=n(`.h-mapa`),B.showMinimap||(this.minimap.style.display=`none`)}updatePrompts(){this.hud.help.innerHTML=`<span><kbd translate="no">${V(gt(`reset`))}</kbd> ${Q(`checkpoint`)}</span><span><kbd translate="no">${V(gt(`camera`))}</kbd> ${Q(`cámara`)}</span><span><kbd translate="no">${V(gt(`drift`))}</kbd> ${Q(`derrapar`)}</span><span><kbd translate="no">${V(gt(`lookBack`))}</kbd> ${Q(`mirar atrás`)}</span><span><kbd translate="no">${V(gt(`handbrake`))}</kbd> ${Q(`freno de mano`)}</span>${B.autoGear?``:`<span><kbd translate="no">${V(gt(`clutch`))}</kbd> ${Q(`embrague`)}</span>`}<span><kbd translate="no">${V(gt(`pause`))}</kbd> ${Q(`pausa`)}</span>`}buildMinimap(){let e=this.track,t=e.bounds,n=192/Math.max(t.maxX-t.minX,t.maxZ-t.minZ),r=14+(192-(t.maxX-t.minX)*n)/2-t.minX*n,i=14+(192-(t.maxZ-t.minZ)*n)/2-t.minZ*n;this.mapXf={s:n,ox:r,oz:i};let a=new Path2D;for(let t=0;t<=e.n;t+=3){let o=t%e.n,s=r+e.x[o]*n,c=i+e.z[o]*n;t===0?a.moveTo(s,c):a.lineTo(s,c)}a.closePath(),this.mapPath=a}drawMinimap(){let e=this.minimap.getContext(`2d`),{s:t,ox:n,oz:r}=this.mapXf;e.clearRect(0,0,220,220),e.fillStyle=`rgba(8,10,16,.55)`,e.beginPath(),e.roundRect(0,0,220,220,16),e.fill(),e.lineJoin=`round`,e.strokeStyle=`rgba(255,255,255,.18)`,e.lineWidth=9,e.stroke(this.mapPath),e.strokeStyle=`rgba(255,255,255,.75)`,e.lineWidth=3,e.stroke(this.mapPath),e.strokeStyle=`#ff3b6b`,e.lineWidth=3;for(let i of this.track.zones){e.beginPath();let a=this.track.ahead(i.start,i.end);for(let o=0;o<=a;o+=3){let a=(i.start+o)%this.track.n,s=n+this.track.x[a]*t,c=r+this.track.z[a]*t;o===0?e.moveTo(s,c):e.lineTo(s,c)}e.stroke()}e.fillStyle=`#fff`,e.fillRect(n+this.track.x[0]*t-3,r+this.track.z[0]*t-3,6,6);let i=(i,a,o,s)=>{e.fillStyle=o,e.beginPath(),e.arc(n+i*t,r+a*t,s,0,Math.PI*2),e.fill()};if(this.ghostModel?.group.visible&&i(this.ghostModel.group.position.x,this.ghostModel.group.position.z,`#9fd8ff`,3.5),this.leader){let e=this.leader.pose();i(e.x,e.z,`#e8204a`,5)}for(let e of this.cars)e!==this.me&&i(e.model.group.position.x,e.model.group.position.z,e.owned.visual.color1,4.5);let a=this.me.model.group.position;e.strokeStyle=`#000`,e.lineWidth=2,i(a.x,a.z,`#5dff8a`,6),e.beginPath(),e.arc(n+a.x*t,r+a.z*t,6,0,Math.PI*2),e.stroke()}drawTacho(){let e=this.tacho.getContext(`2d`),t=this.me.state,n=this.me.params.engine;e.clearRect(0,0,260,260);let r=ve(t),i=Math.ceil((n.redline+500)/1e3)*1e3,a=Math.PI*.75,o=Math.PI*2.25,s=e=>a+(o-a)*Math.min(1,e/i);e.fillStyle=`rgba(8,10,16,.6)`,e.beginPath(),e.arc(140,140,122,0,Math.PI*2),e.fill(),e.lineWidth=10,e.strokeStyle=`rgba(255,255,255,.12)`,e.beginPath(),e.arc(140,140,108,a,o),e.stroke(),e.strokeStyle=`#ff2e4d`,e.beginPath(),e.arc(140,140,108,s(n.redline),o),e.stroke();let c=e.createLinearGradient(0,0,260,0);c.addColorStop(0,`#4dc3ff`),c.addColorStop(1,`#5dff8a`),e.strokeStyle=t.limiter?`#ff2e4d`:c,e.lineWidth=10,e.beginPath(),e.arc(140,140,108,a,s(r)),e.stroke(),e.fillStyle=`rgba(255,255,255,.7)`,e.font=`600 13px system-ui`,e.textAlign=`center`,e.textBaseline=`middle`;for(let t=0;t<=i;t+=1e3){let n=s(t);e.fillText(String(t/1e3),140+Math.cos(n)*86,140+Math.sin(n)*86)}let l=Math.round(t.speed*3.6);e.fillStyle=`#fff`,e.font=`800 54px system-ui`,e.fillText(String(l),140,136),e.font=`600 13px system-ui`,e.fillStyle=`rgba(255,255,255,.6)`,e.fillText(`km/h`,140,168);let u=t.shiftTimer>0?`·`:t.gear===-1?`R`:t.gear===0?`N`:String(t.gear);if(e.font=`800 30px system-ui`,e.fillStyle=t.limiter?`#ff2e4d`:`#5dff8a`,e.fillText(u,140,202),n.turboBoost>0||n.electric){let r=n.electric?Math.min(1,(t.temp-20)/80):t.boost;e.fillStyle=`rgba(255,255,255,.15)`,e.fillRect(90,226,100,6),e.fillStyle=n.electric?r>.7?`#ff2e4d`:`#ffb84d`:`#4dc3ff`,e.fillRect(90,226,100*r,6),e.font=`600 10px system-ui`,e.fillStyle=`rgba(255,255,255,.6)`,e.fillText(n.electric?Q(`TEMP`):`TURBO`,140,240)}}flash(e,t){let n=Zt(`div`,`h-evento `+t);for(n.textContent=e,this.hud.events.prepend(n),this.events.push({el:n,until:performance.now()+2200});this.hud.events.children.length>4;)this.hud.events.lastElementChild?.remove()}bigText(e){let t=this.hud.big;t.textContent=e,t.classList.remove(`anim`),t.offsetWidth,t.classList.add(`anim`)}updateHud(e){let t=this.hud,n=this.me,r=n.progress,i=this.score,a=this.cfg.laps;t.lap.textContent=this.cfg.mode===`free`?String(Math.max(0,r.lapsDone)+1):`${Math.min(a,Math.max(0,r.lapsDone)+1)}/${a}`;let o=this.started&&r.lapsDone>=0?this.time-r.lapStart:0;t.time.textContent=vh(this.cfg.mode===`race`||this.cfg.mode===`timeattack`?r.finished?r.finishTime:this.time:o),t.best.textContent=isFinite(this.bestLap)?`${Q(`Mejor`)} ${vh(this.bestLap)}`:``,t.total.textContent=i.total.toLocaleString(),i.chain>0?(t.drift.style.opacity=`1`,t.cur.textContent=Math.round(i.chain).toLocaleString(),t.combo.textContent=`x${i.combo.toFixed(1)}${i.nearWall?` · `+Q(`¡AL MURO!`):``}`,t.drift.classList.toggle(`activo`,i.drifting)):t.drift.style.opacity=`0`,t.zone.textContent=i.inZone&&i.drifting?`${Q(`ZONA DE DRIFT`)} ${i.inZone.id+1}`:``;for(let e of i.events.splice(0))this.flash(Q(e.text.startsWith(`Combo`)?`Combo`:e.text)+(e.text.startsWith(`Combo`)?e.text.slice(5):``)+(e.points?` ${e.points>0?`+`:``}${e.points.toLocaleString()}`:``),e.kind===`bad`?`bad`:`good`),e.text===`¡CLIP!`?$e(`clip`):e.kind===`good`?$e(`combo`):e.kind===`bad`&&$e(`lost`);let s=performance.now();if(this.events=this.events.filter(e=>s>e.until?(e.el.classList.add(`fuera`),setTimeout(()=>e.el.remove(),400),!1):!0),t.wrong.style.display=r.wrongWay>1.5?``:`none`,this.leader){let e=this.leader.pose(),r=Math.hypot(e.x-n.state.x,e.z-n.state.z),a=r<16;t.tandem.innerHTML=`${Q(`Distancia al líder`)}: <b>${r.toFixed(1)} m</b> ${a?`· `+Q(`¡Pegado!`):r>40?`· `+Q(`¡Te quedás atrás!`):``}<br><small>${Q(`Tándem`)}: ${Math.round(i.tandemPoints).toLocaleString()}</small>`,t.tandem.classList.toggle(`cerca`,a)}if(this.cfg.online||this.cfg.mode===`race`){let e=this.computeStandings(),n=e.find(e=>e.id===this.me.id);this.cfg.mode===`race`&&n&&(t.posBox.style.display=``,t.pos.textContent=`${n.pos}/${e.length}`),t.table.innerHTML=e.map(e=>`<div class="${e.id===this.me.id?`yo`:``}"><span>${e.pos}. ${V(e.name)}</span><b>${this.cfg.mode===`race`?e.done?`🏁`:``:this.cfg.mode===`tandem`?e.tandem.toLocaleString():e.score.toLocaleString()}</b></div>`).join(``)}this.drawTacho(),B.showMinimap&&this.drawMinimap(),!this.started&&this.countdown>3&&(this.hud.big.textContent=``)}onResize=()=>{};dispose(){if(!this.disposed){this.disposed=!0,cancelAnimationFrame(this.raf),clearInterval(this.bgTimer),tn(),kt(!1),delete document.body.dataset.ingame,this.offDevice?.(),window.removeEventListener(`resize`,this.onResize),this.cfg.online&&(this.cfg.online.onMessage=null,this.cfg.online.onLeave=null);for(let e of this.cars)e.voice?.stop(),e.model.dispose();this.tire?.stop(),this.leaderModel?.dispose(),this.ghostModel?.dispose(),this.particles.dispose(),this.skids.dispose(),this.rig.dispose(),this.world.dispose(),Kp().domElement.remove()}}},bh=[{id:`race`,desc:`Contra 7 pilotos de la IA`},{id:`free`,desc:`Sin tiempo ni presión`},{id:`driftattack`,desc:`Sumá puntos de drift`},{id:`timeattack`,desc:`Contra el reloj y tu fantasma`},{id:`tandem`,desc:`Seguí de cerca a la IA`}],xh=new Map;function Sh(e){let t=xh.get(e);if(t)return t;let n=new k(x(e)),r=new Map;for(let e=0;e<n.n;e++)r.set(n.surfaceAt(e),(r.get(n.surfaceAt(e))??0)+1);return t={length:n.length,surfaces:[...r.entries()].sort((e,t)=>t[1]-e[1]).map(([e,t])=>[e,t/n.n]),zones:n.zones.length},xh.set(e,t),t}var Ch=`ar`,wh=`race`,Th=!1;Yt(`play`,(e,t)=>{let n=t.trackId||Ch,r=wh,i=Th,a=x(n).laps,o=Zt(`div`,`pantalla`,`
    <div class="barra-sup capa"><button class="volver" data-back>←</button><h2>${Q(`Elegir pista`)}</h2><span class="dinero">${Qt(z.money)}</span></div>
    <div class="mapa-mundo capa">
      <div class="globo"><canvas></canvas></div>
      <div class="ficha-pista"></div>
    </div>`);e.appendChild(o);let s=o.querySelector(`.globo canvas`),c=o.querySelector(`.ficha-pista`),l=-60,u=-10,d=l,f=u,p=!1,m=0,h=0,v=0,y=nm(),b=(e,t,n,r,i)=>{let a=(e-l)*Math.PI/180,o=t*Math.PI/180,s=u*Math.PI/180,c=Math.cos(o)*Math.sin(a),d=Math.cos(s)*Math.sin(o)-Math.sin(s)*Math.cos(o)*Math.cos(a),f=Math.sin(s)*Math.sin(o)+Math.cos(s)*Math.cos(o)*Math.cos(a);return{x:r+c*n,y:i-d*n,vis:f>0,z:f}},S=e=>{let t=x(e);t.id!==`test`&&(d=t.lon,f=Math.max(-40,Math.min(50,t.lat)))};S(n),l=d+40,u=f;let T=0,E=e=>{T=requestAnimationFrame(E);let t=Math.min(2,window.devicePixelRatio||1),r=s.clientWidth,i=s.clientHeight;s.width!==r*t&&(s.width=r*t,s.height=i*t);let a=s.getContext(`2d`);if(a.setTransform(t,0,0,t,0,0),a.clearRect(0,0,r,i),!p){let e=d-l;for(;e>180;)e-=360;for(;e<-180;)e+=360;l+=e*.06,u+=(f-u)*.06}let o=Math.min(r,i)*.42,c=r/2,m=i/2,h=a.createRadialGradient(c-o*.3,m-o*.3,o*.1,c,m,o);h.addColorStop(0,`#1d3157`),h.addColorStop(1,`#0a1222`),a.fillStyle=h,a.beginPath(),a.arc(c,m,o,0,Math.PI*2),a.fill(),a.strokeStyle=`rgba(77,195,255,.35)`,a.lineWidth=1.5,a.stroke(),a.strokeStyle=`rgba(255,255,255,.05)`;for(let e=-180;e<180;e+=30){a.beginPath();let t=!0;for(let n=-90;n<=90;n+=5){let r=b(e,n,o,c,m);r.vis?(t?a.moveTo(r.x,r.y):a.lineTo(r.x,r.y),t=!1):t=!0}a.stroke()}for(let[e,t]of y){let n=b(e,t,o,c,m);n.vis&&(a.fillStyle=`rgba(120, 200, 255, ${.25+n.z*.55})`,a.fillRect(n.x-1.3,n.y-1.3,2.6,2.6))}for(let t of _){let r=b(t.lon,t.lat,o,c,m);if(!r.vis)continue;let i=fm(t.id),s=t.id===n,l=s?4+Math.sin(e/200)*2:0;a.fillStyle=s?`#ff3b6b`:i?`#ffb84d`:`#6a7186`,a.beginPath(),a.arc(r.x,r.y,6+l*.4,0,Math.PI*2),a.fill(),s&&(a.strokeStyle=`rgba(255,59,107,.6)`,a.lineWidth=2,a.beginPath(),a.arc(r.x,r.y,12+l,0,Math.PI*2),a.stroke()),a.font=`700 12px system-ui`,a.fillStyle=`#fff`,a.textAlign=`left`,a.fillText(`${i?``:`🔒 `}${t.flag} ${t.country}`,r.x+10,r.y+4)}};T=requestAnimationFrame(E),s.addEventListener(`pointerdown`,e=>{p=!0,m=e.clientX,h=e.clientY,v=0});let D=e=>{p&&(l-=(e.clientX-m)*.35,u=Math.max(-70,Math.min(70,u+(e.clientY-h)*.35)),v+=Math.abs(e.clientX-m)+Math.abs(e.clientY-h),m=e.clientX,h=e.clientY,d=l,f=u)},O=e=>{if(!p||(p=!1,v>6))return;let t=s.getBoundingClientRect(),n=e.clientX-t.left,r=e.clientY-t.top,i=Math.min(t.width,t.height)*.42;for(let e of _){let a=b(e.lon,e.lat,i,t.width/2,t.height/2);if(a.vis&&Math.hypot(a.x-n,a.y-r)<16){k(e.id);return}}};window.addEventListener(`pointermove`,D),window.addEventListener(`pointerup`,O);function k(e){n=e,Ch=e,a=x(e).laps,S(e),H(),A()}function A(){let e=x(n),t=fm(n),o=Sh(n),s=z.records[Pe(n,i,r)];c.innerHTML=`
      <div class="tarjeta">
        <div class="lista-paises">${g.map(e=>`<button data-t="${e.id}" class="${e.id===n?`activo`:``} ${fm(e.id)?``:`bloqueado`}">${e.flag} ${V(Q(e.country))}</button>`).join(``)}</div>
      </div>
      <div class="tarjeta">
        <div class="fila"><span class="bandera">${e.flag}</span><div><h2 translate="no">${V(e.name)}</h2><small>${V(Q(e.country))}</small></div></div>
        <p style="margin:.6rem 0">${V(Q(e.desc))}</p>
        <div class="chips">
          <span class="chip">🕒 ${V(Q(w[e.time]))}</span>
          <span class="chip">📏 ${(o.length/1e3).toFixed(2)} km</span>
          <span class="chip">🌀 ${o.zones} ${Q(`zonas de drift`)}</span>
          ${o.surfaces.map(([e,t])=>`<span class="chip">${V(Q(C[e]))} ${Math.round(t*100)}%</span>`).join(``)}
        </div>
      </div>
      ${t?`
      <div class="tarjeta">
        <h3>${Q(`Recorrido`)}</h3>
        <div class="segmento"><button data-rev="0" class="${i?``:`activo`}">${Q(`Normal`)}</button><button data-rev="1" class="${i?`activo`:``}">${Q(`Invertido`)}</button></div>
        <h3 style="margin-top:1rem">${Q(`Modo`)}</h3>
        <div class="modos-lista">${bh.map(e=>`<button data-mode="${e.id}" class="${e.id===r?`activo`:``}"><b>${Q(_h[e.id])}</b><small>${Q(e.desc)}</small></button>`).join(``)}</div>
        ${r===`free`?``:`<div class="opcion" style="margin-top:.6rem"><span>${Q(`Vueltas`)}</span><span class="fila"><button class="btn chico" data-laps="-1">−</button><b>${a}</b><button class="btn chico" data-laps="1">+</button></span></div>`}
        <p class="record">${s?`${Q(`Récord`)}: ${s.score?`<b>${s.score.toLocaleString()}</b> ${Q(`pts`)}`:``} ${s.lap&&isFinite(s.lap)?`· ${Q(`vuelta`)} <b>${vh(s.lap)}</b>`:``} ${s.grade?`· ${Q(`nota`)} <b>${s.grade}</b>`:``}`:Q(`Todavía no corriste acá.`)}</p>
      </div>
      <button class="btn btn-pri" data-go style="font-size:1.15rem">▶ ${Q(`CORRER`)}</button>`:`
      <div class="tarjeta"><p>🔒 ${Q(`Desbloqueá este país en el modo carrera.`)}</p><button class="btn btn-sec" data-career>${Q(`Ir al modo carrera`)}</button></div>`}`}return A(),o.addEventListener(`click`,e=>{let t=e.target;if(t.closest(`[data-back]`)){H(),Xt(`menu`);return}let o=t.closest(`[data-t]`);if(o){k(o.dataset.t);return}let s=t.closest(`[data-rev]`);if(s){i=s.dataset.rev===`1`,Th=i,H(),A();return}let c=t.closest(`[data-mode]`);if(c){r=c.dataset.mode,wh=r,H(),A();return}let l=t.closest(`[data-laps]`);if(l)a=Math.max(1,Math.min(10,a+Number(l.dataset.laps))),H(),A();else if(t.closest(`[data-career]`))H(),Xt(`career`);else if(t.closest(`[data-go]`)){if(!fm(n)){$t(Q(`Pista bloqueada`),`bad`);return}H(),Xt(`race`,{trackId:n,reversed:i,mode:r,laps:r===`tandem`?Math.min(a,2):a,back:`play`})}}),()=>{cancelAnimationFrame(T),window.removeEventListener(`pointermove`,D),window.removeEventListener(`pointerup`,O)}}),Yt(`race`,(e,t)=>{let n=t,r=x(n.trackId),i=n.career===void 0?void 0:`${Q(`Carrera`)} · ${r.flag} ${r.country} · ${Q(im(n.trackId)[n.career].name)}`,a=new yh(e,{trackId:n.trackId,reversed:n.reversed,mode:n.mode,laps:n.laps,car:Me(),name:z.name,careerLabel:i,difficulty:n.career===void 0?.5:am(n.trackId),onExit:(e,r)=>{e?.finished&&Eh(n,e),r?Xt(`race`,t):Xt(n.back??(n.career===void 0?`play`:`career`),{trackId:n.trackId})}}),o=setInterval(()=>{let e=a.resultBox?.querySelector(`.premio`);if(!e||e.textContent)return;let t=a.result();if(n.career!==void 0){let r=z.career[n.trackId]?.[n.career],i=!r||um(n.trackId,t.grade)>um(n.trackId,r)?um(n.trackId,t.grade)-(r?um(n.trackId,r):0):0;e.textContent=cm(t.grade)?`${Q(`¡Evento aprobado!`)} +${Qt(i)}`:`${Q(n.mode===`race`?`Tenés que llegar entre los 3 primeros para aprobar.`:`Necesitás nota B o mejor para aprobar.`)} +${Qt(i)}`}else n.mode!==`free`&&(e.textContent=`+${Qt(mm(t.grade))}`)},300);return()=>{clearInterval(o),a.dispose()}});function Eh(e,t){if(e.career!==void 0){let n=pm(e.trackId,e.career,t.grade);if(n.money>0&&($e(`money`),$t(`+${Qt(n.money)}`,`ok`)),n.unlocked){let e=x(n.unlocked);setTimeout(()=>$t(`${Q(`¡Desbloqueaste`)} ${e.flag} ${e.country}!`,`ok`),600)}}else if(e.mode!==`free`){let e=mm(t.grade);je(t=>{t.money+=e})}}Yt(`career`,e=>{let t=Zt(`div`,`pantalla`,`
    <div class="barra-sup capa"><button class="volver" data-back>←</button><h2>${Q(`Modo carrera`)}</h2><span class="dinero">${Qt(z.money)}</span></div>
    <div class="contenido capa"><p class="suave" style="margin-bottom:1rem">${Q(`Aprobá 2 de los 3 eventos de un país para desbloquear el siguiente. En las carreras tenés que llegar entre los 3 primeros; cuanto mejor el puesto, más dinero.`)}</p><div class="escalera"></div></div>`);e.appendChild(t);let n=t.querySelector(`.escalera`);rm.forEach((e,t)=>{let r=x(e),i=fm(e),a=z.career[e]??{},o=Zt(`div`,`tarjeta pais`+(i?``:` bloqueado`),`
      <div class="fila"><span class="bandera">${r.flag}</span><div><b>${t+1}. ${V(r.country)}</b><br><small translate="no">${V(r.name)}</small></div></div>
      ${im(e).map((t,n)=>`
        <button class="evento" data-ev="${e}:${n}" ${i?``:`disabled`}>
          <span>${V(Q(t.name))}<br><small>${Q(`Premio`)}: ${Qt(um(e,`B`))} – ${Qt(um(e,`S`))}</small></span>
          <span class="notita" style="color:${a[n]?Wm[a[n]]:`var(--suave)`}">${a[n]??(i?`·`:`🔒`)}</span>
        </button>`).join(``)}`);n.appendChild(o)}),t.addEventListener(`click`,e=>{let t=e.target;if(t.closest(`[data-back]`)){H(),Xt(`menu`);return}let n=t.closest(`[data-ev]`);if(!n)return;H();let[r,i]=n.dataset.ev.split(`:`),a=im(r)[Number(i)];Xt(`race`,{trackId:r,reversed:a.reversed,mode:a.mode,laps:a.laps,career:Number(i),back:`career`})})});var Dh=[[`autos`,`Autos`],[`pintura`,`Pintura`],[`piezas`,`Piezas`],[`vinilos`,`Vinilos`],[`motor`,`Motor`],[`mejoras`,`Mejoras`],[`tuning`,`Tuning`],[`setups`,`Setups`]],Oh=[`#f4f4f0`,`#111317`,`#c22a1c`,`#e8204a`,`#ff7a1a`,`#f2c230`,`#5dff8a`,`#2fa86b`,`#4dc3ff`,`#2b3a55`,`#3d5afe`,`#7b2fd6`,`#ff6bd6`,`#8a8f99`,`#c9ced6`,`#d9b26a`],kh=[[`power`,`Potencia`],[`weight`,`Liviandad`],[`grip`,`Agarre`],[`accel`,`Aceleración`],[`speed`,`Vel. máx`],[`drift`,`Drift`]];Yt(`garage`,()=>{let e=`autos`,t=z.current,n=Zt(`div`,`pantalla`,`
    <div class="barra-sup capa"><button class="volver" data-back>←</button><h2>${Q(`Garage`)}</h2><span class="dinero"></span></div>
    <div class="garage capa">
      <div class="garage-vista"><div class="auto-nombre"></div></div>
      <div class="garage-panel">
        <div class="pestanas">${Dh.map(([e,t])=>`<button data-tab="${e}">${Q(t)}</button>`).join(``)}</div>
        <div class="garage-cuerpo"><div class="barras"></div><div class="cuerpo-tab"></div></div>
      </div>
    </div>`);document.getElementById(`app`).appendChild(n);let r=n.querySelector(`.garage-vista`),i=n.querySelector(`.cuerpo-tab`),a=n.querySelector(`.barras`),o=new Qp(r,{autoRotate:!0}),s=null,c=()=>z.cars[t]??null,l=()=>c()??Se(t),u=0,d=(e=!1)=>{clearTimeout(u),e?o.setCar(l()):u=window.setTimeout(()=>o.setCar(l()),60)},f=()=>{let e=Te(l());n.querySelector(`.dinero`).textContent=Qt(z.money),n.querySelector(`.auto-nombre`).innerHTML=`<h2 translate="no">${V(y(t).name)}</h2>
      <span class="clase clase-${e.cls}">${e.cls}</span><b>${e.pi}</b> <small>PI</small> · <small>${Math.round(e.hp)} hp · ${Math.round(e.torque)} Nm · ${Math.round(e.mass)} kg · ${Math.round(e.weightFront*100)}/${Math.round(100-e.weightFront*100)} · ${Math.round(e.topSpeed)} km/h</small>`;let r=s??e;a.innerHTML=kh.map(([t,n])=>{let i=e.bars[t],a=r.bars[t];return`<div class="barra"><span>${Q(n)}</span><span class="pista-barra"><i class="antes" style="width:${a*10}%"></i><i class="${i<a-.01?`peor`:``}" style="width:${i*10}%"></i></span><b>${i.toFixed(1)}</b></div>`}).join(``)},p=(e,t=!1)=>{let n=c();n&&(je(()=>e(n)),f(),t&&d())},g=()=>{n.querySelectorAll(`[data-tab]`).forEach(t=>t.classList.toggle(`activo`,t.dataset.tab===e));let t=c();if(!t&&e!==`autos`)return e=`autos`,g();switch(i.innerHTML=``,o.setAutoRotate(e===`autos`),e){case`autos`:return _();case`pintura`:return w(t);case`piezas`:return A(t);case`vinilos`:return j(t);case`motor`:return N(t);case`mejoras`:return P(t);case`tuning`:return ee(t);case`setups`:return te(t)}};function _(){i.innerHTML=`<h4>${Q(`Tus autos y la concesionaria`)}</h4><div class="lista-autos">${m.map(e=>{let n=!!z.cars[e.id],r=Te(z.cars[e.id]??Se(e.id));return`<button class="auto-item ${e.id===t?`activo`:``}" data-car="${e.id}">
        <b translate="no">${V(e.name)} <span class="clase clase-${r.cls}">${r.cls}</span></b>
        <span class="precio">${z.current===e.id?`✔ `+Q(`En uso`):n?Q(`Tuyo`):e.price?Qt(e.price):Q(`Gratis`)}</span>
        <small>${V(Q(e.desc))}</small></button>`}).join(``)}</div>
    <div class="fila" style="margin-top:1rem">${c()?z.current===t?``:`<button class="btn btn-pri" data-use>${Q(`Usar este auto`)}</button>`:`<button class="btn btn-pri" data-buy>${Q(`Comprar`)} ${Qt(y(t).price)}</button>`}</div>`,i.querySelectorAll(`[data-car]`).forEach(e=>e.addEventListener(`click`,()=>{H(),t=e.dataset.car,s=null,d(!0),f(),g()})),i.querySelector(`[data-use]`)?.addEventListener(`click`,()=>{je(e=>{e.current=t}),$e(`money`),$t(Q(`Auto elegido`),`ok`),g()}),i.querySelector(`[data-buy]`)?.addEventListener(`click`,()=>{let e=y(t);z.money<e.price?$t(Q(`No te alcanza el dinero`),`bad`):nn(`<h2>${Q(`¿Comprar`)} <span translate="no">${V(e.name)}</span>?</h2><p>${Qt(e.price)}</p>`,[{text:Q(`Cancelar`),cls:`btn-sec`},{text:Q(`Comprar`),cls:`btn-pri`,action:()=>{je(t=>{t.money-=e.price,t.cars[e.id]=Se(e.id),t.current=e.id}),$e(`money`),$t(Q(`¡Auto comprado!`),`ok`),f(),g()}}])})}function x(e,t,n){let r=Zt(`div`,`rueda-color`,`<canvas width="280" height="280"></canvas><input class="brillo" type="range" min="0" max="1" step="0.01"><div><b class="hex" translate="no"></b><div class="muestras">${Oh.map(e=>`<button style="background:${e}" data-sw="${e}"></button>`).join(``)}</div></div>`);e.appendChild(r);let i=r.querySelector(`canvas`),a=r.querySelector(`.brillo`),[o,s,c]=Mh(t);a.value=String(c);let l=()=>{let e=i.getContext(`2d`),t=e.createImageData(280,280);for(let e=0;e<280;e++)for(let n=0;n<280;n++){let r=n-140,i=e-140,a=Math.hypot(r,i)/140,o=(e*280+n)*4;if(a>1){t.data[o+3]=0;continue}let[s,l,u]=Ah((Math.atan2(i,r)/(Math.PI*2)+1)%1,a,c);t.data[o]=s,t.data[o+1]=l,t.data[o+2]=u,t.data[o+3]=255}e.putImageData(t,0,0);let n=o*Math.PI*2;e.strokeStyle=c>.5?`#000`:`#fff`,e.lineWidth=3,e.beginPath(),e.arc(140+Math.cos(n)*s*140,140+Math.sin(n)*s*140,9,0,Math.PI*2),e.stroke(),r.querySelector(`.hex`).textContent=jh(Ah(o,s,c))},u=()=>{l(),n(jh(Ah(o,s,c)))},d=!1,f=e=>{let t=i.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*280-140,r=(e.clientY-t.top)/t.height*280-140;o=(Math.atan2(r,n)/(Math.PI*2)+1)%1,s=Math.min(1,Math.hypot(n,r)/140),u()};i.addEventListener(`pointerdown`,e=>{d=!0,i.setPointerCapture(e.pointerId),f(e)}),i.addEventListener(`pointermove`,e=>{d&&f(e)}),i.addEventListener(`pointerup`,()=>{d=!1}),a.addEventListener(`input`,()=>{c=Number(a.value),u()}),r.querySelectorAll(`[data-sw]`).forEach(e=>e.addEventListener(`click`,()=>{[o,s,c]=Mh(e.dataset.sw),a.value=String(c),u()})),l()}function w(e){o.look(.7,.22,8.5),i.innerHTML=`<h4>${Q(`Color primario`)}</h4><div class="c1"></div><h4>${Q(`Color secundario`)}</h4><div class="c2"></div>
      <h4>${Q(`Acabado`)}</h4><div class="opciones-grid">${Object.entries(v.finishes).map(([t,n])=>`<button data-fin="${t}" class="${e.visual.finish===t?`activo`:``}">${Q(n)}</button>`).join(``)}</div>`,x(i.querySelector(`.c1`),e.visual.color1,e=>p(t=>{t.visual.color1=e},!0)),x(i.querySelector(`.c2`),e.visual.color2,e=>p(t=>{t.visual.color2=e},!0)),i.querySelectorAll(`[data-fin]`).forEach(e=>e.addEventListener(`click`,()=>{H(),p(t=>{t.visual.finish=e.dataset.fin},!0),g()}))}let T=(e,t,n)=>`<div class="opciones-grid">${t.map((t,r)=>`<button data-part="${String(e)}" data-i="${r}" class="${n===r?`activo`:``}">${Q(t)}</button>`).join(``)}</div>`,D=(e,t,n,r,i,a,o=e=>e.toFixed(1))=>`<div class="slider"><span>${Q(e)}</span><input type="range" data-sl="${t}" min="${n}" max="${r}" step="${i}" value="${a}"><b>${o(a)}</b></div>`,O={frontBumper:[.4,.15,7.5],hood:[.3,.6,7],headlight:[.3,.15,7],rearBumper:[2.8,.2,7.5],spoiler:[2.6,.45,8],skirts:[Math.PI/2,.12,8],rideHeight:[Math.PI/2,.05,8.5],underglow:[Math.PI/2,.04,8],wheel:[1.3,.1,6],wheelSize:[1.3,.1,6],camber:[.15,.08,6.5],tint:[.9,.25,7],side:[Math.PI/2,.15,8],roof:[.6,1,8],hoodDecal:[.3,.8,7.5]},k=e=>{let t=O[e];t&&o.look(...t)};function A(e){let t=e.visual;i.innerHTML=`
      <h4>${Q(`Paragolpes delantero`)}</h4>${T(`frontBumper`,v.frontBumper,t.frontBumper)}
      <h4>${Q(`Paragolpes trasero`)}</h4>${T(`rearBumper`,v.rearBumper,t.rearBumper)}
      <h4>${Q(`Faldones`)}</h4>${T(`skirts`,v.skirts,t.skirts)}
      <h4>${Q(`Alerón`)}</h4>${T(`spoiler`,v.spoiler,t.spoiler)}
      <h4>${Q(`Capó`)}</h4>${T(`hood`,v.hood,t.hood)}
      <h4>${Q(`Llantas`)}</h4>${T(`wheel`,v.wheels,t.wheel)}
      <h4>${Q(`Color de llantas`)}</h4><div class="muestras">${Oh.map(e=>`<button style="background:${e}" data-wc="${e}"></button>`).join(``)}</div>
      <h4>${Q(`Ajustes visuales`)}</h4>
      ${D(`Tamaño de llanta`,`wheelSize`,15,20,1,t.wheelSize,e=>e+`"`)}
      ${D(`Altura`,`rideHeight`,-1,1,.05,t.rideHeight,e=>(e>0?`+`:``)+e.toFixed(2))}
      ${D(`Camber visual`,`camber`,0,10,.5,t.camber,e=>e.toFixed(1)+`°`)}
      ${D(`Polarizado`,`tint`,0,1,.05,t.tint,e=>Math.round(e*100)+`%`)}
      <h4>${Q(`Color de faros`)}</h4><div class="muestras">${[`#fff6e0`,`#ffffff`,`#cfe6ff`,`#ffe07a`,`#8ad8ff`,`#ff9ad8`].map(e=>`<button style="background:${e}" data-hl="${e}"></button>`).join(``)}</div>
      <h4>${Q(`Neón debajo del auto`)}</h4><div class="muestras"><button data-ug="" title="${Q(`Apagado`)}" style="background:#222">✕</button>${[`#ff3b6b`,`#4dc3ff`,`#5dff8a`,`#ffb84d`,`#a86bff`,`#ffffff`].map(e=>`<button style="background:${e}" data-ug="${e}"></button>`).join(``)}</div>`,i.querySelectorAll(`[data-part]`).forEach(e=>e.addEventListener(`click`,()=>{H();let t=e.dataset.part;p(n=>{n.visual[t]=Number(e.dataset.i)},!0),k(t),g()})),i.querySelectorAll(`[data-part], [data-sl], [data-wc], [data-hl], [data-ug]`).forEach(e=>{let t=e.dataset.part??e.dataset.sl??(e.dataset.wc===void 0?e.dataset.hl===void 0?`underglow`:`headlight`:`wheel`);e.addEventListener(`focus`,()=>k(t)),e.addEventListener(`pointerdown`,()=>k(t))}),i.querySelectorAll(`[data-sl]`).forEach(e=>e.addEventListener(`input`,()=>{let t=e.dataset.sl,n=Number(e.value);e.nextElementSibling.textContent=t===`wheelSize`?n+`"`:t===`tint`?Math.round(n*100)+`%`:t===`camber`?n.toFixed(1)+`°`:(n>0?`+`:``)+n.toFixed(2),p(e=>{e.visual[t]=n},!0)})),i.querySelectorAll(`[data-wc]`).forEach(e=>e.addEventListener(`click`,()=>{H(),p(t=>{t.visual.wheelColor=e.dataset.wc},!0)})),i.querySelectorAll(`[data-hl]`).forEach(e=>e.addEventListener(`click`,()=>{H(),p(t=>{t.visual.headlight=e.dataset.hl},!0)})),i.querySelectorAll(`[data-ug]`).forEach(e=>e.addEventListener(`click`,()=>{H(),p(t=>{t.visual.underglow=e.dataset.ug},!0)}))}function j(e){o.look(Math.PI/2,.15,8);let t=e.visual.decals;i.innerHTML=`<p class="suave" style="font-size:.85rem">${Q(`Hasta 8 vinilos. Elegí la forma, el lugar, la posición, el tamaño y la rotación.`)}</p>
      ${t.map((e,t)=>`
        <div class="vinilo">
          <div class="fila">
            <select data-d="${t}" data-k="shape">${v.decals.map(t=>`<option value="${t}" ${t===e.shape?`selected`:``}>${Q(t)}</option>`).join(``)}</select>
            <select data-d="${t}" data-k="zone">${[[`side`,`Costados`],[`hood`,`Capó`],[`roof`,`Techo`]].map(([t,n])=>`<option value="${t}" ${t===e.zone?`selected`:``}>${Q(n)}</option>`).join(``)}</select>
            <input type="color" data-d="${t}" data-k="color" value="${e.color}">
            ${e.shape===`Número`||e.shape===`Texto`?`<input type="text" maxlength="10" data-d="${t}" data-k="text" value="${V(e.text??``)}" style="width:6rem" placeholder="${Q(`Texto`)}">`:``}
          </div>
          <button class="btn chico btn-sec" data-del="${t}">✕</button>
          <div style="grid-column:1/-1">
            ${D(`Posición horizontal`,`${t}:x`,0,1,.01,e.x,e=>Math.round(e*100)+`%`)}
            ${D(`Posición vertical`,`${t}:y`,0,1,.01,e.y,e=>Math.round(e*100)+`%`)}
            ${D(`Escala`,`${t}:scale`,0,1,.01,e.scale,e=>Math.round(e*100)+`%`)}
            ${D(`Rotación`,`${t}:rot`,-180,180,1,e.rot,e=>Math.round(e)+`°`)}
          </div>
        </div>`).join(``)}
      <button class="btn btn-sec" data-add ${t.length>=8?`disabled`:``}>+ ${Q(`Agregar vinilo`)}</button>`,i.querySelector(`[data-add]`)?.addEventListener(`click`,()=>{H(),p(e=>{e.visual.decals.push({shape:`Franja`,color:`#ffffff`,x:.5,y:.5,scale:.4,rot:0,zone:`side`})},!0),g()}),i.querySelectorAll(`[data-del]`).forEach(e=>e.addEventListener(`click`,()=>{H(),p(t=>{t.visual.decals.splice(Number(e.dataset.del),1)},!0),g()})),i.querySelectorAll(`[data-d]`).forEach(e=>{let t=e.tagName===`SELECT`?`change`:`input`;e.addEventListener(t,()=>{let t=Number(e.dataset.d),r=e.dataset.k;p(n=>{n.visual.decals[t][r]=e.value},!0),r===`shape`&&g(),r===`zone`&&n(e.value)})});let n=e=>k(e===`hood`?`hoodDecal`:e);i.querySelectorAll(`.vinilo`).forEach((e,t)=>{let r=()=>n(c()?.visual.decals[t]?.zone??`side`);e.addEventListener(`pointerdown`,r),e.addEventListener(`focusin`,r)}),i.querySelectorAll(`[data-sl]`).forEach(e=>e.addEventListener(`input`,()=>{let[t,n]=e.dataset.sl.split(`:`),r=Number(e.value);e.nextElementSibling.textContent=n===`rot`?Math.round(r)+`°`:Math.round(r*100)+`%`,p(e=>{e.visual.decals[Number(t)][n]=r},!0)}))}function M(e){let t=Zt(`canvas`);t.width=360,t.height=120,t.style.width=`100%`;let n=t.getContext(`2d`),r=b(e),i=we({...c(),engine:e}),a=r.redline+(r.electric?0:400),o=0,s=0,l=[];for(let e=Math.max(500,r.idle);e<=a;e+=100){let t=fe(i.engine,e)*(1+i.engine.turboBoost),n=t*e/9549;l.push([e,t,n]),o=Math.max(o,t),s=Math.max(s,n)}n.fillStyle=`rgba(0,0,0,.25)`,n.fillRect(0,0,360,120);let u=(e,t,r)=>{n.strokeStyle=t,n.lineWidth=2.5,n.beginPath(),l.forEach(([t,...i],o)=>{let s=t/a*350+5,c=112-i[e-1]/r*100;o?n.lineTo(s,c):n.moveTo(s,c)}),n.stroke()};return u(1,`#4dc3ff`,o*1.05),u(2,`#ff3b6b`,s*1.05),n.fillStyle=`#4dc3ff`,n.font=`600 11px system-ui`,n.fillText(`${Q(`Torque`)} ${Math.round(o)} Nm`,8,14),n.fillStyle=`#ff3b6b`,n.fillText(`${Q(`Potencia`)} ${Math.round(s*1.341)} hp`,8,28),n.fillStyle=`rgba(255,255,255,.5)`,n.fillText(`${Math.round(a/1e3)}k rpm`,318,112),t}function N(e){o.look(.3,.45,7),i.innerHTML=`<p class="suave" style="font-size:.85rem">${Q(`Cualquier motor entra en cualquier auto. Cambia el peso, la curva de potencia, el sonido y cómo rinde en cada superficie.`)}</p>`;for(let t of h){let n=e.engine===t.id,r=Zt(`div`,`tarjeta`,`
        <div class="fila" style="justify-content:space-between"><b>${V(Q(t.name))}</b><span class="precio">${n?`✔ `+Q(`Instalado`):Qt(t.price)}</span></div>
        <small>${V(Q(t.desc))}</small>
        <div class="grafico" style="margin:.5rem 0"></div>
        <div class="chips">${Object.entries(t.surface).map(([e,t])=>`<span class="chip" style="color:${t>1.02?`var(--verde)`:t<.98?`var(--rojo)`:`inherit`}">${Q(C[e])} ${t>1?`+`:``}${Math.round((t-1)*100)}%</span>`).join(``)}<span class="chip">${t.mass} kg</span></div>
        ${n?``:`<button class="btn chico btn-pri" data-eng="${t.id}" style="margin-top:.6rem">${Q(`Instalar`)} ${Qt(t.price)}</button>`}`);r.querySelector(`.grafico`).appendChild(M(t.id)),i.appendChild(r)}i.querySelectorAll(`[data-eng]`).forEach(t=>{let n=t.dataset.eng;t.addEventListener(`mouseenter`,()=>{s=Te(e);let t=e.engine;e.engine=n,f(),e.engine=t}),t.addEventListener(`mouseleave`,()=>{f(),s=null}),t.addEventListener(`click`,()=>{let t=b(n).price;z.money<t?$t(Q(`No te alcanza el dinero`),`bad`):(s=Te(e),je(e=>{e.money-=t}),p(e=>{e.engine=n,b(n).electric&&(e.tuning.finalDrive=y(e.carId).finalDrive)}),$e(`money`),$t(Q(`Motor instalado`),`ok`),g())})})}function P(e){i.innerHTML=`<h4>${Q(`Mejoras`)}</h4><div class="mejoras">${E.map(t=>{let n=e.upgrades[t],r=v.upgrades[t];return`<div class="mejora"><b>${Q(r.name)}</b><span class="niveles">${[1,2,3,4].map(e=>`<i class="${e<=n?`on`:``}"></i>`).join(``)}</span>
        <small>${Q(r.desc)}</small>${n<4?`<button class="btn chico btn-sec" data-up="${t}">${Q(`Nivel`)} ${n+1}: ${Qt(S(t,n+1))}</button>`:`<small>${Q(`Al máximo`)}</small>`}</div>`}).join(``)}</div>
    <h4>${Q(`Neumáticos`)}</h4><div class="mejoras">${Object.keys(v.tires).map(t=>{let n=v.tires[t];return`<div class="mejora"><b>${Q(n.name)}</b>${e.tires===t?`<small>✔ ${Q(`Puestos`)}</small>`:`<button class="btn chico btn-sec" data-tire="${t}">${n.price?Qt(n.price):Q(`Gratis`)}</button>`}<small style="grid-column:1/-1">${Q(n.desc)}</small></div>`}).join(``)}</div>`,i.querySelectorAll(`[data-up]`).forEach(t=>{let n=t.dataset.up;t.addEventListener(`mouseenter`,()=>{s=Te(e),e.upgrades[n]++,f(),e.upgrades[n]--}),t.addEventListener(`mouseleave`,()=>{s=null,f()}),t.addEventListener(`click`,()=>{let t=S(n,e.upgrades[n]+1);z.money<t?$t(Q(`No te alcanza el dinero`),`bad`):(s=Te(e),je(e=>{e.money-=t}),p(e=>{e.upgrades[n]++}),$e(`money`),g())})}),i.querySelectorAll(`[data-tire]`).forEach(t=>t.addEventListener(`click`,()=>{let n=t.dataset.tire,r=v.tires[n].price;z.money<r?$t(Q(`No te alcanza el dinero`),`bad`):(s=Te(e),je(e=>{e.money-=r}),p(e=>{e.tires=n}),$e(`money`),g())}))}function ee(e){s||=Te(e);let t=e.tuning,n=Ce,r=(e,r,i)=>`<div class="slider"><span>${Q(e)}</span><input type="range" data-tu="${r}" min="${n[r][0]}" max="${n[r][1]}" step="${n[r][2]}" value="${t[r]}"><b>${i(t[r])}</b></div>`,a=e=>e.toFixed(1)+` psi`,o=e=>e.toFixed(1)+`°`,c=e=>e.toFixed(1),l=e=>Math.round(e*100)+`%`,u={pressureF:a,pressureR:a,camberF:o,camberR:o,toeF:e=>e.toFixed(2)+`°`,toeR:e=>e.toFixed(2)+`°`,springF:c,springR:c,damperF:c,damperR:c,arbF:c,arbR:c,finalDrive:e=>e.toFixed(2),gearSpread:e=>(e<1?Q(`corta`)+` `:e>1?Q(`larga`)+` `:``)+e.toFixed(2),diffLock:l,steerAngle:e=>Math.round(e)+`°`,brakeBias:e=>Math.round(e*100)+`% `+Q(`adel.`)};i.innerHTML=`
      <h4>${Q(`Neumáticos`)}</h4>${r(`Presión delantera`,`pressureF`,a)}${r(`Presión trasera`,`pressureR`,a)}
      <h4>${Q(`Alineación`)}</h4>${r(`Camber delantero`,`camberF`,o)}${r(`Camber trasero`,`camberR`,o)}${r(`Convergencia del.`,`toeF`,u.toeF)}${r(`Convergencia tras.`,`toeR`,u.toeR)}
      <h4>${Q(`Suspensión`)}</h4>${r(`Muelles delanteros`,`springF`,c)}${r(`Muelles traseros`,`springR`,c)}${r(`Amortiguadores del.`,`damperF`,c)}${r(`Amortiguadores tras.`,`damperR`,c)}${r(`Barra estabiliz. del.`,`arbF`,c)}${r(`Barra estabiliz. tras.`,`arbR`,c)}
      <h4>${Q(`Caja y diferencial`)}</h4>${r(`Relación final`,`finalDrive`,u.finalDrive)}${r(`Escalonamiento`,`gearSpread`,u.gearSpread)}
      <div class="segmento" style="margin:.4rem 0">${[`open`,`lsd`,`locked`].map(e=>`<button data-diff="${e}" class="${t.diffType===e?`activo`:``}">${Q({open:`Abierto`,lsd:`Autoblocante`,locked:`Bloqueado`}[e])}</button>`).join(``)}</div>
      ${r(`Bloqueo del diferencial`,`diffLock`,l)}
      <h4>${Q(`Dirección y frenos`)}</h4>${r(`Ángulo de dirección`,`steerAngle`,u.steerAngle)}${r(`Reparto de frenada`,`brakeBias`,u.brakeBias)}
      <div class="fila" style="margin-top:1rem"><button class="btn chico btn-sec" data-reset>${Q(`Valores de fábrica`)}</button></div>`,i.querySelectorAll(`[data-tu]`).forEach(e=>e.addEventListener(`input`,()=>{let t=e.dataset.tu,n=Number(e.value);e.nextElementSibling.textContent=u[t](n),p(e=>{e.tuning[t]=n})})),i.querySelectorAll(`[data-diff]`).forEach(e=>e.addEventListener(`click`,()=>{H(),p(t=>{t.tuning.diffType=e.dataset.diff}),g()})),i.querySelector(`[data-reset]`)?.addEventListener(`click`,()=>{H(),p(e=>{e.tuning=be(y(e.carId))}),g()})}function te(e){i.innerHTML=`<p class="suave" style="font-size:.85rem">${Q(`Guardá distintos ajustes de tuning para este auto (por ejemplo, uno para asfalto y otro para tierra).`)}</p>
      ${e.setups.map((e,t)=>`<div class="vinilo"><b translate="no">${V(e.name)}</b><span class="fila"><button class="btn chico btn-pri" data-load="${t}">${Q(`Cargar`)}</button><button class="btn chico btn-sec" data-del="${t}">✕</button></span></div>`).join(``)||`<p class="suave">${Q(`Todavía no guardaste ningún setup.`)}</p>`}
      <div class="fila" style="margin-top:.8rem"><input type="text" maxlength="24" class="nombre-setup" placeholder="${Q(`Nombre del setup`)}"><button class="btn chico btn-sec" data-save ${e.setups.length>=6?`disabled`:``}>${Q(`Guardar el actual`)}</button></div>`,i.querySelector(`[data-save]`)?.addEventListener(`click`,()=>{let t=i.querySelector(`.nombre-setup`).value.trim()||`Setup ${e.setups.length+1}`;H(),p(e=>{e.setups.push({name:t,tuning:{...e.tuning}})}),$t(Q(`Setup guardado`),`ok`),g()}),i.querySelectorAll(`[data-load]`).forEach(t=>t.addEventListener(`click`,()=>{s=Te(e),H(),p(e=>{e.tuning={...e.setups[Number(t.dataset.load)].tuning}}),$t(Q(`Setup cargado`),`ok`)})),i.querySelectorAll(`[data-del]`).forEach(e=>e.addEventListener(`click`,()=>{H(),p(t=>{t.setups.splice(Number(e.dataset.del),1)}),g()}))}return n.addEventListener(`click`,t=>{let n=t.target;if(n.closest(`[data-back]`)){H(),Xt(`menu`);return}let r=n.closest(`[data-tab]`);r&&(H(),e=r.dataset.tab,s=null,g(),f())}),d(!0),f(),g(),()=>{clearTimeout(u),o.dispose()}});function Ah(e,t,n){let r=Math.floor(e*6),i=e*6-r,a=n*(1-t),o=n*(1-i*t),s=n*(1-(1-i)*t),[c,l,u]=[[n,s,a],[o,n,a],[a,n,s],[a,o,n],[s,a,n],[n,a,o]][r%6];return[Math.round(c*255),Math.round(l*255),Math.round(u*255)]}var jh=([e,t,n])=>`#`+[e,t,n].map(e=>e.toString(16).padStart(2,`0`)).join(``);function Mh(e){let t=parseInt(e.slice(1),16),n=(t>>16&255)/255,r=(t>>8&255)/255,i=(t&255)/255,a=Math.max(n,r,i),o=a-Math.min(n,r,i),s=0;return o&&(s=a===n?(r-i)/o%6:a===r?(i-n)/o+2:(n-r)/o+4),[(s/6+1)%1,a?o/a:0,a]}Yt(`controls`,e=>{let t=xt(),n=null,r=Zt(`div`,`pantalla`,`
    <div class="barra-sup capa"><button class="volver" data-back>←</button><h2>${Q(`Controles`)}</h2><span class="dispositivo"></span></div>
    <div class="contenido capa"><div class="dos-col">
      <div class="tarjeta">
        <div class="segmento" style="margin-bottom:.8rem"><button data-dev="keyboard">⌨ ${Q(`Teclado`)}</button><button data-dev="gamepad">🎮 ${Q(`Mando`)}</button></div>
        <p class="suave" style="font-size:.85rem;margin-bottom:.6rem">${Q(`Hacé clic en una casilla y presioná la tecla o el botón nuevo. Supr la deja vacía, Esc cancela.`)}</p>
        <div class="teclas"></div>
        <div class="fila" style="margin-top:1rem"><button class="btn chico btn-sec" data-reset>${Q(`Restaurar este perfil`)}</button><button class="btn chico btn-sec" data-reset-all>${Q(`Restaurar todo`)}</button></div>
      </div>
      <div class="tarjeta ajustes"></div>
    </div></div>`);e.appendChild(r);let i=r.querySelector(`.teclas`),a=r.querySelector(`.ajustes`),o=()=>{r.querySelector(`.dispositivo`).textContent=xt()===`gamepad`?`🎮 `+Q(`Usando mando`):`⌨ `+Q(`Usando teclado`)},s=()=>{r.querySelectorAll(`[data-dev]`).forEach(e=>e.classList.toggle(`activo`,e.dataset.dev===t));let e=t===`keyboard`?ut.keyboard:ut.gamepad;i.innerHTML=at.map(r=>`<div class="tecla-fila"><span>${Q(ot[r])}</span>${[0,1].map(i=>{let a=e[r][i]??``,o=n&&n.a===r&&n.slot===i;return`<button class="asignar ${a?``:`vacia`} ${o?`esperando`:``}" data-a="${r}" data-slot="${i}" translate="no">${o?Q(`Presioná una tecla…`):V(ht(a,t))}</button>`}).join(``)}</div>`).join(``);let c=(e,t,n,r,i,a,o=``)=>`<div class="slider"><span>${Q(e)}${o?`<small>${Q(o)}</small>`:``}</span><input type="range" data-adj="${t}" min="${n}" max="${r}" step="${i}" value="${ut[t]}"><b>${a(ut[t])}</b></div>`;a.innerHTML=`<h3>${Q(`Sensibilidad`)}</h3>
      ${c(`Zona muerta del stick`,`deadzone`,0,.4,.01,e=>Math.round(e*100)+`%`)}
      ${c(`Curva del stick`,`curve`,1,3,.1,e=>e.toFixed(1),`Más alto = más fino en el centro`)}
      ${c(`Sensibilidad de gatillos`,`triggerSens`,.5,2,.05,e=>e.toFixed(2))}
      ${c(`Giro con teclado`,`keySteerSpeed`,1,10,.5,e=>e.toFixed(1),`Qué tan rápido gira el volante al apretar`)}
      ${c(`Vibración`,`vibration`,0,1,.05,e=>Math.round(e*100)+`%`)}
      <div class="opcion"><span>${Q(`Dirección`)}<small>${Q(`Progresiva: gira menos a alta velocidad.`)}</small></span>
        <div class="segmento"><button data-steer="linear" class="${ut.steerMode===`linear`?`activo`:``}">${Q(`Lineal`)}</button><button data-steer="progressive" class="${ut.steerMode===`progressive`?`activo`:``}">${Q(`Progresiva`)}</button></div></div>
      <button class="btn chico btn-sec" data-test-rumble style="margin-top:.6rem">${Q(`Probar vibración`)}</button>`,a.querySelectorAll(`[data-adj]`).forEach(e=>e.addEventListener(`input`,()=>{let t=e.dataset.adj;dt({...ut,[t]:Number(e.value)}),s()})),a.querySelectorAll(`[data-steer]`).forEach(e=>e.addEventListener(`click`,()=>{H(),dt({...ut,steerMode:e.dataset.steer}),s()})),a.querySelector(`[data-test-rumble]`)?.addEventListener(`click`,()=>{Ut(.8,.5,400)}),o()},c=async(e,r)=>{n={a:e,slot:r},s();let i=await Et(t);if(n=null,i===null){s();return}let a=structuredClone(ut),o=t===`keyboard`?a.keyboard:a.gamepad,c=Wt(t,i,e),l=t=>{if(c&&t){let t=o[e][r]??``;o[c]=o[c].map(e=>e===i?t:e)}let n=[...o[e]];for(;n.length<2;)n.push(``);n[r]=i,o[e]=n,dt(a),s()};c?nn(`<h2>${Q(`Esa tecla ya está en uso`)}</h2><p><b translate="no">${V(ht(i,t))}</b> ${Q(`ya se usa para`)} <b>${Q(ot[c])}</b>.</p>`,[{text:Q(`Cancelar`),cls:`btn-sec`,action:()=>{s()}},{text:Q(`Usarla igual`),cls:`btn-sec`,action:()=>l(!1)},{text:Q(`Intercambiar`),cls:`btn-pri`,action:()=>l(!0)}]):l(!1)};r.addEventListener(`click`,e=>{let r=e.target;if(r.closest(`[data-back]`)){if(n){Dt();return}H(),Xt(`menu`);return}let i=r.closest(`[data-dev]`);if(i){H(),t=i.dataset.dev,s();return}let a=r.closest(`[data-a]`);a&&!n?(H(),c(a.dataset.a,Number(a.dataset.slot))):r.closest(`[data-reset]`)?(H(),ft(t),$t(Q(`Controles restaurados`),`ok`),s()):r.closest(`[data-reset-all]`)&&(H(),ft(`all`),$t(Q(`Controles restaurados`),`ok`),s())});let l=St(()=>o());return s(),()=>{l(),Dt()}}),Yt(`options`,e=>{let t=Zt(`div`,`pantalla`,`
    <div class="barra-sup capa"><button class="volver" data-back>←</button><h2>${Q(`Opciones`)}</h2></div>
    <div class="contenido capa"><div class="dos-col">
      <div>
        <div class="tarjeta"><h3>${Q(`Gráficos`)}</h3>
          <div class="opcion"><span>${Q(`Calidad`)}<small>${Q(`Densidad de objetos, sombras y antialias (algunos cambios se aplican al reiniciar la página).`)}</small></span>
            <select data-k="quality"><option value="low">${Q(`Baja`)}</option><option value="medium">${Q(`Media`)}</option><option value="high">${Q(`Alta`)}</option></select></div>
          <div class="opcion"><span>${Q(`Resolución`)}</span><span><input type="range" min="0.5" max="1" step="0.05" data-k="resScale"> <b class="v-res"></b></span></div>
          <div class="opcion"><span>${Q(`Sombras`)}</span><input type="checkbox" data-k="shadows"></div>
          <div class="opcion"><span>${Q(`FPS máximos`)}</span><select data-k="fpsMax"><option value="30">30</option><option value="60">60</option><option value="120">120</option><option value="144">144</option><option value="0">${Q(`Sin límite`)}</option></select></div>
        </div>
        <div class="tarjeta"><h3>${Q(`Audio`)}</h3>
          <div class="opcion"><span>${Q(`General`)}</span><input type="range" min="0" max="1" step="0.05" data-k="volMaster"></div>
          <div class="opcion"><span>${Q(`Música`)}</span><input type="range" min="0" max="1" step="0.05" data-k="volMusic"></div>
          <div class="opcion"><span>${Q(`Motor`)}</span><input type="range" min="0" max="1" step="0.05" data-k="volEngine"></div>
          <div class="opcion"><span>${Q(`Efectos`)}</span><input type="range" min="0" max="1" step="0.05" data-k="volSfx"></div>
        </div>
      </div>
      <div>
        <div class="tarjeta"><h3>${Q(`Conducción`)}</h3>
          <div class="opcion"><span>${Q(`Manejo arcade`)}<small>${Q(`Más agarre y el auto va hacia donde apuntás. Para doblar cerrado, mantené derrapar mientras girás: cuanto más largo el derrape, más turbo al soltar. Apagado = simulación.`)}</small></span><input type="checkbox" data-k="arcade"></div>
          <div class="opcion"><span>${Q(`Caja automática`)}<small>${Q(`Con caja manual se usan las teclas de cambios y el embrague (clutch kick).`)}</small></span><input type="checkbox" data-k="autoGear"></div>
          <div class="opcion"><span>${Q(`Contravolante asistido`)}<small>${Q(`Las ruedas delanteras apuntan solas hacia donde desliza el auto. Ideal para jugar con teclado.`)}</small></span><span><input type="range" min="0" max="1" step="0.05" data-k="countersteer"> <b class="v-cs"></b></span></div>
          <div class="opcion"><span>${Q(`Minimapa`)}</span><input type="checkbox" data-k="showMinimap"></div>
          <div class="opcion"><span>${Q(`Fantasma de tu mejor vuelta`)}</span><input type="checkbox" data-k="showGhost"></div>
        </div>
        <div class="tarjeta"><h3>${Q(`Jugador`)}</h3>
          <div class="opcion"><span>${Q(`Nombre`)}</span><input type="text" maxlength="16" class="nombre" value="${V(z.name)}" translate="no"></div>
          <div class="opcion"><span>🌐 ${Q(`Idioma`)}</span><select class="idioma" translate="no">${Object.keys(eh).map(e=>`<option value="${e}" ${e===rh?`selected`:``}>${eh[e]}</option>`).join(``)}</select></div>
          <div class="opcion"><span>${Q(`Borrar la partida`)}<small>${Q(`Dinero, autos, carrera y récords vuelven a cero.`)}</small></span><button class="btn chico btn-sec" data-wipe>${Q(`Borrar`)}</button></div>
        </div>
      </div>
    </div></div>`);e.appendChild(t);let n=t.querySelector(`.v-res`),r=t.querySelector(`.v-cs`),i=()=>{n.textContent=Math.round(B.resScale*100)+`%`,r.textContent=Math.round(B.countersteer*100)+`%`};t.querySelectorAll(`[data-k]`).forEach(e=>{let t=e.dataset.k,n=B[t];e instanceof HTMLInputElement&&e.type===`checkbox`?e.checked=n:e.value=String(n),e.addEventListener(e.tagName===`SELECT`?`change`:`input`,()=>{let n=e instanceof HTMLInputElement&&e.type===`checkbox`?e.checked:e.value;t!==`quality`&&typeof n==`string`&&(n=Number(n)),Le({[t]:n}),Jp(),Ke(),i()})}),i();let a=t.querySelector(`.nombre`);a.addEventListener(`change`,()=>je(e=>{e.name=a.value.trim().slice(0,16)||e.name})),t.querySelector(`.idioma`).addEventListener(`change`,e=>ih(e.target.value)),t.querySelector(`[data-wipe]`).addEventListener(`click`,()=>{nn(`<h2>${Q(`¿Borrar la partida?`)}</h2><p>${Q(`Perdés el dinero, los autos, el progreso de la carrera y los récords. No se puede deshacer.`)}</p>`,[{text:Q(`Cancelar`),cls:`btn-sec`},{text:Q(`Borrar todo`),cls:`btn-pri`,action:()=>{Ne(),$t(Q(`Partida borrada`),`info`),Xt(`menu`)}}])}),t.querySelector(`[data-back]`).addEventListener(`click`,()=>{H(),Xt(`menu`)})});var Nh=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return Ph(e).buffer}};function Ph(e){let t=0;for(let n of e)t+=n.byteLength;let n=new Uint8Array(t),r=0;for(let t of e){let e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength);n.set(e,r),r+=t.byteLength}return n}function Fh(e){return new Lh(e).unpack()}function Ih(e){let t=new Rh,n=t.pack(e);return n instanceof Promise?n.then(()=>t.getBuffer()):t.getBuffer()}var Lh=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:case 213:case 214:case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),n=0,r=``,i,a;for(;n<e;)i=t[n],i<160?(a=i,n++):(i^192)<32?(a=(i&31)<<6|t[n+1]&63,n+=2):(i^224)<16?(a=(i&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(a=(i&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),r+=String.fromCodePoint(a);return this.index+=e,r}unpack_array(e){let t=Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){let t={};for(let n=0;n<e;n++){let e=this.unpack();t[e]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,r=e&8388607|8388608;return(t===0?1:-1)*r*2**(n-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,r=(e>>20&2047)-1023,i=(e&0xfffff|1048576)*2**(r-20)+t*2**(r-52);return(n===0?1:-1)*i}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw Error(`BinaryPackFailure: read index out of range`)}},Rh=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e==`string`)this.pack_string(e);else if(typeof e==`number`)Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e==`boolean`)e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e==`object`){if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let t=this.pack_array(e);if(t instanceof Promise)return t.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if(`BYTES_PER_ELEMENT`in e){let t=e;this.pack_bin(new Uint8Array(t.buffer,t.byteOffset,t.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else if(e instanceof Blob)return e.arrayBuffer().then(e=>{this.pack_bin(new Uint8Array(e)),this._bufferBuilder.flush()});else if(t==Object||t.toString().startsWith(`class`)){let t=this.pack_object(e);if(t instanceof Promise)return t.then(()=>this._bufferBuilder.flush())}else throw Error(`Type "${t.toString()}" not yet supported`)}}else throw Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=0xffffffff)this._bufferBuilder.append(219),this.pack_uint32(t);else throw Error(`Invalid length`);this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=0xffffffff)this._bufferBuilder.append(217),this.pack_uint32(n);else throw Error(`Invalid length`);this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=0xffffffff)this._bufferBuilder.append(221),this.pack_uint32(t);else throw Error(`Invalid length`);let n=r=>{if(r<t){let t=this.pack(e[r]);return t instanceof Promise?t.then(()=>n(r+1)):n(r+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=0xffffffff)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-0x80000000&&e<=0x7fffffff)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-0x8000000000000000&&e<=0x8000000000000000)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=0x10000000000000000)this._bufferBuilder.append(207),this.pack_uint64(e);else throw Error(`Invalid integer`)}pack_double(e){let t=0;e<0&&(t=1,e=-e);let n=Math.floor(Math.log(e)/Math.LN2),r=e/2**n-1,i=Math.floor(r*2**52),a=2**32,o=t<<31|n+1023<<20|i/a&0xfffff,s=i%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(s)}pack_object(e){let t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=0xffffffff)this._bufferBuilder.append(223),this.pack_uint32(n);else throw Error(`Invalid length`);let r=n=>{if(n<t.length){let i=t[n];if(e.hasOwnProperty(i)){this.pack(i);let t=this.pack(e[i]);if(t instanceof Promise)return t.then(()=>r(n+1))}return r(n+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e|0;this._bufferBuilder.append((t&0xff000000)>>>24),this._bufferBuilder.append((t&0xff0000)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/2**32,n=e%2**32;this._bufferBuilder.append((t&0xff000000)>>>24),this._bufferBuilder.append((t&0xff0000)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&0xff000000)>>>24),this._bufferBuilder.append((n&0xff0000)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&0xff0000)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/2**32),n=e%2**32;this._bufferBuilder.append((t&0xff000000)>>>24),this._bufferBuilder.append((t&0xff0000)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&0xff000000)>>>24),this._bufferBuilder.append((n&0xff0000)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new Nh,this._textEncoder=new TextEncoder}},zh=!0,Bh=!0;function Vh(e,t,n){let r=e.match(t);return r&&r.length>=n&&parseFloat(r[n],10)}function Hh(e,t,n){if(!e.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,`addEventListener`).writable){Gh(`Unable to polyfill events`);return}let r=e.RTCPeerConnection.prototype,i=r.addEventListener;r.addEventListener=function(e,r){if(e!==t)return i.apply(this,arguments);let a=e=>{let t=n(e);t&&(r.handleEvent?r.handleEvent(t):r(t))};return this._eventMap=this._eventMap||{},this._eventMap[t]||(this._eventMap[t]=new Map),this._eventMap[t].set(r,a),i.apply(this,[e,a])};let a=r.removeEventListener;r.removeEventListener=function(e,n){if(e!==t||!this._eventMap||!this._eventMap[t]||!this._eventMap[t].has(n))return a.apply(this,arguments);let r=this._eventMap[t].get(n);return this._eventMap[t].delete(n),this._eventMap[t].size===0&&delete this._eventMap[t],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[e,r])},Object.defineProperty(r,`on`+t,{get(){return this[`_on`+t]},set(e){this[`_on`+t]&&(this.removeEventListener(t,this[`_on`+t]),delete this[`_on`+t]),e&&this.addEventListener(t,this[`_on`+t]=e)},enumerable:!0,configurable:!0})}function Uh(e){return typeof e==`boolean`?(zh=e,e?`adapter.js logging disabled`:`adapter.js logging enabled`):Error(`Argument type: `+typeof e+`. Please use a boolean.`)}function Wh(e){return typeof e==`boolean`?(Bh=!e,`adapter.js deprecation warnings `+(e?`disabled`:`enabled`)):Error(`Argument type: `+typeof e+`. Please use a boolean.`)}function Gh(){if(typeof window==`object`){if(zh)return;typeof console<`u`&&typeof console.log==`function`&&console.log.apply(console,arguments)}}function Kh(e,t){Bh&&console.warn(e+` is deprecated, please use `+t+` instead.`)}function qh(e){let t={browser:null,version:null};if(e===void 0||!e.navigator||!e.navigator.userAgent)return t.browser=`Not a browser.`,t;let{navigator:n}=e;if(n.userAgentData&&n.userAgentData.brands){let e=n.userAgentData.brands.find(e=>e.brand===`Chromium`);if(e){let t=parseInt(e.version,10);if(t>=90)return{browser:`chrome`,version:t}}}if(n.mozGetUserMedia)t.browser=`firefox`,t.version=parseInt(Vh(n.userAgent,/Firefox\/(\d+)\./,1));else if(n.webkitGetUserMedia||e.isSecureContext===!1&&e.webkitRTCPeerConnection)t.browser=`chrome`,t.version=parseInt(Vh(n.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(e.RTCPeerConnection&&n.userAgent.match(/AppleWebKit\/(\d+)\./))t.browser=`safari`,t.version=parseInt(Vh(n.userAgent,/AppleWebKit\/(\d+)\./,1)),t.supportsUnifiedPlan=e.RTCRtpTransceiver&&`currentDirection`in e.RTCRtpTransceiver.prototype,t._safariVersion=Vh(n.userAgent,/Version\/(\d+(\.?\d+))/,1);else return t.browser=`Not a supported browser.`,t;return t}function Jh(e){return Object.prototype.toString.call(e)===`[object Object]`}function Yh(e){return Jh(e)?Object.keys(e).reduce(function(t,n){let r=Jh(e[n]),i=r?Yh(e[n]):e[n],a=r&&!Object.keys(i).length;return i===void 0||a?t:Object.assign(t,{[n]:i})},{}):e}function Xh(e,t,n){t&&!n.has(t.id)&&(n.set(t.id,t),Object.keys(t).forEach(r=>{r.endsWith(`Id`)?Xh(e,e.get(t[r]),n):r.endsWith(`Ids`)&&t[r].forEach(t=>{Xh(e,e.get(t),n)})}))}function Zh(e,t,n){let r=n?`outbound-rtp`:`inbound-rtp`,i=new Map;if(t===null)return i;let a=[];return e.forEach(e=>{e.type===`track`&&e.trackIdentifier===t.id&&a.push(e)}),a.forEach(t=>{e.forEach(n=>{n.type===r&&n.trackId===t.id&&Xh(e,n,i)})}),i}var Qh=Gh;function $h(e,t){if(t.version>=64)return;let n=e&&e.navigator;if(!n.mediaDevices)return;let r=function(e){if(typeof e!=`object`||e.mandatory||e.optional)return e;let t={};return Object.keys(e).forEach(n=>{if(n===`require`||n===`advanced`||n===`mediaSource`)return;let r=typeof e[n]==`object`?e[n]:{ideal:e[n]};r.exact!==void 0&&typeof r.exact==`number`&&(r.min=r.max=r.exact);let i=function(e,t){return e?e+t.charAt(0).toUpperCase()+t.slice(1):t===`deviceId`?`sourceId`:t};if(r.ideal!==void 0){t.optional=t.optional||[];let e={};typeof r.ideal==`number`?(e[i(`min`,n)]=r.ideal,t.optional.push(e),e={},e[i(`max`,n)]=r.ideal,t.optional.push(e)):(e[i(``,n)]=r.ideal,t.optional.push(e))}r.exact!==void 0&&typeof r.exact!=`number`?(t.mandatory=t.mandatory||{},t.mandatory[i(``,n)]=r.exact):[`min`,`max`].forEach(e=>{r[e]!==void 0&&(t.mandatory=t.mandatory||{},t.mandatory[i(e,n)]=r[e])})}),e.advanced&&(t.optional=(t.optional||[]).concat(e.advanced)),t},i=function(e,i){if(t.version>=61)return i(e);if(e=JSON.parse(JSON.stringify(e)),e&&typeof e.audio==`object`){let t=function(e,t,n){t in e&&!(n in e)&&(e[n]=e[t],delete e[t])};e=JSON.parse(JSON.stringify(e)),t(e.audio,`autoGainControl`,`googAutoGainControl`),t(e.audio,`noiseSuppression`,`googNoiseSuppression`),e.audio=r(e.audio)}if(e&&typeof e.video==`object`){let a=e.video.facingMode;a&&=typeof a==`object`?a:{ideal:a};let o=t.version<66;if(a&&(a.exact===`user`||a.exact===`environment`||a.ideal===`user`||a.ideal===`environment`)&&!(n.mediaDevices.getSupportedConstraints&&n.mediaDevices.getSupportedConstraints().facingMode&&!o)){delete e.video.facingMode;let t;if(a.exact===`environment`||a.ideal===`environment`?t=[`back`,`rear`]:(a.exact===`user`||a.ideal===`user`)&&(t=[`front`]),t)return n.mediaDevices.enumerateDevices().then(n=>{n=n.filter(e=>e.kind===`videoinput`);let o=n.find(e=>t.some(t=>e.label.toLowerCase().includes(t)));return!o&&n.length&&t.includes(`back`)&&(o=n[n.length-1]),o&&(e.video.deviceId=a.exact?{exact:o.deviceId}:{ideal:o.deviceId}),e.video=r(e.video),Qh(`chrome: `+JSON.stringify(e)),i(e)})}e.video=r(e.video)}return Qh(`chrome: `+JSON.stringify(e)),i(e)},a=function(e){return t.version>=64?e:{name:{PermissionDeniedError:`NotAllowedError`,PermissionDismissedError:`NotAllowedError`,InvalidStateError:`NotAllowedError`,DevicesNotFoundError:`NotFoundError`,ConstraintNotSatisfiedError:`OverconstrainedError`,TrackStartError:`NotReadableError`,MediaDeviceFailedDueToShutdown:`NotAllowedError`,MediaDeviceKillSwitchOn:`NotAllowedError`,TabCaptureError:`AbortError`,ScreenCaptureError:`AbortError`,DeviceCaptureError:`AbortError`}[e.name]||e.name,message:e.message,constraint:e.constraint||e.constraintName,toString(){return this.name+(this.message&&`: `)+this.message}}};if(n.getUserMedia=function(e,t,r){i(e,e=>{n.webkitGetUserMedia(e,t,e=>{r&&r(a(e))})})}.bind(n),n.mediaDevices.getUserMedia){let e=n.mediaDevices.getUserMedia.bind(n.mediaDevices);n.mediaDevices.getUserMedia=function(t){return i(t,t=>e(t).then(e=>{if(t.audio&&!e.getAudioTracks().length||t.video&&!e.getVideoTracks().length)throw e.getTracks().forEach(e=>{e.stop()}),new DOMException(``,`NotFoundError`);return e},e=>Promise.reject(a(e))))}}}var eg=s({fixNegotiationNeeded:()=>cg,shimAddTrackRemoveTrack:()=>og,shimAddTrackRemoveTrackWithNative:()=>ag,shimGetSendersWithDtmf:()=>rg,shimGetUserMedia:()=>$h,shimMediaStream:()=>tg,shimOnTrack:()=>ng,shimPeerConnection:()=>sg,shimSenderReceiverGetStats:()=>ig});function tg(e){e.MediaStream=e.MediaStream||e.webkitMediaStream}function ng(e,t){if(!(t.version>102)){if(typeof e==`object`&&e.RTCPeerConnection&&!(`ontrack`in e.RTCPeerConnection.prototype)){Object.defineProperty(e.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(e){this._ontrack&&this.removeEventListener(`track`,this._ontrack),this.addEventListener(`track`,this._ontrack=e)},enumerable:!0,configurable:!0});let t=e.RTCPeerConnection.prototype.setRemoteDescription;e.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=t=>{t.stream.addEventListener(`addtrack`,n=>{let r;r=e.RTCPeerConnection.prototype.getReceivers?this.getReceivers().find(e=>e.track&&e.track.id===n.track.id):{track:n.track};let i=new Event(`track`);i.track=n.track,i.receiver=r,i.transceiver={receiver:r},i.streams=[t.stream],this.dispatchEvent(i)}),t.stream.getTracks().forEach(n=>{let r;r=e.RTCPeerConnection.prototype.getReceivers?this.getReceivers().find(e=>e.track&&e.track.id===n.id):{track:n};let i=new Event(`track`);i.track=n,i.receiver=r,i.transceiver={receiver:r},i.streams=[t.stream],this.dispatchEvent(i)})},this.addEventListener(`addstream`,this._ontrackpoly)),t.apply(this,arguments)}}else Hh(e,`track`,e=>(e.transceiver||Object.defineProperty(e,"transceiver",{value:{receiver:e.receiver}}),e))}}function rg(e){if(typeof e==`object`&&e.RTCPeerConnection&&!(`getSenders`in e.RTCPeerConnection.prototype)&&`createDTMFSender`in e.RTCPeerConnection.prototype){let t=function(e,t){return{track:t,get dtmf(){return this._dtmf===void 0&&(this._dtmf=t.kind===`audio`?e.createDTMFSender(t):null),this._dtmf},_pc:e}};if(!e.RTCPeerConnection.prototype.getSenders){e.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let n=e.RTCPeerConnection.prototype.addTrack;e.RTCPeerConnection.prototype.addTrack=function(e,r){let i=n.apply(this,arguments);return i||(i=t(this,e),this._senders.push(i)),i};let r=e.RTCPeerConnection.prototype.removeTrack;e.RTCPeerConnection.prototype.removeTrack=function(e){r.apply(this,arguments);let t=this._senders.indexOf(e);t!==-1&&this._senders.splice(t,1)}}let n=e.RTCPeerConnection.prototype.addStream;e.RTCPeerConnection.prototype.addStream=function(e){this._senders=this._senders||[],n.apply(this,[e]),e.getTracks().forEach(e=>{this._senders.push(t(this,e))})};let r=e.RTCPeerConnection.prototype.removeStream;e.RTCPeerConnection.prototype.removeStream=function(e){this._senders=this._senders||[],r.apply(this,[e]),e.getTracks().forEach(e=>{let t=this._senders.find(t=>t.track===e);t&&this._senders.splice(this._senders.indexOf(t),1)})}}else if(typeof e==`object`&&e.RTCPeerConnection&&`getSenders`in e.RTCPeerConnection.prototype&&`createDTMFSender`in e.RTCPeerConnection.prototype&&e.RTCRtpSender&&!(`dtmf`in e.RTCRtpSender.prototype)){let t=e.RTCPeerConnection.prototype.getSenders;e.RTCPeerConnection.prototype.getSenders=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e},Object.defineProperty(e.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this._dtmf=this.track.kind===`audio`?this._pc.createDTMFSender(this.track):null),this._dtmf}})}}function ig(e,t){if(t.version>=67||!(typeof e==`object`&&e.RTCPeerConnection&&e.RTCRtpSender&&e.RTCRtpReceiver))return;if(!(`getStats`in e.RTCRtpSender.prototype)){let t=e.RTCPeerConnection.prototype.getSenders;t&&(e.RTCPeerConnection.prototype.getSenders=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e});let n=e.RTCPeerConnection.prototype.addTrack;n&&(e.RTCPeerConnection.prototype.addTrack=function(){let e=n.apply(this,arguments);return e._pc=this,e}),e.RTCRtpSender.prototype.getStats=function(){let e=this;return this._pc.getStats().then(t=>Zh(t,e.track,!0))}}if(!(`getStats`in e.RTCRtpReceiver.prototype)){let t=e.RTCPeerConnection.prototype.getReceivers;t&&(e.RTCPeerConnection.prototype.getReceivers=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e}),Hh(e,`track`,e=>(e.receiver._pc=e.srcElement,e)),e.RTCRtpReceiver.prototype.getStats=function(){let e=this;return this._pc.getStats().then(t=>Zh(t,e.track,!1))}}if(!(`getStats`in e.RTCRtpSender.prototype&&`getStats`in e.RTCRtpReceiver.prototype))return;let n=e.RTCPeerConnection.prototype.getStats;e.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof e.MediaStreamTrack){let e=arguments[0],t,n,r;return this.getSenders().forEach(n=>{n.track===e&&(t?r=!0:t=n)}),this.getReceivers().forEach(t=>(t.track===e&&(n?r=!0:n=t),t.track===e)),r||t&&n?Promise.reject(new DOMException(`There are more than one sender or receiver for the track.`,`InvalidAccessError`)):t?t.getStats():n?n.getStats():Promise.reject(new DOMException(`There is no sender or receiver for the track.`,`InvalidAccessError`))}return n.apply(this,arguments)}}function ag(e){e.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(e=>this._shimmedLocalStreams[e][0])};let t=e.RTCPeerConnection.prototype.addTrack;e.RTCPeerConnection.prototype.addTrack=function(e,n){if(!n)return t.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let r=t.apply(this,arguments);return this._shimmedLocalStreams[n.id]?this._shimmedLocalStreams[n.id].indexOf(r)===-1&&this._shimmedLocalStreams[n.id].push(r):this._shimmedLocalStreams[n.id]=[n,r],r};let n=e.RTCPeerConnection.prototype.addStream;e.RTCPeerConnection.prototype.addStream=function(e){this._shimmedLocalStreams=this._shimmedLocalStreams||{},e.getTracks().forEach(e=>{if(this.getSenders().find(t=>t.track===e))throw new DOMException(`Track already exists.`,`InvalidAccessError`)});let t=this.getSenders();n.apply(this,arguments);let r=this.getSenders().filter(e=>t.indexOf(e)===-1);this._shimmedLocalStreams[e.id]=[e].concat(r)};let r=e.RTCPeerConnection.prototype.removeStream;e.RTCPeerConnection.prototype.removeStream=function(e){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[e.id],r.apply(this,arguments)};let i=e.RTCPeerConnection.prototype.removeTrack;e.RTCPeerConnection.prototype.removeTrack=function(e){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},e&&Object.keys(this._shimmedLocalStreams).forEach(t=>{let n=this._shimmedLocalStreams[t].indexOf(e);n!==-1&&this._shimmedLocalStreams[t].splice(n,1),this._shimmedLocalStreams[t].length===1&&delete this._shimmedLocalStreams[t]}),i.apply(this,arguments)}}function og(e,t){if(!e.RTCPeerConnection)return;if(e.RTCPeerConnection.prototype.addTrack&&t.version>=65)return ag(e);let n=e.RTCPeerConnection.prototype.getLocalStreams;e.RTCPeerConnection.prototype.getLocalStreams=function(){let e=n.apply(this);return this._reverseStreams=this._reverseStreams||{},e.map(e=>this._reverseStreams[e.id])};let r=e.RTCPeerConnection.prototype.addStream;e.RTCPeerConnection.prototype.addStream=function(t){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},t.getTracks().forEach(e=>{if(this.getSenders().find(t=>t.track===e))throw new DOMException(`Track already exists.`,`InvalidAccessError`)}),!this._reverseStreams[t.id]){let n=new e.MediaStream(t.getTracks());this._streams[t.id]=n,this._reverseStreams[n.id]=t,t=n}r.apply(this,[t])};let i=e.RTCPeerConnection.prototype.removeStream;e.RTCPeerConnection.prototype.removeStream=function(e){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},i.apply(this,[this._streams[e.id]||e]),delete this._reverseStreams[this._streams[e.id]?this._streams[e.id].id:e.id],delete this._streams[e.id]},e.RTCPeerConnection.prototype.addTrack=function(t,n){if(this.signalingState===`closed`)throw new DOMException(`The RTCPeerConnection's signalingState is 'closed'.`,`InvalidStateError`);let r=[].slice.call(arguments,1);if(r.length!==1||!r[0].getTracks().find(e=>e===t))throw new DOMException(`The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.`,`NotSupportedError`);if(this.getSenders().find(e=>e.track===t))throw new DOMException(`Track already exists.`,`InvalidAccessError`);this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let i=this._streams[n.id];if(i)i.addTrack(t),Promise.resolve().then(()=>{this.dispatchEvent(new Event(`negotiationneeded`))});else{let r=new e.MediaStream([t]);this._streams[n.id]=r,this._reverseStreams[r.id]=n,this.addStream(r)}return this.getSenders().find(e=>e.track===t)};function a(e,t){let n=t.sdp;return Object.keys(e._reverseStreams||[]).forEach(t=>{let r=e._reverseStreams[t],i=e._streams[r.id];n=n.replace(new RegExp(i.id,`g`),r.id)}),new RTCSessionDescription({type:t.type,sdp:n})}function o(e,t){let n=t.sdp;return Object.keys(e._reverseStreams||[]).forEach(t=>{let r=e._reverseStreams[t],i=e._streams[r.id];n=n.replace(new RegExp(r.id,`g`),i.id)}),new RTCSessionDescription({type:t.type,sdp:n})}[`createOffer`,`createAnswer`].forEach(function(t){let n=e.RTCPeerConnection.prototype[t],r={[t](){let e=arguments;return arguments.length&&typeof arguments[0]==`function`?n.apply(this,[t=>{let n=a(this,t);e[0].apply(null,[n])},t=>{e[1]&&e[1].apply(null,t)},arguments[2]]):n.apply(this,arguments).then(e=>a(this,e))}};e.RTCPeerConnection.prototype[t]=r[t]});let s=e.RTCPeerConnection.prototype.setLocalDescription;e.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type||(arguments[0]=o(this,arguments[0])),s.apply(this,arguments)};let c=Object.getOwnPropertyDescriptor(e.RTCPeerConnection.prototype,`localDescription`);Object.defineProperty(e.RTCPeerConnection.prototype,"localDescription",{get(){let e=c.get.apply(this);return e.type===``?e:a(this,e)}}),e.RTCPeerConnection.prototype.removeTrack=function(e){if(this.signalingState===`closed`)throw new DOMException(`The RTCPeerConnection's signalingState is 'closed'.`,`InvalidStateError`);if(!e._pc)throw new DOMException(`Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.`,`TypeError`);if(e._pc!==this)throw new DOMException(`Sender was not created by this connection.`,`InvalidAccessError`);this._streams=this._streams||{};let t;Object.keys(this._streams).forEach(n=>{this._streams[n].getTracks().find(t=>e.track===t)&&(t=this._streams[n])}),t&&(t.getTracks().length===1?this.removeStream(this._reverseStreams[t.id]):t.removeTrack(e.track),this.dispatchEvent(new Event(`negotiationneeded`)))}}function sg(e,t){!e.RTCPeerConnection&&e.webkitRTCPeerConnection&&(e.RTCPeerConnection=e.webkitRTCPeerConnection),e.RTCPeerConnection&&t.version<53&&[`setLocalDescription`,`setRemoteDescription`,`addIceCandidate`].forEach(function(t){let n=e.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t===`addIceCandidate`?e.RTCIceCandidate:e.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};e.RTCPeerConnection.prototype[t]=r[t]})}function cg(e,t){t.version>102||Hh(e,`negotiationneeded`,e=>{let n=e.target;if(!((t.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics===`plan-b`)&&n.signalingState!==`stable`))return e})}function lg(e,t){let n=e&&e.navigator;if(!n.mediaDevices)return;let r=e&&e.MediaStreamTrack;if(n.getUserMedia=function(e,t,r){Kh(`navigator.getUserMedia`,`navigator.mediaDevices.getUserMedia`),n.mediaDevices.getUserMedia(e).then(t,r)},!(t.version>55&&`autoGainControl`in n.mediaDevices.getSupportedConstraints())){let e=function(e,t,n){t in e&&!(n in e)&&(e[n]=e[t],delete e[t])},t=n.mediaDevices.getUserMedia.bind(n.mediaDevices);if(n.mediaDevices.getUserMedia=function(n){return typeof n==`object`&&typeof n.audio==`object`&&(n=JSON.parse(JSON.stringify(n)),e(n.audio,`autoGainControl`,`mozAutoGainControl`),e(n.audio,`noiseSuppression`,`mozNoiseSuppression`)),t(n)},r&&r.prototype.getSettings){let t=r.prototype.getSettings;r.prototype.getSettings=function(){let n=t.apply(this,arguments);return e(n,`mozAutoGainControl`,`autoGainControl`),e(n,`mozNoiseSuppression`,`noiseSuppression`),n}}if(r&&r.prototype.applyConstraints){let t=r.prototype.applyConstraints;r.prototype.applyConstraints=function(n){return this.kind===`audio`&&typeof n==`object`&&(n=JSON.parse(JSON.stringify(n)),e(n,`autoGainControl`,`mozAutoGainControl`),e(n,`noiseSuppression`,`mozNoiseSuppression`)),t.apply(this,[n])}}}}function ug(e,t){e.navigator.mediaDevices&&(e.navigator.mediaDevices&&`getDisplayMedia`in e.navigator.mediaDevices||(e.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){let e=new DOMException(`getDisplayMedia without video constraints is undefined`);return e.name=`NotFoundError`,e.code=8,Promise.reject(e)}return n.video===!0?n.video={mediaSource:t}:n.video.mediaSource=t,e.navigator.mediaDevices.getUserMedia(n)}))}var dg=s({shimAddTransceiver:()=>yg,shimCreateAnswer:()=>Sg,shimCreateOffer:()=>xg,shimGetDisplayMedia:()=>ug,shimGetParameters:()=>bg,shimGetStats:()=>mg,shimGetUserMedia:()=>lg,shimOnTrack:()=>fg,shimPeerConnection:()=>pg,shimRTCDataChannel:()=>vg,shimReceiverGetStats:()=>gg,shimRemoveStream:()=>_g,shimSenderGetStats:()=>hg});function fg(e){typeof e==`object`&&e.RTCTrackEvent&&`receiver`in e.RTCTrackEvent.prototype&&!(`transceiver`in e.RTCTrackEvent.prototype)&&Object.defineProperty(e.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function pg(e,t){typeof e==`object`&&(e.RTCPeerConnection||e.mozRTCPeerConnection)&&(!e.RTCPeerConnection&&e.mozRTCPeerConnection&&(e.RTCPeerConnection=e.mozRTCPeerConnection),t.version<53&&[`setLocalDescription`,`setRemoteDescription`,`addIceCandidate`].forEach(function(t){let n=e.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t===`addIceCandidate`?e.RTCIceCandidate:e.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};e.RTCPeerConnection.prototype[t]=r[t]}))}function mg(e,t){if(typeof e!=`object`||!(e.RTCPeerConnection||e.mozRTCPeerConnection)||t.version>=151)return;let n={inboundrtp:`inbound-rtp`,outboundrtp:`outbound-rtp`,candidatepair:`candidate-pair`,localcandidate:`local-candidate`,remotecandidate:`remote-candidate`},r=e.RTCPeerConnection.prototype.getStats;e.RTCPeerConnection.prototype.getStats=function(){let[e,i,a]=arguments;return this.signalingState===`closed`?Promise.resolve(new Map):r.apply(this,[e||null]).then(e=>{if(t.version<53&&!i)try{e.forEach(e=>{e.type=n[e.type]||e.type})}catch(t){if(t.name!==`TypeError`)throw t;e.forEach((t,r)=>{e.set(r,Object.assign({},t,{type:n[t.type]||t.type}))})}return e}).then(i,a)}}function hg(e){if(!(typeof e==`object`&&e.RTCPeerConnection&&e.RTCRtpSender)||e.RTCRtpSender&&`getStats`in e.RTCRtpSender.prototype)return;let t=e.RTCPeerConnection.prototype.getSenders;t&&(e.RTCPeerConnection.prototype.getSenders=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e});let n=e.RTCPeerConnection.prototype.addTrack;n&&(e.RTCPeerConnection.prototype.addTrack=function(){let e=n.apply(this,arguments);return e._pc=this,e}),e.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function gg(e){if(!(typeof e==`object`&&e.RTCPeerConnection&&e.RTCRtpSender)||e.RTCRtpSender&&`getStats`in e.RTCRtpReceiver.prototype)return;let t=e.RTCPeerConnection.prototype.getReceivers;t&&(e.RTCPeerConnection.prototype.getReceivers=function(){let e=t.apply(this,[]);return e.forEach(e=>e._pc=this),e}),Hh(e,`track`,e=>(e.receiver._pc=e.srcElement,e)),e.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function _g(e){!e.RTCPeerConnection||`removeStream`in e.RTCPeerConnection.prototype||(e.RTCPeerConnection.prototype.removeStream=function(e){Kh(`removeStream`,`removeTrack`),this.getSenders().forEach(t=>{t.track&&e.getTracks().includes(t.track)&&this.removeTrack(t)})})}function vg(e){e.DataChannel&&!e.RTCDataChannel&&(e.RTCDataChannel=e.DataChannel)}function yg(e,t){if(!(typeof e==`object`&&e.RTCPeerConnection)||t.version>=110)return;let n=e.RTCPeerConnection.prototype.addTransceiver;n&&(e.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let e=arguments[1]&&arguments[1].sendEncodings;e===void 0&&(e=[]),e=[...e];let t=e.length>0;t&&e.forEach(e=>{if(`rid`in e&&!/^[a-z0-9]{0,16}$/i.test(e.rid))throw TypeError(`Invalid RID value provided.`);if(`scaleResolutionDownBy`in e&&!(parseFloat(e.scaleResolutionDownBy)>=1))throw RangeError(`scale_resolution_down_by must be >= 1.0`);if(`maxFramerate`in e&&!(parseFloat(e.maxFramerate)>=0))throw RangeError(`max_framerate must be >= 0.0`)});let r=n.apply(this,arguments);if(t){let{sender:t}=r,n=t.getParameters();(!(`encodings`in n)||n.encodings.length===1&&Object.keys(n.encodings[0]).length===0)&&(n.encodings=e,t.sendEncodings=e,this.setParametersPromises.push(t.setParameters(n).then(()=>{delete t.sendEncodings}).catch(()=>{delete t.sendEncodings})))}return r})}function bg(e,t){if(!(typeof e==`object`&&e.RTCRtpSender)||t.version>=110)return;let n=e.RTCRtpSender.prototype.getParameters;n&&(e.RTCRtpSender.prototype.getParameters=function(){let e=n.apply(this,arguments);return`encodings`in e||(e.encodings=[].concat(this.sendEncodings||[{}])),e})}function xg(e,t){if(!(typeof e==`object`&&e.RTCPeerConnection)||t.version>=110)return;let n=e.RTCPeerConnection.prototype.createOffer;e.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>n.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):n.apply(this,arguments)}}function Sg(e,t){if(!(typeof e==`object`&&e.RTCPeerConnection)||t.version>=110)return;let n=e.RTCPeerConnection.prototype.createAnswer;e.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>n.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):n.apply(this,arguments)}}var Cg=s({shimAudioContext:()=>Mg,shimCallbacksAPI:()=>Eg,shimConstraints:()=>Og,shimCreateOfferLegacy:()=>jg,shimGetUserMedia:()=>Dg,shimLocalStreamsAPI:()=>wg,shimRTCIceServerUrls:()=>kg,shimRemoteStreamsAPI:()=>Tg,shimTrackEventTransceiver:()=>Ag});function wg(e){if(typeof e==`object`&&e.RTCPeerConnection){if(`getLocalStreams`in e.RTCPeerConnection.prototype||(e.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||=[],this._localStreams}),!(`addStream`in e.RTCPeerConnection.prototype)){let t=e.RTCPeerConnection.prototype.addTrack;e.RTCPeerConnection.prototype.addStream=function(e){this._localStreams||=[],this._localStreams.includes(e)||this._localStreams.push(e),e.getAudioTracks().forEach(n=>t.call(this,n,e)),e.getVideoTracks().forEach(n=>t.call(this,n,e))},e.RTCPeerConnection.prototype.addTrack=function(e,...n){return n&&n.forEach(e=>{this._localStreams?this._localStreams.includes(e)||this._localStreams.push(e):this._localStreams=[e]}),t.apply(this,arguments)}}`removeStream`in e.RTCPeerConnection.prototype||(e.RTCPeerConnection.prototype.removeStream=function(e){this._localStreams||=[];let t=this._localStreams.indexOf(e);if(t===-1)return;this._localStreams.splice(t,1);let n=e.getTracks();this.getSenders().forEach(e=>{n.includes(e.track)&&this.removeTrack(e)})})}}function Tg(e){if(typeof e==`object`&&e.RTCPeerConnection&&(`getRemoteStreams`in e.RTCPeerConnection.prototype||(e.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!(`onaddstream`in e.RTCPeerConnection.prototype))){Object.defineProperty(e.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(e){this._onaddstream&&(this.removeEventListener(`addstream`,this._onaddstream),this.removeEventListener(`track`,this._onaddstreampoly)),this.addEventListener(`addstream`,this._onaddstream=e),this.addEventListener(`track`,this._onaddstreampoly=e=>{e.streams.forEach(e=>{if(this._remoteStreams||=[],this._remoteStreams.includes(e))return;this._remoteStreams.push(e);let t=new Event(`addstream`);t.stream=e,this.dispatchEvent(t)})})}});let t=e.RTCPeerConnection.prototype.setRemoteDescription;e.RTCPeerConnection.prototype.setRemoteDescription=function(){let e=this;return this._onaddstreampoly||this.addEventListener(`track`,this._onaddstreampoly=function(t){t.streams.forEach(t=>{if(e._remoteStreams||=[],e._remoteStreams.indexOf(t)>=0)return;e._remoteStreams.push(t);let n=new Event(`addstream`);n.stream=t,e.dispatchEvent(n)})}),t.apply(e,arguments)}}}function Eg(e){if(typeof e!=`object`||!e.RTCPeerConnection)return;let t=e.RTCPeerConnection.prototype,n=t.createOffer,r=t.createAnswer,i=t.setLocalDescription,a=t.setRemoteDescription,o=t.addIceCandidate;t.createOffer=function(e,t){let r=arguments.length>=2?arguments[2]:arguments[0],i=n.apply(this,[r]);return t?(i.then(e,t),Promise.resolve()):i},t.createAnswer=function(e,t){let n=arguments.length>=2?arguments[2]:arguments[0],i=r.apply(this,[n]);return t?(i.then(e,t),Promise.resolve()):i};let s=function(e,t,n){let r=i.apply(this,[e]);return n?(r.then(t,n),Promise.resolve()):r};t.setLocalDescription=s,s=function(e,t,n){let r=a.apply(this,[e]);return n?(r.then(t,n),Promise.resolve()):r},t.setRemoteDescription=s,s=function(e,t,n){let r=o.apply(this,[e]);return n?(r.then(t,n),Promise.resolve()):r},t.addIceCandidate=s}function Dg(e){let t=e&&e.navigator;if(t.mediaDevices&&t.mediaDevices.getUserMedia){let e=t.mediaDevices,n=e.getUserMedia.bind(e);t.mediaDevices.getUserMedia=e=>n(Og(e))}!t.getUserMedia&&t.mediaDevices&&t.mediaDevices.getUserMedia&&(t.getUserMedia=function(e,n,r){t.mediaDevices.getUserMedia(e).then(n,r)}.bind(t))}function Og(e){return e&&e.video!==void 0?Object.assign({},e,{video:Yh(e.video)}):e}function kg(e){if(!e.RTCPeerConnection)return;let t=e.RTCPeerConnection;e.RTCPeerConnection=function(e,n){if(e&&e.iceServers){let t=[];for(let n=0;n<e.iceServers.length;n++){let r=e.iceServers[n];r.urls===void 0&&r.url?(Kh(`RTCIceServer.url`,`RTCIceServer.urls`),r=JSON.parse(JSON.stringify(r)),r.urls=r.url,delete r.url,t.push(r)):t.push(e.iceServers[n])}e.iceServers=t}return new t(e,n)},e.RTCPeerConnection.prototype=t.prototype,`generateCertificate`in t&&Object.defineProperty(e.RTCPeerConnection,"generateCertificate",{get(){return t.generateCertificate}})}function Ag(e){typeof e==`object`&&e.RTCTrackEvent&&`receiver`in e.RTCTrackEvent.prototype&&!(`transceiver`in e.RTCTrackEvent.prototype)&&Object.defineProperty(e.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function jg(e){let t=e.RTCPeerConnection.prototype.createOffer;e.RTCPeerConnection.prototype.createOffer=function(e){if(e){e.offerToReceiveAudio!==void 0&&(e.offerToReceiveAudio=!!e.offerToReceiveAudio);let t=this.getTransceivers().find(e=>e.receiver.track.kind===`audio`);e.offerToReceiveAudio===!1&&t?t.direction===`sendrecv`?t.setDirection?t.setDirection(`sendonly`):t.direction=`sendonly`:t.direction===`recvonly`&&(t.setDirection?t.setDirection(`inactive`):t.direction=`inactive`):e.offerToReceiveAudio===!0&&!t&&this.addTransceiver(`audio`,{direction:`recvonly`}),e.offerToReceiveVideo!==void 0&&(e.offerToReceiveVideo=!!e.offerToReceiveVideo);let n=this.getTransceivers().find(e=>e.receiver.track.kind===`video`);e.offerToReceiveVideo===!1&&n?n.direction===`sendrecv`?n.setDirection?n.setDirection(`sendonly`):n.direction=`sendonly`:n.direction===`recvonly`&&(n.setDirection?n.setDirection(`inactive`):n.direction=`inactive`):e.offerToReceiveVideo===!0&&!n&&this.addTransceiver(`video`,{direction:`recvonly`})}return t.apply(this,arguments)}}function Mg(e){typeof e!=`object`||e.AudioContext||(e.AudioContext=e.webkitAudioContext)}var Ng=o(((e,t)=>{var n={};n.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},n.localCName=n.generateIdentifier(),n.splitLines=function(e){return e.trim().split(`
`).map(e=>e.trim())},n.splitSections=function(e){return e.split(`
m=`).map((e,t)=>(t>0?`m=`+e:e).trim()+`\r
`)},n.getDescription=function(e){let t=n.splitSections(e);return t&&t[0]},n.getMediaSections=function(e){let t=n.splitSections(e);return t.shift(),t},n.matchPrefix=function(e,t){return n.splitLines(e).filter(e=>e.indexOf(t)===0)},n.parseCandidate=function(e){let t;t=e.indexOf(`a=candidate:`)===0?e.substring(12).split(` `):e.substring(10).split(` `);let n={foundation:t[0],component:{1:`rtp`,2:`rtcp`}[t[1]]||t[1],protocol:t[2].toLowerCase(),priority:parseInt(t[3],10),ip:t[4],address:t[4],port:parseInt(t[5],10),type:t[7]};for(let e=8;e<t.length;e+=2)switch(t[e]){case`raddr`:n.relatedAddress=t[e+1];break;case`rport`:n.relatedPort=parseInt(t[e+1],10);break;case`tcptype`:n.tcpType=t[e+1];break;case`ufrag`:n.ufrag=t[e+1],n.usernameFragment=t[e+1];break;default:n[t[e]]===void 0&&(n[t[e]]=t[e+1])}return n},n.writeCandidate=function(e){let t=[];t.push(e.foundation);let n=e.component;n===`rtp`?t.push(1):n===`rtcp`?t.push(2):t.push(n),t.push(e.protocol.toUpperCase()),t.push(e.priority),t.push(e.address||e.ip),t.push(e.port);let r=e.type;return t.push(`typ`),t.push(r),r!==`host`&&e.relatedAddress&&e.relatedPort!==void 0&&(t.push(`raddr`),t.push(e.relatedAddress),t.push(`rport`),t.push(e.relatedPort)),e.tcpType&&e.protocol.toLowerCase()===`tcp`&&(t.push(`tcptype`),t.push(e.tcpType)),(e.usernameFragment||e.ufrag)&&(t.push(`ufrag`),t.push(e.usernameFragment||e.ufrag)),`candidate:`+t.join(` `)},n.parseIceOptions=function(e){return e.substring(14).split(` `)},n.parseRtpMap=function(e){let t=e.substring(9).split(` `),n={payloadType:parseInt(t.shift(),10)};return t=t[0].split(`/`),n.name=t[0],n.clockRate=parseInt(t[1],10),n.channels=t.length===3?parseInt(t[2],10):1,n.numChannels=n.channels,n},n.writeRtpMap=function(e){let t=e.payloadType;e.preferredPayloadType!==void 0&&(t=e.preferredPayloadType);let n=e.channels||e.numChannels||1;return`a=rtpmap:`+t+` `+e.name+`/`+e.clockRate+(n===1?``:`/`+n)+`\r
`},n.parseExtmap=function(e){let t=e.substring(9).split(` `);return{id:parseInt(t[0],10),direction:t[0].indexOf(`/`)>0?t[0].split(`/`)[1]:`sendrecv`,uri:t[1],attributes:t.slice(2).join(` `)}},n.writeExtmap=function(e){return`a=extmap:`+(e.id||e.preferredId)+(e.direction&&e.direction!==`sendrecv`?`/`+e.direction:``)+` `+e.uri+(e.attributes?` `+e.attributes:``)+`\r
`},n.parseFmtp=function(e){let t={},n=e.substring(e.indexOf(` `)+1).split(`;`);for(let e=0;e<n.length;e++){let[r,...i]=n[e].trim().split(`=`);t[r.trim()]=i.length?i.join(`=`):void 0}return t},n.writeFmtp=function(e){let t=``,n=e.payloadType;if(e.preferredPayloadType!==void 0&&(n=e.preferredPayloadType),e.parameters&&Object.keys(e.parameters).length){let r=[];Object.keys(e.parameters).forEach(t=>{e.parameters[t]===void 0?r.push(t):r.push(t+`=`+e.parameters[t])}),t+=`a=fmtp:`+n+` `+r.join(`;`)+`\r
`}return t},n.parseRtcpFb=function(e){let t=e.substring(e.indexOf(` `)+1).split(` `);return{type:t.shift(),parameter:t.join(` `)}},n.writeRtcpFb=function(e){let t=``,n=e.payloadType;return e.preferredPayloadType!==void 0&&(n=e.preferredPayloadType),e.rtcpFeedback&&e.rtcpFeedback.length&&e.rtcpFeedback.forEach(e=>{t+=`a=rtcp-fb:`+n+` `+e.type+(e.parameter&&e.parameter.length?` `+e.parameter:``)+`\r
`}),t},n.parseSsrcMedia=function(e){let t=e.indexOf(` `),n={ssrc:parseInt(e.substring(7,t),10)},r=e.indexOf(`:`,t);return r>-1?(n.attribute=e.substring(t+1,r),n.value=e.substring(r+1)):n.attribute=e.substring(t+1),n},n.parseSsrcGroup=function(e){let t=e.substring(13).split(` `);return{semantics:t.shift(),ssrcs:t.map(e=>parseInt(e,10))}},n.getMid=function(e){let t=n.matchPrefix(e,`a=mid:`)[0];if(t)return t.substring(6)},n.parseFingerprint=function(e){let t=e.substring(14).split(` `);return{algorithm:t[0].toLowerCase(),value:t[1].toUpperCase()}},n.getDtlsParameters=function(e,t){return{role:`auto`,fingerprints:n.matchPrefix(e+t,`a=fingerprint:`).map(n.parseFingerprint)}},n.writeDtlsParameters=function(e,t){let n=`a=setup:`+t+`\r
`;return e.fingerprints.forEach(e=>{n+=`a=fingerprint:`+e.algorithm+` `+e.value+`\r
`}),n},n.parseCryptoLine=function(e){let t=e.substring(9).split(` `);return{tag:parseInt(t[0],10),cryptoSuite:t[1],keyParams:t[2],sessionParams:t.slice(3)}},n.writeCryptoLine=function(e){return`a=crypto:`+e.tag+` `+e.cryptoSuite+` `+(typeof e.keyParams==`object`?n.writeCryptoKeyParams(e.keyParams):e.keyParams)+(e.sessionParams?` `+e.sessionParams.join(` `):``)+`\r
`},n.parseCryptoKeyParams=function(e){if(e.indexOf(`inline:`)!==0)return null;let t=e.substring(7).split(`|`);return{keyMethod:`inline`,keySalt:t[0],lifeTime:t[1],mkiValue:t[2]?t[2].split(`:`)[0]:void 0,mkiLength:t[2]?t[2].split(`:`)[1]:void 0}},n.writeCryptoKeyParams=function(e){return e.keyMethod+`:`+e.keySalt+(e.lifeTime?`|`+e.lifeTime:``)+(e.mkiValue&&e.mkiLength?`|`+e.mkiValue+`:`+e.mkiLength:``)},n.getCryptoParameters=function(e,t){return n.matchPrefix(e+t,`a=crypto:`).map(n.parseCryptoLine)},n.getIceParameters=function(e,t){let r=n.matchPrefix(e+t,`a=ice-ufrag:`)[0],i=n.matchPrefix(e+t,`a=ice-pwd:`)[0];return r&&i?{usernameFragment:r.substring(12),password:i.substring(10)}:null},n.writeIceParameters=function(e){let t=`a=ice-ufrag:`+e.usernameFragment+`\r
a=ice-pwd:`+e.password+`\r
`;return e.iceLite&&(t+=`a=ice-lite\r
`),t},n.parseRtpParameters=function(e){let t={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},r=n.splitLines(e)[0].split(` `);t.profile=r[2];for(let i=3;i<r.length;i++){let a=r[i],o=n.matchPrefix(e,`a=rtpmap:`+a+` `)[0];if(o){let r=n.parseRtpMap(o),i=n.matchPrefix(e,`a=fmtp:`+a+` `);switch(r.parameters=i.length?n.parseFmtp(i[0]):{},r.rtcpFeedback=n.matchPrefix(e,`a=rtcp-fb:`+a+` `).map(n.parseRtcpFb),t.codecs.push(r),r.name.toUpperCase()){case`RED`:case`ULPFEC`:t.fecMechanisms.push(r.name.toUpperCase())}}}n.matchPrefix(e,`a=extmap:`).forEach(e=>{t.headerExtensions.push(n.parseExtmap(e))});let i=n.matchPrefix(e,`a=rtcp-fb:* `).map(n.parseRtcpFb);return t.codecs.forEach(e=>{i.forEach(t=>{e.rtcpFeedback.find(e=>e.type===t.type&&e.parameter===t.parameter)||e.rtcpFeedback.push(t)})}),t},n.writeRtpDescription=function(e,t){let r=``;r+=`m=`+e+` `,r+=t.codecs.length>0?`9`:`0`,r+=` `+(t.profile||`UDP/TLS/RTP/SAVPF`)+` `,r+=t.codecs.map(e=>e.preferredPayloadType===void 0?e.payloadType:e.preferredPayloadType).join(` `)+`\r
`,r+=`c=IN IP4 0.0.0.0\r
`,r+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,t.codecs.forEach(e=>{r+=n.writeRtpMap(e),r+=n.writeFmtp(e),r+=n.writeRtcpFb(e)});let i=0;return t.codecs.forEach(e=>{e.maxptime>i&&(i=e.maxptime)}),i>0&&(r+=`a=maxptime:`+i+`\r
`),t.headerExtensions&&t.headerExtensions.forEach(e=>{r+=n.writeExtmap(e)}),r},n.parseRtpEncodingParameters=function(e){let t=[],r=n.parseRtpParameters(e),i=r.fecMechanisms.indexOf(`RED`)!==-1,a=r.fecMechanisms.indexOf(`ULPFEC`)!==-1,o=n.matchPrefix(e,`a=ssrc:`).map(e=>n.parseSsrcMedia(e)).filter(e=>e.attribute===`cname`),s=o.length>0&&o[0].ssrc,c,l=n.matchPrefix(e,`a=ssrc-group:FID`).map(e=>e.substring(17).split(` `).map(e=>parseInt(e,10)));l.length>0&&l[0].length>1&&l[0][0]===s&&(c=l[0][1]),r.codecs.forEach(e=>{if(e.name.toUpperCase()===`RTX`&&e.parameters.apt){let n={ssrc:s,codecPayloadType:parseInt(e.parameters.apt,10)};s&&c&&(n.rtx={ssrc:c}),t.push(n),i&&(n=JSON.parse(JSON.stringify(n)),n.fec={ssrc:s,mechanism:a?`red+ulpfec`:`red`},t.push(n))}}),t.length===0&&s&&t.push({ssrc:s});let u=n.matchPrefix(e,`b=`);return u.length&&(u=u[0].indexOf(`b=TIAS:`)===0?parseInt(u[0].substring(7),10):u[0].indexOf(`b=AS:`)===0?parseInt(u[0].substring(5),10)*1e3*.95-16e3:void 0,t.forEach(e=>{e.maxBitrate=u})),t},n.parseRtcpParameters=function(e){let t={},r=n.matchPrefix(e,`a=ssrc:`).map(e=>n.parseSsrcMedia(e)).filter(e=>e.attribute===`cname`)[0];r&&(t.cname=r.value,t.ssrc=r.ssrc);let i=n.matchPrefix(e,`a=rtcp-rsize`);return t.reducedSize=i.length>0,t.compound=i.length===0,t.mux=n.matchPrefix(e,`a=rtcp-mux`).length>0,t},n.writeRtcpParameters=function(e){let t=``;return e.reducedSize&&(t+=`a=rtcp-rsize\r
`),e.mux&&(t+=`a=rtcp-mux\r
`),e.ssrc!==void 0&&e.cname&&(t+=`a=ssrc:`+e.ssrc+` cname:`+e.cname+`\r
`),t},n.parseMsid=function(e){let t,r=n.matchPrefix(e,`a=msid:`);if(r.length===1)return t=r[0].substring(7).split(` `),{stream:t[0],track:t[1]};let i=n.matchPrefix(e,`a=ssrc:`).map(e=>n.parseSsrcMedia(e)).filter(e=>e.attribute===`msid`);if(i.length>0)return t=i[0].value.split(` `),{stream:t[0],track:t[1]}},n.parseSctpDescription=function(e){let t=n.parseMLine(e),r=n.matchPrefix(e,`a=max-message-size:`),i;r.length>0&&(i=parseInt(r[0].substring(19),10)),isNaN(i)&&(i=65536);let a=n.matchPrefix(e,`a=sctp-port:`);if(a.length>0)return{port:parseInt(a[0].substring(12),10),protocol:t.fmt,maxMessageSize:i};let o=n.matchPrefix(e,`a=sctpmap:`);if(o.length>0){let e=o[0].substring(10).split(` `);return{port:parseInt(e[0],10),protocol:e[1],maxMessageSize:i}}},n.writeSctpDescription=function(e,t){let n=[];return n=e.protocol===`DTLS/SCTP`?[`m=`+e.kind+` 9 `+e.protocol+` `+t.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,`a=sctpmap:`+t.port+` `+t.protocol+` 65535\r
`]:[`m=`+e.kind+` 9 `+e.protocol+` `+t.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,`a=sctp-port:`+t.port+`\r
`],t.maxMessageSize!==void 0&&n.push(`a=max-message-size:`+t.maxMessageSize+`\r
`),n.join(``)},n.generateSessionId=function(){return Math.random().toString().substr(2,22)},n.writeSessionBoilerplate=function(e,t,r){let i,a=t===void 0?2:t;return i=e||n.generateSessionId(),`v=0\r
o=`+(r||`thisisadapterortc`)+` `+i+` `+a+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`},n.getDirection=function(e,t){let r=n.splitLines(e);for(let e=0;e<r.length;e++)switch(r[e]){case`a=sendrecv`:case`a=sendonly`:case`a=recvonly`:case`a=inactive`:return r[e].substring(2)}return t?n.getDirection(t):`sendrecv`},n.getKind=function(e){return n.splitLines(e)[0].split(` `)[0].substring(2)},n.isRejected=function(e){return e.split(` `,2)[1]===`0`},n.parseMLine=function(e){let t=n.splitLines(e)[0].substring(2).split(` `);return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(` `)}},n.parseOLine=function(e){let t=n.matchPrefix(e,`o=`)[0].substring(2).split(` `);return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}},n.isValidSDP=function(e){if(typeof e!=`string`||e.length===0)return!1;let t=n.splitLines(e);for(let e=0;e<t.length;e++)if(t[e].length<2||t[e].charAt(1)!==`=`)return!1;return!0},typeof t==`object`&&(t.exports=n)})),Pg=s({removeExtmapAllowMixed:()=>Vg,shimAddIceCandidateNullOrEmpty:()=>Hg,shimConnectionState:()=>Bg,shimMaxMessageSize:()=>Rg,shimParameterlessSetLocalDescription:()=>Ug,shimRTCIceCandidate:()=>Ig,shimRTCIceCandidateRelayProtocol:()=>Lg,shimSendThrowTypeError:()=>zg}),Fg=l(Ng());function Ig(e){if(!e.RTCIceCandidate||e.RTCIceCandidate&&`foundation`in e.RTCIceCandidate.prototype)return;let t=e.RTCIceCandidate;e.RTCIceCandidate=function(e){if(typeof e==`object`&&e.candidate&&e.candidate.indexOf(`a=`)===0&&(e=JSON.parse(JSON.stringify(e)),e.candidate=e.candidate.substring(2)),e.candidate&&e.candidate.length){let n=new t(e),r=Fg.default.parseCandidate(e.candidate);for(let e in r)e in n||Object.defineProperty(n,e,{value:r[e]});return n.toJSON=function(){return{candidate:n.candidate,sdpMid:n.sdpMid,sdpMLineIndex:n.sdpMLineIndex,usernameFragment:n.usernameFragment}},n}return new t(e)},e.RTCIceCandidate.prototype=t.prototype,Hh(e,`icecandidate`,t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new e.RTCIceCandidate(t.candidate),writable:`false`}),t))}function Lg(e){!e.RTCIceCandidate||e.RTCIceCandidate&&`relayProtocol`in e.RTCIceCandidate.prototype||Hh(e,`icecandidate`,e=>{if(e.candidate){let t=Fg.default.parseCandidate(e.candidate.candidate);t.type===`relay`&&(e.candidate.relayProtocol={0:`tls`,1:`tcp`,2:`udp`}[t.priority>>24])}return e})}function Rg(e,t){if(!e.RTCPeerConnection||t.browser===`chrome`&&t.version>102||t.browser===`firefox`&&t.version>=113)return;`sctp`in e.RTCPeerConnection.prototype||Object.defineProperty(e.RTCPeerConnection.prototype,"sctp",{get(){return this._sctp===void 0?null:this._sctp}});let n=function(e){if(!e||!e.sdp)return!1;let t=Fg.default.splitSections(e.sdp);return t.shift(),t.some(e=>{let t=Fg.default.parseMLine(e);return t&&t.kind===`application`&&t.protocol.indexOf(`SCTP`)!==-1})},r=function(e){let t=e.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(t===null||t.length<2)return-1;let n=parseInt(t[1],10);return n===n?n:-1},i=function(e){let n=65536;return t.browser===`firefox`&&(n=t.version<57?e===-1?16384:0x7ffffff5:t.version<60?t.version===57?65535:65536:0x7ffffff5),n},a=function(e,n){let r=65536;t.browser===`firefox`&&t.version===57&&(r=65535);let i=Fg.default.matchPrefix(e.sdp,`a=max-message-size:`);return i.length>0?r=parseInt(i[0].substring(19),10):t.browser===`firefox`&&n!==-1&&(r=0x7ffffff5),r},o=e.RTCPeerConnection.prototype.setRemoteDescription;e.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,t.browser===`chrome`&&t.version>=76){let{sdpSemantics:e}=this.getConfiguration();e===`plan-b`&&Object.defineProperty(this,"sctp",{get(){return this._sctp===void 0?null:this._sctp},enumerable:!0,configurable:!0})}if(n(arguments[0])){let e=r(arguments[0]),t=i(e),n=a(arguments[0],e),o;o=t===0&&n===0?1/0:t===0||n===0?Math.max(t,n):Math.min(t,n);let s={};Object.defineProperty(s,"maxMessageSize",{get(){return o}}),this._sctp=s}return o.apply(this,arguments)}}function zg(e,t){if(!(e.RTCPeerConnection&&`createDataChannel`in e.RTCPeerConnection.prototype)||t.browser===`chrome`&&t.version>=149||t.browser===`firefox`&&t.version>60)return;function n(e,t){let n=e.send;e.send=function(){let r=arguments[0],i=r.length||r.size||r.byteLength;if(e.readyState===`open`&&t.sctp&&i>t.sctp.maxMessageSize)throw TypeError(`Message too large (can send a maximum of `+t.sctp.maxMessageSize+` bytes)`);return n.apply(e,arguments)}}let r=e.RTCPeerConnection.prototype.createDataChannel;e.RTCPeerConnection.prototype.createDataChannel=function(){let e=r.apply(this,arguments);return n(e,this),e},Hh(e,`datachannel`,e=>(n(e.channel,e.target),e))}function Bg(e){if(!e.RTCPeerConnection||`connectionState`in e.RTCPeerConnection.prototype)return;let t=e.RTCPeerConnection.prototype;Object.defineProperty(t,"connectionState",{get(){return{completed:`connected`,checking:`connecting`}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(t,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(e){this._onconnectionstatechange&&(this.removeEventListener(`connectionstatechange`,this._onconnectionstatechange),delete this._onconnectionstatechange),e&&this.addEventListener(`connectionstatechange`,this._onconnectionstatechange=e)},enumerable:!0,configurable:!0}),[`setLocalDescription`,`setRemoteDescription`].forEach(e=>{let n=t[e];t[e]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=e=>{let t=e.target;if(t._lastConnectionState!==t.connectionState){t._lastConnectionState=t.connectionState;let n=new Event(`connectionstatechange`,e);t.dispatchEvent(n)}return e},this.addEventListener(`iceconnectionstatechange`,this._connectionstatechangepoly)),n.apply(this,arguments)}})}function Vg(e,t){if(!e.RTCPeerConnection||t.browser===`chrome`&&t.version>=71||t.browser===`safari`&&t._safariVersion>=13.1)return;let n=e.RTCPeerConnection.prototype.setRemoteDescription;e.RTCPeerConnection.prototype.setRemoteDescription=function(t){if(t&&t.sdp&&t.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let n=t.sdp.split(`
`).filter(e=>e.trim()!==`a=extmap-allow-mixed`).join(`
`);e.RTCSessionDescription&&t instanceof e.RTCSessionDescription?arguments[0]=new e.RTCSessionDescription({type:t.type,sdp:n}):t.sdp=n}return n.apply(this,arguments)}}function Hg(e,t){if(!(e.RTCPeerConnection&&e.RTCPeerConnection.prototype))return;let n=e.RTCPeerConnection.prototype.addIceCandidate;n&&n.length!==0&&(e.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(t.browser===`chrome`&&t.version<78||t.browser===`firefox`&&t.version<68||t.browser===`safari`)&&arguments[0]&&arguments[0].candidate===``?Promise.resolve():n.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Ug(e,t){if(!(e.RTCPeerConnection&&e.RTCPeerConnection.prototype))return;let n=e.RTCPeerConnection.prototype.setLocalDescription;n&&n.length!==0&&(e.RTCPeerConnection.prototype.setLocalDescription=function(){let e=arguments[0]||{};if(typeof e!=`object`||e.type&&e.sdp)return n.apply(this,arguments);if(e={type:e.type,sdp:e.sdp},!e.type)switch(this.signalingState){case`stable`:case`have-local-offer`:case`have-remote-pranswer`:e.type=`offer`;break;default:e.type=`answer`}return e.sdp||e.type!==`offer`&&e.type!==`answer`?n.apply(this,[e]):(e.type===`offer`?this.createOffer:this.createAnswer).apply(this).then(e=>n.apply(this,[e]))})}function Wg({window:e}={},t={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let n=Gh,r=qh(e),i={browserDetails:r,commonShim:Pg,extractVersion:Vh,disableLog:Uh,disableWarnings:Wh,sdp:Fg};switch(r.browser){case`chrome`:if(!eg||!sg||!t.shimChrome)return n(`Chrome shim is not included in this adapter release.`),i;if(r.version===null)return n(`Chrome shim can not determine version, not shimming.`),i;n(`adapter.js shimming chrome.`),i.browserShim=eg,Hg(e,r),Ug(e,r),$h(e,r),tg(e,r),sg(e,r),ng(e,r),og(e,r),rg(e,r),ig(e,r),cg(e,r),Ig(e,r),Lg(e,r),Bg(e,r),Rg(e,r),zg(e,r),Vg(e,r);break;case`firefox`:if(!dg||!pg||!t.shimFirefox)return n(`Firefox shim is not included in this adapter release.`),i;n(`adapter.js shimming firefox.`),i.browserShim=dg,Hg(e,r),Ug(e,r),lg(e,r),pg(e,r),mg(e,r),fg(e,r),_g(e,r),hg(e,r),gg(e,r),vg(e,r),yg(e,r),bg(e,r),xg(e,r),Sg(e,r),Ig(e,r),Bg(e,r),Rg(e,r),zg(e,r);break;case`safari`:if(!Cg||!t.shimSafari)return n(`Safari shim is not included in this adapter release.`),i;n(`adapter.js shimming safari.`),i.browserShim=Cg,Hg(e,r),Ug(e,r),kg(e,r),jg(e,r),Eg(e,r),wg(e,r),Tg(e,r),Ag(e,r),Dg(e,r),Mg(e,r),Ig(e,r),Lg(e,r),Rg(e,r),zg(e,r),Vg(e,r);break;default:n(`Unsupported browser!`)}return i}var Gg=Wg({window:typeof window>`u`?void 0:window});function Kg(e,t,n,r){Object.defineProperty(e,t,{get:n,set:r,enumerable:!0,configurable:!0})}var qg=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],n=e.byteLength,r=Math.ceil(n/this.chunkedMTU),i=0,a=0;for(;a<n;){let o=Math.min(n,a+this.chunkedMTU),s=e.slice(a,o),c={__peerData:this._dataCount,n:i,data:s,total:r};t.push(c),a=o,i++}return this._dataCount++,t}}};function Jg(e){let t=0;for(let n of e)t+=n.byteLength;let n=new Uint8Array(t),r=0;for(let t of e)n.set(t,r),r+=t.byteLength;return n}var Yg=Gg.default||Gg,Xg=new class{isWebRTCSupported(){return typeof RTCPeerConnection<`u`}isBrowserSupported(){let e=this.getBrowser(),t=this.getVersion();return this.supportedBrowsers.includes(e)?e===`chrome`?t>=this.minChromeVersion:e===`firefox`?t>=this.minFirefoxVersion:e===`safari`&&!this.isIOS&&t>=this.minSafariVersion:!1}getBrowser(){return Yg.browserDetails.browser}getVersion(){return Yg.browserDetails.version||0}isUnifiedPlanSupported(){let e=this.getBrowser(),t=Yg.browserDetails.version||0;if(e===`chrome`&&t<this.minChromeVersion)return!1;if(e===`firefox`&&t>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!(`currentDirection`in RTCRtpTransceiver.prototype))return!1;let n,r=!1;try{n=new RTCPeerConnection,n.addTransceiver(`audio`),r=!0}catch{}finally{n&&n.close()}return r}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<`u`&&[`iPad`,`iPhone`,`iPod`].includes(navigator.platform),this.supportedBrowsers=[`firefox`,`chrome`,`safari`],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Zg=e=>!e||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(e),Qg=()=>Math.random().toString(36).slice(2),$g={iceServers:[{urls:`stun:stun.l.google.com:19302`},{urls:[`turn:eu-0.turn.peerjs.com:3478`,`turn:us-0.turn.peerjs.com:3478`],username:`peerjs`,credential:`peerjsp`}],sdpSemantics:`unified-plan`},e_=new class extends qg{noop(){}blobToArrayBuffer(e,t){let n=new FileReader;return n.onload=function(e){e.target&&t(e.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol===`https:`}constructor(...e){super(...e),this.CLOUD_HOST=`0.peerjs.com`,this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=$g,this.browser=Xg.getBrowser(),this.browserVersion=Xg.getVersion(),this.pack=Ih,this.unpack=Fh,this.supports=function(){let e={browser:Xg.isBrowserSupported(),webRTC:Xg.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!e.webRTC)return e;let t;try{t=new RTCPeerConnection($g),e.audioVideo=!0;let n;try{n=t.createDataChannel(`_PEERJSTEST`,{ordered:!0}),e.data=!0,e.reliable=!!n.ordered;try{n.binaryType=`blob`,e.binaryBlob=!Xg.isIOS}catch{}}catch{}finally{n&&n.close()}}catch{}finally{t&&t.close()}return e}(),this.validateId=Zg,this.randomToken=Qg}},t_=`PeerJS: `,$=new class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let n=[t_,...t];for(let e in n)n[e]instanceof Error&&(n[e]=`(`+n[e].name+`) `+n[e].message);e>=3?console.log(...n):e>=2?console.warn(`WARNING`,...n):e>=1&&console.error(`ERROR`,...n)}constructor(){this._logLevel=0}},n_={},r_=Object.prototype.hasOwnProperty,i_=`~`;function a_(){}Object.create&&(a_.prototype=Object.create(null),new a_().__proto__||(i_=!1));function o_(e,t,n){this.fn=e,this.context=t,this.once=n||!1}function s_(e,t,n,r,i){if(typeof n!=`function`)throw TypeError(`The listener must be a function`);var a=new o_(n,r||e,i),o=i_?i_+t:t;return e._events[o]?e._events[o].fn?e._events[o]=[e._events[o],a]:e._events[o].push(a):(e._events[o]=a,e._eventsCount++),e}function c_(e,t){--e._eventsCount===0?e._events=new a_:delete e._events[t]}function l_(){this._events=new a_,this._eventsCount=0}l_.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)r_.call(t,n)&&e.push(i_?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e},l_.prototype.listeners=function(e){var t=i_?i_+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var r=0,i=n.length,a=Array(i);r<i;r++)a[r]=n[r].fn;return a},l_.prototype.listenerCount=function(e){var t=i_?i_+e:e,n=this._events[t];return n?n.fn?1:n.length:0},l_.prototype.emit=function(e,t,n,r,i,a){var o=i_?i_+e:e;if(!this._events[o])return!1;var s=this._events[o],c=arguments.length,l,u;if(s.fn){switch(s.once&&this.removeListener(e,s.fn,void 0,!0),c){case 1:return s.fn.call(s.context),!0;case 2:return s.fn.call(s.context,t),!0;case 3:return s.fn.call(s.context,t,n),!0;case 4:return s.fn.call(s.context,t,n,r),!0;case 5:return s.fn.call(s.context,t,n,r,i),!0;case 6:return s.fn.call(s.context,t,n,r,i,a),!0}for(u=1,l=Array(c-1);u<c;u++)l[u-1]=arguments[u];s.fn.apply(s.context,l)}else{var d=s.length,f;for(u=0;u<d;u++)switch(s[u].once&&this.removeListener(e,s[u].fn,void 0,!0),c){case 1:s[u].fn.call(s[u].context);break;case 2:s[u].fn.call(s[u].context,t);break;case 3:s[u].fn.call(s[u].context,t,n);break;case 4:s[u].fn.call(s[u].context,t,n,r);break;default:if(!l)for(f=1,l=Array(c-1);f<c;f++)l[f-1]=arguments[f];s[u].fn.apply(s[u].context,l)}}return!0},l_.prototype.on=function(e,t,n){return s_(this,e,t,n,!1)},l_.prototype.once=function(e,t,n){return s_(this,e,t,n,!0)},l_.prototype.removeListener=function(e,t,n,r){var i=i_?i_+e:e;if(!this._events[i])return this;if(!t)return c_(this,i),this;var a=this._events[i];if(a.fn)a.fn!==t||r&&!a.once||n&&a.context!==n||c_(this,i);else{for(var o=0,s=[],c=a.length;o<c;o++)(a[o].fn!==t||r&&!a[o].once||n&&a[o].context!==n)&&s.push(a[o]);s.length?this._events[i]=s.length===1?s[0]:s:c_(this,i)}return this},l_.prototype.removeAllListeners=function(e){var t;return e?(t=i_?i_+e:e,this._events[t]&&c_(this,t)):(this._events=new a_,this._eventsCount=0),this},l_.prototype.off=l_.prototype.removeListener,l_.prototype.addListener=l_.prototype.on,l_.prefixed=i_,l_.EventEmitter=l_,n_=l_;var u_={};Kg(u_,`ConnectionType`,()=>d_),Kg(u_,`PeerErrorType`,()=>f_),Kg(u_,`BaseConnectionErrorType`,()=>p_),Kg(u_,`DataConnectionErrorType`,()=>m_),Kg(u_,`SerializationType`,()=>h_),Kg(u_,`SocketEventType`,()=>g_),Kg(u_,`ServerMessageType`,()=>__);var d_=function(e){return e.Data=`data`,e.Media=`media`,e}({}),f_=function(e){return e.BrowserIncompatible=`browser-incompatible`,e.Disconnected=`disconnected`,e.InvalidID=`invalid-id`,e.InvalidKey=`invalid-key`,e.Network=`network`,e.PeerUnavailable=`peer-unavailable`,e.SslUnavailable=`ssl-unavailable`,e.ServerError=`server-error`,e.SocketError=`socket-error`,e.SocketClosed=`socket-closed`,e.UnavailableID=`unavailable-id`,e.WebRTC=`webrtc`,e}({}),p_=function(e){return e.NegotiationFailed=`negotiation-failed`,e.ConnectionClosed=`connection-closed`,e}({}),m_=function(e){return e.NotOpenYet=`not-open-yet`,e.MessageToBig=`message-too-big`,e}({}),h_=function(e){return e.Binary=`binary`,e.BinaryUTF8=`binary-utf8`,e.JSON=`json`,e.None=`raw`,e}({}),g_=function(e){return e.Message=`message`,e.Disconnected=`disconnected`,e.Error=`error`,e.Close=`close`,e}({}),__=function(e){return e.Heartbeat=`HEARTBEAT`,e.Candidate=`CANDIDATE`,e.Offer=`OFFER`,e.Answer=`ANSWER`,e.Open=`OPEN`,e.Error=`ERROR`,e.IdTaken=`ID-TAKEN`,e.InvalidKey=`INVALID-KEY`,e.Leave=`LEAVE`,e.Expire=`EXPIRE`,e}({}),v_=`1.5.5`,y_=class extends n_.EventEmitter{constructor(e,t,n,r,i,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];let o=e?`wss://`:`ws://`;this._baseUrl=o+t+`:`+n+r+`peerjs?key=`+i}start(e,t){this._id=e;let n=`${this._baseUrl}&id=${e}&token=${t}`;!this._socket&&this._disconnected&&(this._socket=new WebSocket(n+`&version=1.5.5`),this._disconnected=!1,this._socket.onmessage=e=>{let t;try{t=JSON.parse(e.data),$.log(`Server message received:`,t)}catch{$.log(`Invalid server message`,e.data);return}this.emit(g_.Message,t)},this._socket.onclose=e=>{this._disconnected||($.log(`Socket closed.`,e),this._cleanup(),this._disconnected=!0,this.emit(g_.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),$.log(`Socket open`),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){$.log(`Cannot send heartbeat, because socket closed`);return}let e=JSON.stringify({type:__.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(g_.Error,`Invalid message`);return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||=(this._cleanup(),!0)}_cleanup(){this._socket&&=(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),void 0),clearTimeout(this._wsPingTimer)}},b_=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===d_.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let n=this.connection,r={ordered:!!e.reliable},i=t.createDataChannel(n.label,r);n._initializeDataChannel(i),this._makeOffer()}else this.handleSDP(`OFFER`,e.sdp)}_startPeerConnection(){$.log(`Creating RTCPeerConnection.`);let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,n=this.connection.connectionId,r=this.connection.type,i=this.connection.provider;$.log(`Listening for ICE candidates.`),e.onicecandidate=e=>{e.candidate&&e.candidate.candidate&&($.log(`Received ICE candidates for ${t}:`,e.candidate),i.socket.send({type:__.Candidate,payload:{candidate:e.candidate,type:r,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case`failed`:$.log(`iceConnectionState is failed, closing connections to `+t),this.connection.emitError(p_.NegotiationFailed,`Negotiation of connection to `+t+` failed.`),this.connection.close();break;case`closed`:$.log(`iceConnectionState is closed, closing connections to `+t),this.connection.emitError(p_.ConnectionClosed,`Connection to `+t+` closed.`),this.connection.close();break;case`disconnected`:$.log(`iceConnectionState changed to disconnected on the connection with `+t);break;case`completed`:e.onicecandidate=()=>{}}this.connection.emit(`iceStateChanged`,e.iceConnectionState)},$.log(`Listening for data channel`),e.ondatachannel=e=>{$.log(`Received data channel`);let r=e.channel;i.getConnection(t,n)._initializeDataChannel(r)},$.log(`Listening for remote stream`),e.ontrack=e=>{$.log(`Received remote stream`);let r=e.streams[0],a=i.getConnection(t,n);if(a.type===d_.Media){let e=a;this._addStreamToMediaConnection(r,e)}}}cleanup(){$.log(`Cleaning up PeerConnection to `+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!==`closed`,n=!1,r=this.connection.dataChannel;r&&(n=!!r.readyState&&r.readyState!==`closed`),(t||n)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createOffer(this.connection.options.constraints);$.log(`Created offer.`),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform==`function`&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),$.log(`Set localDescription:`,n,`for:${this.connection.peer}`);let r={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===d_.Data){let e=this.connection;r={...r,label:e.label,reliable:e.reliable,serialization:e.serialization}}t.socket.send({type:__.Offer,payload:r,dst:this.connection.peer})}catch(e){e!=`OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer`&&(t.emitError(f_.WebRTC,e),$.log(`Failed to setLocalDescription, `,e))}}catch(e){t.emitError(f_.WebRTC,e),$.log(`Failed to createOffer, `,e)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createAnswer();$.log(`Created answer.`),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform==`function`&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),$.log(`Set localDescription:`,n,`for:${this.connection.peer}`),t.socket.send({type:__.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(e){t.emitError(f_.WebRTC,e),$.log(`Failed to setLocalDescription, `,e)}}catch(e){t.emitError(f_.WebRTC,e),$.log(`Failed to create answer, `,e)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let n=this.connection.peerConnection,r=this.connection.provider;$.log(`Setting remote description`,t);let i=this;try{await n.setRemoteDescription(t),$.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e===`OFFER`&&await i._makeAnswer()}catch(e){r.emitError(f_.WebRTC,e),$.log(`Failed to setRemoteDescription, `,e)}}async handleCandidate(e){$.log(`handleCandidate:`,e);try{await this.connection.peerConnection.addIceCandidate(e),$.log(`Added ICE candidate for:${this.connection.peer}`)}catch(e){this.connection.provider.emitError(f_.WebRTC,e),$.log(`Failed to handleCandidate, `,e)}}_addTracksToConnection(e,t){if($.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return $.error(`Your browser does't support RTCPeerConnection#addTrack. Ignored.`);e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){$.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},x_=class extends n_.EventEmitter{emitError(e,t){$.error(`Error:`,t),this.emit(`error`,new S_(`${e}`,t))}},S_=class extends Error{constructor(e,t){typeof t==`string`?super(t):(super(),Object.assign(this,t)),this.type=e}},C_=class extends x_{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}},w_=class e extends C_{static#e=this.ID_PREFIX=`mc_`;get type(){return d_.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(t,n,r){super(t,n,r),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||e.ID_PREFIX+e_.randomToken(),this._negotiator=new b_(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{$.log(`DC#${this.connectionId} dc connection success`),this.emit(`willCloseOnRemote`)},this.dataChannel.onclose=()=>{$.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){$.log(`Receiving stream`,e),this._remoteStream=e,super.emit(`stream`,e)}handleMessage(e){let t=e.type,n=e.payload;switch(e.type){case __.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case __.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:$.warn(`Unrecognized message type:${t} from peer:${this.peer}`)}}answer(e,t={}){if(this._localStream){$.warn(`Local stream already exists on this MediaConnection. Are you answering a call twice?`);return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let n=this.provider._getMessages(this.connectionId);for(let e of n)this.handleMessage(e);this._open=!0}close(){this._negotiator&&=(this._negotiator.cleanup(),null),this._localStream=null,this._remoteStream=null,this.provider&&=(this.provider._removeConnection(this),null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit(`close`))}},T_=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?`https`:`http`,{host:n,port:r,path:i,key:a}=this._options,o=new URL(`${t}://${n}:${r}${i}${a}/${e}`);return o.searchParams.set(`ts`,`${Date.now()}${Math.random()}`),o.searchParams.set(`version`,v_),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest(`id`);if(e.status!==200)throw Error(`Error. Status:${e.status}`);return e.text()}catch(e){$.error(`Error retrieving ID`,e);let t=``;throw this._options.path===`/`&&this._options.host!==e_.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),Error(`Could not get an ID from the server.`+t)}}async listAllPeers(){try{let e=await this._buildRequest(`peers`);if(e.status!==200){if(e.status===401){let e=``;throw e=this._options.host===e_.CLOUD_HOST?`It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.`:"You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",Error(`It doesn't look like you have permission to list peers IDs. `+e)}throw Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw $.error(`Error retrieving list peers`,e),Error(`Could not get list peers from the server.`+e)}}},E_=class e extends C_{static#e=this.ID_PREFIX=`dc_`;static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return d_.Data}constructor(t,n,r){super(t,n,r),this.connectionId=this.options.connectionId||e.ID_PREFIX+Qg(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new b_(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{$.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit(`open`)},this.dataChannel.onmessage=e=>{$.log(`DC#${this.connectionId} dc onmessage:`,e.data)},this.dataChannel.onclose=()=>{$.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){e?.flush?this.send({__peerData:{type:`close`}}):(this._negotiator&&=(this._negotiator.cleanup(),null),this.provider&&=(this.provider._removeConnection(this),null),this.dataChannel&&=(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,null),this.open&&(this._open=!1,super.emit(`close`)))}send(e,t=!1){if(!this.open)this.emitError(m_.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");else return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case __.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case __.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:$.warn(`Unrecognized message type:`,e.type,`from peer:`,this.peer)}}},D_=class extends E_{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType=`arraybuffer`,this.dataChannel.addEventListener(`message`,e=>this._handleDataMessage(e))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>E_.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(e){return $.error(`DC#:${this.connectionId} Error when sending:`,e),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){e?.flush?this.send({__peerData:{type:`close`}}):(this._buffer=[],this._bufferSize=0,super.close())}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},O_=class extends D_{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new qg,this.serialization=h_.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=Fh(e),n=t.__peerData;if(n){if(n.type===`close`){this.close();return}this._handleChunk(t)}else this.emit(`data`,t)}_handleChunk(e){let t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];let e=Jg(n.data);this._handleDataMessage({data:e})}}_send(e,t){let n=Ih(e);if(n instanceof Promise)return this._send_blob(n);!t&&n.byteLength>this.chunker.chunkedMTU?this._sendChunks(n):this._bufferedSend(n)}async _send_blob(e){let t=await e;t.byteLength>this.chunker.chunkedMTU?this._sendChunks(t):this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);$.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let e of t)this.send(e,!0)}},k_=class extends D_{_handleDataMessage({data:e}){super.emit(`data`,e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=h_.None}},A_=class extends D_{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),n=t.__peerData;n&&n.type===`close`?this.close():this.emit(`data`,t)}_send(e,t){let n=this.encoder.encode(this.stringify(e));n.byteLength>=e_.chunkedMTU?this.emitError(m_.MessageToBig,`Message too big for JSON channel`):this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=h_.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}},j_=class e extends x_{static#e=this.DEFAULT_KEY=`peerjs`;get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(t,n){super(),this._serializers={raw:k_,json:A_,binary:O_,"binary-utf8":O_,default:O_},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let r;t&&t.constructor==Object?n=t:t&&(r=t.toString()),n={debug:0,host:e_.CLOUD_HOST,port:e_.CLOUD_PORT,path:`/`,key:e.DEFAULT_KEY,token:e_.randomToken(),config:e_.defaultConfig,referrerPolicy:`strict-origin-when-cross-origin`,serializers:{},...n},this._options=n,this._serializers={...this._serializers,...this.options.serializers},this._options.host===`/`&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!==`/`&&(this._options.path=`/`+this._options.path),this._options.path[this._options.path.length-1]!==`/`&&(this._options.path+=`/`)),this._options.secure===void 0&&this._options.host!==e_.CLOUD_HOST?this._options.secure=e_.isSecure():this._options.host==e_.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&$.setLogFunction(this._options.logFunction),$.logLevel=this._options.debug||0,this._api=new T_(n),this._socket=this._createServerConnection(),!e_.supports.audioVideo&&!e_.supports.data?this._delayedAbort(f_.BrowserIncompatible,`The current browser does not support WebRTC`):r&&!e_.validateId(r)?this._delayedAbort(f_.InvalidID,`ID "${r}" is invalid`):r?this._initialize(r):this._api.retrieveId().then(e=>this._initialize(e)).catch(e=>this._abort(f_.ServerError,e))}_createServerConnection(){let e=new y_(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(g_.Message,e=>{this._handleMessage(e)}),e.on(g_.Error,e=>{this._abort(f_.SocketError,e)}),e.on(g_.Disconnected,()=>{this.disconnected||(this.emitError(f_.Network,`Lost connection to server.`),this.disconnect())}),e.on(g_.Close,()=>{this.disconnected||this._abort(f_.SocketClosed,`Underlying socket is already closed.`)}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,n=e.payload,r=e.src;switch(t){case __.Open:this._lastServerId=this.id,this._open=!0,this.emit(`open`,this.id);break;case __.Error:this._abort(f_.ServerError,n.msg);break;case __.IdTaken:this._abort(f_.UnavailableID,`ID "${this.id}" is taken`);break;case __.InvalidKey:this._abort(f_.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case __.Leave:$.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case __.Expire:this.emitError(f_.PeerUnavailable,`Could not connect to peer ${r}`);break;case __.Offer:{let e=n.connectionId,t=this.getConnection(r,e);if(t&&(t.close(),$.warn(`Offer received for existing Connection ID:${e}`)),n.type===d_.Media){let i=new w_(r,this,{connectionId:e,_payload:n,metadata:n.metadata});t=i,this._addConnection(r,t),this.emit(`call`,i)}else if(n.type===d_.Data){let i=new this._serializers[n.serialization](r,this,{connectionId:e,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});t=i,this._addConnection(r,t),this.emit(`connection`,i)}else{$.warn(`Received malformed connection type:${n.type}`);return}let i=this._getMessages(e);for(let e of i)t.handleMessage(e);break}default:{if(!n){$.warn(`You received a malformed message from ${r} of type ${t}`);return}let i=n.connectionId,a=this.getConnection(r,i);a&&a.peerConnection?a.handleMessage(e):i?this._storeMessage(i,e):$.warn(`You received an unrecognized message:`,e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:`default`,...t},this.disconnected){$.warn(`You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available.`),this.emitError(f_.Disconnected,`Cannot connect to new Peer after disconnecting from server.`);return}let n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){$.warn(`You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect.`),this.emitError(f_.Disconnected,`Cannot connect to new Peer after disconnecting from server.`);return}if(!t){$.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let r=new w_(e,this,{...n,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){$.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let n=this._connections.get(e);if(!n)return null;for(let e of n)if(e.connectionId===t)return e;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){$.error(`Aborting!`),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||($.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit(`close`))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let e of t)e.close()}disconnect(){if(this.disconnected)return;let e=this.id;$.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit(`disconnected`,e)}reconnect(){if(this.disconnected&&!this.destroyed)$.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else if(this.destroyed)throw Error(`This peer cannot reconnect to the server. It has already been destroyed.`);else if(!this.disconnected&&!this.open)$.error(`In a hurry? We're still trying to make the initial connection!`);else throw Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}listAllPeers(e=e=>{}){this._api.listAllPeers().then(t=>e(t)).catch(e=>this._abort(f_.ServerError,e))}},M_=`derrape-v1-`,N_=`ABCDEFGHJKLMNPQRSTUVWXYZ23456789`,P_=()=>{let e=``;for(let t=0;t<6;t++)e+=N_[Math.floor(Math.random()*32)];return e},F_=e=>e.slice(0,3)+`-`+e.slice(3),I_=e=>e.toUpperCase().replace(/[^A-Z0-9]/g,``).slice(0,6);function L_(e){return new Promise((t,n)=>{let r=e?new j_(e,{debug:0}):new j_({debug:0}),i=!1,a=setTimeout(()=>{i||(i=!0,r.destroy(),n(Error(`timeout`)))},12e3);r.on(`open`,()=>{i||(i=!0,clearTimeout(a),t(r))}),r.on(`error`,e=>{i||(i=!0,clearTimeout(a),r.destroy(),n(e))})})}function R_(e){let t=e?.type;return t===`peer-unavailable`?`No existe una sala con ese código (o el host la cerró).`:t===`unavailable-id`?`No se pudo crear la sala. Probá de nuevo.`:t===`browser-incompatible`?`Este navegador no permite jugar online.`:e?.message===`timeout`||t===`network`||t===`server-error`||t===`socket-error`?`No se pudo conectar al servicio online. Revisá tu conexión a internet.`:e?.message||`Error de conexión.`}var z_=class{rel=null;st=null;id;constructor(e){this.id=e}send(e,t=!1){let n=t&&this.st?.open?this.st:this.rel;n?.open&&n.send(e)}close(){try{this.rel?.close(),this.st?.close()}catch{}}},B_=class e{peer;code=``;myId=``;isHost=!1;settings;players=[];links=new Map;hostLink=null;onChange=null;onChat=null;onStart=null;onBack=null;onClosed=null;onGame=null;onLeave=null;onPings=null;pingTimer=0;closed=!1;static async host(t,n,r){let i=new e;i.isHost=!0,i.settings=t;let a;for(let e=0;e<4;e++){i.code=P_();try{i.peer=await L_(M_+i.code);break}catch(e){if(a=e,e.type!==`unavailable-id`)throw e}}if(!i.peer)throw a;return i.myId=`host`,i.players=[{id:`host`,name:n,car:r,ready:!0,host:!0,ping:0}],i.peer.on(`connection`,e=>i.accept(e)),i.peer.on(`disconnected`,()=>{i.closed||i.peer.reconnect()}),i.pingTimer=window.setInterval(()=>{i.broadcast({t:`ping`,at:performance.now()});let e={};for(let t of i.players)e[t.id]=t.ping;i.broadcast({t:`pings`,p:e}),i.onPings?.()},2e3),i}accept(e){let t=e.peer,n=this.links.get(t);n||(n=new z_(t),this.links.set(t,n)),e.label===`st`?n.st=e:n.rel=e,e.on(`data`,e=>this.hostReceive(t,e)),e.label!==`st`&&e.on(`close`,()=>this.dropPlayer(t,`salió de la sala`))}hostReceive(e,t){let n=this.links.get(e);if(!n)return;let r=this.players.find(t=>t.id===e);if(t.t===`hello`){if(this.settings.password&&t.password!==this.settings.password){n.send({t:`denied`,reason:`Contraseña incorrecta.`}),setTimeout(()=>n.close(),300);return}if(this.players.length>=this.settings.maxPlayers){n.send({t:`denied`,reason:`La sala está llena.`}),setTimeout(()=>n.close(),300);return}let r=(t.name||`Piloto`).slice(0,16);this.players.push({id:e,name:r,car:t.car,ready:!1,host:!1,ping:0}),n.send({t:`welcome`,id:e,settings:this.settings,players:this.players}),this.broadcastPlayers(),this.sysChat(`${r} entró a la sala.`)}else if(r)switch(t.t){case`car`:r.car=t.car,r.ready=!1,this.broadcastPlayers();break;case`ready`:r.ready=t.ready,this.broadcastPlayers();break;case`chat`:this.chat(r.name,t.text.slice(0,200));break;case`pong`:r.ping=Math.round(performance.now()-t.at);break;case`g`:this.onGame?.(e,t.m),t.m.t===`st`&&this.broadcast({t:`g`,from:e,m:t.m},!1,e)}}dropPlayer(e,t){let n=this.players.find(t=>t.id===e);this.links.get(e)?.close(),this.links.delete(e),n&&(this.players=this.players.filter(t=>t.id!==e),this.broadcastPlayers(),this.sysChat(`${n.name} ${t}.`),this.onLeave?.(e))}kick(e){this.links.get(e)?.send({t:`kick`}),setTimeout(()=>this.dropPlayer(e,`fue expulsado`),200)}updateSettings(e){this.settings=e;for(let e of this.players)e.host||(e.ready=!1);this.broadcast({t:`settings`,settings:e}),this.broadcastPlayers()}start(){let e={};this.players.forEach((t,n)=>{e[t.id]=n}),this.broadcast({t:`start`,slots:e,settings:this.settings,players:this.players}),this.onStart?.(e)}backToLobby(){for(let e of this.players)e.host||(e.ready=!1);this.broadcast({t:`back`}),this.broadcastPlayers(),this.onBack?.()}broadcastPlayers(){this.broadcast({t:`players`,players:this.players}),this.onChange?.()}broadcast(e,t=!1,n){for(let[r,i]of this.links)r!==n&&this.players.some(e=>e.id===r)&&i.send(e,t)}sysChat(e){this.broadcast({t:`chat`,from:``,text:e,sys:!0}),this.onChat?.(``,e,!0)}chat(e,t){this.broadcast({t:`chat`,from:e,text:t}),this.onChat?.(e,t,!1)}static async join(t,n,r,i){let a=new e;a.code=I_(t),a.peer=await L_();let o=M_+a.code,s=new z_(o);return a.hostLink=s,new Promise((e,t)=>{let c=!1,l=e=>{c||(c=!0,a.close(),t(e))};a.peer.on(`error`,l);let u=a.peer.connect(o,{label:`rel`,reliable:!0,serialization:`json`}),d=a.peer.connect(o,{label:`st`,reliable:!1,serialization:`json`});s.rel=u,s.st=d;let f=setTimeout(()=>l(Error(`No se pudo conectar con el host. Revisá el código o probá de nuevo.`)),15e3),p=t=>{let n=t;n.t===`welcome`&&!c?(c=!0,clearTimeout(f),a.myId=n.id,a.settings=n.settings,a.players=n.players,e(a)):n.t===`denied`?(clearTimeout(f),l(Error(n.reason))):a.clientReceive(n)};u.on(`data`,p),d.on(`data`,p),u.on(`open`,()=>s.send({t:`hello`,name:r,car:i,password:n})),u.on(`close`,()=>{c?a.onClosed?.(`El host cerró la sala o se perdió la conexión.`):l(Error(`El host rechazó la conexión.`))})})}clientReceive(e){switch(e.t){case`players`:this.players=e.players,this.onChange?.();break;case`settings`:this.settings=e.settings,this.onChange?.();break;case`chat`:this.onChat?.(e.from,e.text,!!e.sys);break;case`kick`:this.onClosed?.(`El host te echó de la sala.`),this.close();break;case`start`:this.settings=e.settings,this.players=e.players,this.onStart?.(e.slots);break;case`back`:this.onBack?.();break;case`ping`:this.hostLink?.send({t:`pong`,at:e.at});break;case`pings`:for(let t of this.players)t.ping=e.p[t.id]??t.ping;this.onPings?.();break;case`g`:this.onGame?.(e.from??`host`,e.m)}}sendChat(e){if(e=e.trim().slice(0,200),!e)return;let t=this.players.find(e=>e.id===this.myId);this.isHost?this.chat(t?.name??`Host`,e):this.hostLink?.send({t:`chat`,from:``,text:e})}setCar(e){let t=this.players.find(e=>e.id===this.myId);t&&(t.car=e),this.isHost?this.broadcastPlayers():this.hostLink?.send({t:`car`,car:e})}setReady(e){this.isHost||this.hostLink?.send({t:`ready`,ready:e})}sendGame(e,t){this.isHost?this.broadcast({t:`g`,from:`host`,m:e},t):this.hostLink?.send({t:`g`,m:e},t)}close(){if(!this.closed){this.closed=!0,clearInterval(this.pingTimer);for(let e of this.links.values())e.close();this.hostLink?.close();try{this.peer?.destroy()}catch{}}}},V_=[`free`,`battle`,`race`,`tandem`],H_=null,U_=[],W_=!1,G_=()=>({name:`${Q(`Sala de`)} ${z.name}`,trackId:`ar`,reversed:!1,mode:`battle`,laps:2,collisions:!0,maxClass:`S`,maxPlayers:8,password:``});function K_(e){H_=e,U_=[],e.onChat=(e,t,n)=>{U_.push({from:e,text:t,sys:n}),U_.length>80&&U_.shift(),W_&&$t(n?t:`${e}: ${t}`,`info`),window.dispatchEvent(new Event(`derrape-sala`))},e.onChange=()=>window.dispatchEvent(new Event(`derrape-sala`)),e.onPings=()=>window.dispatchEvent(new Event(`derrape-pings`)),e.onStart=e=>{Xt(`online-race`,{slots:e})},e.onBack=()=>{W_&&($t(Q(`El host volvió a la sala.`),`info`),Xt(`room`))},e.onClosed=e=>{H_?.close(),H_=null,W_=!1,Xt(`online`),nn(`<h2>${Q(`Sala cerrada`)}</h2><p>${V(Q(e))}</p>`,[{text:Q(`Aceptar`),cls:`btn-pri`}])}}function q_(){H_?.close(),H_=null,W_=!1}function J_(e,t){let n=Zt(`div`,`opciones-sala`),r=()=>{n.innerHTML=`
      <div class="opcion"><span>${Q(`Pista`)}</span><select data-f="trackId">${_.map(t=>`<option value="${t.id}" ${t.id===e.trackId?`selected`:``}>${t.flag} ${V(t.country)} — ${V(t.name)}</option>`).join(``)}</select></div>
      <div class="opcion"><span>${Q(`Sentido`)}</span><div class="segmento"><button data-rev="0" class="${e.reversed?``:`activo`}">${Q(`Normal`)}</button><button data-rev="1" class="${e.reversed?`activo`:``}">${Q(`Invertido`)}</button></div></div>
      <div class="opcion"><span>${Q(`Modo`)}</span><select data-f="mode">${V_.map(t=>`<option value="${t}" ${t===e.mode?`selected`:``}>${Q(_h[t])}</option>`).join(``)}</select></div>
      <div class="opcion"><span>${Q(`Vueltas`)}</span><select data-f="laps">${[1,2,3,4,5].map(t=>`<option ${t===e.laps?`selected`:``}>${t}</option>`).join(``)}</select></div>
      <div class="opcion"><span>${Q(`Choques entre autos`)}</span><input type="checkbox" data-f="collisions" ${e.collisions?`checked`:``}></div>
      <div class="opcion"><span>${Q(`Clase máxima`)}<small>${Q(`Según el índice de rendimiento (PI) del auto.`)}</small></span><select data-f="maxClass">${Ee.map(t=>`<option ${t===e.maxClass?`selected`:``}>${t}</option>`).join(``)}</select></div>
      <div class="opcion"><span>${Q(`Jugadores máximos`)}</span><select data-f="maxPlayers">${[2,3,4,5,6,7,8].map(t=>`<option ${t===e.maxPlayers?`selected`:``}>${t}</option>`).join(``)}</select></div>
      <div class="opcion"><span>${Q(`Contraseña`)}<small>${Q(`Vacía = cualquiera con el código puede entrar.`)}</small></span><input type="text" maxlength="20" data-f="password" value="${V(e.password)}" translate="no" placeholder="${Q(`(sin contraseña)`)}"></div>`,n.querySelectorAll(`[data-f]`).forEach(n=>{n.addEventListener(`change`,()=>{let r=n.dataset.f,i=n instanceof HTMLInputElement&&n.type===`checkbox`?n.checked:n.value;(r===`laps`||r===`maxPlayers`)&&(i=Number(i)),e={...e,[r]:i},t(e)})}),n.querySelectorAll(`[data-rev]`).forEach(n=>n.addEventListener(`click`,()=>{H(),e={...e,reversed:n.dataset.rev===`1`},t(e),r()}))};return r(),n}Yt(`online`,(e,t)=>{let n=Zt(`div`,`pantalla`,`
    <div class="barra-sup capa"><button class="volver" data-back>←</button><h2>${Q(`Online`)}</h2></div>
    <div class="contenido capa">
      <div class="tarjeta" style="margin-bottom:1rem"><div class="opcion"><span>${Q(`Tu nombre`)}</span><input type="text" class="nombre" maxlength="16" value="${V(z.name)}" translate="no"></div>
        <p class="suave" style="font-size:.85rem;margin-top:.4rem">${Q(`Creá una sala y pasales el código a tus amigos. No hace falta abrir puertos ni instalar nada: la conexión es directa entre navegadores. Hasta 8 jugadores.`)}</p></div>
      <div class="dos-col">
        <div class="tarjeta"><h3>${Q(`Unirse a una sala`)}</h3>
          <div class="opcion"><span>${Q(`Código`)}</span><input type="text" class="codigo" maxlength="7" placeholder="ABC-123" translate="no" style="text-transform:uppercase;letter-spacing:.2em;font-weight:800"></div>
          <div class="opcion"><span>${Q(`Contraseña`)}<small>${Q(`Solo si la sala tiene.`)}</small></span><input type="text" class="clave" maxlength="20" translate="no"></div>
          <button class="btn btn-pri" data-join style="margin-top:.8rem;width:100%">${Q(`Entrar`)}</button>
        </div>
        <div class="tarjeta crear"><h3>${Q(`Crear sala`)}</h3>
          <div class="form"></div>
          <button class="btn btn-pri" data-create style="margin-top:.8rem;width:100%">${Q(`Crear sala`)}</button>
        </div>
      </div>
    </div>`);e.appendChild(n);let r={...G_(),...L(`sala`,{})};r.password=``,n.querySelector(`.form`).appendChild(J_(r,e=>{r=e,R(`sala`,{...e,password:``})}));let i=n.querySelector(`.nombre`),a=n.querySelector(`.codigo`),o=n.querySelector(`.clave`);typeof t.code==`string`&&(a.value=F_(I_(t.code))),a.addEventListener(`input`,()=>{let e=I_(a.value);a.value=e.length>3?F_(e):e});let s=()=>je(e=>{e.name=i.value.trim().slice(0,16)||e.name}),c=!1,l=(e,t=``)=>{c=e,n.querySelectorAll(`[data-join],[data-create]`).forEach(t=>{t.disabled=e}),e&&t&&$t(t,`info`)};n.addEventListener(`click`,async e=>{let t=e.target;if(t.closest(`[data-back]`))H(),Xt(`menu`);else if(!c){if(t.closest(`[data-join]`)){H();let e=I_(a.value);if(e.length!==6){$t(Q(`El código tiene 6 letras o números.`),`bad`);return}s(),l(!0,Q(`Conectando…`));try{K_(await B_.join(e,o.value,z.name,Me())),$e(`money`),Xt(`room`)}catch(e){l(!1),nn(`<h2>${Q(`No se pudo entrar`)}</h2><p>${V(Q(R_(e)))}</p>`,[{text:Q(`Aceptar`),cls:`btn-pri`}])}}else if(t.closest(`[data-create]`)){H(),s(),l(!0,Q(`Creando sala…`));try{K_(await B_.host({...r,name:`${Q(`Sala de`)} ${z.name}`},z.name,Me())),Xt(`room`)}catch(e){l(!1),nn(`<h2>${Q(`No se pudo crear la sala`)}</h2><p>${V(Q(R_(e)))}</p>`,[{text:Q(`Aceptar`),cls:`btn-pri`}])}}}}),a.addEventListener(`keydown`,e=>{e.key===`Enter`&&n.querySelector(`[data-join]`).click()})}),Yt(`room`,e=>{let t=H_;if(!t){Xt(`online`);return}W_=!1;let n=Zt(`div`,`pantalla`,`
    <div class="barra-sup capa"><button class="volver" data-back>←</button><h2 translate="no">${V(t.settings.name)}</h2></div>
    <div class="contenido capa"><div class="dos-col">
      <div>
        <div class="tarjeta">
          <h3>${Q(`Código de la sala`)}</h3>
          <div class="codigo-sala" data-copy translate="no" title="${Q(`Copiar`)}">${F_(t.code)}</div>
          <div class="fila" style="justify-content:center;margin-top:.6rem">
            <button class="btn chico btn-sec" data-copy>📋 ${Q(`Copiar código`)}</button>
            <button class="btn chico btn-sec" data-link>🔗 ${Q(`Copiar enlace`)}</button>
          </div>
          <p class="suave clave-info" style="text-align:center;font-size:.85rem;margin-top:.5rem"></p>
        </div>
        <div class="tarjeta"><h3>${Q(`Jugadores`)} <span class="cuenta"></span></h3><div class="jugadores"></div></div>
        <div class="tarjeta"><h3>${Q(`Tu auto`)}</h3><div class="opcion"><span>${Q(`Auto`)}</span><select class="mi-auto" translate="no"></select></div><p class="aviso-clase suave" style="font-size:.85rem"></p></div>
      </div>
      <div>
        <div class="tarjeta"><h3>${Q(`Partida`)}</h3><div class="ajustes-sala"></div></div>
        <div class="tarjeta"><h3>${Q(`Chat`)}</h3>
          <div class="chat-log" translate="no"></div>
          <div class="fila" style="margin-top:.5rem"><input type="text" class="chat-in" maxlength="200" placeholder="${Q(`Escribí un mensaje…`)}" style="flex:1" translate="no"><button class="btn chico" data-send>${Q(`Enviar`)}</button></div>
        </div>
        <div class="fila" style="margin-top:1rem;justify-content:flex-end"><button class="btn btn-pri accion" style="min-width:12rem"></button></div>
      </div>
    </div></div>`);e.appendChild(n);let r=n.querySelector(`.jugadores`),i=n.querySelector(`.chat-log`),a=n.querySelector(`.chat-in`),o=n.querySelector(`.accion`),s=n.querySelector(`.mi-auto`),c=n.querySelector(`.ajustes-sala`),l=!1,u=()=>t.players.find(e=>e.id===t.myId),d=(e=Me())=>I(Te(e).cls,t.settings.maxClass),f=()=>{n.querySelector(`.cuenta`).textContent=`${t.players.length}/${t.settings.maxPlayers}`,r.innerHTML=t.players.map(e=>{let n=Te(e.car),r=I(n.cls,t.settings.maxClass),i=e.host?`<span class="suave">👑 ${Q(`Host`)}</span>`:e.ready?`<span class="listo">✔ ${Q(`Listo`)}</span>`:`<span class="suave">${Q(`Esperando`)}</span>`;return`<div class="jugador ${e.id===t.myId?`yo`:``}">
        <span translate="no"><b>${V(e.name)}</b>${e.id===t.myId?` <small class="suave">(${Q(`vos`)})</small>`:``}<br><small class="suave">${V(y(e.car.carId).name)} · <span class="clase clase-${n.cls}">${n.cls}</span> ${n.pi}${r?``:` ⚠`}</small></span>
        <small class="suave">${e.host?``:e.ping+` ms`}</small>
        ${i}
        ${t.isHost&&!e.host?`<button class="btn chico btn-sec" data-kick="${V(e.id)}" title="${Q(`Echar`)}">✕</button>`:`<span></span>`}
      </div>`}).join(``)},p=()=>{i.innerHTML=U_.map(e=>e.sys?`<div class="sis">${V(e.text)}</div>`:`<div><b>${V(e.from)}:</b> ${V(e.text)}</div>`).join(``),i.scrollTop=i.scrollHeight},m=()=>{let e=t.settings,r=x(e.trackId);n.querySelector(`.clave-info`).textContent=e.password?`🔒 ${Q(`Con contraseña`)}: ${e.password}`:Q(`Pasale el código a tus amigos para que entren.`),t.isHost?c.firstChild||c.appendChild(J_(e,e=>{t.updateSettings(e),R(`sala`,{...e,password:``}),_()})):c.innerHTML=`<dl class="datos">
        <dt>${Q(`Pista`)}</dt><dd>${r.flag} ${V(r.country)} — <span translate="no">${V(r.name)}</span>${e.reversed?` (${Q(`invertida`)})`:``}</dd>
        <dt>${Q(`Modo`)}</dt><dd>${Q(_h[e.mode])}</dd>
        <dt>${Q(`Vueltas`)}</dt><dd>${e.laps}</dd>
        <dt>${Q(`Choques`)}</dt><dd>${e.collisions?Q(`Sí`):Q(`No`)}</dd>
        <dt>${Q(`Clase máxima`)}</dt><dd><span class="clase clase-${e.maxClass}">${e.maxClass}</span></dd>
      </dl>`},h=()=>{s.innerHTML=Object.entries(z.cars).map(([e,n])=>{let r=Te(n);return`<option value="${V(e)}" ${e===z.current?`selected`:``}>${V(y(n.carId).name)} — ${r.cls} ${r.pi}${I(r.cls,t.settings.maxClass)?``:` ⚠`}</option>`}).join(``),n.querySelector(`.aviso-clase`).textContent=d()?Q(`Para cambiar pintura o piezas usá el garage antes de entrar.`):`⚠ ${Q(`Tu auto supera la clase máxima de la sala`)} (${t.settings.maxClass}). ${Q(`Elegí otro.`)}`},g=()=>{if(t.isHost){let e=t.players.filter(e=>!e.host).filter(e=>!e.ready).length,n=t.players.filter(e=>!I(Te(e.car).cls,t.settings.maxClass)).length;o.textContent=Q(`Empezar`),o.disabled=e>0||n>0,o.title=n?Q(`Hay autos que superan la clase máxima.`):e?Q(`Faltan jugadores listos.`):``}else l=!!u()?.ready,o.textContent=Q(l?`No estoy listo`:`¡Listo!`),o.disabled=!d()},_=()=>{f(),p(),m(),h(),g()},v=()=>_(),b=()=>f();window.addEventListener(`derrape-sala`,v),window.addEventListener(`derrape-pings`,b),_();let S=()=>{t.sendChat(a.value),a.value=``};a.addEventListener(`keydown`,e=>{e.key===`Enter`&&S()}),s.addEventListener(`change`,()=>{je(e=>{e.current=s.value}),t.setCar(Me()),_()});let C=async e=>{try{await navigator.clipboard.writeText(e),$t(Q(`Copiado`),`ok`)}catch{$t(e,`info`)}};return n.addEventListener(`click`,e=>{let n=e.target;if(n.closest(`[data-back]`)){H();let e=()=>{q_(),Xt(`online`)};t.isHost&&t.players.length>1?nn(`<h2>${Q(`¿Cerrar la sala?`)}</h2><p>${Q(`Si el host sale, la sala se cierra para todos.`)}</p>`,[{text:Q(`Cancelar`),cls:`btn-sec`},{text:Q(`Cerrar sala`),cls:`btn-pri`,action:e}]):e();return}if(n.closest(`[data-copy]`)){C(F_(t.code));return}if(n.closest(`[data-link]`)){let e=new URL(location.href);e.search=``,e.searchParams.set(`sala`,t.code),C(e.toString());return}if(n.closest(`[data-send]`)){S();return}let r=n.closest(`[data-kick]`);r?(H(),t.kick(r.dataset.kick)):n.closest(`.accion`)&&(H(),t.isHost?t.start():t.setReady(!l))}),()=>{window.removeEventListener(`derrape-sala`,v),window.removeEventListener(`derrape-pings`,b)}}),Yt(`online-race`,(e,t)=>{let n=H_;if(!n){Xt(`online`);return}W_=!0;let r=t.slots,i=n.settings,a={role:n.isHost?`host`:`client`,localId:n.myId,players:n.players.filter(e=>r[e.id]!==void 0).map(e=>({id:e.id,name:e.name,car:e.car,slot:r[e.id]})),collisions:i.collisions,send:(e,t)=>n.sendGame(e,!!t),onMessage:null,onLeave:null};n.onGame=(e,t)=>a.onMessage?.(e,t),n.onLeave=e=>a.onLeave?.(e);let o=n.players.find(e=>e.id===n.myId),s=new yh(e,{trackId:i.trackId,reversed:i.reversed,mode:i.mode,laps:i.laps,car:o?.car??Me(),name:o?.name??z.name,online:a,onExit:()=>{W_=!1,H_&&(n.isHost&&n.backToLobby(),Xt(`room`))}}),c=()=>{if(document.querySelector(`.chat-carrera`))return;let e=Zt(`div`,`chat-carrera`,`<input type="text" maxlength="200" placeholder="${Q(`Mensaje… (Enter envía, Esc cierra)`)}" translate="no">`);document.body.appendChild(e);let t=e.querySelector(`input`);t.focus();let r=()=>e.remove();t.addEventListener(`keydown`,e=>{e.stopPropagation(),e.key===`Enter`&&(n.sendChat(t.value),r()),e.key===`Escape`&&r()}),t.addEventListener(`keyup`,e=>e.stopPropagation()),t.addEventListener(`blur`,r)};return window.addEventListener(`derrape-chat`,c),()=>{W_=!1,window.removeEventListener(`derrape-chat`,c),document.querySelector(`.chat-carrera`)?.remove(),n.onGame=null,n.onLeave=null,s.dispose()}});var Y_=document.getElementById(`app`);uh(document.body),Jt(Y_),Ke();var X_=new URLSearchParams(location.search).get(`sala`);X_?(history.replaceState(null,``,location.pathname),Xt(`online`,{code:X_})):Xt(`menu`);