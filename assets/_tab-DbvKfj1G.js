import{a as e,d as t,f as n,i as r,m as i,n as a,p as o,t as s,u as ee}from"./index-Dmb-Vjrq.js";import{t as te}from"./rotate-ccw-DMSd0uN9.js";import{a as ne,i as c,r as re,t as l}from"./pokeCards-Ca7w05Ie.js";var u={name:`check`,size:24,node:[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]};u.node;var ie=e(u),d={name:`copy`,size:24,node:[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]};d.node;var f=e(d),p={name:`layers`,size:24,node:[[`path`,{d:`M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`,key:`zw3jo`}],[`path`,{d:`M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`,key:`1wduqc`}],[`path`,{d:`M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`,key:`kqbvx6`}]],aliases:[`layers-3`]};p.node;var ae=e(p),m={name:`upload`,size:24,node:[[`path`,{d:`M12 3v12`,key:`1x0j5s`}],[`path`,{d:`m17 8-5-5-5 5`,key:`7q97r8`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}]]};m.node;var oe=e(m),h=i(o(),1),g=`/*

  AMAZING RARE

*/






/*

  SHINE LAYERS

*/

.card[data-rarity="amazing rare"] .card__shine {

  background-image:
    var(--glitter),
    var(--glitter), 
    radial-gradient( 
      farthest-corner circle at var(--pointer-x) var(--pointer-y), 
      hsla(150, 20%, 10%, 1) 10%, 
      hsla(177, 22%, 80%, 0.1) 50%, 
      hsla(0, 0%, 95%, .98) 90% 
    );

  background-size: var(--glittersize) var(--glittersize), var(--glittersize) var(--glittersize), cover;
  background-position: 40% 45%, 55% 55%, center center;
  background-blend-mode: soft-light, color-burn;
  filter: brightness(1) contrast(1) saturate(.9);

}

.card[data-rarity="amazing rare"] .card__shine:before {
  
  content: "";
  -webkit-mask-image: none !important;
  mask-image: none !important;

  background-image:
    var(--foil),
    radial-gradient( 
      farthest-corner circle at var(--pointer-x) var(--pointer-y), 
      hsla(50, 20%, 90%, 0.95) 10%, 
      rgba(181, 139, 164, 0.5) 50%, 
      hsl(0, 0%, 0%) 60% 
    );

  background-size: cover, cover;
  background-position: center center, center center;
  background-blend-mode: color-burn;

  mix-blend-mode: lighten;
  filter: brightness(1) contrast(1) saturate(1);
  opacity: 0.5;

}

.card[data-rarity="amazing rare"] .card__shine:after {

  content: "";
  -webkit-mask-image: none !important;
  mask-image: none !important;

  background-image: 
    repeating-linear-gradient( 
      calc( var(--angle) ), 
      var(--sunpillar-clr-1) calc(var(--space)*1), 
      var(--sunpillar-clr-2) calc(var(--space)*2), 
      var(--sunpillar-clr-3) calc(var(--space)*3), 
      var(--sunpillar-clr-4) calc(var(--space)*4), 
      var(--sunpillar-clr-5) calc(var(--space)*5), 
      var(--sunpillar-clr-6) calc(var(--space)*6),
      var(--sunpillar-clr-1) calc(var(--space)*7)
    );

  background-size: 400% 800%;
  background-position: calc( 50% + (50% - (var(--background-x))) * 3 ) calc( 50% + (50% - (var(--background-y))) * 3 );
  filter: brightness(calc( 0.75 - ( var(--pointer-from-center) * 0.5 ))) contrast(1) saturate(1);
  mix-blend-mode: saturation;

}






/*

  GLARE LAYERS

*/

.card.masked[data-rarity="amazing rare"] .card__glare {
	
	background-image: 
		radial-gradient( 
			farthest-corner circle at 
			var(--pointer-x) var(--pointer-y), 
			hsla(50, 20%, 90%, 0.45) 0%, 
			hsla(150, 20%, 30%, 0.45) 45%, 
			hsla(0, 0%, 0%, .9) 120% 
		);

	filter: brightness(.9) contrast(2);

}

.card.masked[data-rarity="amazing rare"] .card__glare:after {
	
  content: "";
  -webkit-mask-image: var(--mask);
  mask-image: var(--mask);
	-webkit-mask-size: cover;
  mask-size: cover;

	background-image: 
		radial-gradient( 
			farthest-corner circle at 
			var(--pointer-x) var(--pointer-y), 
			hsla(50, 20%, 90%, 0.75) 0%, 
			hsla(150, 20%, 30%, 0.65) 45%, 
			hsla(0, 0%, 0%, 1) 90% 
		);

  filter: brightness(1) contrast(1.5);
  mix-blend-mode: overlay;
	opacity: 1;

}










/*

  NO MASK

*/

.card:not(.masked)[data-rarity="amazing rare"] .card__shine {
  clip-path: var(--clip);
}

.card:not(.masked)[data-rarity="amazing rare"] .card__glare {
  background-image: 
    radial-gradient( 
      farthest-corner circle at var(--pointer-x) var(--pointer-y), 
      hsla(0, 0%, 100%, 1) 10%, 
      hsla(0, 0%, 100%, 0.85) 20%, 
      hsla(0, 0%, 0%, 0.35) 90% 
    );
  mix-blend-mode: multiply;
}`,_=`/*

  BASIC CARDS

*/



/*

  GLARE LAYERS

*/

`,v=`/*

  COSMOS HOLO

*/

.card[data-rarity="rare holo cosmos"][data-subtypes^="stage"] .card__shine,
.card[data-rarity="rare holo cosmos"][data-subtypes^="stage"] .card__glare:after {
  clip-path: var(--clip-stage);
}
.card[data-rarity="rare holo cosmos"][data-subtypes^="supporter"] .card__shine,
.card[data-rarity="rare holo cosmos"][data-subtypes^="supporter"] .card__glare:after {
  clip-path: var(--clip-trainer);
}






/*

  SHINE LAYERS

*/

.card[data-rarity="rare holo cosmos"] .card__shine {

  --space: 4%;

  clip-path: var(--clip);

  background-image: 
    url("../../assets/textures/cosmos-bottom.png"), 
    repeating-linear-gradient(
      82deg, 
      hsl(53, 65%, 60%) calc(var(--space)*1), 
      hsl(93, 56%, 50%) calc(var(--space)*2), 
      hsl(176, 54%, 49%) calc(var(--space)*3), 
      hsl(228, 59%, 55%) calc(var(--space)*4), 
      hsl(283, 60%, 55%) calc(var(--space)*5), 
      hsl(326, 59%, 51%) calc(var(--space)*6), 
      hsl(326, 59%, 51%) calc(var(--space)*7), 
      hsl(283, 60%, 55%) calc(var(--space)*8), 
      hsl(228, 59%, 55%) calc(var(--space)*9), 
      hsl(176, 54%, 49%) calc(var(--space)*10), 
      hsl(93, 56%, 50%) calc(var(--space)*11), 
      hsl(53, 65%, 60%) calc(var(--space)*12) 
    ), 
    radial-gradient( 
      farthest-corner circle 
      at var(--pointer-x) var(--pointer-y), 
      hsla(180, 100%, 89%, 0.5) 5%, 
      hsla(180, 14%, 57%, 0.3) 40%, 
      hsl(0, 0%, 0%) 130% 
  );

  background-blend-mode: 
    color-burn, 
    multiply;

  background-position: 
    var(--cosmosbg, center center),
    calc( 10% + ( var(--pointer-from-left) * 80% ) ) calc( 10% + ( var(--pointer-from-top) * 80% ) ), 
    center center;

  background-size: cover, 400% 900%, cover;

  filter: brightness(1) contrast(1) saturate(.8);
  mix-blend-mode: color-dodge;

}



.card[data-rarity="rare holo cosmos"] .card__shine:before {

  content: "";
  z-index: 2;

  background-image: 
    url("../../assets/textures/cosmos-middle-trans.png"), 
    repeating-linear-gradient(
      82deg, 
      hsl(53, 65%, 60%) calc(var(--space)*1), 
      hsl(93, 56%, 50%) calc(var(--space)*2), 
      hsl(176, 54%, 49%) calc(var(--space)*3), 
      hsl(228, 59%, 55%) calc(var(--space)*4), 
      hsl(283, 60%, 55%) calc(var(--space)*5), 
      hsl(326, 59%, 51%) calc(var(--space)*6), 
      hsl(326, 59%, 51%) calc(var(--space)*7), 
      hsl(283, 60%, 55%) calc(var(--space)*8), 
      hsl(228, 59%, 55%) calc(var(--space)*9), 
      hsl(176, 54%, 49%) calc(var(--space)*10), 
      hsl(93, 56%, 50%) calc(var(--space)*11), 
      hsl(53, 65%, 60%) calc(var(--space)*12) 
    );

  background-blend-mode: 
    lighten, 
    multiply;

  background-position: 
    var(--cosmosbg, center center), 
    calc( 15% + ( var(--pointer-from-left) * 70% ) ) calc( 15% + ( var(--pointer-from-top) * 70% ) ), 
    center center;

  background-size: cover, 400% 900%, cover;

  filter: brightness(1.25) contrast(1.75) saturate(.8);
  mix-blend-mode: overlay;

}


.card[data-rarity="rare holo cosmos"] .card__shine:after {
  
  content: "";
  z-index: 3;

  background-image: 
    url("../../assets/textures/cosmos-top-trans.png"), 
    repeating-linear-gradient(
      82deg, 
      hsl(53, 65%, 60%) calc(var(--space)*1), 
      hsl(93, 56%, 50%) calc(var(--space)*2), 
      hsl(176, 54%, 49%) calc(var(--space)*3), 
      hsl(228, 59%, 55%) calc(var(--space)*4), 
      hsl(283, 60%, 55%) calc(var(--space)*5), 
      hsl(326, 59%, 51%) calc(var(--space)*6), 
      hsl(326, 59%, 51%) calc(var(--space)*7), 
      hsl(283, 60%, 55%) calc(var(--space)*8), 
      hsl(228, 59%, 55%) calc(var(--space)*9), 
      hsl(176, 54%, 49%) calc(var(--space)*10), 
      hsl(93, 56%, 50%) calc(var(--space)*11), 
      hsl(53, 65%, 60%) calc(var(--space)*12) 
    );

  background-blend-mode: 
    multiply, 
    multiply;

  background-position: 
    var(--cosmosbg, center center), 
    calc( 20% + ( var(--pointer-from-left) * 60% ) ) calc( 20% + ( var(--pointer-from-top) * 60% ) ), 
    center center;

  background-size: cover, 400% 900%, cover;

  filter: brightness(1.25) contrast(1.75) saturate(.8);
  mix-blend-mode: multiply;

}





/*

  GLARE LAYERS

*/

.card[data-rarity="rare holo cosmos"] .card__glare {
  
  background-image: 
    radial-gradient( 
      farthest-corner circle at var(--pointer-x) var(--pointer-y), 
      hsla(204, 100%, 95%, 0.8) 5%, 
      hsla(250, 15%, 20%, 1) 150% 
    );
  filter: brightness(.75) contrast(2) saturate(2);
  mix-blend-mode: overlay;
  opacity: calc( var(--card-opacity) * ( 0.25 + var(--pointer-from-center) ) );
    
}

.card[data-rarity="rare holo cosmos"] .card__glare:after {

  content: "";

  background-image: 
    radial-gradient( farthest-corner circle at 
      var(--pointer-x) var(--pointer-y), 
      hsl(280, 100%, 96%) 5%, 
      hsl(0, 0%, 10%) 60%
    );

  filter: brightness(.75) contrast(2.5) saturate(2);
  mix-blend-mode: soft-light;
  opacity: calc( 1 - var(--pointer-from-top) * .75 );

}
`,y=`/*

  RADIANT HOLO

*/

.card[data-rarity="radiant rare"] .card__shine {
  clip-path: var(--clip-borders);
}

.card[data-rarity="radiant rare"] .card__shine:after {
  clip-path: var(--clip);
}





/*

  SHINE LAYERS

*/

.card[data-rarity="radiant rare"] .card__shine {

  --barwidth: 1.2%;
  --space: 200px;
  --hue: 50;
  --imgsize: cover;

  background-image: 
    radial-gradient( 
      farthest-corner ellipse 
      at calc( ((var(--pointer-x)) * 0.5) + 25% ) calc( ((var(--pointer-y)) * 0.5) + 25% ), 
      hsl(0, 0%, 95%) 20%, 
      var(--card-glow) 130% 
    ),
    repeating-linear-gradient( 
      45deg, 
      hsl(0,0%,10%) 0% ,  
      hsl(0,0%,10%) 1% , 
      hsl(0,0%,10%) var(--barwidth),
      hsl(0,0%,20%) calc( var(--barwidth) + 0.01% ) ,
      hsl(0,0%,20%) calc( var(--barwidth) * 2 ),
      hsl(0,0%,35%) calc( var(--barwidth) * 2 + 0.01% ) ,
      hsl(0,0%,35%) calc( var(--barwidth) * 3 ) ,
      hsl(0,0%,42.5%) calc( var(--barwidth) * 3 + 0.01% ) ,
      hsl(0,0%,42.5%) calc( var(--barwidth) * 4 ) ,
      hsl(0,0%,50%) calc( var(--barwidth) * 4 + 0.01% ) ,
      hsl(0,0%,50%) calc( var(--barwidth) * 5 ) ,
      hsl(0,0%,42.5%) calc( var(--barwidth) * 5 + 0.01% ) ,
      hsl(0,0%,42.5%) calc( var(--barwidth) * 6 ) ,
      hsl(0,0%,35%) calc( var(--barwidth) * 6 + 0.01% ) ,
      hsl(0,0%,35%) calc( var(--barwidth) * 7 ) ,
      hsl(0,0%,20%) calc( var(--barwidth) * 7 + 0.01% ) ,
      hsl(0,0%,20%) calc( var(--barwidth) * 8 )  ,
      hsl(0,0%,10%) calc( var(--barwidth) * 8 + 0.01% ) ,
      hsl(0,0%,10%) calc( var(--barwidth) * 9 )  ,
      hsl(0,0%,0%) calc( var(--barwidth) * 9 + 0.01% ) ,
      hsl(0,0%,0%) calc( var(--barwidth) * 10 ) 
    ),
    repeating-linear-gradient( 
      -45deg, 
      hsl(0,0%,10%) 0% ,  
      hsl(0,0%,10%) 1% , 
      hsl(0,0%,10%) var(--barwidth),
      hsl(0,0%,20%) calc( var(--barwidth) + 0.01% ) ,
      hsl(0,0%,20%) calc( var(--barwidth) * 2 ),
      hsl(0,0%,35%) calc( var(--barwidth) * 2 + 0.01% ) ,
      hsl(0,0%,35%) calc( var(--barwidth) * 3 ) ,
      hsl(0,0%,42.5%) calc( var(--barwidth) * 3 + 0.01% ) ,
      hsl(0,0%,42.5%) calc( var(--barwidth) * 4 ) ,
      hsl(0,0%,50%) calc( var(--barwidth) * 4 + 0.01% ) ,
      hsl(0,0%,50%) calc( var(--barwidth) * 5 ) ,
      hsl(0,0%,42.5%) calc( var(--barwidth) * 5 + 0.01% ) ,
      hsl(0,0%,42.5%) calc( var(--barwidth) * 6 ) ,
      hsl(0,0%,35%) calc( var(--barwidth) * 6 + 0.01% ) ,
      hsl(0,0%,35%) calc( var(--barwidth) * 7 ) ,
      hsl(0,0%,20%) calc( var(--barwidth) * 7 + 0.01% ) ,
      hsl(0,0%,20%) calc( var(--barwidth) * 8 )  ,
      hsl(0,0%,10%) calc( var(--barwidth) * 8 + 0.01% ) ,
      hsl(0,0%,10%) calc( var(--barwidth) * 9 )  ,
      hsl(0,0%,0%) calc( var(--barwidth) * 9 + 0.01% ) ,
      hsl(0,0%,0%) calc( var(--barwidth) * 10 ) 
    );

  background-size: cover, 210% 210%, 210% 210%;
  background-position: 
    center, 
    calc( ((var(--background-x) - 50%) * 1.5) + 50% ) calc( ((var(--background-y) - 50%) * 1.5) + 50% ), 
    calc( ((var(--background-x) - 50%) * 1.5) + 50% ) calc( ((var(--background-y) - 50%) * 1.5) + 50% );

  background-blend-mode: exclusion, darken, color-dodge;

  filter: brightness(.5) contrast(2) saturate(1.75);
  mix-blend-mode: color-dodge;

}

.card[data-rarity="radiant rare"] .card__shine:after {

  content: "";

  background-image: 
    var(--foil), 
    repeating-linear-gradient( 55deg, 
    hsl(3, 95%, 85%) calc(var(--space)*1), 
    hsl(207, 100%, 84%) calc(var(--space)*2), 
    hsl(29, 100%, 85%) calc(var(--space)*3), 
    hsl(160, 100%, 86%) calc(var(--space)*4), 
    hsl(309, 94%, 87%) calc(var(--space)*5), 
    hsl(188, 95%, 85%) calc(var(--space)*6), 
    hsl(3, 95%, 85%) calc(var(--space)*7) 
  );

  background-size: var(--imgsize), 400% 100%;
  background-position: center, calc( ((var(--background-x) - 50%) * -2.5) + 50% ) calc( ((var(--background-y) - 50%) * -2.5) + 50% );
  
  filter: brightness(.6) contrast(3) saturate(2);
  mix-blend-mode: color-dodge;

  background-blend-mode: hard-light;
  
}

.card[data-rarity="radiant rare"] .card__shine:before {
  
  content: "";
  z-index: 2;
  grid-area: 1/1;

  background-image: 
    var(--glitter), 
    radial-gradient( 
      farthest-corner ellipse at calc( ((var(--pointer-x)) * 0.5) + 25% ) calc( ((var(--pointer-y)) * 0.5) + 25% ), 
      hsla(0, 0%, 58%, 0.8) 10%, 
      hsla(0, 0%, 20%, 0.9) 20%, 
      hsla(0, 0%, 20%, 0.5) 50% 
    );

  background-position: center;
  background-size: 15% 15%, 350% 350%;
  background-blend-mode: color-dodge;

  mix-blend-mode: overlay;
  filter: brightness(.66) contrast(2) saturate(.5);

}







/*

  GLARE LAYERS

*/
		
.card[data-rarity="radiant rare"] .card__glare {
  
  background-image: 
    radial-gradient( 
      farthest-corner circle at var(--pointer-x) var(--pointer-y),
      hsla(0, 0%, 100%, 0.33) 0%, 
      hsl(0, 0%, 25%) 110% 
    );
  
  filter: brightness(1) contrast(1.5);
  mix-blend-mode: hard-light;

}










/*

  NO MASK

*/

.card:not(.masked)[data-rarity="radiant rare"] .card__shine,
.card:not(.masked)[data-rarity="radiant rare"] .card__shine:after {

  --mask: none;
  --foil: url("../../assets/textures/trainerbg.png"); 
  --imgsize: 25% auto;

}
  
.card:not(.masked)[data-rarity="radiant rare"] .card__shine:after {

  background-blend-mode: difference;
  
}

`,b=`/*

  RAINBOW (ALTERNATE ART) HOLO

*/






/*

  SHINE LAYERS

*/

.card[data-rarity="rare rainbow alt"] .card__shine,
.card[data-rarity="rare holo vmax"][data-trainer-gallery="true"] .card__shine {

  --imgsize: cover;

  --r-clr-1: hsl(0, 57%, 37%);
  --r-clr-2: hsl(40, 53%, 39%);
  --r-clr-3: hsl(90, 60%, 35%);
  --r-clr-4: hsl(180, 60%, 35%);
  --r-clr-5: hsl(180, 60%, 35%);
  --r-clr-6: hsl(210, 57%, 39%);
  --r-clr-7: hsl(280, 55%, 31%);

  background-image: 
    repeating-linear-gradient( 
      var(--angle), 
        hsla(283, 49%, 60%, 0.75) calc(var(--space)*1), 
        hsla(2, 70%, 58%, 0.75) calc(var(--space)*2), 
        hsla(53, 67%, 53%, 0.75) calc(var(--space)*3), 
        hsla(93, 56%, 52%, 0.75) calc(var(--space)*4), 
        hsla(176, 38%, 50%, 0.75) calc(var(--space)*5), 
        hsla(228, 100%, 77%, 0.75) calc(var(--space)*6), 
        hsla(283, 49%, 61%, 0.75) calc(var(--space)*7) 
      ),
    var(--glitter),
    linear-gradient( -30deg, 
      var(--r-clr-1), var(--r-clr-2), var(--r-clr-3), var(--r-clr-4), var(--r-clr-5), var(--r-clr-6), var(--r-clr-7), 
      var(--r-clr-1), var(--r-clr-2), var(--r-clr-3), var(--r-clr-4), var(--r-clr-5), var(--r-clr-6), var(--r-clr-7), 
      var(--r-clr-1), var(--r-clr-2), var(--r-clr-3), var(--r-clr-4), var(--r-clr-5), var(--r-clr-6), var(--r-clr-7), 
      var(--r-clr-1)
    );

  background-size: 200% 400%, var(--glittersize) var(--glittersize), 400% 400%;
  background-position: 0% calc(var(--background-y) * 1), center center, calc( var(--background-x) * 1.5) calc( var(--background-y) * 1.5 );
  background-blend-mode: luminosity, overlay;
  filter: brightness(calc((var(--pointer-from-center)*0.3) + 0.3)) contrast(3) saturate(1.8);

}

.card[data-rarity="rare rainbow alt"] .card__shine:after,
.card[data-rarity="rare holo vmax"][data-trainer-gallery="true"] .card__shine:after {

  content: "";
  -webkit-mask-image: none !important;
  mask-image: none !important;

  background-image: 
    var(--glitter), 
    linear-gradient( -60deg, 
      var(--r-clr-1), var(--r-clr-2), var(--r-clr-3), var(--r-clr-4), var(--r-clr-5), var(--r-clr-6), var(--r-clr-7), 
      var(--r-clr-1), var(--r-clr-2), var(--r-clr-3), var(--r-clr-4), var(--r-clr-5), var(--r-clr-6), var(--r-clr-7), 
      var(--r-clr-1), var(--r-clr-2), var(--r-clr-3), var(--r-clr-4), var(--r-clr-5), var(--r-clr-6), var(--r-clr-7), 
      var(--r-clr-1) 
    );
  background-blend-mode: overlay;
  background-size: var(--glittersize) var(--glittersize), 400% 400%;
  background-position: center center, calc( var(--background-x) * -1.5) calc( var(--background-y) * -1.5 );
  filter: brightness(calc((var(--pointer-from-center)*0.5) + 0.6)) contrast(3) saturate(1);
  mix-blend-mode: color-dodge;

  opacity: calc(1.2 + (var(--pointer-from-center)/2) * -1);

}

.card[data-rarity="rare rainbow alt"] .card__shine:before,
.card[data-rarity="rare holo vmax"][data-trainer-gallery="true"] .card__shine:before {
  
  content: "";

  background-image: var(--foil);
  background-size: var(--imgsize);
  background-position: center center;
  filter: brightness(1.5) contrast(1.5);
  opacity: calc((var(--pointer-from-center) + 0.6 ) * 0.4 );
  background-blend-mode: difference;
  mix-blend-mode: color-dodge;

}






/*

  GLARE LAYERS

*/

.card[data-rarity="rare rainbow alt"] .card__glare {
	
	background-image: 
		radial-gradient( 
			farthest-corner circle at 
			var(--pointer-x) var(--pointer-y), 
			hsla(50, 20%, 90%, 0.75) 0%, 
			hsla(150, 20%, 30%, 0.65) 45%, 
			hsla(0, 0%, 0%, 1) 100% 
		);

	filter: brightness(.9) contrast(2);
	opacity: calc( var(--card-opacity) * 0.75 );

}










/*

  NO MASK

*/


.card:not(.masked)[data-rarity="rare rainbow alt"] .card__shine,
.card:not(.masked)[data-rarity="rare holo vmax"][data-trainer-gallery="true"] .card__shine {

  --mask: none;
  --foil: none;
  --imgsize: 25% auto;

}




`,x=`/*

  RAINBOW (SECRET) HOLO

*/







/*

  SHINE LAYERS

*/

.card[data-rarity="rare rainbow"] .card__shine {

  --r-clr-1: hsl(0, 57%, 37%);
  --r-clr-2: hsl(40, 53%, 39%);
  --r-clr-3: hsl(90, 60%, 35%);
  --r-clr-4: hsl(180, 60%, 35%);
  --r-clr-5: hsl(180, 60%, 35%);
  --r-clr-6: hsl(210, 57%, 39%);
  --r-clr-7: hsl(280, 55%, 31%);

  background-image: 
    linear-gradient(-45deg, var(--r-clr-1), var(--r-clr-5)),
    var(--glitter),
    linear-gradient( -30deg, 
      var(--r-clr-1), var(--r-clr-2), var(--r-clr-3), var(--r-clr-4), var(--r-clr-5), var(--r-clr-6), var(--r-clr-7), 
      var(--r-clr-1), var(--r-clr-2), var(--r-clr-3), var(--r-clr-4), var(--r-clr-5), var(--r-clr-6), var(--r-clr-7), 
      var(--r-clr-1), var(--r-clr-2), var(--r-clr-3), var(--r-clr-4), var(--r-clr-5), var(--r-clr-6), var(--r-clr-7), 
      var(--r-clr-1)
    );

  background-blend-mode: luminosity, soft-light;

  background-size: 
    200% 200%, 
    var(--glittersize) var(--glittersize), 
    400% 400%;
  
  background-position: 
    calc( 25% + (50% * var(--pointer-from-left) )) calc( 25% + (50% * var(--pointer-from-top) )), 
    center center, 
    calc( 25% + (var(--pointer-x) / 2 ) ) calc( 25% + (var(--pointer-y) / 2 ) );
  
  filter: brightness(calc((var(--pointer-from-center)*0.25) + 0.6))  contrast(2.2) saturate(0.75);

}

.card[data-rarity="rare rainbow"] .card__shine:after {

  content: "";

  -webkit-mask-image: none !important;
  mask-image: none !important;

  background-image: 
    var(--glitter),
    linear-gradient( -60deg, 
        var(--r-clr-1), var(--r-clr-2), var(--r-clr-3), var(--r-clr-4), var(--r-clr-5), var(--r-clr-6), var(--r-clr-7), 
        var(--r-clr-1), var(--r-clr-2), var(--r-clr-3), var(--r-clr-4), var(--r-clr-5), var(--r-clr-6), var(--r-clr-7), 
        var(--r-clr-1), var(--r-clr-2), var(--r-clr-3), var(--r-clr-4), var(--r-clr-5), var(--r-clr-6), var(--r-clr-7), 
        var(--r-clr-1)
    );

    background-blend-mode: soft-light;
    background-size: var(--glittersize) var(--glittersize), 400% 400%;
    background-position: center center, var(--pointer-x) var(--pointer-y);

    filter: brightness(calc((var(--pointer-from-center)*0.3) + 0.55)) contrast(2) saturate(1);
    mix-blend-mode: color-dodge;

}

.card[data-rarity="rare rainbow"] .card__shine:before {

  content: "";

  background-image: var(--foil);
  background-size: var(--imgsize);
  background-position: center center;
  filter: brightness(2.5) contrast(1);

  opacity: calc((var(--pointer-from-center) + 0.4 ) * 0.6 );
  background-blend-mode: difference;
  mix-blend-mode: darken;

}






/*

  GLARE LAYERS

*/

.card[data-rarity="rare rainbow"] .card__glare {
	
	background-image: 
    radial-gradient( 
      farthest-corner circle at var(--pointer-x) var(--pointer-y), 
      hsl(0,0%,80%), 
      hsla(187, 10%, 85%, 0.25) 30%, 
      hsl(197, 6%, 25%) 120% 
    );

	filter: brightness(.9) contrast(1.75);
	opacity: calc( var(--pointer-from-center) * 0.9 );
  mix-blend-mode: hard-light;

}










/*

  NO MASK

*/


.card:not(.masked)[data-rarity="rare rainbow"] .card__shine {

  --foil: url("../../assets/textures/illusion-mask.png"); 
  --imgsize: 33%;

}`,se=`/*

  REGULAR HOLO

*/

.card[data-rarity="rare holo"][data-subtypes^="stage"] .card__shine,
.card[data-rarity="rare holo"][data-subtypes^="stage"] .card__glare:after {
  clip-path: var(--clip-stage);
}
.card[data-rarity="rare holo"][data-subtypes^="supporter"] .card__shine,
.card[data-rarity="rare holo"][data-subtypes^="supporter"] .card__glare:after,
.card[data-rarity="rare holo"][data-subtypes^="item"] .card__shine,
.card[data-rarity="rare holo"][data-subtypes^="item"] .card__glare:after {
  clip-path: var(--clip-trainer);
}






/*

  SHINE LAYERS

*/

.card[data-rarity="rare holo"] .card__shine {

  --scanlines-space: 1px;
  --scanlines-light: #666;
  --scanlines-dark: black;

  --bars: 3%;
  --bar-color: hsla(0, 0%, 70%, 1);
  --bar-bg: hsla(0, 0%, 0%, 1);

  clip-path: var(--clip);

  background-image: 
    repeating-linear-gradient( 110deg, 
      var(--violet), var(--blue), var(--green), var(--yellow), var(--red), 
      var(--violet), var(--blue), var(--green), var(--yellow), var(--red),
      var(--violet), var(--blue), var(--green), var(--yellow), var(--red)
    ),
    repeating-linear-gradient( 90deg, 
      var(--scanlines-dark) calc(var(--scanlines-space) * 0), var(--scanlines-dark) calc(var(--scanlines-space) * 2),
      var(--scanlines-light) calc(var(--scanlines-space) * 2), var(--scanlines-light) calc(var(--scanlines-space) * 4)
    );

  background-position: 
    calc(((50% - var(--background-x)) * 2.6) + 50%) calc(((50% - var(--background-y)) * 3.5) + 50%),
    center center;

  background-size: 
    400% 400%, 
    cover;

  background-blend-mode: overlay;
  filter: brightness(1.1) contrast(1.1) saturate(1.2);
  mix-blend-mode: color-dodge;

}

.card[data-rarity="rare holo"] .card__shine:before {
  
  content: "";

  background-image:
    repeating-linear-gradient( 90deg, 
      var(--bar-bg) calc(var(--bars)*2), 
      var(--bar-color) calc(var(--bars)*3), 
      var(--bar-bg) calc(var(--bars)*3.5), 
      var(--bar-color) calc(var(--bars)*4), 
      var(--bar-bg) calc(var(--bars)*5), 
      var(--bar-bg) calc(var(--bars)*14)
    ),
    repeating-linear-gradient( 90deg, 
      var(--bar-bg) calc(var(--bars)*2), 
      var(--bar-color) calc(var(--bars)*3), 
      var(--bar-bg) calc(var(--bars)*3.5), 
      var(--bar-color) calc(var(--bars)*4), 
      var(--bar-bg) calc(var(--bars)*5), 
      var(--bar-bg) calc(var(--bars)*10)
    );

  background-position: 
    calc((((50% - var(--background-x)) * 1.65) + 50% ) + (var(--background-y) * 0.5)) var(--background-x), 
    calc((((50% - var(--background-x)) * -0.9) + 50%) - (var(--background-y) * 0.75) ) var(--background-y);

  background-size: 
    200% 200%,
    200% 200%;

  background-blend-mode: screen;
  filter: brightness( 1.15 ) contrast( 1.1 );
  mix-blend-mode: hard-light;

}

.card[data-rarity="rare holo"] .card__shine:after {

  content: "";
    
  background-image: 
    radial-gradient( 
      farthest-corner circle 
        at var(--pointer-x) var(--pointer-y), 
        hsla(0, 0%, 90%, 0.8) 0%, 
        hsla(0, 0%, 78%, 0.1) 25%, 
        hsl(0, 0%, 0%) 90% 
    );
    
  background-position: 
    center center;

  background-size:
    cover;

  mix-blend-mode: luminosity; 
  filter: brightness(0.6) contrast(4);

}

@media screen and (max-width: 900px) {
  .card[data-rarity="rare holo"] .card__shine {
    --scanlines-space: .5px;
  }
}






/*

  GLARE LAYERS

*/

.card[data-rarity="rare holo"] .card__glare {

  opacity: calc( var(--card-opacity) * .8 );
  filter: brightness(0.8) contrast(1.5);
  mix-blend-mode: overlay;

}

.card[data-rarity="rare holo"] .card__glare:after {

  content: "";

  background-image: 
    radial-gradient( 
      farthest-corner circle at var(--pointer-x) var(--pointer-y), 
      hsl(180, 100%, 95%) 5%, 
      hsla(0, 0%, 39%, 0.25) 55%, 
      hsla(0, 0%, 0%, 0.36) 110% 
    );

  mix-blend-mode: overlay;
  filter: brightness(.6) contrast(3);

}










/*

  NO MASK

*/


`,S=`/*

  REVERSE HOLO

*/







/*

  SHINE LAYERS

*/
.card {
  --foil-brightness: 0.55;
}

.card[data-rarity$="reverse holo"] .card__shine {
  
  background-image: 
    radial-gradient( 
      circle at var(--pointer-x) var(--pointer-y),
      #fff 5%, 
      #000 50%, 
      #fff 80% 
    ), 
    linear-gradient( 
      -45deg, 
      #000 15%, 
      #fff, 
      #000 85% 
    ), 
    var(--foil);

  background-blend-mode: soft-light, difference;
  background-size: 120% 120%, 200% 200%, cover;
  background-position: center center, calc( (100% * var(--pointer-from-left))) calc( (100% * var(--pointer-from-top))) , center center;
  
  filter: brightness(var(--foil-brightness)) contrast(1.5) saturate(1);
  mix-blend-mode: color-dodge;

  opacity: calc( (1.5 * var(--card-opacity)) - var(--pointer-from-center));
  
}

.card.lightning   { --foil-brightness: 0.7; }
.card.darkness    { --foil-brightness: 0.8; }
.card.metal       { --foil-brightness: 0.6; }









/*

  GLARE LAYERS

*/
	
.card[data-rarity$="reverse holo"] .card__glare {

  opacity: var(--card-opacity);
  
  background-image: 
    radial-gradient(
      farthest-corner circle at var(--pointer-x) var(--pointer-y),
      hsla(0, 0%, 100%, 0.8) 10%,
      hsla(0, 0%, 100%, 0.5) 20%,
      hsla(0, 0%, 0%, 0.75) 90%
    );

  filter: brightness(.7) contrast(1.5);

}

.card[data-rarity$="reverse holo"] .card__glare:after {

  content: "";
  opacity: var(--card-opacity);
  
  background-image: 
    radial-gradient( 
      farthest-corner circle at var(--pointer-x) var(--pointer-y), 
      hsl(0, 0%, 100%) 10%, 
      hsla(0, 0%, 100%, 0.5) 20%, 
      hsla(0, 0%, 0%, 0.5) 120% 
    );

  filter: brightness(1) contrast(1.5);

}










/*

  NO MASK

*/

.card:not(.masked)[data-rarity$="reverse holo"] .card__shine {
  --foil: none;
  clip-path: var(--clip-invert);
}

.card:not(.masked)[data-rarity$="reverse holo"][data-subtypes^="stage"] .card__glare:after {
  clip-path: var(--clip-stage-invert);
}

.card:not(.masked)[data-rarity$="reverse holo"][data-supertype="trainer"] .card__glare:after {
  clip-path: var(--clip-trainer-invert);
}


`,ce=`/*

  SECRET RARE (GOLD)

*/




/*

  SHINE LAYERS

*/

.card[data-rarity="rare secret"] .card__shine,
.card[data-set="swshp"][data-number="swsh145"] .card__shine {

  --shift: 1px;
  --imgsize: cover;

  background-image:
    var(--glitter), 
    var(--glitter), 
    conic-gradient( 
      var(--sunpillar-clr-4), 
      var(--sunpillar-clr-5),
      var(--sunpillar-clr-6), 
      var(--sunpillar-clr-1), 
      var(--sunpillar-clr-4) 
    ), 
    radial-gradient( 
      farthest-corner circle at var(--pointer-x) var(--pointer-y), 
      hsla(150, 00%, 0%, .98) 10%, 
      hsla(0, 0%, 95%, .15) 90% 
    );

  background-size: var(--glittersize) var(--glittersize), var(--glittersize) var(--glittersize), cover, cover;
  background-position: 45% 45%, 55% 55%, center center, center center;
  background-blend-mode: soft-light, hard-light, overlay;
  mix-blend-mode: color-dodge;
  filter: brightness(calc( 0.4 + (var(--pointer-from-center) * 0.2) )) contrast(1) saturate(2.7);

}

.card[data-rarity="rare secret"] .card__shine:before,
.card[data-set="swshp"][data-number="swsh145"] .card__shine:before {
  
  content: "";
  -webkit-mask-image: none !important;
  mask-image: none !important;

  background-image:
    var(--foil), 
    linear-gradient( 45deg, hsl(46, 95%, 50%), hsl(52, 100%, 69%) ), 
    radial-gradient( 
      farthest-corner circle at var(--pointer-x) var(--pointer-y), 
      hsla(10, 20%, 90%, 0.95) 10%, 
      hsl(0, 0%, 0%) 70% 
    );

  background-size: var(--imgsize), cover, cover;
  background-position: center center, center center, center center;
  background-blend-mode: hard-light, multiply;

  mix-blend-mode: lighten;
  filter: brightness(1.25) contrast(1.25) saturate(0.35);
  opacity: .8;

}

.card[data-rarity="rare secret"] .card__shine:after,
.card[data-set="swshp"][data-number="swsh145"] .card__shine:after {

  content: "";

  -webkit-mask-image: none !important;
  mask-image: none !important;

  background-image: var(--glitter);
  background-size: var(--glittersize) var(--glittersize);
  background-position: calc(50% - ((var(--shift)*2) * var(--pointer-from-left)) + var(--shift)) calc(50% - ((var(--shift)*2) * var(--pointer-from-top)) + var(--shift));

  filter: brightness(calc((var(--pointer-from-center)*0.6) + 0.6)) contrast(1.5);
  mix-blend-mode: overlay;

}






/*

  GLARE LAYERS

*/

.card[data-rarity="rare secret"] .card__glare,
.card[data-set="swshp"][data-number="swsh145"] .card__glare {
	
	background-image: 
    radial-gradient( 
      farthest-corner circle at var(--pointer-x) var(--pointer-y), 
      hsla(45, 8%, 80%, 0.3) 0%, 
      hsl(22, 15%, 12%) 180%
    );

	filter: brightness(1.3) contrast(1.5);
  mix-blend-mode: hard-light;

}










/*

  NO MASK

*/


.card:not(.masked)[data-rarity="rare secret"] .card__shine,
.card:not(.masked)[data-set="swshp"][data-number="swsh145"] .card__shine {

  --foil: url("../../assets/textures/geometric.png"); 
  --imgsize: 33%;
  
  filter: brightness( calc( ( var( --pointer-from-center ) * 0.3 ) + 0.2 ) ) contrast(2) saturate(0.75);

}


























`,C=`/*

  SHINY RARE (HOLO)

*/







/*

  SHINE LAYERS

*/

.card[data-rarity="rare shiny"] .card__shine {
  clip-path: var(--clip);
}
.card[data-rarity="rare shiny"][data-subtypes^="stage"] .card__shine {
  clip-path: var(--clip-stage);
}

.card[data-rarity="rare shiny"] .card__shine,
.card[data-rarity="rare shiny"] .card__shine:after {

  --space: 5%;
  --angle: 133deg;
  --imgsize: cover;

  background-image:
    var(--foil),
    repeating-linear-gradient( 0deg, 
      var(--sunpillar-clr-1) calc(var(--space)*1), 
      var(--sunpillar-clr-2) calc(var(--space)*2), 
      var(--sunpillar-clr-3) calc(var(--space)*3), 
      var(--sunpillar-clr-4) calc(var(--space)*4), 
      var(--sunpillar-clr-5) calc(var(--space)*5), 
      var(--sunpillar-clr-6) calc(var(--space)*6), 
      var(--sunpillar-clr-1) calc(var(--space)*7)
    ),
    repeating-linear-gradient( 
      var(--angle), 
      #0e152e 0%, 
      hsl(180, 10%, 60%) 3.8%, 
      hsl(180, 29%, 66%) 4.5%, 
      hsl(180, 10%, 60%) 5.2%, 
      #0e152e 10% , 
      #0e152e 12% 
      ),
    radial-gradient(
      farthest-corner circle 
      at var(--pointer-x) var(--pointer-y),
      hsla(0, 0%, 0%, 0.1) 12%, 
      hsla(0, 0%, 0%, 0.15) 20%, 
      hsla(0, 0%, 0%, 0.25) 120%
    );

  background-position: 
    center center, 
    0% var(--background-y), 
    calc( var(--background-x) + (var(--background-y)*0.2) ) var(--background-y), 
    var(--background-x) var(--background-y);

  background-blend-mode: soft-light, hue, hard-light;
  background-size: var(--imgsize), 200% 700%, 300% 100%, 200% 100%;

  filter: brightness(calc((var(--pointer-from-center)*0.4) + .4)) contrast(1.4) saturate(2.25);

}

.card[data-rarity="rare shiny"] .card__shine:after {

  content: "";

  background-position: 
    center center, 
    0% var(--background-y), 
    calc( (var(--background-x) + (var(--background-y)*0.2)) * -1) calc( var(--background-y) * -1), 
    var(--background-x) var(--background-y);

  background-size: var(--imgsize), 200% 400%, 195% 100%, 200% 100%;

  filter: brightness(calc((var(--pointer-from-center)*.4) + .8)) contrast(1.5) saturate(1.25);
  mix-blend-mode: exclusion;

}

.card[data-rarity="rare shiny"] .card__shine:before {

  content: "";
  -webkit-mask-image: none;
  mask-image: none;
  
  background-image: 
    radial-gradient( farthest-corner circle at var(--pointer-x) var(--pointer-y), 
      hsl(0, 0%, 100%) 0%, 
      hsla(0, 0%, 0%, 0) 40% 
    );
  background-position: center;
  background-size: cover;
  mix-blend-mode: overlay;
  
  opacity: 0.75;
  z-index: 1;

}









/*

  GLARE LAYERS

*/

.card[data-rarity="rare shiny"] .card__glare {

  background-image: 
    radial-gradient( farthest-corner circle at var(--pointer-x) var(--pointer-y), 
    hsl(0, 0%, 100%) 0%, 
    hsl(320, 5%, 15%) 150%
    );

  background-size: cover;
  background-position: center center;

  mix-blend-mode: multiply;
  filter: brightness(1.2) contrast(1) saturate(.7);
  
  opacity: calc( var(--card-opacity) * var(--pointer-from-center) );

}







/*

  NO MASK

*/

.card:not(.masked).card[data-rarity="rare shiny"] .card__shine,
.card:not(.masked).card[data-rarity="rare shiny"] .card__shine:after {

  --mask: none;
  --foil: url("../../assets/textures/illusion.png"); 
  --imgsize: 33%;

  -webkit-mask-image: var(--mask);
  mask-image: var(--mask);
  -webkit-mask-size: var(--imgsize);
  mask-size: var(--imgsize);

  background-blend-mode: exclusion, hue, hard-light;
  filter: brightness(calc((var(--pointer-from-center)*.3) + .35)) contrast(2) saturate(1.5);

}

.card:not(.masked).card[data-rarity*="rare shiny"] .card__shine:after {

  filter: brightness(calc((var(--pointer-from-center)*.4) + .5)) contrast(1.4) saturate(1.2);
  mix-blend-mode: difference;

}

`,le=`/*

  SHINY V (ULTRA RARE)

*/







/*

  SHINE LAYERS

*/

.card[data-rarity="rare shiny v"] .card__shine,
.card[data-rarity="rare shiny v"] .card__shine:after {

  --space: 5%;
  --angle: 133deg;
  --imgsize: cover;

  background-image:
    var(--foil),
    repeating-linear-gradient( 0deg, 
      var(--sunpillar-clr-1) calc(var(--space)*1), 
      var(--sunpillar-clr-2) calc(var(--space)*2), 
      var(--sunpillar-clr-3) calc(var(--space)*3), 
      var(--sunpillar-clr-4) calc(var(--space)*4), 
      var(--sunpillar-clr-5) calc(var(--space)*5), 
      var(--sunpillar-clr-6) calc(var(--space)*6), 
      var(--sunpillar-clr-1) calc(var(--space)*7)
    ),
    repeating-linear-gradient( 
      var(--angle), 
      #0e152e 0%, 
      hsl(180, 10%, 60%) 3.8%, 
      hsl(180, 29%, 66%) 4.5%, 
      hsl(180, 10%, 60%) 5.2%, 
      #0e152e 10% , 
      #0e152e 12% 
      ),
    radial-gradient(
      farthest-corner circle 
      at var(--pointer-x) var(--pointer-y),
      hsla(0, 0%, 0%, 0.1) 12%, 
      hsla(0, 0%, 0%, 0.15) 20%, 
      hsla(0, 0%, 0%, 0.25) 120%
    );

  background-position: 
    center center, 
    0% var(--background-y), 
    calc( var(--background-x) + (var(--background-y)*0.2) ) var(--background-y), 
    var(--background-x) var(--background-y);

  background-blend-mode: soft-light, hue, hard-light;
  background-size: var(--imgsize), 200% 700%, 300% 100%, 200% 100%;

  filter: brightness(calc((var(--pointer-from-center)*0.4) + .4)) contrast(1.4) saturate(2.25);

}

.card[data-rarity="rare shiny v"] .card__shine:after {

  content: "";

  background-position: 
    center center, 
    0% var(--background-y), 
    calc( (var(--background-x) + (var(--background-y)*0.2)) * -1) calc( var(--background-y) * -1), 
    var(--background-x) var(--background-y);

  background-size: var(--imgsize), 200% 400%, 195% 100%, 200% 100%;

  filter: brightness(calc((var(--pointer-from-center)*.4) + .8)) contrast(1.5) saturate(1.25);
  mix-blend-mode: exclusion;

}


.card[data-rarity="rare shiny v"] .card__shine:before {

  content: "";
  -webkit-mask-image: none;
  mask-image: none;
  
  background-image: 
    radial-gradient( farthest-corner circle at var(--pointer-x) var(--pointer-y), 
      hsl(0, 0%, 100%) 0%, 
      hsla(0, 0%, 0%, 0) 40% 
    );
  background-position: center;
  background-size: cover;
  mix-blend-mode: overlay;
  
  opacity: 0.75;
  z-index: 1;

}







/*

  GLARE LAYERS

*/

.card[data-rarity="rare shiny v"] .card__glare {

  background-image: 
    radial-gradient( farthest-corner circle at var(--pointer-x) var(--pointer-y), 
      hsl(0, 0%, 90%) 5%, 
      hsl(200, 5%, 45%) 80%, 
      hsl(320, 40%, 10%) 150% 
    );

  background-size: 120% 140%;
  background-position: center center;

  mix-blend-mode: darken;
  filter: brightness(.88) contrast(2.25) saturate(.7);
  
  opacity: calc( var(--card-opacity) * var(--pointer-from-center) * 0.75 );

}










/*

  NO MASK

*/


.card:not(.masked)[data-rarity="rare shiny v"] .card__shine,
.card:not(.masked)[data-rarity="rare shiny v"] .card__shine:after {

  --mask: none;
  --foil: url("../../assets/textures/illusion.png"); 
  --imgsize: 33%;

  -webkit-mask-image: var(--mask);
  mask-image: var(--mask);
	-webkit-mask-size: var(--imgsize);
  mask-size: var(--imgsize);

  background-blend-mode: exclusion, hue, hard-light;
  filter: brightness(calc((var(--pointer-from-center)*.3) + .35)) contrast(2) saturate(1.5);

}

.card:not(.masked)[data-rarity="rare shiny v"] .card__shine:before {
  content: none;
  display: none;
}

.card:not(.masked)[data-rarity="rare shiny v"] .card__shine:after {
  filter: brightness(calc((var(--pointer-from-center)*.5) + .8)) contrast(1.6) saturate(1.4);
}


`,ue=`/*

  SHINY RARE (VMAX)

*/







/*

  SHINE LAYERS

*/

.card[data-rarity="rare shiny vmax"] .card__shine {

  --imgsize: cover;
  --angle: -30deg;

  --r-clr-1: hsl(0, 57%, 37%);
  --r-clr-2: hsl(40, 53%, 39%);
  --r-clr-3: hsl(90, 60%, 35%);
  --r-clr-4: hsl(180, 60%, 35%);
  --r-clr-5: hsl(180, 60%, 35%);
  --r-clr-6: hsl(210, 57%, 39%);
  --r-clr-7: hsl(280, 55%, 31%);

  background-image:
    var(--glitter),
    var(--glitter),
    linear-gradient( var(--angle), 
      var(--r-clr-1), var(--r-clr-2), var(--r-clr-3), var(--r-clr-4), var(--r-clr-5), var(--r-clr-6), var(--r-clr-7), 
      var(--r-clr-1), var(--r-clr-2), var(--r-clr-3), var(--r-clr-4), var(--r-clr-5), var(--r-clr-6), var(--r-clr-7), 
      var(--r-clr-1), var(--r-clr-2), var(--r-clr-3), var(--r-clr-4), var(--r-clr-5), var(--r-clr-6), var(--r-clr-7), 
      var(--r-clr-1)
    ),
    radial-gradient( 
      farthest-corner circle at var(--pointer-x) var(--pointer-y), 
      hsla(248, 5%, 10%, 1) 10%, 
      hsla(206, 5%, 80%, 0.1) 50%, 
      hsla(0, 0%, 95%, .98) 90% 
    );

  background-size: var(--glittersize) var(--glittersize), var(--glittersize) var(--glittersize), 400% 400%, cover;
  background-position: 40% 45%, 55% 55%, calc( var(--background-x) * 1.5) calc( var(--background-y) * 1.5 ), center center;
  background-blend-mode: soft-light, overlay, color-burn;
  filter: brightness(1) contrast(1) saturate(.85);

}

.card[data-rarity="rare shiny vmax"] .card__shine:before {
  
  content: "";
  -webkit-mask-image: none !important;
  mask-image: none !important;

  background-image:
    var(--foil),
    radial-gradient( 
      farthest-corner circle at var(--pointer-x) var(--pointer-y), 
      hsla(248, 5%, 91%, 0.95) 10%, 
      hsla(206, 5%, 68%, 0.5) 50%, 
      hsl(0, 0%, 0%) 120% 
    );

  background-size: var(--imgsize), cover;
  background-position: center center, center center;
  background-blend-mode: color-burn;

  mix-blend-mode: lighten;
  filter: brightness(1) contrast(1) saturate(.4);
  opacity: 0.35;

}

.card[data-rarity="rare shiny vmax"] .card__shine:after {

  content: "";
  -webkit-mask-image: none !important;
  mask-image: none !important;

  background-image: 
    repeating-linear-gradient( 
      calc( var(--angle) ), 
      var(--sunpillar-clr-1) calc(var(--space)*1), 
      var(--sunpillar-clr-2) calc(var(--space)*2), 
      var(--sunpillar-clr-3) calc(var(--space)*3), 
      var(--sunpillar-clr-4) calc(var(--space)*4), 
      var(--sunpillar-clr-5) calc(var(--space)*5), 
      var(--sunpillar-clr-6) calc(var(--space)*6),
      var(--sunpillar-clr-1) calc(var(--space)*7)
    );

  background-size: 400% 800%;
  background-position: calc( 50% + (50% - (var(--background-x))) * 3 ) calc( 50% + (50% - (var(--background-y))) * 3 );
  filter: brightness(calc( 0.75 - ( var(--pointer-from-center) * 0.5 ))) contrast(1) saturate(1);
  mix-blend-mode: hue;

}






/*

  GLARE LAYERS

*/

.card[data-rarity="rare shiny vmax"] .card__glare {
	
	background-image: 
		radial-gradient( 
			farthest-corner circle at 
			var(--pointer-x) var(--pointer-y), 
			hsla(248, 5%, 90%, 0.45) 0%, 
			hsla(206, 5%, 30%, 0.45) 45%, 
			hsla(0, 0%, 0%, .33) 120% 
		);

	filter: brightness(1) contrast(1.25);

}

.card[data-rarity="rare shiny vmax"] .card__glare:after {
	
  content: "";
  -webkit-mask-image: var(--mask);
  mask-image: var(--mask);
	-webkit-mask-size: cover;
  mask-size: cover;

	background-image: 
		radial-gradient( 
			farthest-corner circle at 
			var(--pointer-x) var(--pointer-y), 
			hsla(248, 5%, 90%, 0.75) 0%, 
			hsla(206, 5%, 30%, 0.65) 45%, 
			hsla(0, 0%, 0%, .75) 100% 
		);

  filter: brightness(1) contrast(1.25);
  mix-blend-mode: overlay;
	opacity: 1;

}









`,de=`/*

  RAINBOW (SECRET) HOLO

*/







/*

  SHINE LAYERS

*/

.card[data-rarity="rare secret"][data-set="swsh12pt5"][data-number="160"] .card__shine {

  --r-clr-1: hsl(0, 57%, 37%);
  --r-clr-2: hsl(40, 53%, 39%);
  --r-clr-3: hsl(90, 60%, 35%);
  --r-clr-4: hsl(180, 60%, 35%);
  --r-clr-5: hsl(180, 60%, 35%);
  --r-clr-6: hsl(210, 57%, 39%);
  --r-clr-7: hsl(280, 55%, 31%);

  background-image: 
    linear-gradient(-45deg, var(--r-clr-1), var(--r-clr-5)),
    var(--glitter),
    linear-gradient( -30deg, 
      var(--r-clr-1), var(--r-clr-2), var(--r-clr-3), var(--r-clr-4), var(--r-clr-5), var(--r-clr-6), var(--r-clr-7), 
      var(--r-clr-1), var(--r-clr-2), var(--r-clr-3), var(--r-clr-4), var(--r-clr-5), var(--r-clr-6), var(--r-clr-7), 
      var(--r-clr-1), var(--r-clr-2), var(--r-clr-3), var(--r-clr-4), var(--r-clr-5), var(--r-clr-6), var(--r-clr-7), 
      var(--r-clr-1)
    );

  background-blend-mode: luminosity, soft-light;

  background-size: 
    200% 200%, 
    var(--glittersize) var(--glittersize), 
    400% 400%;
  
  background-position: 
    calc( 25% + (50% * var(--pointer-from-left) )) calc( 25% + (50% * var(--pointer-from-top) )), 
    calc(50% - ((var(--shift)*2) * var(--pointer-from-left)) + var(--shift)) calc(50% - ((var(--shift)*2) * var(--pointer-from-top)) + var(--shift)), 
    calc( 25% + (var(--pointer-x) / 2 ) ) calc( 25% + (var(--pointer-y) / 2 ) );
  
  filter: brightness(calc((var(--pointer-from-center)*0.5) + .75)) contrast(2) saturate(1);

}

.card[data-rarity="rare secret"][data-set="swsh12pt5"][data-number="160"] .card__shine:after {

  content: "";

  -webkit-mask-image: none !important;
  mask-image: none !important;

  background-image: 
    var(--glitter),
    linear-gradient( -60deg, 
      var(--r-clr-1), var(--r-clr-2), var(--r-clr-3), var(--r-clr-4), var(--r-clr-5), var(--r-clr-6), var(--r-clr-7), 
      var(--r-clr-1), var(--r-clr-2), var(--r-clr-3), var(--r-clr-4), var(--r-clr-5), var(--r-clr-6), var(--r-clr-7), 
      var(--r-clr-1), var(--r-clr-2), var(--r-clr-3), var(--r-clr-4), var(--r-clr-5), var(--r-clr-6), var(--r-clr-7), 
      var(--r-clr-1)
    );

  background-blend-mode: soft-light;
  
  background-size: 
    var(--glittersize) var(--glittersize), 
    400% 400%;
  
  background-position: 
    calc(50% - ((var(--shift)*2) * var(--pointer-from-left)) - var(--shift)) calc(50% - ((var(--shift)*2) * var(--pointer-from-top)) - var(--shift)), 
    var(--pointer-x) var(--pointer-y);

  filter: brightness(calc((var(--pointer-from-center)*0.35) + 0.35)) contrast(2) saturate(1);
  mix-blend-mode: exclusion;

}

.card[data-rarity="rare secret"][data-set="swsh12pt5"][data-number="160"] .card__shine:before {

  content: "";

  background-image: var(--foil);
  background-size: var(--imgsize);
  background-position: center center;
  filter: brightness(2.5) contrast(1);

  opacity: calc((var(--pointer-from-center) + 0.4 ) * 0.6 );
  mix-blend-mode: multiply;

}






/*

  GLARE LAYERS

*/

.card[data-rarity="rare secret"][data-set="swsh12pt5"][data-number="160"] .card__glare {
	
	background-image: 
    radial-gradient( farthest-corner circle at var(--pointer-x) var(--pointer-y), hsl(0,0%,80%), hsla(0, 0%, 74.9%, 0.25) 30%, hsl(0, 0%, 21.6%) 130% );

	filter: brightness(.9) contrast(2);
	opacity: calc( var(--pointer-from-center) * .9 );
  mix-blend-mode: hard-light;

}










/*

  NO MASK

*/


.card:not(.masked)[data-rarity="rare secret"][data-set="swsh12pt5"][data-number="160"] .card__shine {

  --foil: url("../../assets/textures/illusion-mask.png"); 
  --imgsize: 33%;

}`,w=`/*

  ULTRA RARE (FULL ART TRAINER)
  some styles inherited from v-full-art.css

*/





/*

  SHINE LAYERS

*/

.card[data-subtypes*="supporter"][data-rarity="rare ultra"] .card__shine {
  
  filter: brightness(calc((var(--pointer-from-center)*0.05) + .8)) contrast(1.75) saturate(1.2);

}

.card[data-subtypes*="supporter"][data-rarity="rare ultra"] .card__shine:after {

  filter: brightness(calc((var(--pointer-from-center)*.4) + .85)) contrast(2) saturate(.5);

}

.card[data-subtypes*="supporter"][data-rarity="rare ultra"] .card__shine:before {

  background-image: 
    radial-gradient( 
      farthest-corner circle at var(--pointer-x) var(--pointer-y), 
      hsl(0, 0%, 100%) 0%, 
      hsla(0, 0%, 0%, 0) 80% 
    );
  
  mix-blend-mode: screen;
  opacity: 0.5;
  
}










/*

  GLARE LAYERS

*/

.card[data-rarity="rare ultra"][data-subtypes*="supporter"] .card__glare {

  opacity: calc( var(--card-opacity) * .75 );
  mix-blend-mode: multiply;
  filter: brightness(1.5) contrast(1.4) saturate(1);
  background-size: 170% 170%;

}










/*

  NO MASK

*/

.card:not(.masked)[data-subtypes*="supporter"][data-rarity="rare ultra"] .card__shine,
.card:not(.masked)[data-subtypes*="supporter"][data-rarity="rare ultra"] .card__shine:after {

  --mask: none;
  --foil: url("../../assets/textures/trainerbg.png"); 
  --imgsize: 20%;
  
  background-blend-mode: color-burn, hue, hard-light;
  filter: brightness(calc((var(--pointer-from-center)*0.05) + .6)) contrast(1.5) saturate(1.2);

}`,T=`/*

  TRAINER GALLERY HOLO

*/







/*

  SHINE LAYERS

*/

.card[data-rarity="trainer gallery rare holo"] .card__shine,
.card[data-rarity="rare holo"][data-trainer-gallery="true"] .card__shine,
.card[data-set="swshp"][data-number="swsh020"] .card__shine {

  --space: 5%;
  --angle: -22deg;
  --imgsize: 300% 400%;

  clip-path: var(--clip-borders);

  background-image:
    repeating-linear-gradient( var(--angle),  
      hsla(283, 49%, 60%, 0.75) calc(var(--space)*1),
      hsla(2, 74%, 59%, 0.75) calc(var(--space)*2), 
      hsla(53, 67%, 53%, 0.75) calc(var(--space)*3),  
      hsla(93, 56%, 52%, 0.75) calc(var(--space)*4),  
      hsla(176, 38%, 50%, 0.75) calc(var(--space)*5),  
      hsla(228, 100%, 77%, 0.75) calc(var(--space)*6), 
      hsla(283, 49%, 61%, 0.75) calc(var(--space)*7)
    );
    
    background-blend-mode: color-dodge;
    background-size: var(--imgsize);
    background-position: 0% calc(var(--background-y) * 1), var(--background-x) var(--background-y);
    
    filter: brightness(calc((var(--pointer-from-center)*0.3) + 0.5)) contrast(2.3) saturate(1);

}

.card[data-rarity="trainer gallery rare holo"] .card__shine:after,
.card[data-rarity="rare holo"][data-trainer-gallery="true"] .card__shine:after,
.card[data-set="swshp"][data-number="swsh020"] .card__shine:after {
  
  content: "";

  background-image: 
    radial-gradient( 
      farthest-corner ellipse 
      at calc( ((var(--pointer-x)) * 0.5) + 25% ) calc( ((var(--pointer-y)) * 0.5) + 25% ), 
      hsl(0, 0%, 100%) 5%, 
      hsla(300, 100%, 11%, 0.6) 40%, 
      hsl(0, 0%, 22%) 120% 
    );

  background-position: center center;
  background-size: 400% 500%;

  filter: brightness(calc((var(--pointer-from-center)*0.2) + 0.4)) contrast(.85) saturate(1.1);
  mix-blend-mode: hard-light;

}

.card[data-rarity="trainer gallery rare holo"] .card__shine:before,
.card[data-rarity="rare holo"][data-trainer-gallery="true"] .card__shine:before,
.card[data-set="swshp"][data-number="swsh020"] .card__shine:before {
  content: none;
  display: none;
}











/*

  GLARE LAYERS

*/

.card[data-rarity="trainer gallery rare holo"] .card__glare,
.card[data-rarity="rare holo"][data-trainer-gallery="true"] .card__glare,
.card[data-set="swshp"][data-number="swsh020"] .card__glare {

  background-image: 
    radial-gradient( 
      farthest-corner circle at var(--pointer-x) var(--pointer-y), 
      hsla(0, 0%, 100%, 1) 10%, 
      hsla(0, 0%, 100%, 0.6) 35%, 
      hsla(180, 11%, 35%, 1) 60% 
    );

  mix-blend-mode: soft-light;

}


.card[data-rarity="trainer gallery rare holo"] .card__glare:before,
.card[data-rarity="rare holo"][data-trainer-gallery="true"] .card__glare:before,
.card[data-rarity="trainer gallery rare holo"] .card__glare:after,
.card[data-rarity="rare holo"][data-trainer-gallery="true"] .card__glare:after {
  content: none;
  display: none;
}`,fe=`




/*

  TRAINER GALLERY SECRET RARE (GOLD & BLACK)

*/






.card:not(.masked)[data-rarity="rare secret"][data-trainer-gallery="true"] .card__shine {

  --foil: url("../../assets/textures/geometric.png"); 
  --imgsize: 33%;
  
  filter: brightness( calc( ( var( --pointer-from-center ) * 0.3 ) + 0.2 ) ) contrast(2) saturate(0.75);

}

.card:not(.masked)[data-rarity="rare secret"][data-trainer-gallery="true"] .card__glare {

  filter: brightness(.5) contrast(1);

}



/*

  SHINE LAYERS

*/

.card[data-rarity="rare secret"][data-trainer-gallery="true"] .card__shine,
.card[data-rarity="rare secret"][data-trainer-gallery="true"] .card__shine::before,
.card[data-rarity="rare secret"][data-trainer-gallery="true"] .card__shine::after {

  -webkit-mask-image: none !important;
  mask-image: none !important;

}


.card[data-rarity="rare secret"][data-trainer-gallery="true"] .card__shine {

  background-image: 
    var(--glitter), 
    var(--glitter), 
    radial-gradient( 
      farthest-corner circle at var(--pointer-x) var(--pointer-y), 
      hsl(152.7, 21.6%, 10%) 10%, 
      hsla(177, 22%, 80%, 0.1) 50%, 
      hsla(0, 0%, 95%, .98) 90% 
    ), 
    linear-gradient( 45deg, hsl(46, 95%, 50%), hsl(52, 100%, 69%) );

  background-size: 
    var(--glittersize) var(--glittersize), 
    var(--glittersize) var(--glittersize), 
    cover, 
    cover;

  background-position: 
    40% 45%, 
    55% 55%, 
    center center, 
    center center;

  background-blend-mode: soft-light, darken, color;
  filter: brightness(1) contrast(1) saturate(1);
  mix-blend-mode: color-dodge;

}

.card[data-rarity="rare secret"][data-trainer-gallery="true"] .card__shine::before {

  content: "";
  
  background-image: 
    var(--foil), 
    radial-gradient( 
      farthest-corner circle at var(--pointer-x) var(--pointer-y), 
      hsla(50, 20%, 90%, 0.95) 10%,
      hsla(324, 22%, 63%, 0.5) 50%, 
      hsl(0, 0%, 0%) 90% 
    );
  background-size: var(--imgsize), cover;
  background-position: center center, center center;
  background-blend-mode: color-burn;

  mix-blend-mode: exclusion;
  filter: brightness(1) contrast(1) saturate(1);
  opacity: 1;

}

.card[data-rarity="rare secret"][data-trainer-gallery="true"] .card__shine::after {

  content: "";

  background-image: 
    var(--glitter), 
    conic-gradient(  
      var(--sunpillar-clr-4),
      var(--sunpillar-clr-5), 
      var(--sunpillar-clr-6), 
      var(--sunpillar-clr-1), 
      var(--sunpillar-clr-2), 
      var(--sunpillar-clr-3), 
      var(--sunpillar-clr-4)
    );
  background-size: var(--glittersize) var(--glittersize), cover;
  background-blend-mode: luminosity;

  filter: brightness(calc((var(--pointer-from-center)*0.5) + 0.6)) contrast(2) saturate(3);
  mix-blend-mode: soft-light;

}






/*

  GLARE LAYERS

*/

.card[data-rarity="rare secret"][data-trainer-gallery="true"] .card__glare {

  background-image: 
    radial-gradient( 
      farthest-corner circle at var(--pointer-x) var(--pointer-y), 
      hsla(40, 100%, 95%, 0.2) 10%, 
      hsla(40, 20%, 5%, 1) 180%
    );
  filter: brightness(1) contrast(1);
  mix-blend-mode: hard-light;
  
}`,E=`/*

  TRAINER GALLERY (V MAX)
	some styles inherited from rainbow-alt.css

*/




/*

  SHINE LAYERS

*/







/*

  GLARE LAYERS

*/    


.card[data-rarity="rare holo vmax"][data-trainer-gallery="true"] .card__glare {
  
	background-image: 
		radial-gradient( 
			farthest-corner circle at 
			var(--pointer-x) var(--pointer-y), 
			hsl(50, 30%, 90%) 0%, 
			hsl(162, 5%, 40%), 
			hsl(0, 0%, 0%) 120%
		);

	filter: brightness(1) contrast(1);
	opacity: calc( var(--card-opacity) * var(--pointer-from-center) * 0.85 );

}`,pe=`/*

  TRAINER GALLERY (V)
	some styles inherited from v-full-art.css

*/




/*

  SHINE LAYERS

*/







/*

  GLARE LAYERS

*/    


.card[data-rarity="rare holo v"][data-trainer-gallery="true"] .card__glare {

  opacity: calc(var(--card-opacity)*.4);

}`,D=`/*

  V FULL ART (ULTRA RARE)

*/







/*

  SHINE LAYERS

*/

.card[data-rarity="rare ultra"][data-supertype="pokémon"] .card__shine,
.card[data-rarity="rare ultra"][data-supertype="pokémon"] .card__shine:after,
.card[data-rarity="rare ultra"][data-subtypes*="supporter"] .card__shine,
.card[data-rarity="rare ultra"][data-subtypes*="supporter"] .card__shine:after,
.card[data-rarity="rare holo v"][data-trainer-gallery="true"] .card__shine,
.card[data-rarity="rare holo v"][data-trainer-gallery="true"] .card__shine:after {

  --space: 5%;
  --angle: 133deg;
  --imgsize: cover;

  background-image:
    var(--foil),
    repeating-linear-gradient( 0deg, 
      var(--sunpillar-clr-1) calc(var(--space)*1), 
      var(--sunpillar-clr-2) calc(var(--space)*2), 
      var(--sunpillar-clr-3) calc(var(--space)*3), 
      var(--sunpillar-clr-4) calc(var(--space)*4), 
      var(--sunpillar-clr-5) calc(var(--space)*5), 
      var(--sunpillar-clr-6) calc(var(--space)*6), 
      var(--sunpillar-clr-1) calc(var(--space)*7)
    ),
    repeating-linear-gradient( 
      var(--angle), 
      #0e152e 0%, 
      hsl(180, 10%, 60%) 3.8%, 
      hsl(180, 29%, 66%) 4.5%, 
      hsl(180, 10%, 60%) 5.2%, 
      #0e152e 10% , 
      #0e152e 12% 
      ),
    radial-gradient(
      farthest-corner circle 
      at var(--pointer-x) var(--pointer-y),
      hsla(0, 0%, 0%, 0.1) 12%, 
      hsla(0, 0%, 0%, 0.15) 20%, 
      hsla(0, 0%, 0%, 0.25) 120%
    );

  background-position: 
    center center, 
    0% var(--background-y), 
    calc( var(--background-x) + (var(--background-y)*0.2) ) var(--background-y), 
    var(--background-x) var(--background-y);

  background-blend-mode: soft-light, hue, hard-light;
  background-size: var(--imgsize), 200% 700%, 300% 100%, 200% 100%;

  filter: brightness(calc((var(--pointer-from-center)*0.4) + .4)) contrast(1.4) saturate(2.25);

}

.card[data-supertype="pokémon"][data-rarity="rare ultra"] .card__shine:after,
.card[data-subtypes*="supporter"][data-rarity="rare ultra"] .card__shine:after,
.card[data-trainer-gallery="true"][data-rarity="rare holo v"] .card__shine:after {

  content: "";

  background-position: 
    center center, 
    0% var(--background-y), 
    calc( (var(--background-x) + (var(--background-y)*0.2)) * -1) calc( var(--background-y) * -1), 
    var(--background-x) var(--background-y);

  background-size: var(--imgsize), 200% 400%, 195% 100%, 200% 100%;

  filter: brightness(calc((var(--pointer-from-center)*.4) + .8)) contrast(1.5) saturate(1.25);
  mix-blend-mode: exclusion;

}


.card[data-supertype="pokémon"][data-rarity="rare ultra"] .card__shine:before,
.card[data-subtypes*="supporter"][data-rarity="rare ultra"] .card__shine:before {

  content: "";
  -webkit-mask-image: none;
  mask-image: none;
  
  background-image: 
    radial-gradient( farthest-corner circle at var(--pointer-x) var(--pointer-y), 
      hsl(0, 0%, 100%) 0%, 
      hsla(0, 0%, 0%, 0) 40% 
    );
  background-position: center;
  background-size: cover;
  mix-blend-mode: overlay;
  
  opacity: 0.75;
  z-index: 1;

}







/*

  GLARE LAYERS

*/

.card[data-supertype="pokémon"][data-rarity="rare ultra"] .card__glare,
.card[data-subtypes*="supporter"][data-rarity="rare ultra"] .card__glare {

  background-image: 
    radial-gradient( 
      farthest-corner circle at var(--pointer-x) var(--pointer-y), 
      hsl(0, 0%, 75%) 5%, 
      hsl(200, 5%, 35%) 60%, 
      hsl(320, 40%, 10%) 150% 
    );

  background-size: 120% 150%;
  background-position: center center;

  mix-blend-mode: hard-light;
  filter: brightness(1) contrast(1.2) saturate(1);
  
  opacity: calc(var(--card-opacity) * .75 );

}










/*

  NO MASK

*/


.card:not(.masked)[data-supertype="pokémon"][data-rarity="rare ultra"] .card__shine,
.card:not(.masked)[data-supertype="pokémon"][data-rarity="rare ultra"] .card__shine:after,
.card:not(.masked)[data-trainer-gallery="true"][data-rarity="rare holo v"] .card__shine,
.card:not(.masked)[data-trainer-gallery="true"][data-rarity="rare holo v"] .card__shine:after {

  --mask: none;
  --foil: url("../../assets/textures/illusion.png"); 
  --imgsize: 33%;

  -webkit-mask-image: var(--mask);
  mask-image: var(--mask);
	-webkit-mask-size: var(--imgsize);
  mask-size: var(--imgsize);

  background-blend-mode: exclusion, hue, hard-light;
  filter: brightness(calc((var(--pointer-from-center)*.3) + .35)) contrast(2) saturate(1.5);

}

.card:not(.masked)[data-supertype="pokémon"][data-rarity="rare ultra"] .card__shine:before,
.card:not(.masked)[data-trainer-gallery="true"][data-rarity="rare holo v"] .card__shine:before {
  content: none;
  display: none;
}

.card:not(.masked)[data-supertype="pokémon"][data-rarity="rare ultra"] .card__shine:after,
.card:not(.masked)[data-trainer-gallery="true"][data-rarity="rare holo v"] .card__shine:after {
  filter: brightness(calc((var(--pointer-from-center)*.5) + .8)) contrast(1.6) saturate(1.4);
}


`,me=`/*

  V MAX

*/






.card:not(.masked)[data-rarity="rare holo vmax"][data-supertype="pokémon"] .card__shine,
.card:not(.masked)[data-rarity="rare holo vmax"][data-supertype="pokémon"] .card__shine:after {

  --mask: none;
  --foil: url("../../assets/textures/vmaxbg.jpg"); 
  --imgsize: 60% 30%;

}

/*

  SHINE LAYERS

*/

.card[data-rarity="rare holo vmax"] .card__shine {

  --space: 6%;
  --angle: 133deg;
  --imgsize: cover;

  background-image:
    var(--foil),
    repeating-linear-gradient( -33deg, 
      hsl(2, 70%, 47%) calc(var(--space)*1),  
      hsl(228, 60%, 64%) calc(var(--space)*2), 
      hsl(176, 55%, 39%) calc(var(--space)*3), 
      hsl(123, 68%, 35%) calc(var(--space)*4), 
      hsl(283, 75%, 57%) calc(var(--space)*5), 
      hsl(2, 70%, 47%) calc(var(--space)*6)
    ),
    repeating-linear-gradient( 
      var(--angle), 
      hsla(227, 53%, 12%, 0.5) 0%, 
      hsl(180, 10%, 50%) 2.5%, 
      hsl(83, 50%, 35%) 5%, 
      hsl(180, 10%, 50%) 7.5%, 
      hsla(227, 53%, 12%, 0.5) 10% , 
      hsla(227, 53%, 12%, 0.5) 15% 
      ),
    radial-gradient(
      farthest-corner circle 
      at var(--pointer-x) var(--pointer-y),
      hsla(189, 76%, 77%, 0.6) 0%, 
      hsla(147, 59%, 77%, 0.6) 25%, 
      hsla(271, 55%, 69%, 0.6) 50%, 
      hsla(355, 56%, 72%, 0.6) 75%
    );

  background-blend-mode: difference, luminosity, soft-light;
  background-size: var(--imgsize), 1100% 1100%, 600% 600%, 200% 200%;
  background-position: 
    center, 
    var(--background-x) var(--background-y), 
    var(--background-x) var(--background-y), 
    var(--background-x) var(--background-y);

  filter: brightness(calc((var(--pointer-from-center) * .4) + .4)) contrast(2) saturate(1);

}


.card[data-rarity="rare holo vmax"] .card__shine:after {

  content: "";

  background-image: repeating-linear-gradient( 0deg, 
    var(--sunpillar-clr-1) calc(var(--space)*1), 
    var(--sunpillar-clr-2) calc(var(--space)*2), 
    var(--sunpillar-clr-3) calc(var(--space)*3), 
    var(--sunpillar-clr-4) calc(var(--space)*4), 
    var(--sunpillar-clr-5) calc(var(--space)*5), 
    var(--sunpillar-clr-6) calc(var(--space)*6), 
    var(--sunpillar-clr-1) calc(var(--space)*7)
  ),
  repeating-linear-gradient( 
    var(--angle), 
    #0e152e 0%, 
    hsl(180, 10%, 60%) 3.8%, 
    hsl(180, 29%, 66%) 4.5%, 
    hsl(180, 10%, 60%) 5.2%, 
    #0e152e 10% , 
    #0e152e 12% 
  );

  background-blend-mode: hue, hard-light;
  background-size: 200% 700%, 300% 100%, 200% 100%;
  background-position: 0% var(--background-y), var(--background-x) var(--background-y), var(--background-x) var(--background-y);

  mix-blend-mode: lighten;
  opacity: calc( (0.3 * var(--card-opacity)) + var(--card-opacity) * var(--pointer-from-center) * 0.5 );
  filter: saturate(1.5);

}










/*

  GLARE LAYERS

*/

.card[data-rarity="rare holo vmax"] .card__glare {

  mix-blend-mode: hard-light;
  filter: brightness(1) contrast(1);

  background-image: 
    radial-gradient( 
      farthest-corner circle at 
      var(--pointer-x) var(--pointer-y), 
      hsla(0, 0%, 100%, 0.75) 0%, 
      hsl(0, 0%, 0%) 120% 
    );

    opacity: calc( (0.2 * var(--card-opacity)) + var(--card-opacity) * var(--pointer-from-center) * 0.8 );

}










/*

  NO MASK

*/



.card:not(.masked) [data-rarity="rare holo vmax"] .card__shine {

  filter: brightness(calc((var(--pointer-from-center) * .4) + .4)) contrast(2) saturate(1);

}








`,O=`/*

  V REGULAR

*/







/*

  SHINE LAYERS

*/

.card[data-rarity="rare holo v"]:not(.masked) .card__shine,
.card[data-subtypes="v-union"]:not(.masked) .card__shine {

  filter: brightness(.7) contrast(2) saturate(.5);

}

.card[data-rarity="rare holo v"] .card__shine,
.card[data-rarity="rare holo v"] .card__shine:after,
.card[data-subtypes="v-union"] .card__shine,
.card[data-subtypes="v-union"] .card__shine:after {

  --space: 5%;
  --angle: 133deg;
  --imgsize: 500px;

  background-image:
    var(--grain),
    repeating-linear-gradient( 0deg, 
      var(--sunpillar-clr-1) calc(var(--space)*1), 
      var(--sunpillar-clr-2) calc(var(--space)*2), 
      var(--sunpillar-clr-3) calc(var(--space)*3), 
      var(--sunpillar-clr-4) calc(var(--space)*4), 
      var(--sunpillar-clr-5) calc(var(--space)*5), 
      var(--sunpillar-clr-6) calc(var(--space)*6), 
      var(--sunpillar-clr-1) calc(var(--space)*7)
    ),
    repeating-linear-gradient( 
      var(--angle), 
      #0e152e 0%, 
      hsl(180, 10%, 60%) 3.8%, 
      hsl(180, 29%, 66%) 4.5%, 
      hsl(180, 10%, 60%) 5.2%, 
      #0e152e 10% , 
      #0e152e 12% 
      ),
    radial-gradient(
      farthest-corner circle 
      at var(--pointer-x) var(--pointer-y),
      hsla(0, 0%, 0%, 0.1) 12%, 
      hsla(0, 0%, 0%, 0.15) 20%, 
      hsla(0, 0%, 0%, 0.25) 120%
    );

  background-blend-mode: screen, hue, hard-light;
  background-size: var(--imgsize) 100%, 200% 700%, 300% 100%, 200% 100%;
  background-position: center, 0% var(--background-y), var(--background-x) var(--background-y), var(--background-x) var(--background-y);
  
  filter: brightness(.8) contrast(2.95) saturate(.65);

}

.card[data-rarity="rare holo v"] .card__shine:after,
.card[data-subtypes="v-union"] .card__shine:after {

  content: "";

  background-position: center, 0% var(--background-y), calc( var(--background-x) * -1) calc( var(--background-y) * -1), var(--background-x) var(--background-y);
  background-size: var(--imgsize) 100%, 200% 400%, 195% 100%, 200% 100%;

  filter: brightness(1) contrast(2.5) saturate(1.75);
  mix-blend-mode: soft-light;

}












/*

  GLARE LAYERS

*/

.card[data-rarity="rare holo v"] .card__glare,
.card[data-subtypes="v-union"] .card__glare {

  background-image: 
    radial-gradient( 
      farthest-corner circle at var(--pointer-x) var(--pointer-y), 
        hsl(0, 0%, 100%) 0%, 
        hsla(210, 3%, 54%, 0.33) 45%, 
        hsla(0, 0%, 20%, 0.9) 130% 
      );

  opacity: calc(var(--card-opacity)*.5);
  
  mix-blend-mode: hard-light;
  filter: brightness(.9) contrast(1.75);

}`,k=`/*

  V STAR

*/


.card.masked[data-rarity="rare holo vstar"] .card__shine, 
.card.masked[data-rarity="rare holo vstar"] .card__shine::before, 
.card.masked[data-rarity="rare holo vstar"] .card__shine::after {

  -webkit-mask-image:  
    var(--mask), 
    radial-gradient(
      farthest-corner circle 
      at var(--pointer-x) var(--pointer-y),
      hsla(0, 0%, 100%, 0) 0%, 
      hsla(0, 0%, 100%, .5) 120%
    ); 

  mask-image: 
    var(--mask), 
    radial-gradient(
      farthest-corner circle 
      at var(--pointer-x) var(--pointer-y),
      hsla(0, 0%, 100%, 0) 0%, 
      hsla(0, 0%, 100%, .5) 120%
    );

}

/*

  SHINE LAYERS

*/

.card[data-rarity="rare holo vstar"] .card__shine,
.card[data-rarity="rare holo vstar"] .card__shine:after {

  --space: 5%;
  --angle: 133deg;
  --imgsize: cover;

  background-image:
    var(--foil),
    repeating-linear-gradient( 0deg, 
      var(--sunpillar-clr-1) calc(var(--space)*1), 
      var(--sunpillar-clr-2) calc(var(--space)*2), 
      var(--sunpillar-clr-3) calc(var(--space)*3), 
      var(--sunpillar-clr-4) calc(var(--space)*4), 
      var(--sunpillar-clr-5) calc(var(--space)*5), 
      var(--sunpillar-clr-6) calc(var(--space)*6), 
      var(--sunpillar-clr-1) calc(var(--space)*7)
    ),
    repeating-linear-gradient( 
      var(--angle), 
      #0e152e 0%, 
      hsl(180, 10%, 60%) 3.8%, 
      hsl(180, 29%, 66%) 4.5%, 
      hsl(180, 10%, 60%) 5.2%, 
      #0e152e 10% , 
      #0e152e 12% 
    ),
    radial-gradient(
      farthest-corner circle 
      at var(--pointer-x) var(--pointer-y),
      hsla(0, 0%, 0%, 0.1) 12%, 
      hsla(0, 0%, 0%, 0.15) 20%, 
      hsla(0, 0%, 0%, 0.25) 120%
    );

  background-blend-mode: soft-light, hue, hard-light;
  background-size: var(--imgsize), 200% 700%, 300% 100%, 200% 100%;
  background-position: center center, 0% var(--background-y), var(--background-x) var(--background-y), var(--background-x) var(--background-y);
  
  filter: brightness(calc((var(--pointer-from-center) * .75) + .25)) contrast(2) saturate(1.25);

}

.card[data-rarity="rare holo vstar"] .card__shine:after {

  content: "";

  background-size: var(--imgsize), 200% 400%, 195% 100%, 200% 100%;
  background-position: center center, 0% var(--background-y), calc( var(--background-x) * -1) calc( var(--background-y) * -1), var(--background-x) var(--background-y);

  filter: brightness(calc((var(--pointer-from-center) * .75) + .5)) contrast(1.5) saturate(1.5);
  mix-blend-mode: exclusion;

}

.card[data-rarity="rare holo vstar"] .card__shine::before {

  content: "";
  background-image: radial-gradient( farthest-corner circle at var(--pointer-x) var(--pointer-y), hsla(190, 7%, 80%, 0.75) 0%, hsla(260, 7%, 50%, 0.25) 45%, hsl(310, 7%, 50%) 120% );
  mix-blend-mode: hard-light;
  z-index: 2;
  opacity: 0.8;
  
}






/*

  GLARE LAYERS

*/


.card[data-rarity="rare holo vstar"] .card__glare {
  
  filter: brightness(.7) contrast(2);

  background-image: 
    radial-gradient( 
      farthest-corner circle at var(--pointer-x) var(--pointer-y), 
      hsl(195, 90%, 90%) 5%, 
      hsl(300, 3%, 60%) 60%, 
      hsl(350, 0%, 15%) 150% 
    );
  
  mix-blend-mode: hard-light;
  opacity: calc(var(--card-opacity)*(var(--pointer-from-center)*.75));

}










/*

  NO MASK

*/


.card:not(.masked)[data-rarity="rare holo vstar"] .card__shine,
.card:not(.masked)[data-rarity="rare holo vstar"] .card__shine:after {

  --mask: none;
  --foil: url("../../assets/textures/ancient.png"); 
  --imgsize: 18% 15%;

  background-blend-mode: exclusion, hue, hard-light;
  filter: brightness(calc((var(--pointer-from-center) * .25) + .35)) contrast(1.8) saturate(1.75);

}

.card:not(.masked)[data-rarity="rare holo vstar"] .card__shine:after {

  filter: brightness(calc((var(--pointer-from-center) * .75) + .5)) contrast(1.5) saturate(1.5);

}


.card:not(.masked)[data-rarity="rare holo vstar"] .card__glare {
  
  filter: brightness(.55) contrast(2);

}`,he=new URL(`ancient-Ci9hYTiU.png`,import.meta.url).href,A=new URL(`cosmos-bottom-D83TNPWu.png`,import.meta.url).href,j=new URL(`cosmos-middle-trans-Cho7JpRz.png`,import.meta.url).href,M=new URL(`cosmos-top-trans-DN14DDc0.png`,import.meta.url).href,ge=new URL(`galaxy-CXHKyX_m.jpg`,import.meta.url).href,N=new URL(`geometric-CQlKBuz8.png`,import.meta.url).href,P=new URL(`glitter-0gk-nuCU.png`,import.meta.url).href,F=new URL(`grain-BWl84MUi.webp`,import.meta.url).href,I=new URL(`illusion-mask-CV2Insva.png`,import.meta.url).href,_e=new URL(`illusion-CKHJKhiM.png`,import.meta.url).href,L=new URL(`metal-iuOfAFaw.png`,import.meta.url).href,R=new URL(`stylish-B1TVy0jT.png`,import.meta.url).href,z=new URL(`trainerbg-D5xqq63o.png`,import.meta.url).href,B=new URL(`vmaxbg-CfqOZMdN.jpg`,import.meta.url).href,ve=[{filename:`glitter.png`,url:P,purposeEn:`Sparkle glitter overlay (Gold / Rainbow / Amazing / Radiant)`,purposeZh:`星砂闪粉（金卡 / 彩虹 / 奇异 / 光辉）`,purposeJa:`グリッター粒子（金・虹・アメイジング・かがやく）`},{filename:`grain.webp`,url:F,purposeEn:`Fine metallic foil grain (V / VMAX)`,purposeZh:`细腻金属微颗粒（V / VMAX）`,purposeJa:`微細フォイル粒子（V / VMAX）`},{filename:`cosmos-bottom.png`,url:A,purposeEn:`Cosmos galaxy base starfield`,purposeZh:`星空闪底层星云贴图`,purposeJa:`コスモスホロ下層星雲`},{filename:`cosmos-middle-trans.png`,url:j,purposeEn:`Cosmos galaxy mid parallax stars`,purposeZh:`星空闪中层透明星斑`,purposeJa:`コスモスホロ中層スター`},{filename:`cosmos-top-trans.png`,url:M,purposeEn:`Cosmos galaxy top bokeh stars`,purposeZh:`星空闪顶层前景星光`,purposeJa:`コスモスホロ上層ボケ光`},{filename:`illusion.png`,url:_e,purposeEn:`Unmasked etched foil fallback (V Full Art / Shiny)`,purposeZh:`无遮罩雕纹兜底（V 全图 / 异色）`,purposeJa:`マスク無しエッチング代替（V SR / 色違い）`},{filename:`illusion-mask.png`,url:I,purposeEn:`Unmasked Rainbow Rare etch fallback`,purposeZh:`无遮罩彩虹稀有压纹兜底`,purposeJa:`マスク無しレインボー代替`},{filename:`geometric.png`,url:N,purposeEn:`Unmasked Secret Gold geometric fallback`,purposeZh:`无遮罩秘宝金卡几何压纹兜底`,purposeJa:`マスク無し UR ゴールド代替`},{filename:`ancient.png`,url:he,purposeEn:`Unmasked VSTAR ancient etch fallback`,purposeZh:`无遮罩 VSTAR 蚀刻兜底`,purposeJa:`マスク無し VSTAR 代替`},{filename:`trainerbg.png`,url:z,purposeEn:`Unmasked Radiant / Trainer pattern fallback`,purposeZh:`无遮罩光辉闪 / 训练家纹理兜底`,purposeJa:`マスク無し かがやく / トレーナー代替`},{filename:`vmaxbg.jpg`,url:B,purposeEn:`Unmasked VMAX relief pattern fallback`,purposeZh:`无遮罩 VMAX 浮雕底图兜底`,purposeJa:`マスク無し VMAX 浮彫り代替`},{filename:`metal.png`,url:L,purposeEn:`Brushed metallic surface texture`,purposeZh:`拉丝金属质感纹理`,purposeJa:`ヘアライン金属テクスチャ`},{filename:`stylish.png`,url:R,purposeEn:`Decorative foil pattern texture`,purposeZh:`装饰性箔面纹样`,purposeJa:`装飾フォイルパターン`},{filename:`galaxy.jpg`,url:ge,purposeEn:`Deep space nebula backdrop`,purposeZh:`深空星云参考贴图`,purposeJa:`深宇宙星雲テクスチャ`}],V=new Set([`dissector`,`workbench`,`sandbox`,`matrix`]);function H(e){return!!(e&&V.has(e))}var U=[{file:`basic.css`,nameZh:`普通 / 非普通`,nameEn:`Common / Uncommon`,nameJa:`コモン / アンコモン`,rarity:`Common`,subtypes:`basic`,supertype:`pokémon`,tg:!1,sampleId:`swsh12pt5-1`,needsMask:!1,needsFoil:!1,summaryZh:`无全息层，仅依赖 3D 倾斜与顶层径向镜面高光（glare）。自定义导入只需单张卡面图。`,summaryEn:`Non-holo card relying on 3D spring tilt and top radial glare. Requires only a single front image.`,summaryJa:`ホロ層なし。3Dチルトとラジアルグレアのみで表現。画像1枚でインポート可能。`,rawCss:_},{file:`reverse-holo.css`,nameZh:`逆闪（边框镭射）`,nameEn:`Reverse Holo`,nameJa:`リバースホロ`,rarity:`Common Reverse Holo`,subtypes:`basic`,supertype:`pokémon`,tg:!1,sampleId:`swsh11-001`,needsMask:!0,needsFoil:!0,summaryZh:`画框外金属反光、插画内保持清晰。无遮罩时自动回退到 --clip-invert 反向裁剪。`,summaryEn:`Metallic sheen across the border while artwork stays crisp. Falls back to --clip-invert when unmasked.`,summaryJa:`枠部分のみ金属光沢。マスク無し時は --clip-invert でイラスト窓を切り抜きます。`,rawCss:S},{file:`regular-holo.css`,nameZh:`经典全息闪`,nameEn:`Rare Holo`,nameJa:`ホロフォイルレア`,rarity:`Rare Holo`,subtypes:`basic`,supertype:`pokémon`,tg:!1,sampleId:`pgo-12`,needsMask:!0,needsFoil:!1,summaryZh:`1px 细扫描线 + 90° 双向垂直光柱 + luminosity 聚光灯，前景遮罩确保光柱位于角色背后。`,summaryEn:`1px scanlines + opposing 90° vertical beams + luminosity spotlight clipped behind the character foreground.`,summaryJa:`1px走査線＋双方向垂直光柱＋luminosityスポット。前景マスクでキャラの背後に光を配置。`,rawCss:se},{file:`cosmos-holo.css`,nameZh:`星空银河闪`,nameEn:`Galaxy / Cosmos Holo`,nameJa:`コスモスホロ`,rarity:`Rare Holo Cosmos`,subtypes:`basic`,supertype:`pokémon`,tg:!1,sampleId:`swshp-SWSH012`,needsMask:!0,needsFoil:!1,summaryZh:`3 层独立星尘贴图（bottom / middle / top）叠加 82° 彩虹渐变，形成景深星斑。`,summaryEn:`3 stacked cosmos starfield planes over 82° rainbow bands for deep parallax bokeh.`,summaryJa:`3層の独立星空テクスチャと82°レインボー勾配による奥行きある星斑エフェクト。`,rawCss:v},{file:`amazing-rare.css`,nameZh:`奇异稀有`,nameEn:`Amazing Rare`,nameJa:`アメイジングレア`,rarity:`Amazing Rare`,subtypes:`basic`,supertype:`pokémon`,tg:!1,sampleId:`swsh4-119`,needsMask:!0,needsFoil:!0,summaryZh:`双层 glitter.png 闪粉叠加 saturation 彩虹色洗与 lighten 箔面高光。`,summaryEn:`Dual glitter.png sparkle layers paired with saturation rainbow wash and lighten foil glow.`,summaryJa:`2層 glitter.png と saturation 虹色ウォッシュ、lighten 箔ハイライトの複合表現。`,rawCss:g},{file:`radiant-holo.css`,nameZh:`光辉闪卡`,nameEn:`Radiant Rare`,nameJa:`かがやくホロ`,rarity:`Radiant Rare`,subtypes:`basic radiant`,supertype:`pokémon`,tg:!1,sampleId:`pgo-11`,needsMask:!0,needsFoil:!0,summaryZh:`±45° 阶梯交叉菱格衍射条纹 + glitter.png 闪粉 + 55° 内部棱镜，无遮罩回退 trainerbg.png。`,summaryEn:`Stepped ±45° diamond prism lattice + glitter + 55° inner prism; falls back to trainerbg.png.`,summaryJa:`±45°交差ダイヤモンド格子＋グリッター＋55°内部プリズム。代替は trainerbg.png。`,rawCss:y},{file:`trainer-gallery-holo.css`,nameZh:`训练家画廊全息`,nameEn:`Trainer Gallery Holo`,nameJa:`トレーナーギャラリー・ホロ`,rarity:`Rare Holo`,subtypes:`basic`,supertype:`pokémon`,tg:!0,sampleId:`swsh9tg-TG01`,needsMask:!0,needsFoil:!1,summaryZh:`data-trainer-gallery="true" 触发的大面积虹彩金属流光与 hard-light 径向高光。`,summaryEn:`Triggered by data-trainer-gallery="true": broad iridescent metallic wash with hard-light radial shimmer.`,summaryJa:`data-trainer-gallery="true" で発動する全面メタリック虹彩と hard-light シマー。`,rawCss:T},{file:`v-regular.css`,nameZh:`宝可梦 V`,nameEn:`Rare Holo V`,nameJa:`ポケモン V`,rarity:`Rare Holo V`,subtypes:`basic v`,supertype:`pokémon`,tg:!1,sampleId:`swsh9-17`,needsMask:!0,needsFoil:!1,summaryZh:`grain.webp 细颗粒 + 133° 对向斜切 Sunpillar 光柱 + soft-light 反向干涉层。`,summaryEn:`grain.webp texture + opposing 133° diagonal sunpillar beams + soft-light counter-interference.`,summaryJa:`grain.webp 粒子＋133°対向斜め光柱＋soft-light干渉層。`,rawCss:O},{file:`v-full-art.css`,nameZh:`宝可梦 V 全图 / 异画`,nameEn:`Rare Ultra (Full Art)`,nameJa:`ポケモン V フルアート`,rarity:`Rare Ultra`,subtypes:`basic v`,supertype:`pokémon`,tg:!1,sampleId:`swsh9-154`,needsMask:!0,needsFoil:!0,summaryZh:`133° 彩虹光柱叠加逐卡雕刻箔面与 exclusion 反向视差层；无遮罩回退 illusion.png。`,summaryEn:`133° sunpillar beams + etched foil map + exclusion parallax; falls back to illusion.png.`,summaryJa:`133°光柱＋専用彫金箔＋exclusion視差層。マスク無し時は illusion.png で代替。`,rawCss:D},{file:`v-max.css`,nameZh:`宝可梦 VMAX`,nameEn:`Rare Holo VMAX`,nameJa:`ポケモン VMAX`,rarity:`Rare Holo VMAX`,subtypes:`vmax`,supertype:`pokémon`,tg:!1,sampleId:`swsh7-18`,needsMask:!0,needsFoil:!0,summaryZh:`宽缓金属渐变光带配合强浮雕感箔面，无遮罩时回退 vmaxbg.jpg 压纹底图。`,summaryEn:`Broader metallic gradient sweep with pronounced foil relief; falls back to vmaxbg.jpg.`,summaryJa:`ゆったりとした金属勾配と立体浮彫り箔。マスク無し時は vmaxbg.jpg で代替。`,rawCss:me},{file:`v-star.css`,nameZh:`宝可梦 VSTAR`,nameEn:`Rare Holo VSTAR`,nameJa:`ポケモン VSTAR`,rarity:`Rare Holo VSTAR`,subtypes:`vstar`,supertype:`pokémon`,tg:!1,sampleId:`swsh9-18`,needsMask:!0,needsFoil:!0,summaryZh:`明亮珠光粉彩斜向箔面 + 双重径向渐变遮罩 + exclusion 干涉；无遮罩回退 ancient.png。`,summaryEn:`Pastel pearl diagonal foil + dual radial mask + exclusion interference; falls back to ancient.png.`,summaryJa:`明るいパール調斜め箔＋二重マスク＋exclusion干渉。代替は ancient.png。`,rawCss:k},{file:`trainer-full-art.css`,nameZh:`训练家全图 SR`,nameEn:`Trainer Full Art`,nameJa:`トレーナー SR`,rarity:`Rare Ultra`,subtypes:`supporter`,supertype:`trainer`,tg:!1,sampleId:`swsh10-186`,needsMask:!0,needsFoil:!0,summaryZh:`支援者全图专用：高对比度斜向光柱配合人物前景遮罩，保留人物清晰度。`,summaryEn:`High-contrast diagonal foil tailored for Full Art Supporters with crisp foreground portrait masking.`,summaryJa:`サポートSR専用の高コントラスト斜め箔。人物前景を鮮明に保護。`,rawCss:w},{file:`rainbow-holo.css`,nameZh:`彩虹稀有 HR`,nameEn:`Rare Rainbow`,nameJa:`レインボーレア HR`,rarity:`Rare Rainbow`,subtypes:`vmax`,supertype:`pokémon`,tg:!1,sampleId:`swsh10-204`,needsMask:!0,needsFoil:!0,summaryZh:`7 色粉彩彩虹光谱夹层双倍 glitter.png 闪粉 + darken 压纹；无遮罩回退 illusion-mask.png。`,summaryEn:`7-stop pastel rainbow sandwiched with dual glitter.png + darken etch; falls back to illusion-mask.png.`,summaryJa:`7色パステル虹箔＋2層グリッター＋darken圧紋。代替は illusion-mask.png。`,rawCss:x},{file:`rainbow-alt.css`,nameZh:`VMAX 彩虹异画`,nameEn:`Rare Rainbow Alt`,nameJa:`VMAX 虹スペシャルアート`,rarity:`Rare Rainbow Alt`,subtypes:`vmax`,supertype:`pokémon`,tg:!1,sampleId:`swsh7-215`,needsMask:!0,needsFoil:!0,summaryZh:`满版异画 VMAX 专属的高饱和彩虹闪粉与雕刻箔面复合配方。`,summaryEn:`Vibrant hyper-glitter rainbow overlay tailored for full alternate-art VMAX cards.`,summaryJa:`VMAXスペシャルアート向け高彩度レインボーグリッター＋彫金箔。`,rawCss:b},{file:`secret-rare.css`,nameZh:`秘宝金卡 UR`,nameEn:`Rare Secret (Gold)`,nameJa:`シークレットレア UR`,rarity:`Rare Secret`,subtypes:`item`,supertype:`trainer`,tg:!1,sampleId:`swsh12pt5-160`,needsMask:!0,needsFoil:!0,summaryZh:`conic-gradient + 双层反向偏移 glitter.png + 45° 金箔 lighten 层 + hard-light 暖金高光；无遮罩回退 geometric.png。`,summaryEn:`Conic gradient + counter-sliding dual glitter + 45° gold lighten foil + hard-light glare; falls back to geometric.png.`,summaryJa:`conic-gradient＋逆方向2層グリッター＋45°金箔lighten層。代替は geometric.png。`,rawCss:ce},{file:`trainer-gallery-v-regular.css`,nameZh:`训练家画廊 V`,nameEn:`Trainer Gallery V`,nameJa:`トレーナーギャラリー V`,rarity:`Rare Holo V`,subtypes:`basic v`,supertype:`pokémon`,tg:!0,sampleId:`swsh9tg-TG16`,needsMask:!0,needsFoil:!0,summaryZh:`训练家画廊 V 卡专属斜向棱镜与雕刻箔面调校。`,summaryEn:`Tuned diagonal prism & etched foil shader for Trainer Gallery V cards.`,summaryJa:`トレーナーギャラリー V 専用斜めプリズム＋彫金箔。`,rawCss:pe},{file:`trainer-gallery-v-max.css`,nameZh:`训练家画廊 VMAX`,nameEn:`Trainer Gallery VMAX`,nameJa:`トレーナーギャラリー VMAX`,rarity:`Rare Holo VMAX`,subtypes:`vmax`,supertype:`pokémon`,tg:!0,sampleId:`swsh9tg-TG17`,needsMask:!0,needsFoil:!0,summaryZh:`训练家画廊 VMAX 专属宽光柱与压纹高光。`,summaryEn:`Broad beam & embossed foil highlight tuned for Trainer Gallery VMAX.`,summaryJa:`トレーナーギャラリー VMAX 専用ワイド光柱＋圧紋ハイライト。`,rawCss:E},{file:`trainer-gallery-secret-rare.css`,nameZh:`训练家画廊黑金`,nameEn:`Trainer Gallery Secret`,nameJa:`トレーナーギャラリー黒金`,rarity:`Rare Secret`,subtypes:`vmax`,supertype:`pokémon`,tg:!0,sampleId:`swsh11tg-TG29`,needsMask:!0,needsFoil:!0,summaryZh:`黑金质感训练家画廊秘宝卡，高对比暗底配强金箔反光。`,summaryEn:`Black-and-gold Trainer Gallery secret rare with high-contrast metallic gleam.`,summaryJa:`黒金質感のトレーナーギャラリーUR。高コントラスト金箔反射。`,rawCss:fe},{file:`shiny-rare.css`,nameZh:`异色宝库基础闪`,nameEn:`Rare Shiny`,nameJa:`シャイニーレア`,rarity:`Rare Shiny`,subtypes:`basic`,supertype:`pokémon`,tg:!1,sampleId:`swsh45sv-SV001`,needsMask:!0,needsFoil:!0,summaryZh:`专为白底异色卡调校的银铬箔光泽 + multiply 高光 + 画窗裁剪；无遮罩回退 illusion.png。`,summaryEn:`Cool silver-chrome foil tuned for white card frames with multiply glare; falls back to illusion.png.`,summaryJa:`白背景向けの銀クローム箔＋multiplyグレア＋窓切り抜き。代替は illusion.png。`,rawCss:C},{file:`shiny-v.css`,nameZh:`异色宝库 V`,nameEn:`Rare Shiny V`,nameJa:`シャイニー V`,rarity:`Rare Shiny V`,subtypes:`basic v`,supertype:`pokémon`,tg:!1,sampleId:`swsh45sv-SV107`,needsMask:!0,needsFoil:!0,summaryZh:`全图异色 V 卡银色金属蚀刻叠加对向彩虹光柱。`,summaryEn:`Full-art Shiny V silver metallic etching paired with opposing sunpillar beams.`,summaryJa:`フルアート色違いVの銀メタリック彫金＋対向レインボー光柱。`,rawCss:le},{file:`shiny-vmax.css`,nameZh:`异色宝库 VMAX`,nameEn:`Rare Shiny VMAX`,nameJa:`シャイニー VMAX`,rarity:`Rare Shiny VMAX`,subtypes:`vmax`,supertype:`pokémon`,tg:!1,sampleId:`swsh45sv-SV107`,needsMask:!0,needsFoil:!0,summaryZh:`异色 VMAX 强对比银闪与双层星砂蚀刻。`,summaryEn:`High-contrast Shiny VMAX silver foil with dual sparkle etching.`,summaryJa:`高コントラスト銀閃＋2層グリッター彫金のシャイニーVMAX。`,rawCss:ue},{file:`swsh-pikachu.css`,nameZh:`限定皮卡丘秘宝`,nameEn:`SWSH12.5 Pikachu Special`,nameJa:`限定ピカチュウ UR`,rarity:`Rare Secret`,subtypes:`basic`,supertype:`pokémon`,tg:!1,sampleId:`swsh12pt5-160`,needsMask:!0,needsFoil:!0,summaryZh:`针对 swsh12pt5-160 满版群像皮卡丘定制的独立微调规则。`,summaryEn:`Dedicated shader tweaks tailored for the full-art swsh12pt5-160 Pikachu secret rare.`,summaryJa:`swsh12pt5-160 フルアートピカチュウ専用の微調整ルール。`,rawCss:de}].map(e=>{let t=[...new Set([...e.rawCss.matchAll(/(?:mix|background)-blend-mode:\s*([^;]+);/g)].map(e=>e[1].trim()))],n=[...new Set([...e.rawCss.matchAll(/assets\/textures\/([^)"']+)/g)].map(e=>e[1]))];return e.rawCss.includes(`var(--glitter)`)&&n.push(`glitter.png`),e.rawCss.includes(`var(--grain)`)&&n.push(`grain.webp`),{...e,blendModes:t,textures:[...new Set(n)]}}),ye=[`swsh12pt5-160`,`pgo-12`,`swshp-SWSH012`,`swsh10-204`,`swsh7-215`,`pgo-11`,`swsh4-119`,`swsh11-001`],W=n();function be(e,t){navigator.clipboard?.writeText?navigator.clipboard.writeText(e).then(t).catch(()=>{G(e,t)}):G(e,t)}function G(e,t){let n=document.createElement(`textarea`);n.value=e,n.style.position=`fixed`,n.style.opacity=`0`,document.body.appendChild(n),n.select();try{document.execCommand(`copy`)}catch{}document.body.removeChild(n),t()}function xe({img:e,maskUrl:t,foilUrl:n,labels:r}){let i=[{label:r.art,url:e},{label:r.mask,url:t},{label:r.foil,url:n}];return(0,W.jsx)(`div`,{className:`grid grid-cols-3 gap-2.5`,children:i.map(e=>(0,W.jsxs)(`div`,{className:`overflow-hidden rounded-md border border-[#2a2d34] bg-[#14161a]`,children:[(0,W.jsx)(`div`,{className:`mh-checker flex aspect-[63/88] items-center justify-center overflow-hidden`,children:e.url?(0,W.jsx)(`img`,{src:e.url,alt:e.label,loading:`lazy`,className:`h-full w-full object-contain`}):(0,W.jsx)(`span`,{className:`px-2 text-center text-[11px] text-[#7e8490]`,children:r.fallback})}),(0,W.jsxs)(`div`,{className:`flex items-center justify-between border-t border-[#2a2d34] px-2 py-1.5 text-[11px] text-[#b9bec8]`,children:[(0,W.jsx)(`span`,{className:`truncate`,children:e.label}),e.url&&(0,W.jsx)(`a`,{href:e.url,target:`_blank`,rel:`noopener noreferrer`,className:`shrink-0 text-[#d8c39e] hover:underline`,children:r.open})]})]},e.label))})}function K({activeTab:e,cardId:t,onChangeTab:n,onSelectCard:i,onSendToDissector:o}){let{locale:s,t:u}=ee(),d=u.studio,p=n,m=(0,h.useMemo)(()=>{if(t){let e=l.find(e=>e.id===t);if(e)return e}return c},[t]),g=(0,h.useCallback)(e=>{i(e.id)},[i]),[_,v]=(0,h.useState)(0),[y,b]=(0,h.useState)({y:-36,x:16}),[x,se]=(0,h.useState)({art:!0,mask:!0,foil:!0,shine:!0,glare:!0}),[S,ce]=(0,h.useState)({x:55,y:38}),C=(0,h.useRef)({active:!1,sx:0,sy:0,oy:-36,ox:16}),le=(0,h.useMemo)(()=>ye.map(e=>l.find(t=>t.id===e)).filter(e=>!!e),[]),ue=(0,h.useCallback)(e=>{_!==0&&(C.current={active:!0,sx:e.clientX,sy:e.clientY,oy:y.y,ox:y.x},e.currentTarget.setPointerCapture(e.pointerId))},[_,y.x,y.y]),de=(0,h.useCallback)(e=>{if(_===0)return;let t=e.currentTarget.getBoundingClientRect(),n=Math.max(0,Math.min(100,(e.clientX-t.left)/t.width*100)),r=Math.max(0,Math.min(100,(e.clientY-t.top)/t.height*100));if(ce({x:n,y:r}),!C.current.active)return;let i=Math.max(-75,Math.min(75,C.current.oy+(e.clientX-C.current.sx)*.45)),a=Math.max(-40,Math.min(40,C.current.ox-(e.clientY-C.current.sy)*.35));b({x:a,y:i})},[_]),w=(0,h.useCallback)(()=>{C.current.active=!1},[]),[T,fe]=(0,h.useState)(``),[E,pe]=(0,h.useState)(2),[D,me]=(0,h.useState)(!0),[O,k]=(0,h.useState)(!1),he=(0,h.useMemo)(()=>{let e=T.trim().toLowerCase();return U.map((e,t)=>({spec:e,idx:t})).filter(({spec:t})=>!e||(t.nameZh+t.nameEn+t.nameJa+t.file+t.rarity).toLowerCase().includes(e))},[T]),A=U[E]??U[0],j=(0,h.useMemo)(()=>l.find(e=>e.id===A.sampleId)??l.find(e=>e.resolvedRarity.toLowerCase()===A.rarity.toLowerCase())??c,[A]),M=e=>s===`zh`?e.nameZh:s===`ja`?e.nameJa:e.nameEn,ge=e=>s===`zh`?e.summaryZh:s===`ja`?e.summaryJa:e.summaryEn,[N,P]=(0,h.useState)(2),[F,I]=(0,h.useState)(`basic`),[_e,L]=(0,h.useState)(null),[R,z]=(0,h.useState)(!1),[B,V]=(0,h.useState)({isCustomArt:!1,artUrl:c.images.large,maskUrl:c.maskUrl??``,foilUrl:c.foilTextureUrl??``,artName:`pikachu-demo.png`,maskName:`default-mask.webp`,foilName:`default-foil.webp`}),H=(0,h.useCallback)((e,t)=>{if(!e||!e.type.startsWith(`image/`))return;let n=URL.createObjectURL(e);V(r=>t===`art`?r.isCustomArt?{...r,artUrl:n,artName:e.name}:{isCustomArt:!0,artUrl:n,artName:e.name,maskUrl:``,maskName:``,foilUrl:``,foilName:``}:t===`mask`?{...r,maskUrl:n,maskName:e.name}:{...r,foilUrl:n,foilName:e.name})},[]),G=(0,h.useCallback)((e,t)=>{e.preventDefault(),L(null),H(e.dataTransfer?.files?.[0],t)},[H]),K=U[N]??U[2],q=F===`supporter`?`trainer`:`pokémon`,Se=(0,h.useMemo)(()=>JSON.stringify({schemaVersion:`1.0`,id:`custom-card-001`,name:`My Custom Card`,rarity:K.rarity,supertype:q,subtypes:F.split(` `),isTrainerGallery:K.tg,assets:{frontImage:B.artName,alphaMask:B.maskUrl?B.maskName:null,foilTexture:B.foilUrl?B.foilName:null},fallbackMode:B.maskUrl?`masked-pro`:`unmasked-auto-fallback`},null,2),[K,q,F,B]),[J,Ce]=(0,h.useState)(``),[Y,we]=(0,h.useState)(`all`),[X,Z]=(0,h.useState)(null);(0,h.useEffect)(()=>{if(!X)return;let e=e=>{e.key===`Escape`&&Z(null)};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[X]);let Te=(0,h.useMemo)(()=>{let e=J.trim().toLowerCase();return l.filter(t=>!(Y!==`all`&&t.sectionId!==Y||e&&!(t.name+t.id+t.resolvedRarity+t.set+t.sectionId).toLowerCase().includes(e)))},[J,Y]),Ee=e=>{o(e.id),window.scrollTo({top:0,behavior:`smooth`})},Q=_>0,$=m.sectionId===`common`;return(0,W.jsxs)(`div`,{className:`space-y-8`,children:[(0,W.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-4 border-b border-[#2a2d34] pb-4`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h1`,{className:`text-2xl font-semibold tracking-tight text-[#f3efe6]`,children:d.title}),(0,W.jsx)(`p`,{className:`mt-1 text-sm text-[#8f95a0]`,children:d.subtitle})]}),(0,W.jsx)(`div`,{role:`tablist`,"aria-label":`Optical Studio Views`,className:`flex flex-wrap gap-1.5`,children:[[`dissector`,d.tabs.dissector],[`workbench`,d.tabs.workbench],[`sandbox`,d.tabs.sandbox],[`matrix`,d.tabs.matrix]].map(([t,n])=>(0,W.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":e===t,onClick:()=>p(t),className:`rounded-md border px-3 py-1.5 text-xs font-medium transition ${e===t?`border-[#d8c39e] bg-[#d8c39e]/14 text-[#f3efe6]`:`border-[#2a2d34] bg-[#17191d] text-[#9ca3af] hover:border-[#3d424d] hover:text-[#f3efe6]`}`,children:n},t))})]}),e===`dissector`&&(0,W.jsxs)(`div`,{className:`space-y-5`,children:[(0,W.jsx)(`div`,{className:`flex flex-wrap gap-1.5`,children:le.map(e=>{let t=m.id===e.id;return(0,W.jsxs)(`button`,{type:`button`,onClick:()=>g(e),className:`rounded-md border px-2.5 py-1 text-xs transition ${t?`border-[#d8c39e] bg-[#d8c39e]/14 text-[#f3efe6]`:`border-[#2a2d34] bg-[#17191d] text-[#9ca3af] hover:border-[#3d424d] hover:text-[#f3efe6]`}`,children:[e.name,` (`,e.resolvedRarity,`)`]},e.id)})}),(0,W.jsxs)(`div`,{className:`grid grid-cols-1 items-start gap-6 lg:grid-cols-12`,children:[(0,W.jsxs)(`section`,{className:`mh-lighttable relative flex flex-col items-center justify-between rounded-xl border border-[#2a2d34] bg-[#16181c] p-5 lg:col-span-7 ${Q?`overflow-hidden`:``}`,children:[(0,W.jsx)(`p`,{className:`mb-2 text-center text-xs text-[#7e8490]`,children:Q?d.dissector.hintExploded:d.dissector.hintFlat}),(0,W.jsx)(`div`,{className:`studio-iso-viewport ${Q?`is-exploded`:``}`,onPointerDown:ue,onPointerMove:de,onPointerUp:w,onPointerCancel:w,children:Q?(0,W.jsxs)(`div`,{className:`studio-iso-stack`,style:{transform:`translateX(-40px) rotateX(${y.x}deg) rotateY(${y.y}deg)`,"--iso-px":`${S.x.toFixed(1)}%`,"--iso-py":`${S.y.toFixed(1)}%`},children:[(0,W.jsxs)(`div`,{className:`studio-iso-plane ${x.art?``:`is-hidden`}`,style:{transform:`translateZ(${-_*2}px)`},children:[(0,W.jsx)(`div`,{className:`studio-iso-plane-inner`,children:(0,W.jsx)(`img`,{src:m.images.large,alt:m.name})}),(0,W.jsxs)(`div`,{className:`studio-iso-label`,children:[(0,W.jsx)(`span`,{className:`font-semibold text-[#d8c39e]`,children:`L0`}),` `,d.dissector.l0]})]}),(0,W.jsxs)(`div`,{className:`studio-iso-plane ${x.mask?``:`is-hidden`}`,style:{transform:`translateZ(${-_}px)`},children:[(0,W.jsx)(`div`,{className:`studio-iso-plane-inner mh-checker`,children:m.maskUrl?(0,W.jsx)(`img`,{src:m.maskUrl,alt:`Alpha Mask`}):(0,W.jsx)(`span`,{className:`px-3 text-center text-xs text-[#7e8490]`,children:d.dissector.noMask})}),(0,W.jsxs)(`div`,{className:`studio-iso-label`,children:[(0,W.jsx)(`span`,{className:`font-semibold text-[#d8c39e]`,children:`L1`}),` `,d.dissector.l1]})]}),(0,W.jsxs)(`div`,{className:`studio-iso-plane ${x.foil?``:`is-hidden`}`,style:{transform:`translateZ(0px)`},children:[(0,W.jsx)(`div`,{className:`studio-iso-plane-inner mh-checker`,children:m.foilTextureUrl?(0,W.jsx)(`img`,{src:m.foilTextureUrl,alt:`Foil Texture`}):(0,W.jsx)(`span`,{className:`px-3 text-center text-xs text-[#7e8490]`,children:d.dissector.noFoil})}),(0,W.jsxs)(`div`,{className:`studio-iso-label`,children:[(0,W.jsx)(`span`,{className:`font-semibold text-[#d8c39e]`,children:`L2`}),` `,d.dissector.l2]})]}),(0,W.jsxs)(`div`,{className:`studio-iso-plane ${x.shine?``:`is-hidden`}`,style:{transform:`translateZ(${_}px)`},children:[(0,W.jsx)(`div`,{className:`studio-iso-plane-inner`,children:(0,W.jsx)(`div`,{className:`studio-iso-shine`,style:m.maskUrl&&x.mask?{WebkitMaskImage:`url("${m.maskUrl}")`,maskImage:`url("${m.maskUrl}")`,WebkitMaskSize:`cover`,maskSize:`cover`}:void 0})}),(0,W.jsxs)(`div`,{className:`studio-iso-label`,children:[(0,W.jsx)(`span`,{className:`font-semibold text-[#d8c39e]`,children:`L3`}),` `,d.dissector.l3]})]}),(0,W.jsxs)(`div`,{className:`studio-iso-plane ${x.glare?``:`is-hidden`}`,style:{transform:`translateZ(${_*2}px)`},children:[(0,W.jsx)(`div`,{className:`studio-iso-plane-inner`,children:(0,W.jsx)(`div`,{className:`studio-iso-glare`})}),(0,W.jsxs)(`div`,{className:`studio-iso-label`,children:[(0,W.jsx)(`span`,{className:`font-semibold text-[#d8c39e]`,children:`L4`}),` `,d.dissector.l4]})]})]}):(0,W.jsx)(`div`,{className:`studio-stage-host studio-flat-host w-[275px]`,"data-hide-art":x.art?`false`:`true`,"data-hide-shine":x.shine?`false`:`true`,"data-hide-glare":x.glare?`false`:`true`,children:(0,W.jsx)(a,{uid:`studio-dissector-${m.id}`,id:m.id,name:m.name,number:m.number,set:m.set,types:m.types,subtypes:m.subtypes,supertype:m.supertype,rarity:$?`Common`:m.resolvedRarity,img:m.images.large,back:`https://tcg.pokemon.com/assets/img/global/tcg-card-back-2x.jpg`,foil:x.foil&&!$?m.foilTextureUrl??``:``,mask:x.mask&&!$?m.maskUrl??``:``,useMask:x.mask},`${m.id}-${x.mask}-${x.foil}`)})})]}),(0,W.jsxs)(`aside`,{className:`space-y-4 rounded-xl border border-[#2a2d34] bg-[#17191d] p-5 lg:col-span-5`,children:[(0,W.jsxs)(`div`,{className:`flex items-start justify-between gap-3`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsxs)(`h2`,{className:`text-base font-semibold text-[#f3efe6]`,children:[m.name,` `,(0,W.jsx)(`span`,{className:`font-mono text-xs font-normal text-[#d8c39e]`,children:m.resolvedRarity})]}),(0,W.jsxs)(`p`,{className:`mt-1 font-mono text-[11px] text-[#7e8490]`,children:[m.id,` | set=`,m.set,` | subtypes=`,(m.subtypes??[]).join(`, `)]})]}),(0,W.jsxs)(`button`,{type:`button`,onClick:()=>{v(e=>e>0?0:42),b({y:-36,x:16})},className:`inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#d8c39e] bg-[#d8c39e]/14 px-3 py-1.5 text-xs font-medium text-[#f3efe6] transition hover:bg-[#d8c39e]/22`,children:[(0,W.jsx)(ae,{size:13}),(0,W.jsx)(`span`,{children:Q?d.dissector.collapseBtn:d.dissector.explodeBtn})]})]}),(0,W.jsxs)(`div`,{className:`border-t border-[#2a2d34] pt-4`,children:[(0,W.jsxs)(`div`,{className:`mb-2 flex items-center justify-between text-xs`,children:[(0,W.jsx)(`span`,{className:`text-[#b9bec8]`,children:d.dissector.spacingLabel}),(0,W.jsx)(`span`,{className:`font-mono text-[#d8c39e]`,children:Q?`${_}px`:`0px`})]}),(0,W.jsx)(`input`,{type:`range`,min:0,max:56,step:1,value:_,onChange:e=>v(Number(e.target.value)),className:`mh-slider`})]}),(0,W.jsx)(`div`,{className:`space-y-1.5`,children:[[`art`,`L0 · ${d.dissector.l0}`,`<img>`],[`mask`,`L1 · ${d.dissector.l1}`,`--mask`],[`foil`,`L2 · ${d.dissector.l2}`,`--foil`],[`shine`,`L3 · ${d.dissector.l3}`,`color-dodge`],[`glare`,`L4 · ${d.dissector.l4}`,`overlay`]].map(([e,t,n])=>(0,W.jsxs)(`label`,{className:`flex cursor-pointer items-center justify-between rounded-md border border-[#2a2d34] bg-[#14161a] px-3 py-2 text-xs hover:border-[#3d424d]`,children:[(0,W.jsxs)(`span`,{className:`flex items-center gap-2 text-[#f3efe6]`,children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:x[e],onChange:t=>se(n=>({...n,[e]:t.target.checked})),className:`h-3.5 w-3.5 accent-[#d8c39e]`}),(0,W.jsx)(`span`,{children:t})]}),(0,W.jsx)(`span`,{className:`font-mono text-[11px] text-[#7e8490]`,children:n})]},e))}),(0,W.jsxs)(`div`,{className:`border-t border-[#2a2d34] pt-4`,children:[(0,W.jsx)(`div`,{className:`mb-2 text-[11px] text-[#7e8490]`,children:d.dissector.triptychTitle}),(0,W.jsx)(xe,{img:m.images.large,maskUrl:m.maskUrl,foilUrl:m.foilTextureUrl,labels:d.triptych})]})]})]})]}),e===`workbench`&&(0,W.jsxs)(`div`,{className:`grid grid-cols-1 items-start gap-6 lg:grid-cols-12`,children:[(0,W.jsxs)(`aside`,{className:`overflow-hidden rounded-xl border border-[#2a2d34] bg-[#17191d] lg:sticky lg:top-[68px] lg:col-span-4 lg:max-h-[calc(100vh-110px)] lg:flex lg:flex-col`,children:[(0,W.jsx)(`div`,{className:`border-b border-[#2a2d34] p-3`,children:(0,W.jsxs)(`div`,{className:`relative`,children:[(0,W.jsx)(ne,{size:13,className:`pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[#7e8490]`}),(0,W.jsx)(`input`,{type:`text`,value:T,onChange:e=>fe(e.target.value),placeholder:d.workbench.searchPlaceholder,className:`w-full rounded-md border border-[#2a2d34] bg-[#111214] py-1.5 pl-8 pr-3 text-xs text-[#f3efe6] placeholder-[#686e7a] outline-none focus:border-[#d8c39e]`})]})}),(0,W.jsx)(`div`,{className:`max-h-[420px] space-y-0.5 overflow-y-auto p-2 lg:max-h-none`,children:he.map(({spec:e,idx:t})=>(0,W.jsxs)(`button`,{type:`button`,onClick:()=>pe(t),className:`flex w-full flex-col rounded-md border px-3 py-2 text-left transition ${t===E?`border-[#d8c39e] bg-[#202329]`:`border-transparent hover:bg-[#1c1f25]`}`,children:[(0,W.jsx)(`span`,{className:`text-xs font-medium text-[#f3efe6]`,children:M(e)}),(0,W.jsx)(`span`,{className:`font-mono text-[11px] text-[#7e8490]`,children:e.file})]},e.file))})]}),(0,W.jsxs)(`section`,{className:`space-y-5 rounded-xl border border-[#2a2d34] bg-[#17191d] p-5 lg:col-span-8`,children:[(0,W.jsxs)(`div`,{className:`grid grid-cols-1 items-start gap-6 sm:grid-cols-12`,children:[(0,W.jsxs)(`div`,{className:`mh-lighttable flex flex-col items-center gap-3 rounded-lg border border-[#2a2d34] bg-[#14161a] p-4 sm:col-span-5`,children:[(0,W.jsx)(`div`,{className:`studio-stage-host w-[195px]`,children:(0,W.jsx)(a,{uid:`studio-wb-${A.file}`,id:j.id,name:j.name,number:j.number,set:j.set,types:j.types,subtypes:A.subtypes.split(` `),supertype:A.supertype,rarity:A.rarity,isTrainerGallery:A.tg,img:j.images.large,back:`https://tcg.pokemon.com/assets/img/global/tcg-card-back-2x.jpg`,foil:D?j.foilTextureUrl??``:``,mask:D?j.maskUrl??``:``,useMask:D},`wb-${A.file}-${D}`)}),(0,W.jsxs)(`label`,{className:`flex cursor-pointer items-center gap-2 text-[11px] text-[#b9bec8]`,children:[(0,W.jsx)(`input`,{type:`checkbox`,checked:D,onChange:e=>me(e.target.checked),className:`h-3.5 w-3.5 accent-[#d8c39e]`}),(0,W.jsx)(`span`,{children:d.workbench.useMaskLabel})]})]}),(0,W.jsxs)(`div`,{className:`space-y-4 sm:col-span-7`,children:[(0,W.jsxs)(`div`,{className:`flex flex-wrap items-start justify-between gap-3`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h2`,{className:`text-lg font-semibold text-[#f3efe6]`,children:M(A)}),(0,W.jsx)(`p`,{className:`mt-1 text-xs leading-relaxed text-[#8f95a0]`,children:ge(A)})]}),(0,W.jsx)(`button`,{type:`button`,onClick:()=>Ee(j),className:`rounded-md border border-[#d8c39e] bg-[#d8c39e]/14 px-3 py-1.5 text-xs text-[#f3efe6] hover:bg-[#d8c39e]/22`,children:d.workbench.sendToDissector})]}),(0,W.jsxs)(`div`,{className:`grid grid-cols-1 gap-2.5 sm:grid-cols-2`,children:[(0,W.jsxs)(`div`,{className:`rounded-md border border-[#2a2d34] bg-[#14161a] p-3`,children:[(0,W.jsx)(`div`,{className:`text-[11px] text-[#7e8490]`,children:d.workbench.selectorLabel}),(0,W.jsxs)(`div`,{className:`mt-1 font-mono text-xs text-[#d8c39e]`,children:[A.file,` · "`,A.rarity.toLowerCase(),`"`]})]}),(0,W.jsxs)(`div`,{className:`rounded-md border border-[#2a2d34] bg-[#14161a] p-3`,children:[(0,W.jsx)(`div`,{className:`text-[11px] text-[#7e8490]`,children:d.workbench.blendLabel}),(0,W.jsx)(`div`,{className:`mt-1 font-mono text-xs text-[#f3efe6]`,children:A.blendModes.join(`, `)||`overlay`})]}),(0,W.jsxs)(`div`,{className:`rounded-md border border-[#2a2d34] bg-[#14161a] p-3`,children:[(0,W.jsx)(`div`,{className:`text-[11px] text-[#7e8490]`,children:d.workbench.texturesLabel}),(0,W.jsx)(`div`,{className:`mt-1 font-mono text-xs text-[#f3efe6]`,children:A.textures.join(`, `)||`CSS gradients`})]}),(0,W.jsxs)(`div`,{className:`rounded-md border border-[#2a2d34] bg-[#14161a] p-3`,children:[(0,W.jsx)(`div`,{className:`text-[11px] text-[#7e8490]`,children:d.workbench.importReqLabel}),(0,W.jsxs)(`div`,{className:`mt-1 font-mono text-xs text-[#f3efe6]`,children:[`Art* · Mask(`,A.needsMask?`✓`:`—`,`) · Foil(`,A.needsFoil?`✓`:`—`,`)`]})]})]})]})]}),(0,W.jsxs)(`div`,{children:[(0,W.jsxs)(`div`,{className:`mb-2 flex items-center justify-between`,children:[(0,W.jsxs)(`span`,{className:`font-mono text-xs text-[#7e8490]`,children:[`src/holo/styles/poke/`,A.file]}),(0,W.jsxs)(`button`,{type:`button`,onClick:()=>be(A.rawCss,()=>{k(!0),setTimeout(()=>k(!1),1400)}),className:`inline-flex items-center gap-1.5 rounded-md border border-[#2a2d34] bg-[#1e2127] px-2.5 py-1 text-xs text-[#f3efe6] hover:border-[#d8c39e]`,children:[O?(0,W.jsx)(ie,{size:12}):(0,W.jsx)(f,{size:12}),(0,W.jsx)(`span`,{children:O?d.copied:d.workbench.copyCss})]})]}),(0,W.jsx)(`pre`,{className:`max-h-[340px] overflow-auto rounded-lg border border-[#2a2d34] bg-[#0d0e11] p-4 font-mono text-xs leading-relaxed text-[#d8dee9]`,children:A.rawCss})]})]})]}),e===`sandbox`&&(0,W.jsxs)(`div`,{className:`grid grid-cols-1 items-start gap-6 lg:grid-cols-12`,children:[(0,W.jsxs)(`section`,{className:`mh-lighttable flex min-h-[520px] flex-col items-center justify-center rounded-xl border border-[#2a2d34] bg-[#16181c] p-6 lg:col-span-6`,children:[(0,W.jsx)(`div`,{className:`studio-stage-host w-[285px]`,children:(0,W.jsx)(a,{uid:`studio-sandbox-card`,id:`custom-card-001`,name:`Custom Card`,number:K.tg?`TG01`:`001`,set:`custom`,types:[`lightning`],subtypes:F.split(` `),supertype:q,rarity:K.rarity,isTrainerGallery:K.tg,img:B.artUrl,back:`https://tcg.pokemon.com/assets/img/global/tcg-card-back-2x.jpg`,foil:B.foilUrl,mask:B.maskUrl,useMask:!!B.maskUrl},`sb-${K.file}-${F}-${B.artUrl}-${B.maskUrl}-${B.foilUrl}`)}),(0,W.jsx)(`p`,{className:`mt-5 max-w-sm text-center text-xs text-[#7e8490]`,children:d.sandbox.stageHint})]}),(0,W.jsxs)(`aside`,{className:`space-y-4 rounded-xl border border-[#2a2d34] bg-[#17191d] p-5 lg:col-span-6`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h2`,{className:`text-base font-semibold text-[#f3efe6]`,children:d.sandbox.title}),(0,W.jsx)(`p`,{className:`mt-1 text-xs leading-relaxed text-[#8f95a0]`,children:d.sandbox.desc})]}),(0,W.jsx)(`div`,{className:`grid grid-cols-1 gap-2.5 sm:grid-cols-3`,children:[[`art`,d.sandbox.dropArt,B.artName||d.sandbox.dropHint],[`mask`,d.sandbox.dropMask,B.maskName||d.sandbox.optionalMask],[`foil`,d.sandbox.dropFoil,B.foilName||d.sandbox.optionalFoil]].map(([e,t,n])=>(0,W.jsxs)(`label`,{onDragOver:t=>{t.preventDefault(),L(e)},onDragLeave:()=>L(null),onDrop:t=>G(t,e),className:`flex cursor-pointer flex-col items-center gap-1 rounded-lg border border-dashed p-3.5 text-center transition ${_e===e?`border-[#d8c39e] bg-[#d8c39e]/14`:`border-[#3d424d] bg-[#14161a] hover:border-[#d8c39e]`}`,children:[(0,W.jsx)(oe,{size:14,className:`text-[#d8c39e]`}),(0,W.jsx)(`span`,{className:`text-xs font-medium text-[#f3efe6]`,children:t}),(0,W.jsx)(`span`,{className:`max-w-full truncate text-[11px] text-[#7e8490]`,children:n}),(0,W.jsx)(`input`,{type:`file`,accept:`image/*`,hidden:!0,onChange:t=>H(t.target.files?.[0],e)})]},e))}),(0,W.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,W.jsx)(`button`,{type:`button`,onClick:()=>V(e=>({...e,maskUrl:``,maskName:``,foilUrl:``,foilName:``})),className:`rounded-md border border-[#2a2d34] bg-[#1e2127] px-3 py-1.5 text-xs text-[#b9bec8] hover:border-[#d8c39e] hover:text-[#f3efe6]`,children:d.sandbox.clearMask}),(0,W.jsxs)(`button`,{type:`button`,onClick:()=>V({isCustomArt:!1,artUrl:c.images.large,maskUrl:c.maskUrl??``,foilUrl:c.foilTextureUrl??``,artName:`pikachu-demo.png`,maskName:`default-mask.webp`,foilName:`default-foil.webp`}),className:`inline-flex items-center gap-1.5 rounded-md border border-[#2a2d34] bg-[#1e2127] px-3 py-1.5 text-xs text-[#b9bec8] hover:border-[#d8c39e] hover:text-[#f3efe6]`,children:[(0,W.jsx)(te,{size:12}),(0,W.jsx)(`span`,{children:d.sandbox.resetDemo})]})]}),(0,W.jsxs)(`div`,{className:`grid grid-cols-1 gap-3 sm:grid-cols-2`,children:[(0,W.jsxs)(`label`,{className:`flex flex-col gap-1.5 text-xs`,children:[(0,W.jsx)(`span`,{className:`text-[#7e8490]`,children:d.sandbox.rarityLabel}),(0,W.jsx)(`select`,{value:N,onChange:e=>P(Number(e.target.value)),className:`rounded-md border border-[#2a2d34] bg-[#111214] px-2.5 py-1.5 text-xs text-[#f3efe6] outline-none focus:border-[#d8c39e]`,children:U.map((e,t)=>(0,W.jsxs)(`option`,{value:t,children:[M(e),` (`,e.rarity,`)`]},e.file))})]}),(0,W.jsxs)(`label`,{className:`flex flex-col gap-1.5 text-xs`,children:[(0,W.jsx)(`span`,{className:`text-[#7e8490]`,children:d.sandbox.frameLabel}),(0,W.jsxs)(`select`,{value:F,onChange:e=>I(e.target.value),className:`rounded-md border border-[#2a2d34] bg-[#111214] px-2.5 py-1.5 text-xs text-[#f3efe6] outline-none focus:border-[#d8c39e]`,children:[(0,W.jsx)(`option`,{value:`basic`,children:`Basic`}),(0,W.jsx)(`option`,{value:`stage 1`,children:`Stage 1 / 2`}),(0,W.jsx)(`option`,{value:`supporter`,children:`Trainer / Supporter`}),(0,W.jsx)(`option`,{value:`basic v`,children:`V (Full Art)`}),(0,W.jsx)(`option`,{value:`vmax`,children:`VMAX (Full Art)`}),(0,W.jsx)(`option`,{value:`vstar`,children:`VSTAR (Full Art)`})]})]})]}),(0,W.jsxs)(`div`,{children:[(0,W.jsxs)(`div`,{className:`mb-1.5 flex items-center justify-between`,children:[(0,W.jsx)(`span`,{className:`text-[11px] text-[#7e8490]`,children:d.sandbox.schemaLabel}),(0,W.jsxs)(`button`,{type:`button`,onClick:()=>be(Se,()=>{z(!0),setTimeout(()=>z(!1),1400)}),className:`inline-flex items-center gap-1.5 rounded-md border border-[#d8c39e] bg-[#d8c39e]/14 px-2.5 py-1 text-xs text-[#f3efe6]`,children:[R?(0,W.jsx)(ie,{size:12}):(0,W.jsx)(f,{size:12}),(0,W.jsx)(`span`,{children:R?d.copied:d.sandbox.copyJson})]})]}),(0,W.jsx)(`pre`,{className:`max-h-[240px] overflow-auto rounded-lg border border-[#2a2d34] bg-[#0d0e11] p-3.5 font-mono text-xs text-[#d8dee9]`,children:Se})]})]})]}),e===`matrix`&&(0,W.jsxs)(`div`,{className:`space-y-8`,children:[(0,W.jsxs)(`div`,{children:[(0,W.jsx)(`h2`,{className:`mb-3 text-sm font-semibold text-[#f3efe6]`,children:d.matrix.texturesTitle}),(0,W.jsx)(`div`,{className:`grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7`,children:ve.map(e=>(0,W.jsxs)(`div`,{className:`overflow-hidden rounded-lg border border-[#2a2d34] bg-[#17191d]`,children:[(0,W.jsx)(`div`,{className:`mh-checker flex h-20 items-center justify-center overflow-hidden`,children:(0,W.jsx)(`img`,{src:e.url,alt:e.filename,loading:`lazy`,className:`h-full w-full object-cover`})}),(0,W.jsxs)(`div`,{className:`border-t border-[#2a2d34] p-2`,children:[(0,W.jsx)(`div`,{className:`truncate font-mono text-[10.5px] text-[#f3efe6]`,title:e.filename,children:e.filename}),(0,W.jsx)(`div`,{className:`mt-0.5 line-clamp-2 text-[10px] leading-snug text-[#7e8490]`,children:s===`zh`?e.purposeZh:s===`ja`?e.purposeJa:e.purposeEn})]})]},e.filename))})]}),(0,W.jsxs)(`div`,{className:`space-y-3`,children:[(0,W.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-3`,children:[(0,W.jsxs)(`h2`,{className:`text-sm font-semibold text-[#f3efe6]`,children:[d.matrix.cardsTitle,` (`,Te.length,`)`]}),(0,W.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,W.jsx)(`input`,{type:`text`,value:J,onChange:e=>Ce(e.target.value),placeholder:d.matrix.searchPlaceholder,className:`w-60 rounded-md border border-[#2a2d34] bg-[#17191d] px-3 py-1.5 text-xs text-[#f3efe6] placeholder-[#686e7a] outline-none focus:border-[#d8c39e]`}),(0,W.jsxs)(`select`,{value:Y,onChange:e=>we(e.target.value),className:`rounded-md border border-[#2a2d34] bg-[#17191d] px-3 py-1.5 text-xs text-[#f3efe6] outline-none focus:border-[#d8c39e]`,children:[(0,W.jsx)(`option`,{value:`all`,children:d.matrix.allSections}),re.map(e=>(0,W.jsxs)(`option`,{value:e.id,children:[u.poke.sections[e.id].title,` (`,e.cards.length,`)`]},e.id))]})]})]}),(0,W.jsx)(`div`,{className:`overflow-x-auto rounded-xl border border-[#2a2d34] bg-[#17191d]`,children:(0,W.jsxs)(`table`,{className:`w-full border-collapse text-left text-xs`,children:[(0,W.jsx)(`thead`,{children:(0,W.jsxs)(`tr`,{className:`border-b border-[#2a2d34] bg-[#14161a] text-[11px] text-[#7e8490]`,children:[(0,W.jsx)(`th`,{className:`px-3 py-2.5 font-medium`,children:d.matrix.colArt}),(0,W.jsx)(`th`,{className:`px-3 py-2.5 font-medium`,children:d.matrix.colName}),(0,W.jsx)(`th`,{className:`px-3 py-2.5 font-medium`,children:d.matrix.colSection}),(0,W.jsx)(`th`,{className:`px-3 py-2.5 font-medium`,children:d.matrix.colRarity}),(0,W.jsx)(`th`,{className:`px-3 py-2.5 font-medium`,children:d.matrix.colAssets}),(0,W.jsx)(`th`,{className:`px-3 py-2.5 font-medium`,children:d.matrix.colAction})]})}),(0,W.jsx)(`tbody`,{children:Te.map(e=>(0,W.jsxs)(`tr`,{className:`border-b border-[#22252c] hover:bg-white/[0.02]`,children:[(0,W.jsx)(`td`,{className:`px-3 py-2`,children:(0,W.jsx)(`img`,{src:e.images.small,alt:e.name,loading:`lazy`,className:`h-11 w-8 rounded-[3px] bg-[#111] object-cover`})}),(0,W.jsxs)(`td`,{className:`px-3 py-2`,children:[(0,W.jsx)(`div`,{className:`font-medium text-[#f3efe6]`,children:e.name}),(0,W.jsx)(`div`,{className:`font-mono text-[11px] text-[#7e8490]`,children:e.id})]}),(0,W.jsx)(`td`,{className:`px-3 py-2 font-mono text-[11px] text-[#b9bec8]`,children:e.sectionId}),(0,W.jsx)(`td`,{className:`px-3 py-2 font-mono text-[11px] text-[#d8c39e]`,children:e.resolvedRarity}),(0,W.jsx)(`td`,{className:`px-3 py-2`,children:(0,W.jsx)(`button`,{type:`button`,onClick:()=>Z(e),className:`rounded border border-[#2a2d34] bg-[#1e2127] px-2.5 py-1 text-[11px] text-[#b9bec8] hover:border-[#d8c39e] hover:text-[#f3efe6]`,children:d.matrix.previewTriptych})}),(0,W.jsx)(`td`,{className:`px-3 py-2`,children:(0,W.jsx)(`button`,{type:`button`,onClick:()=>Ee(e),className:`rounded border border-[#d8c39e]/70 bg-[#d8c39e]/12 px-2.5 py-1 text-[11px] text-[#f3efe6] hover:bg-[#d8c39e]/22`,children:d.matrix.dissectBtn})})]},`${e.sectionId}-${e.id}`))})]})})]})]}),X&&(0,W.jsx)(`div`,{className:`fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm`,onClick:()=>Z(null),children:(0,W.jsxs)(`div`,{className:`w-full max-w-3xl space-y-4 rounded-xl border border-[#3d424d] bg-[#17191d] p-5`,onClick:e=>e.stopPropagation(),children:[(0,W.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,W.jsxs)(`div`,{className:`text-sm font-semibold text-[#f3efe6]`,children:[X.name,` `,(0,W.jsxs)(`span`,{className:`font-mono text-xs font-normal text-[#d8c39e]`,children:[`(`,X.id,`) · `,X.resolvedRarity]})]}),(0,W.jsxs)(`button`,{type:`button`,onClick:()=>Z(null),className:`inline-flex items-center gap-1 rounded-md border border-[#2a2d34] px-2.5 py-1 text-xs text-[#b9bec8] hover:text-[#f3efe6]`,children:[(0,W.jsx)(r,{size:13}),(0,W.jsx)(`span`,{children:`Esc`})]})]}),(0,W.jsx)(xe,{img:X.images.large,maskUrl:X.maskUrl,foilUrl:X.foilTextureUrl,labels:d.triptych})]})})]})}function q(){let{tab:e}=s.useParams(),{card:n}=s.useSearch(),r=t(),i=H(e)?e:`dissector`,a=(0,h.useCallback)(e=>{r({to:`/studio/$tab`,params:{tab:e},search:e===`dissector`&&n?{card:n}:{}})},[r,n]),o=(0,h.useCallback)(e=>{r({to:`/studio/$tab`,params:{tab:`dissector`},search:{card:e},replace:!0})},[r]),ee=(0,h.useCallback)(e=>{r({to:`/studio/$tab`,params:{tab:`dissector`},search:{card:e}})},[r]);return(0,W.jsx)(K,{activeTab:i,cardId:n,onChangeTab:a,onSelectCard:o,onSendToDissector:ee})}export{q as component};