/* Her retter du projekterne på forsiden og projektoversigten.
   n = navn, m = fag/type, t = tekst, u = link, b = billede i Images/ny, p = baggrundsfarve, i = tekstfarve
   De fire første vises stort på forsiden og skal have "lag" (billederne, der flyder). */
// lag: [billede, venstre %, top %, bredde vw, dybde, rotation, klasse, mobil: venstre %, top %, bredde vw]
const PROJEKTER=[
 {n:'FanModus',m:'Eksamen, Dynamic User Interface',t:"Redesign af BVB's FanModus, så 90 telefonfri minutter ender i en fejring, fans husker.",u:'projects/fanmodus.html',b:'k-fanmodus',p:'#ffe500',i:'#14120a',
  lag:[['fm1',50,17,15,.5,-9,'tlf',4,14,34],['fm3',79,22,15,.8,8,'tlf',62,16,34],['fm2',62.5,12,17.5,.2,0,'tlf',29,12.5,41]]},
 {n:'Mellemrum.',m:'Case 1, Product Optimization',t:'Fra React-prototype til en mere robust kulturplatform med tilmeldinger i Supabase.',u:'projects/mellemrum.html',b:'k-mellemrum',pos:12,p:'#1b4438',i:'#f4f3e6',
  lag:[['k-mellemrum',50,15,56,.25,0,'',8,13,110],['me2',47,58,30,.8,-3,'',4,35,66]]},
 {n:'Vuuh for Shopify',m:'Case 2, UX/UI',t:'Redesign af onboardingen, så nye kunder selv kan forbinde deres Shopify-butik.',u:'projects/vuuh.html',b:'k-vuuh',p:'#ddd3fb',i:'#2b1a55',
  lag:[['v-getstarted',47,15,23,.75,-7,'',3,13,46],['v-success',74,30,23,1,8,'',54,17,44],['v-connect',57,30,28,.25,1,'',22,20,58]]},
 {n:'RŌUGE AGAIN',m:'Case 3, branding/UX',t:'Subbrand og digital brugerrejse for LA RŌUGEs secondhand-salg.',u:'projects/rouge-again.html',b:'k-rouge',p:'#e0d5cb',i:'#3b2a22',
  lag:[['r-bus',50,0,52,.15,0,'fri',0,0,112],['r-phones',45,52,42,.8,0,'fri',6,29,90]]},
 {n:'Lynk',m:'Web app',t:'En social platform, der samler mennesker om spontane sportsaktiviteter og gør det nemt at finde nogen at være aktiv med.',u:'projects/project1.html',b:'k-lynk',p:'#1c2a14',i:'#e2f56b'},
 {n:'Blunt.',m:'Customer Experience',t:'En digital streetwear-oplevelse skabt med fokus på identitet, attitude og et stærkt visuelt udtryk.',u:'projects/project2.html',b:'k-blunt',p:'#1b1a19',i:'#fffef0'},
 {n:'Lumina',m:'Landingpage',t:'En landingpage for en bærbar højttaler målrettet unge, sociale mennesker, der bruger musik som samlingspunkt.',u:'projects/project3.html',b:'k-lumina',p:'#b27a45',i:'#1f1308'},
 {n:'RedRadarReport',m:'Frivillig SoMe',t:'En dansk platform, der samler Liverpool-nyheder ét sted og formidler dem med en skarp, konsekvent visuel identitet.',u:'projects/project4.html',b:'k-red',p:'#a90f1b',i:'#fff4ee'}];
