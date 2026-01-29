(function (lib, img, cjs, ss) {

var p; // shortcut to reference prototypes

// library properties:
lib.properties = {
	width: 800,
	height: 600,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/game_atlas_.png?1502289564667", id:"game_atlas_"},
		{src:"images/game_atlas_2.png?1502289564667", id:"game_atlas_2"},
		{src:"images/game_atlas_3.png?1502289564667", id:"game_atlas_3"},
		{src:"images/game_atlas_4.png?1502289564667", id:"game_atlas_4"},
		{src:"images/game_atlas_5.png?1502289564667", id:"game_atlas_5"},
		{src:"images/game_atlas_6.png?1502289564668", id:"game_atlas_6"},
		{src:"images/game_atlas_7.png?1502289564670", id:"game_atlas_7"},
		{src:"sounds/annaSound.mp3?1502289564672", id:"annaSound"},
		{src:"sounds/bgmusic.mp3?1502289564672", id:"bgmusic"},
		{src:"sounds/sparkles.mp3?1502289564672", id:"sparkles"}
	]
};



lib.ssMetadata = [
		{name:"game_atlas_", frames: [[0,1030,1200,900],[0,0,1368,1028]]},
		{name:"game_atlas_2", frames: [[0,0,1200,900],[0,902,1200,900]]},
		{name:"game_atlas_3", frames: [[0,902,1200,900],[0,0,1200,900]]},
		{name:"game_atlas_4", frames: [[0,0,1200,900],[0,902,1200,900]]},
		{name:"game_atlas_5", frames: [[0,0,1087,477],[0,479,1149,437],[1151,0,844,577],[857,918,859,573],[0,918,855,577]]},
		{name:"game_atlas_6", frames: [[1202,358,447,802],[0,0,800,600],[0,1313,825,330],[0,1005,1200,306],[802,0,1139,356],[0,602,1097,401],[1580,1162,359,834],[1202,1162,376,814],[0,1645,800,300]]},
		{name:"game_atlas_7", frames: [[1216,1640,200,200],[1515,847,160,191],[1418,1697,117,231],[805,1688,122,245],[802,470,800,199],[0,503,800,199],[0,302,800,199],[929,1688,64,70],[1698,1744,159,159],[707,704,85,112],[1197,1842,92,101],[102,1838,94,100],[1943,470,54,96],[0,704,283,108],[1891,1654,98,117],[239,1831,159,159],[506,1836,104,104],[1859,1773,104,104],[400,1836,104,104],[1537,1744,159,159],[648,1627,36,39],[0,0,800,300],[1356,311,155,155],[1443,1450,245,245],[1081,311,273,136],[802,311,277,141],[576,704,129,129],[802,0,743,309],[480,1012,93,22],[675,1012,98,20],[378,806,91,31],[0,1012,96,25],[194,1012,94,23],[1175,449,92,18],[98,814,96,25],[385,1012,93,22],[1690,1450,199,292],[1216,1354,225,284],[0,1346,265,273],[267,1346,258,279],[1604,470,337,375],[527,1346,258,279],[446,1627,200,207],[838,846,675,200],[0,1048,941,135],[0,846,836,164],[797,1209,814,143],[787,1354,206,332],[1740,847,232,324],[995,1354,219,311],[1891,1450,97,202],[648,1688,155,236],[0,1621,237,215],[285,704,289,100],[1677,991,51,51],[1939,1322,51,51],[1939,1375,51,51],[1065,1869,66,75],[929,1869,66,75],[997,1869,66,75],[1537,1905,81,60],[1927,1879,66,74],[1859,1879,66,74],[1620,1905,77,61],[1516,1354,71,75],[1443,1354,71,75],[1291,1842,75,70],[1677,847,60,66],[198,1838,37,70],[929,1760,37,70],[1939,1245,37,75],[1939,1173,45,70],[1677,915,45,74],[1943,720,45,74],[1943,644,48,74],[1943,568,50,74],[290,1012,93,22],[575,1012,98,20],[285,806,91,31],[0,814,96,25],[98,1012,94,23],[1081,449,92,18],[471,806,96,25],[707,818,93,22],[1547,0,440,468],[1613,1209,324,239],[1943,796,37,44],[995,1667,200,200],[239,1627,205,202],[802,671,800,173],[943,1048,795,159],[0,1185,795,159],[0,1838,100,100]]}
];


// symbols:



(lib._200jpgcopy3 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.anna = function() {
	this.spriteSheet = ss["game_atlas_6"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_st2 = function() {
	this.spriteSheet = ss["game_atlas_6"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.baloon_1 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.baloon_2 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.baloon_3 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.bgback1 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.bgback2 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.bgback3 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.bgnunta = function() {
	this.spriteSheet = ss["game_atlas_2"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.bg_2 = function() {
	this.spriteSheet = ss["game_atlas_"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.bg_st2 = function() {
	this.spriteSheet = ss["game_atlas_4"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap1 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap10 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap14 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap15 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap16 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap17 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap18 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap3 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap31111111 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap4 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap5 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap6 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap7 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.Bitmap9 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.bot = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.bt_moregamesfrozenwedding = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.bt_playfrozenwedding11 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.bubble = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.bubblebox_barbie_chloe = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.buton = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.carpet_1 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.carpet_2 = function() {
	this.spriteSheet = ss["game_atlas_6"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.carpet_3 = function() {
	this.spriteSheet = ss["game_atlas_6"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.cercei = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.cercei1 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.cercei2 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.cercei3 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.cercei4 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.cercei5 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.cercei6 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.cercei7 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.chaircover_1 = function() {
	this.spriteSheet = ss["game_atlas_5"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.chaircover_2 = function() {
	this.spriteSheet = ss["game_atlas_6"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.chaircover_3 = function() {
	this.spriteSheet = ss["game_atlas_6"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.chairs = function() {
	this.spriteSheet = ss["game_atlas_5"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.chandelier_1 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.chandelier_2 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.chandelier_3 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.chapel_1 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.chapel_2 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.chapel_3 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.chenar111 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.curtain_over_chandeliers = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.curtains_1 = function() {
	this.spriteSheet = ss["game_atlas_5"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.curtains_2 = function() {
	this.spriteSheet = ss["game_atlas_5"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.curtains_3 = function() {
	this.spriteSheet = ss["game_atlas_5"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.elsa = function() {
	this.spriteSheet = ss["game_atlas_6"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.flowersceiling_1 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.flowersceiling_2 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(45);
}).prototype = p = new cjs.Sprite();



(lib.flowersceiling_3 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(46);
}).prototype = p = new cjs.Sprite();



(lib.Flowersleft1 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(47);
}).prototype = p = new cjs.Sprite();



(lib.Flowersleft2 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(48);
}).prototype = p = new cjs.Sprite();



(lib.Flowersleft3 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(49);
}).prototype = p = new cjs.Sprite();



(lib.Flowersright1 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(50);
}).prototype = p = new cjs.Sprite();



(lib.Flowersright2 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(51);
}).prototype = p = new cjs.Sprite();



(lib.Flowersright3 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(52);
}).prototype = p = new cjs.Sprite();



(lib.fundal1 = function() {
	this.spriteSheet = ss["game_atlas_3"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.game_Frozenweddingceremonyingamebgempty = function() {
	this.spriteSheet = ss["game_atlas_"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.googleplaybutton = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(53);
}).prototype = p = new cjs.Sprite();



(lib.ic_bg_back_1pngcopy = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(54);
}).prototype = p = new cjs.Sprite();



(lib.ic_bg_back_2 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(55);
}).prototype = p = new cjs.Sprite();



(lib.ic_bg_back_3 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(56);
}).prototype = p = new cjs.Sprite();



(lib.ic_carpet_1 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(57);
}).prototype = p = new cjs.Sprite();



(lib.ic_carpet_2 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(58);
}).prototype = p = new cjs.Sprite();



(lib.ic_carpet_3 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(59);
}).prototype = p = new cjs.Sprite();



(lib.ic_ceilingflowers_1 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(60);
}).prototype = p = new cjs.Sprite();



(lib.ic_ceilingflowers_2 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(61);
}).prototype = p = new cjs.Sprite();



(lib.ic_ceilingflowers_2pngcopy = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(62);
}).prototype = p = new cjs.Sprite();



(lib.ic_ceilingflowers_3 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(63);
}).prototype = p = new cjs.Sprite();



(lib.ic_chandelier_1 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(64);
}).prototype = p = new cjs.Sprite();



(lib.ic_chandelier_1pngcopy = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(65);
}).prototype = p = new cjs.Sprite();



(lib.ic_chandelier_2 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(66);
}).prototype = p = new cjs.Sprite();



(lib.ic_chandelier_3 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(67);
}).prototype = p = new cjs.Sprite();



(lib.ic_chiar_cover_1 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(68);
}).prototype = p = new cjs.Sprite();



(lib.ic_chiar_cover_1pngcopy = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(69);
}).prototype = p = new cjs.Sprite();



(lib.ic_chiar_cover_2 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(70);
}).prototype = p = new cjs.Sprite();



(lib.ic_chiar_cover_3 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(71);
}).prototype = p = new cjs.Sprite();



(lib.ic_curtains_1 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(72);
}).prototype = p = new cjs.Sprite();



(lib.ic_curtains_1pngcopy = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(73);
}).prototype = p = new cjs.Sprite();



(lib.ic_curtains_2 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(74);
}).prototype = p = new cjs.Sprite();



(lib.ic_curtains_3 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(75);
}).prototype = p = new cjs.Sprite();



(lib.icon = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(76);
}).prototype = p = new cjs.Sprite();



(lib.icon1 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(77);
}).prototype = p = new cjs.Sprite();



(lib.icon2 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(78);
}).prototype = p = new cjs.Sprite();



(lib.icon3 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(79);
}).prototype = p = new cjs.Sprite();



(lib.icon4 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(80);
}).prototype = p = new cjs.Sprite();



(lib.icon5 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(81);
}).prototype = p = new cjs.Sprite();



(lib.icon6 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(82);
}).prototype = p = new cjs.Sprite();



(lib.icon7 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(83);
}).prototype = p = new cjs.Sprite();



(lib._interface = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(84);
}).prototype = p = new cjs.Sprite();



(lib.lampa = function() {
	this.spriteSheet = ss["game_atlas_3"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.lampapngcopy = function() {
	this.spriteSheet = ss["game_atlas_4"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.logopngcopy2 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(85);
}).prototype = p = new cjs.Sprite();



(lib.mana = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(86);
}).prototype = p = new cjs.Sprite();



(lib.planta = function() {
	this.spriteSheet = ss["game_atlas_2"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.poza3 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(87);
}).prototype = p = new cjs.Sprite();



(lib.queenkingingamecharacterskristoff = function() {
	this.spriteSheet = ss["game_atlas_6"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.speechbubble = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(88);
}).prototype = p = new cjs.Sprite();



(lib.tablesforeground = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(89);
}).prototype = p = new cjs.Sprite();



(lib.titlu11 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(90);
}).prototype = p = new cjs.Sprite();



(lib.titlutext = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(91);
}).prototype = p = new cjs.Sprite();



(lib.top = function() {
	this.spriteSheet = ss["game_atlas_6"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.YoutubeButtons7326 = function() {
	this.spriteSheet = ss["game_atlas_7"];
	this.gotoAndStop(92);
}).prototype = p = new cjs.Sprite();



(lib.Tween38 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AqMO1QkoABAAkpIAA0ZQAAkpEoAAIUZAAQEpAAAAEpIAAUZQAAEpkpgBg");
	mask.setTransform(-5,-4);

	// Layer 1
	this.instance = new lib._200jpgcopy3();
	this.instance.parent = this;
	this.instance.setTransform(-100,-101);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-100,-99,190,190);


(lib.Tween3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.bot();
	this.instance.parent = this;
	this.instance.setTransform(-401,-149);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-401,-149,800,300);


(lib.Tween2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.top();
	this.instance.parent = this;
	this.instance.setTransform(-400,-152);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-400,-152,800,300);


(lib.Symbol69 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Bitmap17();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,54,96);


(lib.Symbol67 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.tablesforeground();
	this.instance.parent = this;
	this.instance.setTransform(0,0,1.249,1.249);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,999.4,216.1);


(lib.Symbol65 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Bitmap16();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,94,100);


(lib.Symbol64 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Bitmap15();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,92,101);


(lib.Symbol63 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Bitmap14();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,85,112);


(lib.Symbol62 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.mana();
	this.instance.parent = this;
	this.instance.setTransform(47.1,340,1.001,1.001,0,0,180);

	this.instance_1 = new lib.queenkingingamecharacterskristoff();
	this.instance_1.parent = this;
	this.instance_1.setTransform(379.9,0,1.01,1.01,0,0,180);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,379.9,822.3);


(lib.Symbol60 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// Layer 1
	this.instance = new lib.background_st2();
	this.instance.parent = this;
	this.instance.setTransform(-253,-104,0.83,0.83);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-253,-104,664.4,498.3);


(lib.Symbol57 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(3));

	// Layer 1
	this.instance = new lib.Bitmap9();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,36,39);


(lib.Symbol56 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Layer 1
	this.instance = new lib.bg_2();
	this.instance.parent = this;
	this.instance.setTransform(0,0,0.673,0.673);

	this.instance_1 = new lib.game_Frozenweddingceremonyingamebgempty();
	this.instance_1.parent = this;
	this.instance_1.setTransform(3,0,0.585,0.585);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,808.2,606.1);


(lib.Symbol55 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Flowersright2();
	this.instance.parent = this;
	this.instance.setTransform(-1,2,0.572,0.572);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,2,88.6,134.9);


(lib.Symbol54 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.buton();
	this.instance.parent = this;
	this.instance.setTransform(-14,-12);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-14,-12,129,129);


(lib.Symbol53 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Bitmap3();
	this.instance.parent = this;
	this.instance.setTransform(2,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(2,0,98,117);


(lib.Symbol51 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.logopngcopy2();
	this.instance.parent = this;
	this.instance.setTransform(-1,-2,0.651,0.651);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,-2,211.1,155.7);


(lib.Symbol50 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Bitmap10();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,159,159);


(lib.Symbol44copy = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.bt_moregamesfrozenwedding();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,155,155);


(lib.Symbol44 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Bitmap31111111();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,159,159);


(lib.Symbol42 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.text = new cjs.Text("Hi!\nYes, I can help you guys!\nI have two locations free.\nLet's go see them!", "18px 'Comic Sans MS'", "#815CA2");
	this.text.textAlign = "center";
	this.text.lineHeight = 19;
	this.text.lineWidth = 249;
	this.text.parent = this;
	this.text.setTransform(103.5,24.3);

	this.instance = new lib.bubble();
	this.instance.parent = this;
	this.instance.setTransform(-32,124,1,1,0,180,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance},{t:this.text}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-32,-12,273,144.5);


(lib.Symbol41copy2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// Layer 2
	this.instance = new lib.Bitmap18();
	this.instance.parent = this;
	this.instance.setTransform(57,-35,0.685,0.685);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer 1
	this.instance_1 = new lib.bubblebox_barbie_chloe();
	this.instance_1.parent = this;
	this.instance_1.setTransform(24,-49,0.865,0.865);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(24,-49,239.7,122);


(lib.Symbol41copy = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// Layer 2
	this.text = new cjs.Text("This place looks \nreally great!\nLet's see the second place and then decide!", "18px 'Comic Sans MS'", "#CA218C");
	this.text.textAlign = "center";
	this.text.lineHeight = 20;
	this.text.lineWidth = 249;
	this.text.parent = this;
	this.text.setTransform(162,-32.3,0.743,0.743,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	// Layer 1
	this.instance = new lib.bubblebox_barbie_chloe();
	this.instance.parent = this;
	this.instance.setTransform(55,-44,0.743,0.743);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(55,-44,205.7,104.7);


(lib.Symbol41 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Layer 2
	this.text = new cjs.Text("Hello!\nWe are trying to find a perfect place for our wedding.\nCan you help us?", "18px 'Comic Sans MS'", "#CA218C");
	this.text.textAlign = "center";
	this.text.lineHeight = 15;
	this.text.lineWidth = 249;
	this.text.parent = this;
	this.text.setTransform(129.6,14);

	this.timeline.addTween(cjs.Tween.get(this.text).to({_off:true},1).wait(1));

	// Layer 1
	this.instance = new lib.bubblebox_barbie_chloe();
	this.instance.parent = this;
	this.instance.setTransform(277,0,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,277,141);


(lib.Symbol37 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.chapel_1();
	this.instance.parent = this;
	this.instance.setTransform(0,0,0.333,0.333);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,85.9,92.9);


(lib.Symbol31 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.chapel_3();
	this.instance.parent = this;
	this.instance.setTransform(36,28,0.302,0.302);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(19.1,0,0.663,0.663,8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,150.5,154.4);


(lib.Symbol30 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.chapel_2();
	this.instance.parent = this;
	this.instance.setTransform(29,22,0.24,0.24);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,16.1,0.663,0.663,-7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,148.4,152.4);


(lib.Symbol29 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.chapel_1();
	this.instance.parent = this;
	this.instance.setTransform(39,36,0.298,0.298);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,130.9,0.663,0.663,-80.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,157.4,153.6);


(lib.Symbol28 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Flowersright3();
	this.instance.parent = this;
	this.instance.setTransform(11.7,37,0.442,0.442,-4.2);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,24.1,0.664,0.664,-10.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,155.4,159.2);


(lib.Symbol26 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Flowersright2();
	this.instance.parent = this;
	this.instance.setTransform(27.8,21.8,0.457,0.457,-5.7);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,16.1,0.663,0.663,-7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,148.4,152.4);


(lib.Symbol25 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Flowersright1();
	this.instance.parent = this;
	this.instance.setTransform(48.9,37.8,0.485,0.485,-6.2);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,130.9,0.663,0.663,-80.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,157.4,153.6);


(lib.Symbol12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{veil1:1,veil2:2,veil3:3});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_2 = function() {
		exportRoot.annaSound();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2).call(this.frame_2).wait(2));

	// Layer 1
	this.instance = new lib.Flowersright1();
	this.instance.parent = this;
	this.instance.setTransform(329,-633);

	this.instance_1 = new lib.Flowersright2();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-58,-34);

	this.instance_2 = new lib.Flowersright3();
	this.instance_2.parent = this;
	this.instance_2.setTransform(-139,-11);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{x:329,y:-633}}]}).to({state:[{t:this.instance,p:{x:0,y:0}}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(329,-633,97,202);


(lib.Symbol11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{cercei1:1,cercei2:2,cercei3:3,cercei4:4,cercei5:5,cercei6:6,cercei7:7,cercei8:8});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_2 = function() {
		exportRoot.annaSound();
	}
	this.frame_4 = function() {
		exportRoot.annaSound();
	}
	this.frame_7 = function() {
		exportRoot.annaSound();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2).call(this.frame_2).wait(2).call(this.frame_4).wait(3).call(this.frame_7).wait(2));

	// Layer 1
	this.instance = new lib.cercei();
	this.instance.parent = this;
	this.instance.setTransform(586,-341);

	this.instance_1 = new lib.cercei1();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-1,7);

	this.instance_2 = new lib.cercei2();
	this.instance_2.parent = this;
	this.instance_2.setTransform(2,13);

	this.instance_3 = new lib.cercei3();
	this.instance_3.parent = this;
	this.instance_3.setTransform(0,12);

	this.instance_4 = new lib.cercei4();
	this.instance_4.parent = this;
	this.instance_4.setTransform(1,11);

	this.instance_5 = new lib.cercei5();
	this.instance_5.parent = this;
	this.instance_5.setTransform(1,13);

	this.instance_6 = new lib.cercei6();
	this.instance_6.parent = this;
	this.instance_6.setTransform(0,12);

	this.instance_7 = new lib.cercei7();
	this.instance_7.parent = this;
	this.instance_7.setTransform(0,12);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{x:586,y:-341}}]}).to({state:[{t:this.instance,p:{x:0,y:12}}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(586,-341,93,22);


(lib.Symbol10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{lant1:1,lant2:2,lant3:3});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_2 = function() {
		exportRoot.annaSound();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2).call(this.frame_2).wait(2));

	// Layer 1
	this.instance = new lib.Flowersleft1();
	this.instance.parent = this;
	this.instance.setTransform(1086,-516,1.16,1.16);

	this.instance_1 = new lib.Flowersleft2();
	this.instance_1.parent = this;
	this.instance_1.setTransform(79,224);

	this.instance_2 = new lib.Flowersleft3();
	this.instance_2.parent = this;
	this.instance_2.setTransform(86,242);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{x:1086,y:-516}}]}).to({state:[{t:this.instance,p:{x:53,y:185}}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(1086,-516,238.9,385);


(lib.Symbol9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{flori1:1,flori2:2,flori3:3});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_3 = function() {
		exportRoot.annaSound();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(3).call(this.frame_3).wait(1));

	// Layer 1
	this.instance = new lib.bgback1();
	this.instance.parent = this;

	this.instance_1 = new lib.bgback2();
	this.instance_1.parent = this;

	this.instance_2 = new lib.bgback3();
	this.instance_2.parent = this;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,800,199);


(lib.Symbol8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{dress1:1,dress2:2,dress3:3});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(4));

	// Layer 1
	this.instance = new lib.chapel_1();
	this.instance.parent = this;
	this.instance.setTransform(1,198);

	this.instance_1 = new lib.chapel_2();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-53,198);

	this.instance_2 = new lib.chapel_3();
	this.instance_2.parent = this;
	this.instance_2.setTransform(1,198);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(1,198,258,279);


(lib.Symbol6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Bitmap4();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,104,104);


(lib.Symbol5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// bg
	this.instance = new lib._interface();
	this.instance.parent = this;
	this.instance.setTransform(24,0,0.736,1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(24,0,324,468);


(lib.Symbol4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.bt_playfrozenwedding11();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,245,245);


(lib.Symbol52 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.speechbubble();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,205,202);


(lib.Symbol42_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance_1 = new lib.ic_curtains_1();
	this.instance_1.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,45,74);


(lib.Symbol39 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.ic_ceilingflowers_2();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,66,74);


(lib.Symbol38 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Bitmap1();
	this.instance.parent = this;
	this.instance.setTransform(-2,-2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-2,-2,64,70);


(lib.Symbol36 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{draperie1:1,draperie2:2,draperie3:3});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(4));

	// Layer 1
	this.instance = new lib.curtains_1();
	this.instance.parent = this;
	this.instance.setTransform(-11,-670);

	this.instance_1 = new lib.curtains_2();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,-7);

	this.instance_2 = new lib.curtains_3();
	this.instance_2.parent = this;
	this.instance_2.setTransform(-4,-24);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{x:-11,y:-670}}]}).to({state:[{t:this.instance,p:{x:0,y:-17}}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-11,-670,844,577);


(lib.Symbol35 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{lustra1:1,lustra2:2,lustra3:3});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(4));

	// Layer 1
	this.instance = new lib.chandelier_1();
	this.instance.parent = this;
	this.instance.setTransform(54,-431);

	this.instance_1 = new lib.chandelier_2();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-15,1);

	this.instance_2 = new lib.chandelier_3();
	this.instance_2.parent = this;
	this.instance_2.setTransform(-27,2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{x:54,y:-431}}]}).to({state:[{t:this.instance,p:{x:0,y:0}}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(54,-431,199,292);


(lib.Symbol34copy6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{scaun1:1,scaun2:2,scaun3:3});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(4));

	// Layer 1
	this.instance = new lib.chaircover_1();
	this.instance.parent = this;
	this.instance.setTransform(102,-955);

	this.instance_1 = new lib.chaircover_2();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-22,37);

	this.instance_2 = new lib.chaircover_3();
	this.instance_2.parent = this;
	this.instance_2.setTransform(2,75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{x:102,y:-955}}]}).to({state:[{t:this.instance,p:{x:0,y:0}}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(102,-955,1087,477);


(lib.Symbol34copy3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.icon7();
	this.instance.parent = this;
	this.instance.setTransform(35.9,78.8,0.881,1,-15.2);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,30.4,0.663,0.663,-13.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,160.6,164.1);


(lib.Symbol34copy2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.icon6();
	this.instance.parent = this;
	this.instance.setTransform(40,64,0.81,1);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,30.4,0.663,0.663,-13.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,160.6,164.1);


(lib.Symbol33copy3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{lalea1:1,lalea2:2,lalea3:3});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(4));

	// Layer 1
	this.instance = new lib.flowersceiling_1();
	this.instance.parent = this;
	this.instance.setTransform(53,-327);

	this.instance_1 = new lib.flowersceiling_2();
	this.instance_1.parent = this;
	this.instance_1.setTransform(54,0);

	this.instance_2 = new lib.flowersceiling_3();
	this.instance_2.parent = this;
	this.instance_2.setTransform(54,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{x:53,y:-327}}]}).to({state:[{t:this.instance,p:{x:0,y:0}}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(53,-327,941,135);


(lib.Symbol33copy = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.icon5();
	this.instance.parent = this;
	this.instance.setTransform(41,69,0.802,1);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(23.8,0,0.663,0.663,10);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,154.5,158.3);


(lib.Symbol32copy4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{covor1:1,covor2:2,covor3:3});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(4));

	// Layer 1
	this.instance = new lib.carpet_1();
	this.instance.parent = this;
	this.instance.setTransform(-69,1053);

	this.instance_1 = new lib.carpet_2();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-53,272);

	this.instance_2 = new lib.carpet_3();
	this.instance_2.parent = this;
	this.instance_2.setTransform(-225,300);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{x:-69,y:1053}}]}).to({state:[{t:this.instance,p:{x:5,y:291}}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-69,1053,743,309);


(lib.Symbol32copy = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.icon4();
	this.instance.parent = this;
	this.instance.setTransform(38,63,0.831,1);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,24.1,0.664,0.664,-10.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,155.4,159.2);


(lib.Symbol31copy11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.ic_carpet_3();
	this.instance.parent = this;
	this.instance.setTransform(48.3,33.7,1,1,8);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(19.1,0,0.663,0.663,8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,150.5,154.4);


(lib.Symbol31copy10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.ic_curtains_3();
	this.instance.parent = this;
	this.instance.setTransform(59.5,23.5,1.276,1.276,11.2);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(19.1,0,0.663,0.663,8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,150.5,154.4);


(lib.Symbol31copy9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.ic_chandelier_3();
	this.instance.parent = this;
	this.instance.setTransform(51.3,39.2,1,1,7.7);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(19.1,0,0.663,0.663,8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,150.5,154.4);


(lib.Symbol31copy8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.ic_chiar_cover_3();
	this.instance.parent = this;
	this.instance.setTransform(55,41);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(19.1,0,0.663,0.663,8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,150.5,154.4);


(lib.Symbol31copy7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.ic_ceilingflowers_3();
	this.instance.parent = this;
	this.instance.setTransform(35,50);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(19.1,0,0.663,0.663,8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,150.5,154.4);


(lib.Symbol31copy4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.ic_bg_back_3();
	this.instance.parent = this;
	this.instance.setTransform(40,43,1.333,1.333);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(19.1,0,0.663,0.663,8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,150.5,154.4);


(lib.Symbol31copy3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.icon3();
	this.instance.parent = this;
	this.instance.setTransform(39,63,0.702,1);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(19.1,0,0.663,0.663,8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,150.5,154.4);


(lib.Symbol31copy2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.icon2();
	this.instance.parent = this;
	this.instance.setTransform(39,59,0.776,1);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(19.1,0,0.663,0.663,8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,150.5,154.4);


(lib.Symbol30copy8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.ic_carpet_2();
	this.instance.parent = this;
	this.instance.setTransform(41,35);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,16.1,0.663,0.663,-7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,148.4,152.4);


(lib.Symbol30copy7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.ic_curtains_2();
	this.instance.parent = this;
	this.instance.setTransform(42.7,28.4,1.194,1.194,-5.7);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,16.1,0.663,0.663,-7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,148.4,152.4);


(lib.Symbol30copy6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.ic_chandelier_2();
	this.instance.parent = this;
	this.instance.setTransform(33.5,39.1,1,1,-4.7);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,16.1,0.663,0.663,-7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,148.4,152.4);


(lib.Symbol30copy5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.ic_chiar_cover_2();
	this.instance.parent = this;
	this.instance.setTransform(53,36);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,16.1,0.663,0.663,-7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,148.4,152.4);


(lib.Symbol30copy4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.ic_ceilingflowers_2pngcopy();
	this.instance.parent = this;
	this.instance.setTransform(41,41);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,16.1,0.663,0.663,-7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,148.4,152.4);


(lib.Symbol30copy2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.ic_bg_back_2();
	this.instance.parent = this;
	this.instance.setTransform(36,40,1.392,1.392);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,16.1,0.663,0.663,-7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,148.4,152.4);


(lib.Symbol30copy = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.icon1();
	this.instance.parent = this;
	this.instance.setTransform(37,63,0.768,1);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,16.1,0.663,0.663,-7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,148.4,152.4);


(lib.Symbol29copy7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.ic_carpet_1();
	this.instance.parent = this;
	this.instance.setTransform(48.8,37.4,1,1,8.7);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,130.9,0.663,0.663,-80.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,157.4,153.6);


(lib.Symbol29copy6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.ic_curtains_1pngcopy();
	this.instance.parent = this;
	this.instance.setTransform(62.2,29.3,1.287,1.287,13.2);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,130.9,0.663,0.663,-80.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,157.4,153.6);


(lib.Symbol29copy5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.ic_chandelier_1pngcopy();
	this.instance.parent = this;
	this.instance.setTransform(49.2,35.7,1,1,11.5);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,130.9,0.663,0.663,-80.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,157.4,153.6);


(lib.Symbol29copy4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.ic_chiar_cover_1pngcopy();
	this.instance.parent = this;
	this.instance.setTransform(61,44);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,130.9,0.663,0.663,-80.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,157.4,153.6);


(lib.Symbol29copy3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.ic_ceilingflowers_1();
	this.instance.parent = this;
	this.instance.setTransform(38,57);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,130.9,0.663,0.663,-80.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,157.4,153.6);


(lib.Symbol29copy2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.ic_bg_back_1pngcopy();
	this.instance.parent = this;
	this.instance.setTransform(42,46,1.355,1.355);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,130.9,0.663,0.663,-80.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,157.4,153.6);


(lib.Symbol29copy = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.icon();
	this.instance.parent = this;
	this.instance.setTransform(42,67,0.757,1);

	this.instance_1 = new lib.chenar111();
	this.instance_1.parent = this;
	this.instance_1.setTransform(0,130.9,0.663,0.663,-80.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,157.4,153.6);


(lib.Symbol17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.YoutubeButtons7326();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,100,100);


(lib.Symbol15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.poza3();
	this.instance.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,200,200);


(lib.Symbol12copy2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.googleplaybutton();
	this.instance.parent = this;
	this.instance.setTransform(0,0,0.86,0.86);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,248.6,86);


(lib.Symbol9_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance_3 = new lib.Bitmap7();
	this.instance_3.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,159,159);


(lib.Symbol5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Layer 1
	this.instance_1 = new lib.Bitmap5();
	this.instance_1.parent = this;

	this.instance_2 = new lib.Bitmap6();
	this.instance_2.parent = this;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,104,104);


(lib.Tween17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ArtO1QjHAAAAi6IAA31QAAi6DHAAIXbAAQDIAAgBC6IAAX1QABC6jIAAg");
	mask.setTransform(0,-0.5);

	// Layer 1
	this.instance = new lib.Symbol15();
	this.instance.parent = this;
	this.instance.setTransform(-6,-3,1,1,0,0,0,95,95);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-95,-95.4,190,190);


(lib.Symbol102 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Tween38();
	this.instance.parent = this;
	this.instance.setTransform(100,100);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.03,scaleY:1.03},14).to({scaleX:1,scaleY:1},14).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-1,200,200);


(lib.Symbol66 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Layer 1
	this.text = new cjs.Text("This is the first location!\nYou can decorate the place as you like!", "21px 'Comic Sans MS'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 19;
	this.text.lineWidth = 181;
	this.text.parent = this;
	this.text.setTransform(102.6,23);
	this.text.shadow = new cjs.Shadow("rgba(0,0,0,1)",0,0,4);

	this.balonas = new lib.Symbol52();
	this.balonas.parent = this;
	this.balonas.setTransform(102.5,101,1,1,0,0,0,102.5,101);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.balonas},{t:this.text,p:{text:"This is the first location!\nYou can decorate the place as you like!"}}]}).to({state:[{t:this.balonas},{t:this.text,p:{text:"This is the second location!\nYou can decorate the place as you like!"}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-5,-5,219,216);


(lib.Symbol61 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.anna();
	this.instance.parent = this;
	this.instance.setTransform(88,32);

	this.instance_1 = new lib.Symbol62();
	this.instance_1.parent = this;
	this.instance_1.setTransform(182.6,428.9,1,1,0,0,180,189.9,411.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-7.4,17.7,542.4,822.3);


(lib.Symbol49 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_10 = function() {
		exportRoot.goNextScene();
	}
	this.frame_19 = function() {
		this.gotoAndStop(0);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(10).call(this.frame_10).wait(9).call(this.frame_19).wait(1));

	// Layer 1
	this.instance = new lib.Tween2("synched",0);
	this.instance.parent = this;
	this.instance.setTransform(400,150);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({startPosition:0},1).to({y:452},8).to({startPosition:0},1).to({y:150},9).wait(1));

	// Layer 2
	this.instance_1 = new lib.Tween3("synched",0);
	this.instance_1.parent = this;
	this.instance_1.setTransform(401,1048);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({startPosition:0},1).to({y:749},8).to({startPosition:0},1).to({y:1048},9).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-2,800,1201);


(lib.Symbol43 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.bubble = new lib.Symbol42();
	this.bubble.parent = this;
	this.bubble.setTransform(558.1,241,1,1,0,0,0,136.5,68);

	this.balonas = new lib.Symbol41();
	this.balonas.parent = this;
	this.balonas.setTransform(459.5,77.5,1,1,0,0,0,138.5,70.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.balonas},{t:this.bubble}]}).wait(1));

	// Layer 2
	this.instance = new lib.Symbol61();
	this.instance.parent = this;
	this.instance.setTransform(317.4,337.8,0.822,0.822,0,0,0,381.1,420.1);

	this.instance_1 = new lib.elsa();
	this.instance_1.parent = this;
	this.instance_1.setTransform(503,12,0.883,0.883);

	this.instance_2 = new lib.bgnunta();
	this.instance_2.parent = this;
	this.instance_2.setTransform(-11,2,0.675,0.675);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-11,2,831.1,746.7);


(lib.Symbol1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		var frequency = 10;
		stage.enableMouseOver(frequency);
		this.moregames.cursor = "pointer";
		this.playbutton.cursor = "pointer";
		this.googleplay.cursor = "pointer";
		this.logo.cursor = "pointer";
		var buttonsArray = [this.logo,this.googleplay,this.playbutton,this.moregames];
		var buttonsArrayString = ["logo","googleplay","playbutton","moregames"];
		var buttonClicked = "";
		for(var i=0; i<buttonsArray.length;i++){
			buttonsArray[i].name = buttonsArrayString[i];
			buttonsArray[i].addEventListener("mouseover", hoverButtons.bind(this));
			buttonsArray[i].addEventListener("mouseout", houtButtons.bind(this));
		}
		
		function hoverButtons(event) {
			event.currentTarget.alpha = .8;
			event.currentTarget.shadow = new createjs.Shadow("#ffffff", 4, 4, 10);
		}
		
		function houtButtons(event) {
			event.currentTarget.alpha = 1;
			event.currentTarget.shadow = new createjs.Shadow("#ffffff", 0, 0, 0);
		}
		
		this.moregames.addEventListener("click", moregamesfunctionhere.bind(this));
		function moregamesfunctionhere(event) {
			exportRoot.moregamesfunction();
		}
		this.logo.addEventListener("click", logofunctionhere.bind(this));
		function logofunctionhere(event) {
			exportRoot.logofunction();
		}
		
		this.playbutton.addEventListener("click", playfunctionhere.bind(this));
		function playfunctionhere(event) {
			exportRoot.animInterLevels = "cover";	
			exportRoot.goAnim();
			
				
		
		}
		this.googleplay.addEventListener("click", googleplayfunctionhere.bind(this));
		function googleplayfunctionhere(event) {
			exportRoot.googleplayfunction();
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// Layer 7
	this.logo = new lib.Symbol51();
	this.logo.parent = this;
	this.logo.setTransform(818.7,578,0.78,0.78,0,0,0,123.4,123.3);

	this.timeline.addTween(cjs.Tween.get(this.logo).wait(1));

	// planta
	this.moregames = new lib.Symbol44copy();
	this.moregames.parent = this;
	this.moregames.setTransform(980.3,411.5,0.837,0.837,0,0,0,79.8,79.8);

	this.playbutton = new lib.Symbol4();
	this.playbutton.parent = this;
	this.playbutton.setTransform(916.7,474.4,0.513,0.513,0,0,0,0.3,0);

	this.instance = new lib.titlutext();
	this.instance.parent = this;
	this.instance.setTransform(172,470,0.887,0.887);

	this.instance_1 = new lib.planta();
	this.instance_1.parent = this;
	this.instance_1.setTransform(247,-1,0.671,0.671);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance},{t:this.playbutton},{t:this.moregames}]}).wait(1));

	// Layer 6
	this.instance_2 = new lib.titlu11();
	this.instance_2.parent = this;
	this.instance_2.setTransform(144,452);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Layer 2
	this.instance_3 = new lib.Symbol61();
	this.instance_3.parent = this;
	this.instance_3.setTransform(582.2,387.3,0.822,0.822,0,0,0,381.1,420.1);

	this.instance_4 = new lib.elsa();
	this.instance_4.parent = this;
	this.instance_4.setTransform(652,40,0.883,0.883);

	this.youtube = new lib.Symbol17();
	this.youtube.parent = this;
	this.youtube.setTransform(1169,-242.9,0.66,0.66,0,0,0,50,50);

	this.googleplay = new lib.Symbol12copy2();
	this.googleplay.parent = this;
	this.googleplay.setTransform(665.2,605.9,0.914,0.914,0,0,0,124.5,43.1);
	this.googleplay.visible = false;

	this.fullscreenBtn = new lib.Symbol6();
	this.fullscreenBtn.parent = this;
	this.fullscreenBtn.setTransform(969.7,46.7,0.6,0.6,0,0,0,69.5,76);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.fullscreenBtn},{t:this.googleplay},{t:this.youtube},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

	// lampa
	this.instance_5 = new lib.lampa();
	this.instance_5.parent = this;
	this.instance_5.setTransform(247,-1,0.671,0.671);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Layer 1
	this.instance_6 = new lib.fundal1();
	this.instance_6.parent = this;
	this.instance_6.setTransform(247,-1,0.671,0.671);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(144,-275.9,1058,1052.6);


(lib.Symbol53_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.textbox = new lib.Symbol66();
	this.textbox.parent = this;
	this.textbox.setTransform(-23.1,50.1,1,1,0,0,0,102.5,101);

	this.instance_1 = new lib.elsa();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-37,0,0.883,0.883);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.textbox}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-125.6,-50.9,405.8,787.6);


(lib.Symbol47 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.fatamasa = new lib.Symbol67();
	this.fatamasa.parent = this;
	this.fatamasa.setTransform(-484.1,539.7,1.01,1.01,0,0,0,1.1,219.6);

	this.timeline.addTween(cjs.Tween.get(this.fatamasa).wait(1));

	// Layer 1
	this.fetita = new lib.Symbol53_1();
	this.fetita.parent = this;
	this.fetita.setTransform(650.8,-170.4,0.938,0.938);

	this.timeline.addTween(cjs.Tween.get(this.fetita).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-485.2,-218.1,1398.8,754.3);


(lib.Symbol41_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance_1 = new lib.Symbol69();
	this.instance_1.parent = this;
	this.instance_1.setTransform(32.1,40.2,1.437,0.837,0,0,0,26.9,48);
	this.instance_1.alpha = 0.012;

	this.instance_2 = new lib.ic_chandelier_1();
	this.instance_2.parent = this;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-6.6,0,77.6,80.4);


(lib.Symbol40 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.Symbol69();
	this.instance.parent = this;
	this.instance.setTransform(19.6,37.2,1,1,0,0,0,27,48);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer 1
	this.instance_1 = new lib.ic_chiar_cover_1();
	this.instance_1.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-7.4,-10.8,54,96);


(lib.Symbol32copy3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// Layer 1
	this.instance = new lib.Symbol102();
	this.instance.parent = this;
	this.instance.setTransform(-88.9,96.8,0.978,0.978,0,0,0,100,100);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-186.6,-2,195.5,195.6);


(lib.Symbol31_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance_2 = new lib.Symbol65();
	this.instance_2.parent = this;
	this.instance_2.setTransform(57.2,93,1,1,0,0,0,47.2,67);

	this.instance_3 = new lib.chenar111();
	this.instance_3.parent = this;
	this.instance_3.setTransform(19.1,0,0.663,0.663,8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,150.5,154.4);


(lib.Symbol30copy3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// baloane
	this.instance = new lib.baloon_2();
	this.instance.parent = this;
	this.instance.setTransform(703,160,0.725,0.725);

	this.instance_1 = new lib.baloon_3();
	this.instance_1.parent = this;
	this.instance_1.setTransform(123,394,0.725,0.725);

	this.instance_2 = new lib.baloon_1();
	this.instance_2.parent = this;
	this.instance_2.setTransform(0,444,0.725,0.725);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Layer 5
	this.scaune = new lib.Symbol34copy6();
	this.scaune.parent = this;
	this.scaune.setTransform(393.7,395.6,0.697,0.697,0,0,0,543.6,238.8);

	this.timeline.addTween(cjs.Tween.get(this.scaune).wait(1));

	// Layer 6
	this.instance_3 = new lib.chairs();
	this.instance_3.parent = this;
	this.instance_3.setTransform(-4,278,0.697,0.697);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Layer 2
	this.textfinal = new lib.Symbol41copy2();
	this.textfinal.parent = this;
	this.textfinal.setTransform(596,132.7,1,1,0,0,180,138.5,70.5);

	this.personaje = new lib.Symbol61();
	this.personaje.parent = this;
	this.personaje.setTransform(803.3,35.3,0.523,0.523,0,0,0,-7.1,17.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.personaje},{t:this.textfinal}]}).wait(1));

	// flori
	this.lalele = new lib.Symbol33copy3();
	this.lalele.parent = this;
	this.lalele.setTransform(394.6,52.5,0.778,0.778,0,0,0,470.5,67.5);

	this.timeline.addTween(cjs.Tween.get(this.lalele).wait(1));

	// covor
	this.covoare = new lib.Symbol32copy4();
	this.covoare.parent = this;
	this.covoare.setTransform(397.6,303,0.667,0.667,0,0,0,371.4,154.6);

	this.timeline.addTween(cjs.Tween.get(this.covoare).wait(1));

	// Layer 9
	this.instance_4 = new lib.curtain_over_chandeliers();
	this.instance_4.parent = this;
	this.instance_4.setTransform(103,-1,0.86,0.86);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// lustra
	this.lustre = new lib.Symbol35();
	this.lustre.parent = this;
	this.lustre.setTransform(396.5,115.8,0.793,0.793,0,0,0,99.5,146);

	this.timeline.addTween(cjs.Tween.get(this.lustre).wait(1));

	// Layer 8
	this.draperii = new lib.Symbol36();
	this.draperii.parent = this;
	this.draperii.setTransform(401.9,240,0.832,0.832,0,0,0,422,288.6);

	this.timeline.addTween(cjs.Tween.get(this.draperii).wait(1));

	// Layer 1
	this.instance_5 = new lib.bg_st2();
	this.instance_5.parent = this;
	this.instance_5.setTransform(-3,-2,0.67,0.67);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-4,-557.2,1090.8,1665.2);


(lib.Symbol30_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance_2 = new lib.Symbol64();
	this.instance_2.parent = this;
	this.instance_2.setTransform(65.8,88.9,1,1,0,0,0,45.8,63.9);

	this.instance_3 = new lib.chenar111();
	this.instance_3.parent = this;
	this.instance_3.setTransform(0,16.1,0.663,0.663,-7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,148.4,152.4);


(lib.Symbol29_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance_2 = new lib.Symbol63();
	this.instance_2.parent = this;
	this.instance_2.setTransform(62.6,85.6,1,1,0,0,0,42.6,68.6);

	this.instance_3 = new lib.chenar111();
	this.instance_3.parent = this;
	this.instance_3.setTransform(0,130.9,0.663,0.663,-80.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,157.4,153.6);


(lib.Symbol14 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.Tween17("synched",0);
	this.instance.parent = this;
	this.instance.setTransform(95,95);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.02,scaleY:1.02},11).to({scaleX:1,scaleY:1},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,-0.4,190,190);


(lib.Symbol1copy = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.textelsa = new lib.Symbol41copy();
	this.textelsa.parent = this;
	this.textelsa.setTransform(323.8,104.2,1,1,0,0,180,138.5,70.5);

	this.timeline.addTween(cjs.Tween.get(this.textelsa).wait(1));

	// lant
	this.elsalant = new lib.Symbol10();
	this.elsalant.parent = this;
	this.elsalant.setTransform(-171.5,109.5,0.752,0.752,0,0,0,46.8,58.9);

	this.timeline.addTween(cjs.Tween.get(this.elsalant).wait(1));

	// voal
	this.elsaveil = new lib.Symbol12();
	this.elsaveil.parent = this;
	this.elsaveil.setTransform(464,354.4,1,1,0.7,0,0,78.7,81);

	this.timeline.addTween(cjs.Tween.get(this.elsaveil).wait(1));

	// Layer 4
	this.instance = new lib.tablesforeground();
	this.instance.parent = this;
	this.instance.setTransform(-182,333,0.83,0.83);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Layer 3
	this.personaje = new lib.Symbol61();
	this.personaje.parent = this;
	this.personaje.setTransform(-478.7,30.3,0.523,0.523,0,0,0,-7.1,17.2);

	this.timeline.addTween(cjs.Tween.get(this.personaje).wait(1));

	// cercei
	this.elsacercei = new lib.Symbol11();
	this.elsacercei.parent = this;
	this.elsacercei.setTransform(201.3,81.4,0.502,0.502,0,0,0,46.5,11);

	this.timeline.addTween(cjs.Tween.get(this.elsacercei).wait(1));

	// cap
	this.instance_1 = new lib.lampapngcopy();
	this.instance_1.parent = this;
	this.instance_1.setTransform(-181,-23,0.554,0.554);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// rochii
	this.elsadress = new lib.Symbol8();
	this.elsadress.parent = this;
	this.elsadress.setTransform(-19.8,-3.6,0.83,0.83,0,0,0,-0.8,200.8);

	this.timeline.addTween(cjs.Tween.get(this.elsadress).wait(1));

	// corp
	this.corp = new lib.Symbol60();
	this.corp.parent = this;
	this.corp.setTransform(186,310.1,1,1,0,0,0,115,229.3);

	this.timeline.addTween(cjs.Tween.get(this.corp).wait(1));

	// flori
	this.elsaflori = new lib.Symbol9();
	this.elsaflori.parent = this;
	this.elsaflori.setTransform(-133.7,31.8,0.859,0.859,0,0,0,61.5,64);

	this.timeline.addTween(cjs.Tween.get(this.elsaflori).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-478.8,-356.4,1299.1,833);


(lib.Symbol35_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// Layer 2
	this.flowers_but = new lib.Symbol54();
	this.flowers_but.parent = this;
	this.flowers_but.setTransform(255.5,153.6,0.894,0.894,0,0,0,43.5,46);

	this.neckless_but = new lib.Symbol53();
	this.neckless_but.parent = this;
	this.neckless_but.setTransform(236,411.8,1.151,1.151,0,0,0,43,73);

	this.voal_but = new lib.Symbol55();
	this.voal_but.parent = this;
	this.voal_but.setTransform(259.2,265,1.26,1.26,0,0,0,44,62.5);

	this.rochie_but = new lib.Symbol37();
	this.rochie_but.parent = this;
	this.rochie_but.setTransform(316.7,140.2,1,1,0,0,0,93.3,124.2);

	this.curtins_but = new lib.Symbol42_1();
	this.curtins_but.parent = this;
	this.curtins_but.setTransform(282.7,56.4,1.144,1.144,0,0,0,22.6,37.1);

	this.light_but = new lib.Symbol41_1();
	this.light_but.parent = this;
	this.light_but.setTransform(272.8,136.1,1,1,0,0,0,35.5,37.5);

	this.chair_but = new lib.Symbol40();
	this.chair_but.parent = this;
	this.chair_but.setTransform(255.6,266.5);

	this.ghiveci = new lib.Symbol39();
	this.ghiveci.parent = this;
	this.ghiveci.setTransform(275.3,223.5,1,1,0,0,0,33,37);

	this.carpet_but = new lib.Symbol38();
	this.carpet_but.parent = this;
	this.carpet_but.setTransform(246.3,355.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.rochie_but},{t:this.voal_but},{t:this.neckless_but},{t:this.flowers_but}]}).to({state:[{t:this.carpet_but},{t:this.ghiveci},{t:this.chair_but},{t:this.light_but},{t:this.curtins_but}]},1).wait(1));

	// Layer 1
	this.instance_3 = new lib.Symbol5();
	this.instance_3.parent = this;
	this.instance_3.setTransform(162,234,1,1,0,0,0,186,234);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,324,468);


(lib.Symbol13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(10));

	// Layer 1
	this.dress3 = new lib.Symbol31();
	this.dress3.parent = this;
	this.dress3.setTransform(383.7,119,0.632,0.632,0,0,0,75.3,77.2);

	this.dress2 = new lib.Symbol30();
	this.dress2.parent = this;
	this.dress2.setTransform(373.3,224.2,0.632,0.632,0,0,0,74.2,76.3);

	this.dress1 = new lib.Symbol29();
	this.dress1.parent = this;
	this.dress1.setTransform(342.9,21.7,0.632,0.632,0,0,0,78.7,76.8);

	this.veil3 = new lib.Symbol28();
	this.veil3.parent = this;
	this.veil3.setTransform(608.6,241.3,0.641,0.641,8.7,0,0,77.7,79.7);

	this.veil2 = new lib.Symbol26();
	this.veil2.parent = this;
	this.veil2.setTransform(444,294.4,0.641,0.641,8.9,0,0,74.3,76.2);

	this.veil1 = new lib.Symbol25();
	this.veil1.parent = this;
	this.veil1.setTransform(468.4,208.2,0.641,0.641,-8.4,0,0,0,0.1);

	this.lant3 = new lib.Symbol31_1();
	this.lant3.parent = this;
	this.lant3.setTransform(182.9,427.7,0.595,0.595,0,0,0,75.3,77.4);

	this.lant2 = new lib.Symbol30_1();
	this.lant2.parent = this;
	this.lant2.setTransform(191.9,336.4,0.595,0.595,0,0,0,74.2,76.3);

	this.lant1 = new lib.Symbol29_1();
	this.lant1.parent = this;
	this.lant1.setTransform(148.4,245.3,0.595,0.595,0,0,0,78.8,76.8);

	this.cercei8 = new lib.Symbol34copy3();
	this.cercei8.parent = this;
	this.cercei8.setTransform(549.3,410.3,0.883,0.883,25.7,0,0,80.5,82);

	this.cercei4 = new lib.Symbol31copy3();
	this.cercei4.parent = this;
	this.cercei4.setTransform(-13,377.3,0.883,0.883,-18.7);

	this.cercei7 = new lib.Symbol34copy2();
	this.cercei7.parent = this;
	this.cercei7.setTransform(448.4,218.7,0.883,0.883);

	this.cercei6 = new lib.Symbol33copy();
	this.cercei6.parent = this;
	this.cercei6.setTransform(556.3,179.4,0.883,0.883,0,0,0,77.3,79.1);

	this.cercei5 = new lib.Symbol32copy();
	this.cercei5.parent = this;
	this.cercei5.setTransform(517.1,58.1,0.883,0.883,0,0,0,77.8,79.5);

	this.cercei3 = new lib.Symbol31copy2();
	this.cercei3.parent = this;
	this.cercei3.setTransform(103.2,295.5,0.883,0.883,0,0,0,75.2,77.3);

	this.cercei2 = new lib.Symbol30copy();
	this.cercei2.parent = this;
	this.cercei2.setTransform(80.1,168.5,0.883,0.883,0,0,0,74.2,76.2);

	this.cercei1 = new lib.Symbol29copy();
	this.cercei1.parent = this;
	this.cercei1.setTransform(118.1,47.7,0.883,0.883,0,0,0,78.7,76.8);

	this.flori3 = new lib.Symbol31copy4();
	this.flori3.parent = this;
	this.flori3.setTransform(410.6,123.9,0.738,0.738,-10.2,0,0,0.1,0.1);

	this.flori2 = new lib.Symbol30copy2();
	this.flori2.parent = this;
	this.flori2.setTransform(376.4,184.3,0.738,0.738,-4.9,0,0,74.3,76.2);

	this.flori1 = new lib.Symbol29copy2();
	this.flori1.parent = this;
	this.flori1.setTransform(578.7,183.9,0.738,0.738,0,0,0,78.8,76.8);

	this.lalea3 = new lib.Symbol31copy7();
	this.lalea3.parent = this;
	this.lalea3.setTransform(311.7,77.9,0.738,0.738,-24.5,0,0,0.1,0.1);

	this.lalea2 = new lib.Symbol30copy4();
	this.lalea2.parent = this;
	this.lalea2.setTransform(144.4,107.3,0.738,0.738,22.5,0,0,74.3,76.2);

	this.lalea1 = new lib.Symbol29copy3();
	this.lalea1.parent = this;
	this.lalea1.setTransform(266.8,121.3,0.738,0.738,-9.5,0,0,78.8,76.8);

	this.scaun3 = new lib.Symbol31copy8();
	this.scaun3.parent = this;
	this.scaun3.setTransform(52.2,205.9,0.738,0.738,-24.5,0,0,0.1,0.1);

	this.scaun2 = new lib.Symbol30copy5();
	this.scaun2.parent = this;
	this.scaun2.setTransform(119.8,436.4,0.738,0.738,22.3,0,0,74.3,76.3);

	this.scaun1 = new lib.Symbol29copy4();
	this.scaun1.parent = this;
	this.scaun1.setTransform(139.8,336.2,0.738,0.738,-9.5,0,0,78.8,76.8);

	this.lustra3 = new lib.Symbol31copy9();
	this.lustra3.parent = this;
	this.lustra3.setTransform(342.7,-27.5,0.56,0.56,-9.8,0,0,0.1,0.2);

	this.lustra2 = new lib.Symbol30copy6();
	this.lustra2.parent = this;
	this.lustra2.setTransform(356.7,29.7,0.56,0.56,5.6);

	this.lustra1 = new lib.Symbol29copy5();
	this.lustra1.parent = this;
	this.lustra1.setTransform(396.1,146,0.561,0.561,-9.5,0,0,78.8,76.8);

	this.draperie3 = new lib.Symbol31copy10();
	this.draperie3.parent = this;
	this.draperie3.setTransform(215.7,72.5,0.56,0.56,-9.8,0,0,0.1,0.2);

	this.draperie2 = new lib.Symbol30copy7();
	this.draperie2.parent = this;
	this.draperie2.setTransform(202.9,141.2,0.56,0.56,5.6);

	this.draperie1 = new lib.Symbol29copy6();
	this.draperie1.parent = this;
	this.draperie1.setTransform(273,271.9,0.561,0.561,-9.5,0,0,78.8,76.8);

	this.covor3 = new lib.Symbol31copy11();
	this.covor3.parent = this;
	this.covor3.setTransform(139.7,274,0.56,0.56,-9.8,0,0,0.1,0.2);

	this.covor2 = new lib.Symbol30copy8();
	this.covor2.parent = this;
	this.covor2.setTransform(228.9,262.6,0.56,0.56,5.6);

	this.covor1 = new lib.Symbol29copy7();
	this.covor1.parent = this;
	this.covor1.setTransform(297.4,270.7,0.561,0.561,-9.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.dress1},{t:this.dress2},{t:this.dress3}]}).to({state:[{t:this.veil1},{t:this.veil2},{t:this.veil3}]},1).to({state:[{t:this.lant1},{t:this.lant2},{t:this.lant3}]},1).to({state:[{t:this.cercei1},{t:this.cercei2},{t:this.cercei3},{t:this.cercei5},{t:this.cercei6},{t:this.cercei7},{t:this.cercei4},{t:this.cercei8}]},1).to({state:[{t:this.flori1},{t:this.flori2},{t:this.flori3}]},1).to({state:[{t:this.lalea1},{t:this.lalea2},{t:this.lalea3}]},1).to({state:[{t:this.scaun1},{t:this.scaun2},{t:this.scaun3}]},1).to({state:[{t:this.lustra1},{t:this.lustra2},{t:this.lustra3}]},1).to({state:[{t:this.draperie1},{t:this.draperie2},{t:this.draperie3}]},1).to({state:[{t:this.covor1},{t:this.covor2},{t:this.covor3}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(293.2,-26.8,138.1,299.1);


(lib.Symbol31copy6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// Layer 1
	this.instance = new lib.Symbol14();
	this.instance.parent = this;
	this.instance.setTransform(93,93.4,0.978,0.978,0,0,0,95,95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-5.8,-2.5,195.5,195.6);


(lib.Symbol2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		
		this.animStars1 = function(){
			exportRoot.sparklesSound();
		}
		this.stelute = function(){
			this.mcEffect.gotoAndPlay(1);
		}
		
		var frequency = 10;
		stage.enableMouseOver(frequency);
		var currentTargetNumChildren;
		var buttonsArray = [this.logo,this.poza1,this.poza2,this.replay_but,this.moregames,this.moregames1,this.nextlevel,this.raft.rochie_but,this.raft.voal_but,this.raft.neckless_but,this.raft.flowers_but,
		this.haine.dress1,this.haine.dress2,this.haine.dress3,this.haine.veil1,this.haine.veil2,this.haine.veil3,this.haine.cercei1,this.haine.cercei2,this.haine.cercei3,this.haine.cercei4,this.haine.cercei5,this.haine.cercei6,this.haine.cercei7,this.haine.cercei8,
		this.haine.lant1,this.haine.lant2,this.haine.lant3,this.haine.flori1,this.haine.flori2,this.haine.flori3,
		this.raft.carpet_but,this.raft.ghiveci,this.raft.chair_but,this.raft.light_but,this.raft.curtins_but,
		this.haine.lalea1,this.haine.lalea2,this.haine.lalea3,this.haine.scaun1,this.haine.scaun2,this.haine.scaun3,this.haine.lustra1,this.haine.lustra2,this.haine.lustra3,this.haine.draperie1,this.haine.draperie2,this.haine.draperie3,this.haine.covor1,this.haine.covor2,this.haine.covor3];
		
		var buttonsArrayString = ["logo","poza1","poza2","replay_but","moregames","moregames1","nextlevel","rochie_but","voal_but","neckless_but","flowers_but","dress1","dress2","dress3",
		"veil1","veil2","veil3","cercei1","cercei2","cercei3","cercei4","cercei5","cercei6","cercei7","cercei8","lant1","lant2","lant3","flori1","flori2","flori3","carpet_but","ghiveci","chair_but","light_but","curtins_but",
		"lalea1","lalea2","lalea3","scaun1","scaun2","scaun3","lustra1","lustra2","lustra3","draperie1","draperie2","draperie3","covor1","covor2","covor3"];
		var buttonClicked = "";
		for(var i=0; i<buttonsArray.length;i++){
			buttonsArray[i].cursor = "pointer";
			buttonsArray[i].name = buttonsArrayString[i];
			buttonsArray[i].addEventListener("mouseover", hoverButtons.bind(this));
			buttonsArray[i].addEventListener("mouseout", houtButtons.bind(this));
			buttonsArray[i].addEventListener("click", clickButtons.bind(this));
		}
		
		
		function clickButtons(event) {
			if(event.currentTarget.name.indexOf("nextlevel") > -1){
				
				exportRoot.animInterLevels = "interlevel";
				exportRoot.goAnim();
				gdApi.showBanner();
				
				
			}
			
				if(event.currentTarget.name.indexOf("replay_but") > -1){
				//exportRoot.animInterLevels = "replay";
				//exportRoot.goAnim();
				//	gdApi.showBanner();
				//exportRoot.fadeInElement(exportRoot.interlevel);
				location.reload();
			}
			if(event.currentTarget.name.indexOf("poza1") > -1){
				exportRoot.poza1link();
			}
			if(event.currentTarget.name.indexOf("poza2") > -1){
				
				exportRoot.poza2link();
			}
			if(event.currentTarget.name.indexOf("moregames") > -1){
				exportRoot.moregamesfunction();
			}
			if(event.currentTarget.name.indexOf("logo") > -1){
				exportRoot.logofunction();
			}
			if(event.currentTarget.name.indexOf("rochie_but") > -1){
				this.haine.visible=true;
				this.haine.gotoAndStop(0);
				
			}
			if(event.currentTarget.name.indexOf("voal_but") > -1){
				this.haine.visible=true;
				this.haine.gotoAndStop(1);
				
			}if(event.currentTarget.name.indexOf("earings_but") > -1){
				this.haine.visible=true;
				this.haine.gotoAndStop(3);
				
			}if(event.currentTarget.name.indexOf("neckless_but") > -1){
				this.haine.visible=true;
				this.haine.gotoAndStop(2);
				
			}if(event.currentTarget.name.indexOf("flowers_but") > -1){
				this.haine.visible=true;
				this.haine.gotoAndStop(4);
				
			}
			if(event.currentTarget.name.indexOf("ghiveci") > -1){
				this.haine.visible=true;
				this.haine.gotoAndStop(5);
			}
				if(event.currentTarget.name.indexOf("chair_but") > -1){
				this.haine.visible=true;
				this.haine.gotoAndStop(6);
			}
				if(event.currentTarget.name.indexOf("light_but") > -1){
				this.haine.visible=true;
				this.haine.gotoAndStop(7);
			}
				if(event.currentTarget.name.indexOf("curtins_but") > -1){
			this.haine.visible=true;
				this.haine.gotoAndStop(8);
			}
				if(event.currentTarget.name.indexOf("carpet_but") > -1){
				this.haine.visible=true;
				this.haine.gotoAndStop(9);
			}
			
			
			
			
			if(event.currentTarget.name.indexOf("dress") > -1){
				this.change1(event.currentTarget.name , "elsadress");
				this.animStars1();
				
				
				
			}
			if(event.currentTarget.name.indexOf("veil") > -1){
				this.change2(event.currentTarget.name , "elsaveil");
				this.animStars1();
				
			}
			if(event.currentTarget.name.indexOf("cercei") > -1){
				this.change3(event.currentTarget.name , "elsacercei");
				this.animStars1();
				
				
				
			}
			if(event.currentTarget.name.indexOf("lant") > -1){
				this.change4(event.currentTarget.name , "elsalant");
				this.animStars1();
		
				
				
			}
			if(event.currentTarget.name.indexOf("flori") > -1){
				this.change5(event.currentTarget.name , "elsaflori");
				this.animStars1();
				
				
				
			}
			if(event.currentTarget.name.indexOf("lalea") > -1){
				this.change6(event.currentTarget.name , "lalele");
				this.animStars1();
			}
				if(event.currentTarget.name.indexOf("scaun") > -1){
				this.change7(event.currentTarget.name , "scaune");
				this.animStars1();
			}
				if(event.currentTarget.name.indexOf("lustra") > -1){
				this.change8(event.currentTarget.name , "lustre");
				this.animStars1();
			}
				if(event.currentTarget.name.indexOf("draperie") > -1){
			this.change9(event.currentTarget.name , "draperii");
				this.animStars1();
			}
				if(event.currentTarget.name.indexOf("covor") > -1){
				this.change10(event.currentTarget.name , "covoare");
				this.animStars1();
			}
			
		}
		
		
		//this.elsaAnnaDoingStuff = function(){
		//}
		function hoverButtons(event) {
		//if(event.currentTarget.name.indexOf("dress") > -1){
		//	this.addChildAt(event.currentTarget,this.getNumChildren()-1);
		//		//this.addChildAt(this.dulapfata,this.getNumChildren()-1);
		//}
			event.currentTarget.alpha = 0.8;
			event.currentTarget.shadow = new createjs.Shadow("#ffffff", 4, 4, 10);
		}
		
		function houtButtons(event) {
			event.currentTarget.alpha = 1;
			event.currentTarget.shadow = new createjs.Shadow("#ffffff", 0, 0, 0);
		}
		/*this.sortDresses = function(){
		
		}*/
		function rand(min,max,interval)
		{
		    if (typeof(interval)==='undefined') interval = 1;
		    var r = Math.floor(Math.random()*(max-min+interval)/interval);
		    return r*interval+min;
		}
		
		this.change1 = function(arg){
			checknext();
			this.elsa.elsadress.gotoAndStop(arg);
			}
		
		
		this.change2 = function(arg){
		this.elsa.elsaveil.gotoAndStop(arg);			
			checknext();
				}
		
		
		
		this.change3 = function(arg){
		this.elsa.elsacercei.gotoAndStop(arg);			
		
		}
		this.change4 = function(arg){
		this.elsa.elsalant.gotoAndStop(arg);	
		checknext();
		}
		
		this.change5 = function(arg){
		this.elsa.elsaflori.gotoAndStop(arg);	
		checknext();
		}
		
		this.change6 = function(arg){
		this.level2.lalele.gotoAndStop(arg);	
		checknext1();
		}
		this.change7 = function(arg){
		this.level2.scaune.gotoAndStop(arg);	
		checknext1();
		}
		this.change8 = function(arg){
		this.level2.lustre.gotoAndStop(arg);	
		checknext1();
		}
		this.change9 = function(arg){
		this.level2.draperii.gotoAndStop(arg);	
		checknext1();
		}
		this.change10 = function(arg){
		this.level2.covoare.gotoAndStop(arg);	
		checknext1();
		}
		
		this.finishlevel = function(){
			if(this.intro.visible == true){
			this.gogame();
			
			}
			else if(this.checklevel.currentFrame ==0){
				this.movepersonaje();
				this.checklevel.gotoAndStop(1);
			}
			else if(this.checklevel.currentFrame ==1){
			
				this.level2game();
				this.checklevel.gotoAndStop(2);
				this.poza1.x = -200;
			this.poza2.x = 825;
			}
			else if(this.checklevel.currentFrame ==2){
				this.movepersonaje1();
				this.completelevel();
			}
		}
		
		
		
		
		this.finallevel = function() {
			
		}
		this.completelevel = function() {
			this.moregames1.visible=true;
			this.moregames.visible=false;
			
			this.logo.visible=false;
			this.elsa.textelsa.gotoAndStop(1);
			this.elsa.textelsa.visible=true;
			this.elsa.textelsa.alpha= 0;
			createjs.Tween.get(exportRoot.level1.elsa.textelsa,{override: true}).wait(1000).to({alpha: 1,	visible: true}, 2000);
			this.nextlevel.visible=false;
			this.elsa.visible=true;
			
			this.elsa.corp.gotoAndStop(1);
			this.haine.visible=false;
			this.raft.visible=false;
			this.fundal.gotoAndStop(1);
			this.elsa.x = -50;
			this.poza1.y = 430;
			this.poza2.y = 430;
			
			
		}
		
		this.level2game = function(){
			exportRoot.level1.info.fetita.textbox.gotoAndStop(1);
			exportRoot.level1.info.fatamasa.visible=false;
			exportRoot.level1.instructiuni();
			this.level2.visible=true;
			this.moregames1.visible=false;
			exportRoot.level1.nextlevel.visible=false;
			this.elsa.visible=false;
			this.haine.visible=false;
			this.raft.visible=true;
			this.raft.gotoAndStop(1);
			exportRoot.level1.raft.x = -150;
			this.elsa.textelsa.visible=false;
			//createjs.Tween.get(exportRoot.level1.raft, {override:true}).wait(500).to({x:130}, 1000);
			//exportRoot.showAds();
		}
		
		this.introgame = function(){
			this.moregames1.visible=false;
			this.elsa.visible=false;
			this.haine.visible=false;
			this.raft.visible=false;
			this.nextlevel.visible=true;
		}
		this.gogame = function(){
		exportRoot.level1.info.fatamasa.visible=true;
			exportRoot.level1.instructiuni();
			this.moregames1.visible=false;
			this.nextlevel.x = 574;
			this.elsa.visible=true;
			this.haine.visible=false;
			this.raft.visible=true;
			
			this.nextlevel.visible=false;
			this.intro.visible=false;
			exportRoot.level1.elsa.textelsa.alpha = 0;
		}
		this.animatiebalon = function () {
			exportRoot.level1.level2.visible=false;
			exportRoot.level1.level2.textfinal.alpha = 0;
			exportRoot.level1.info.fatamasa.visible=false;
			exportRoot.level1.nextlevel.visible=false;
			exportRoot.level1.intro.bubble.alpha = 0;
			exportRoot.level1.intro.balonas.alpha = 0;
			createjs.Tween.get(exportRoot.level1.intro.balonas,{override: true}).wait(1000).to({alpha: 1,	visible: true}, 2000).call(handleComplete);
		}
		function handleComplete() {
			
		createjs.Tween.get(exportRoot.level1.intro.bubble,{override: true}).wait(2000).to({alpha: 1,	visible: true}, 2000).call(handleComplete1);
		
			//createjs.Tween.removeAllTweens();
		}
		
		function handleComplete1() {
		exportRoot.level1.nextlevel.visible=true;
			//createjs.Tween.removeAllTweens();
		}
		function handleComplete2() {
			
		
		exportRoot.level1.nextlevel.visible=true;
			//createjs.Tween.removeAllTweens();
		}
		
		this.movepersonaje = function(){
			this.haine.visible=false;
			this.raft.visible=false;
			exportRoot.level1.raft.x = -150;
			this.nextlevel.x = 713;
			
		createjs.Tween.get(exportRoot.level1.elsa.personaje, {override:true}).to({x:-15},2000).call(handleComplete7);
		}
		this.movepersonaje1 = function(){
		createjs.Tween.get(exportRoot.level1.level2.personaje, {override:true}).to({x:264},2000).call(handleComplete8);
		}
		function handleComplete7() {
			//this.moregames1.visible=false;
			//this.elsa.visible=true;
			exportRoot.level1.info.fatamasa.visible=false;
			exportRoot.level1.elsa.textelsa.alpha = 0;
			createjs.Tween.get(exportRoot.level1.poza1, {override:true}).to({x:100},1000);
		createjs.Tween.get(exportRoot.level1.poza2, {override:true}).to({x:600},1000);
			createjs.Tween.get(exportRoot.level1.elsa.textelsa,{override: true}).wait(2000).to({alpha: 1,	visible: true}, 2000).call(handleComplete2);
		    }
			function handleComplete8() {
			createjs.Tween.get(exportRoot.level1.level2.textfinal,{override: true}).wait(1000).to({alpha: 1,	visible: true}, 2000);
			createjs.Tween.get(exportRoot.level1.poza1, {override:true}).to({x:100},1000);
		createjs.Tween.get(exportRoot.level1.poza2, {override:true}).to({x:600},1000);
			createjs.Tween.get(exportRoot.level1.replay_but, {override:true}).wait(2000).to({alpha:1, visible:true}, 2000);
		    }
		this.instructiuni = function(){
			
		exportRoot.level1.info.fetita.textbox.alpha = 0;
		createjs.Tween.get(exportRoot.level1.info.fetita, {override:true}).to({x:-111},2000).call(handleComplete3);
		
		}
		function handleComplete3() {
			
			createjs.Tween.get(exportRoot.level1.info.fetita.textbox, {override:true}).to({alpha:1, visible:true}, 2000).call(handleComplete4);
		    }
			
			function handleComplete4() {
			
			createjs.Tween.get(exportRoot.level1.info.fetita.textbox, {override:true}).wait(2000).to({alpha:0, visible:true}, 1000).call(handleComplete5);
			
		    }
			
			function handleComplete5() {
			
			createjs.Tween.get(exportRoot.level1.info.fetita, {override:true}).to({x:600},2000).call(handleComplete6);
			
		    }
			
			function handleComplete6() {
			exportRoot.level1.info.fatamasa.visible=false;
			createjs.Tween.get(exportRoot.level1.raft, {override:true}).wait(500).to({x:130}, 1000);
			
		    }
			function checknext() {
			if(exportRoot.level1.elsa.elsadress.currentFrame != 0 && exportRoot.level1.elsa.elsaveil.currentFrame != 0 && exportRoot.level1.elsa.elsaflori.currentFrame != 0 && exportRoot.level1.elsa.elsalant.currentFrame != 0)
			exportRoot.level1.nextlevel.visible=true;
		    }
			function checknext1() {
			if(exportRoot.level1.level2.lalele.currentFrame != 0 && exportRoot.level1.level2.scaune.currentFrame != 0 && exportRoot.level1.level2.lustre.currentFrame != 0 && exportRoot.level1.level2.draperii.currentFrame != 0 && exportRoot.level1.level2.covoare.currentFrame != 0)
			exportRoot.level1.nextlevel.visible=true;
		    }
			
		/*this.animatieEliza = function(arg){
			 createjs.Tween.get(arg)
					 .to({y:4}, 700 , createjs.Ease.getPowInOut(2.2))
					 .to({y:7}, 700 , createjs.Ease.getPowInOut(2.2));
		}
		this.animatieEliza(exportRoot.level1.eliza);*/
		
		
		
		//functie replay
		//exportRoot.btnReplay.addEventListener("click", function () {location.reload();});
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// Layer 3
	this.checklevel = new lib.Symbol57();
	this.checklevel.parent = this;
	this.checklevel.setTransform(896,-37.5,1,1,0,0,0,18,19.5);

	this.timeline.addTween(cjs.Tween.get(this.checklevel).wait(1));

	// final
	this.replay_but = new lib.Symbol50();
	this.replay_but.parent = this;
	this.replay_but.setTransform(46.2,45.2,0.516,0.516,0,0,0,77.5,77.7);

	this.poza1 = new lib.Symbol32copy3();
	this.poza1.parent = this;
	this.poza1.setTransform(-159.5,191.3,0.752,0.752,0,0,0,-181.3,-1.2);

	this.poza2 = new lib.Symbol31copy6();
	this.poza2.parent = this;
	this.poza2.setTransform(833.1,197,0.752,0.752,0,0,0,1.6,-1.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.poza2},{t:this.poza1},{t:this.replay_but}]}).wait(1));

	// butoane
	this.moregames1 = new lib.Symbol44();
	this.moregames1.parent = this;
	this.moregames1.setTransform(400,533,0.761,0.761,0,0,0,79.5,79.5);

	this.nextlevel = new lib.Symbol9_1();
	this.nextlevel.parent = this;
	this.nextlevel.setTransform(712.3,516.7,0.544,0.544,0,0,0,-1.4,0.4);

	this.moregames = new lib.Symbol44();
	this.moregames.parent = this;
	this.moregames.setTransform(61.8,547.6,0.698,0.698,0,0,0,79.7,79.7);

	this.logo = new lib.Symbol51();
	this.logo.parent = this;
	this.logo.setTransform(-82.4,-54.5,0.551,0.551,0,0,0,123.4,123.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo},{t:this.moregames},{t:this.nextlevel},{t:this.moregames1}]}).wait(1));

	// Layer 2
	this.info = new lib.Symbol47();
	this.info.parent = this;
	this.info.setTransform(810.8,2.3,0.799,0.799,0,0,0,530.6,-219.1);

	this.timeline.addTween(cjs.Tween.get(this.info).wait(1));

	// intro
	this.intro = new lib.Symbol43();
	this.intro.parent = this;
	this.intro.setTransform(412.6,437.4,1,1,0,0,0,407,442.4);

	this.timeline.addTween(cjs.Tween.get(this.intro).wait(1));

	// raft
	this.raft = new lib.Symbol35_1();
	this.raft.parent = this;
	this.raft.setTransform(-0.9,53.1,0.931,0.931,0,0,0,331.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.raft).wait(1));

	// haine
	this.haine = new lib.Symbol13();
	this.haine.parent = this;
	this.haine.setTransform(438.6,266.8,1,1,0,0,0,305.7,229.3);

	this.timeline.addTween(cjs.Tween.get(this.haine).wait(1));

	// level2
	this.level2 = new lib.Symbol30copy3();
	this.level2.parent = this;
	this.level2.setTransform(403.9,301.3,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.level2).wait(1));

	// elsa
	this.elsa = new lib.Symbol1copy();
	this.elsa.parent = this;
	this.elsa.setTransform(54.9,-293.8,1.213,1.213,0,0,0,-136.6,-264.6);

	this.timeline.addTween(cjs.Tween.get(this.elsa).wait(1));

	// fundal
	this.fundal = new lib.Symbol56();
	this.fundal.parent = this;
	this.fundal.setTransform(404.1,303.1,1,1,0,0,0,404.1,303.1);

	this.timeline.addTween(cjs.Tween.get(this.fundal).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-360.3,-555.9,1576,1665.2);


// stage content:
(lib.game = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		this.level1.visible=false;
		this.sndBtn.cursor = "pointer";
		
		
		var animInterLevels;
		createjs.Touch.enable(stage);
		this.goAnim = function(){
			this.animinterlevel.gotoAndPlay(1);
		}
		this.goNextScene = function(){
			switch(this.animInterLevels){
				case "cover":
					
			
					exportRoot.level1.visible = true;
					exportRoot.cover.visible = false;
					exportRoot.level1.replay_but.visible = false;
					exportRoot.level1.introgame();
					exportRoot.level1.animatiebalon();
				
				break;
				
				
				
				
					case "interlevel":
					exportRoot.level1.finishlevel();
				break;
					
					
					
				case "level2":
					exportRoot.level1.visible=true;
				exportRoot.levelpick.visible = false;
					exportRoot.level1.level2();
					
				
				
				break;
			
				case "level3":
					exportRoot.level1.visible=true;
				exportRoot.levelpick.visible = false;
					exportRoot.level1.level3();
					
				
				
				break;
			
				
				case "final":
				if(this.level1.dulapmaini.currentFrame == 1){
						exportRoot.level1.finallevel();
					}else{
						exportRoot.level1.changelevel();
		exportRoot.level1.dulapmaini.gotoAndStop(exportRoot.level1.dulapmaini.currentFrame +1);
					}
				
				
				
				break;
				case "replay":
				exportRoot.level1.replaylevel();
				exportRoot.level1.resetgame();
					this.cover.visible = true;
					this.level1.visible = false;
				this.levelpick.bubble.gotoAndStop(0);
					gdApi.showBanner();
					
					
				
				
				break;
			}
		}
		
		//this.fadeInElement = function(arg){
		//	arg.alpha = 0;
		//		createjs.Tween.get(arg, { loop: false })
		//  .to({ alpha: 1 }, 500, createjs.Ease.getPowInOut(2));
		//}
		//this.fadeOutElement = function(arg){
		//	arg.alpha = 1;
		//		createjs.Tween.get(arg, { loop: false })
		//  .to({ alpha: 0 }, 500, createjs.Ease.getPowInOut(2));
		//}
		//this.nextFrame = function(arg , arg2){
		//	var nextFrameVar = arg.currentFrame + 1;
		//	if(arg2 == "play"){
		//		arg.gotoAndPlay(nextFrameVar);
		//	}else if(arg2 == "stop"){
		//		arg.gotoAndStop(nextFrameVar);
		//	}
		//}
		this.showAds = function(){
					if(typeof google === "undefined"){
						}else if(adsInGame == true){
						exportRoot.stopSnd();
							exportRoot.removeSnd();
							window[preroll.config.loaderObjectName].refetchAd();
						}
				}
		// -- << more games
		
		
		
		/*function poza1function(event) {
			exportRoot.poza1link();
		}*/
		
		createjs.Touch.enable(stage);
		
		var ua = navigator.userAgent.toLowerCase();
		var isAndroid = ua.indexOf("android") > -1; //&& ua.indexOf("mobile");
		if(isAndroid) {
			// Do something!
			// Redirect to Android-site?
			exportRoot.cover.googleplay.visible=true;
		}
			
		this.googleplayfunction = function () {
			window.open("market://search?q=pub:3GG Studio", "_blank");
		}
		
		
		this.moregamesfunction = function () {
			exportRoot.stopSnd();
			var gamename = 'wedding-planner';
			var mainwebsite = 'http://www.playdora.com/';
			var stringHost = detect_parent();
		
			if (stringHost == "rosy") {
				stringHost = window.location.hostname;
			}
			var urlsite = mainwebsite + "?utm_source=" + stringHost + "&utm_medium=html5game&utm_content=moregames&utm_campaign=" + gamename;
			realClick(urlsite);
		}
		this.logofunction = function () {
			exportRoot.stopSnd();
			var gamename = 'wedding-planner';
			var mainwebsite = 'http://www.playdora.com/';
			var stringHost = detect_parent();
		
			if (stringHost == "rosy") {
				stringHost = window.location.hostname;
			}
			var urlsite = mainwebsite + "?utm_source=" + stringHost + "&utm_medium=html5game&utm_content=logo&utm_campaign=" + gamename;
			realClick(urlsite);
		}
		
		
		this.poza1link = function () {
			exportRoot.stopSnd();
			var gamename = 'wedding-planner';
			var mainwebsite = 'http://www.playdora.com/game/4485/Rachel_And_Filip_Shopping_Day.html';
			var stringHost = detect_parent();
		
			if (stringHost == "rosy") {
				stringHost = window.location.hostname;
			}
			var urlsite = mainwebsite + "?utm_source=" + stringHost + "&utm_medium=html5game&utm_content=Rachel_And_Filip_Shopping_Day&utm_campaign=" + gamename;
			realClick(urlsite);
		}
		this.poza2link = function () {
			exportRoot.stopSnd();
			var gamename = 'wedding-planner';
			var mainwebsite = 'http://www.playdora.com/game/4384/Lovers_Shopping_Day.html';
			var stringHost = detect_parent();
		
			if (stringHost == "rosy") {
				stringHost = window.location.hostname;
			}
			var urlsite = mainwebsite + "?utm_source=" + stringHost + "&utm_medium=html5game&utm_content=Lovers_Shopping_Day&utm_campaign=" + gamename;
			realClick(urlsite);
		}
		
		
		this.youtubelink = function () {
			exportRoot.stopSnd();
			var gamename = 'wedding-planner';
			var mainwebsite = 'https://www.youtube.com/c/PrincessGamesCartoons';
			var stringHost = detect_parent();
		
			if (stringHost == "rosy") {
				stringHost = window.location.hostname;
			}
			var urlsite = mainwebsite + "?utm_source=" + stringHost + "&utm_medium=html5game&utm_content=youtube-button&utm_campaign=" + gamename;
			realClick(urlsite);
		}
		
		
		
		//exportRoot.cover.youtube.addEventListener("click", youtubefunctionhere.bind(this));
		function youtubefunctionhere(event) {
			exportRoot.youtubelink();
		}
		
		
		/*this.addthegame = function () {
			window.open("http://www.playrosy.com/ourgames.html?thegame=rapunzel-and-flynn-happy-family", "_blank");
		}*/
		
		function detect_parent() {
			var iframe = (parent !== window);
			var url = null;
			if (iframe) {
				url = document.referrer;
				ref = url.match(/:\/\/(.[^/]+)/)[1];
				return ref;
			}
			return "rosy";
		}
		exportRoot.cover.fullscreenBtn.addEventListener("mousedown", toggleFullScreen);
		function toggleFullScreen() {
		  var doc = window.document;
		  var docEl = doc.documentElement;
		
		  var requestFullScreen = docEl.requestFullscreen || docEl.mozRequestFullScreen || docEl.webkitRequestFullScreen || docEl.msRequestFullscreen;
		  var cancelFullScreen = doc.exitFullscreen || doc.mozCancelFullScreen || doc.webkitExitFullscreen || doc.msExitFullscreen;
		
		  if(!doc.fullscreenElement && !doc.mozFullScreenElement && !doc.webkitFullscreenElement && !doc.msFullscreenElement) {
		    requestFullScreen.call(docEl);
		  }
		  else {
		    cancelFullScreen.call(doc);
		  }
		}
		var sparklesSound;
		
		var clickSound;
		
		var soundOn = 1;
		
		var isvisible = true;
		
		
		
		
		
		bgSnd = createjs.Sound.play("bgmusic", createjs.Sound.INTERRUPT_NONE);
		
		bgSnd.volume = 0.2;
		
		bgSnd.on("complete", handleComplete);
		
		
		
		exportRoot.sndBtn.addEventListener("mousedown", sndBtnF);
		
		function handleComplete() {
		
			if (soundOn == 1) {
		
				if (bgSnd != null) {
		
					bgSnd.play();
		
				}
		
			}
		
		}
		
		exportRoot.startSnd = function () {
		
			soundOn = 1;
		
			exportRoot.sndBtn.gotoAndStop(0);
		
			playBg();
		
		}
		exportRoot.removeSnd = function () {
		
			bgSnd = null;
		
		}
		
		
		function playBg() {
		
			if (bgSnd == null) {
				bgSnd = createjs.Sound.play("bgmusic", createjs.Sound.INTERRUPT_NONE);
				bgSnd.volume = 0.2;
				bgSnd.on("complete", handleComplete);
		
			} else {
		
				if (soundOn == 1) {
		
					bgSnd.play();
		
				} else {
		
					bgSnd.stop();
		
				}
			}
		
		}
		
		
		
		exportRoot.stopSnd = function () {
		
			if (bgSnd != null) {
				soundOn = 0;
				bgSnd.stop();
				exportRoot.sndBtn.gotoAndStop(1);
		
			}
		
		}
		
		function sndBtnF() {
		
			if (soundOn == 1) {
		
				soundOn = 0;
		
				exportRoot.sndBtn.gotoAndStop(1);
		
				exportRoot.stopSnd();
		
			} else {
				bgSnd = null;
				soundOn = 1;
		
				exportRoot.sndBtn.gotoAndStop(0);
				playBg();
			}
		
		}
		
		exportRoot.sparklesSound = function () {
		
			if (soundOn == 1) {
		
				sparklesSound = createjs.Sound.play("sparkles", createjs.Sound.INTERRUPT_NONE)
		
				sparklesSound.volume = 0.8;
		
			}
		
		}
		
		exportRoot.pigeonSound = function () {
		
			if (soundOn == 1) {
		
				sparklesSound = createjs.Sound.play("pigeonsound", createjs.Sound.INTERRUPT_NONE)
		
				sparklesSound.volume = 0.8;
		
			}
		
		} 
		
		
		exportRoot.annaSound = function () {
			
			if (soundOn == 1 ) {
				annaSound = createjs.Sound.play("annaSound", createjs.Sound.INTERRUPT_NONE)
				annaSound.volume = 0.3;
			}
		}
		
		function rand(min, max, interval) {
			if (typeof (interval) === 'undefined') interval = 1;
			var r = Math.floor(Math.random() * (max - min + interval) / interval);
			return r * interval + min;
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// animatie
	this.animinterlevel = new lib.Symbol49();
	this.animinterlevel.parent = this;
	this.animinterlevel.setTransform(400,-149,1,1,0,0,0,400,150);

	this.timeline.addTween(cjs.Tween.get(this.animinterlevel).wait(1));

	// butoane
	this.sndBtn = new lib.Symbol5_1();
	this.sndBtn.parent = this;
	this.sndBtn.setTransform(784.5,47.5,0.6,0.6,0,0,0,77.5,77.5);

	this.timeline.addTween(cjs.Tween.get(this.sndBtn).wait(1));

	// level1
	this.instance = new lib.chenar111();
	this.instance.parent = this;
	this.instance.setTransform(1011.6,-135.7,0.663,0.663,8);

	this.level1 = new lib.Symbol2();
	this.level1.parent = this;
	this.level1.setTransform(401.1,302.1,1,1,0,0,0,404.1,303.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.level1},{t:this.instance}]}).wait(1));

	// cover
	this.cover = new lib.Symbol1();
	this.cover.parent = this;
	this.cover.setTransform(433.9,512.9,1,1,0,0,0,683.9,512.9);

	this.timeline.addTween(cjs.Tween.get(this.cover).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(36.7,-257,1576,1665.2);

})(lib = lib||{}, images = images||{}, createjs = createjs||{}, ss = ss||{});
var lib, images, createjs, ss;