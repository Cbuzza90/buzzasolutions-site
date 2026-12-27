export const enginesTest4Path = "/study/engines/module-4";
export const engines4ReviewTitle = "Review Questions - Easy";
export const engines4MediumTitle = "Notes & Review - Medium";
export const engines4HardTitle = "Typed Recall - Hard";

// R = Test 4 Review; B = Bearings B10.01; S = Bearings B10.02-.03.
// Prompt | answer | three distractors | source | rationale | accepted synonyms.
const groups = [
["bearings","Bearing fundamentals, types and loads",`
What component supports and reduces friction between moving parts?|Bearing|Seal|Gasket|Spacer|R2; B3|A bearing supports moving parts and reduces resistance, including at journals and accessory shafts.|bearings
What friction results from surfaces sliding across one another?|Sliding friction|Rolling friction|Air resistance|Magnetic friction|R7; B9|Sliding surfaces resist relative movement; rolling contact reduces this resistance.|sliding
What type of contact reduces friction in a rolling-element bearing?|Rolling contact|Sliding contact|Dry rubbing|Magnetic contact|R7; B9|Balls and rollers replace sliding contact with rolling contact.|rolling
What load acts parallel to the bearing axis?|Axial load|Radial load|Bending load|Torsional load|R8; B10|Axial or thrust load acts along the shaft axis, rather than across it.|axial;thrust;thrust load
What load acts perpendicular to the bearing axis?|Radial load|Axial load|Thrust load|Torsional load|R8; B10|Radial loads act across the shaft axis; thrust loads act parallel to it.|radial
What bearing carries both radial and axial loads?|Combination bearing|Radial-only bearing|Plain bushing|Thrust-only bearing|R8; B10|Combination bearings support loading both across and along the shaft.|combination
Which bearing category uses sliding contact rather than rolling elements?|Plain bearing|Ball bearing|Tapered roller bearing|Needle bearing|R7; B9|Plain bearings support motion on sliding surfaces instead of using rolling elements.|plain
What is the small plain bearing commonly used in accessory drives called?|Bushing|Separator|Race|Retaining lip|R3; B4|A bushing supports a shaft in a housing and is a small plain bearing.|bushings
What load do plain journal bearings primarily support in the course?|Radial|Axial only|Thrust only|Combined axial and radial|R3; B26|The course's plain journal bearing examples primarily carry radial loads.|radial load
Which bearing material is an alloy containing copper, tin and antimony?|Babbitt|Micarta|Teflon|Steel|R3; B4|Babbitt is a relatively soft nonferrous bearing alloy; copper, tin and antimony are identified in the review.|babbit
Which is a typical nonferrous plain-bearing material?|Bronze|Kevlar|Micarta|Glass|R3; B4|Bronze is among the nonferrous bearing materials along with silver, babbitt, tin and lead.|silver;babbitt;babbit;tin;lead
What bearing is common on lower-powered aircraft engine crankshafts?|Plain bearing|Air bearing|Needle bearing|Spherical bearing|R3; B4|Plain journal bearings are commonly used in the lower-powered crankshaft applications cited.|plain
Which type is commonly a crankshaft main bearing in high-power radial engines?|Roller bearing|Air bearing|Elastomeric bearing|Magnetic bearing|R5; B6|Rolling elements support high radial loading with reduced sliding friction.|roller
What bearing serves as a thrust bearing in large radial engines?|Ball bearing|Plain bushing|Straight roller bearing|Needle bearing|R4; B7|Deep-groove ball bearings can carry combined loads in the course example.|ball;deep groove ball bearing
Which rotating accessory commonly uses ball bearings?|Magneto|Cylinder gasket|Fuel tank|Exhaust flange|R4; B5|Magnetos, alternators, turbochargers and vacuum pumps are examples of rotating accessories.|magnetos;alternator;alternators;turbocharger;turbochargers;vacuum pump;vacuum pumps
What two directions of load can ball bearings support in the course?|Axial and radial|Radial only|Axial only|Torsion only|R10; B7,B12|Deep-groove raceways can retain balls under combined axial and radial loading.|radial and axial;radial and thrust;thrust and radial;both;combination
What is another name for roller bearings in the review?|Antifriction bearings|Plain bearings|Fluid-film bearings|Elastomeric bearings|R5; B6|Antifriction refers to reduced resistance achieved through rolling contact.|antifriction;antifriction bearing
What load does a straight roller bearing carry in the course?|Radial only|Thrust only|Both radial and axial|Axial only|R5,R11; B13|Straight rollers are for radial loading in the course examples, unlike tapered rollers.|radial;radial load
Which bearing uses cone-shaped races to carry radial and axial loads?|Tapered roller bearing|Straight roller bearing|Needle bearing|Plain bushing|R6,R13; B8,B18|Tapered race geometry permits both radial and axial load components.|tapered;tapered roller
What loads act on a tapered wheel-axle bearing?|Radial and axial|Radial only|Axial only|Torsion only|R9; B11|The review's wheel-axle example is combination loading.|both;combination;radial and thrust;axial and radial
Which bearing is identified as the second most widely used in the review?|Straight roller bearing|Air bearing|Spherical bearing|Elastomeric bearing|R11; B13|The review describes straight rollers as second most widely used and identifies their radial-load role.|straight roller
What term is used for the rolling elements of straight roller bearings?|Barrels|Balls|Bushings|Shims|R11; B13|The review uses barrels to distinguish the rolling elements from the balls of ball bearings.|barrel;rollers
Which ball-bearing component contains the opening for the rotating shaft?|Inner race|Outer race|Separator|Dust cap|R12; B15|The inner race surrounds the shaft and provides the inner groove for the balls.|inner ring
Which component provides the outer grooved surface for the balls?|Outer race|Inner race|Cage|Bore|R12; B15|The outer race provides the outer bearing surface and groove.|outer ring
What holds the balls spaced apart in a ball bearing?|Separator|Inner race|Bore|Shim|R12; B15|A separator or cage retains and spaces balls during rotation.|cage;retainer
What reinforced hard plastic may be used as the separator?|Micarta|Babbitt|Leather|Cork|R12; B15|The course identifies wire or micarta, a reinforced plastic, as separator materials.
What is the opening in a bearing that receives the shaft?|Bore|Outside diameter|Face|Separator|B14|The bore is the inner opening sized to fit the shaft.
What must match the approved replacement bearing despite similar appearances?|Part number|Paint colour|Diameter alone|Ball count alone|R10; B12|Similar-looking bearings may have different properties, so use the specified part number.|part numbers
Which bearing supports load through a thin film of pressurized air?|Air bearing|Ball bearing|Plain bushing|Needle bearing|R14,R15; B19|Air bearings transmit force through a gas film instead of solid rolling contact.|air;fluid film bearing
What is another name for an air bearing?|Fluid-film bearing|Rolling-element bearing|Plain bearing|Tapered bearing|R14; B19|A pressurized fluid film separates the solid parts during normal operation.|fluid film
What contact is absent in normally operating fluid-film bearings?|Solid-to-solid contact|Air pressure|Fluid film|Force transfer|R14,R15; B19|The film separates the components while still transmitting load.|solid contact;solid to solid
What bearing is specified for light radial loads in the course?|Needle bearing|Thrust ball bearing|Magnetic bearing|Elastomeric bearing|R16; B21|Needle rollers are used in the light radial-load applications described.|needle;needle roller bearing
What bearing allows movement in multiple directions?|Spherical bearing|Straight roller bearing|Plain journal bearing|Needle bearing|R17; B23,B25|Spherical bearings accommodate angular movement in several directions.|spherical
What assembly incorporates spherical bearings in flight and engine control linkages?|Rod end|Piston ring|Crankshaft journal|Dust cap|R17; B23,B24|Rod ends accommodate movement in control linkages.|rod ends
Which bearing uses rubber layers and handles oscillating loads?|Elastomeric bearing|Air bearing|Straight roller bearing|Needle bearing|B27,B28|A rubber-based structure, often with shims, accommodates oscillating movement.|elastomeric
What material acts as the lubricating surface in an elastomeric bearing?|Rubber|Babbitt|Copper|Micarta|B27,B28|Rubber compounds accommodate motion without conventional oil or grease.
What may the rubber layers of elastomeric bearings be sandwiched between?|Shims|Balls|Piston rings|Ferrofluid|B28|Shims help form the structure and control stiffness.|shim
Which rubber-based bearing needs no external oil or grease?|Elastomeric bearing|Straight roller bearing|Plain journal bearing|Needle bearing|R18; B31|Elastomeric bearings need no conventional external lubrication and reduce maintenance.|elastomeric
What effects do elastomeric bearings help reduce?|Vibration and shock|Electrical resistance|Fuel viscosity|Shaft diameter|R18; B31|The elastomeric structure reduces vibration and shock transmission.|shock and vibration;vibration;shock
What is a disadvantage of elastomeric bearings?|Higher cost|Frequent grease|Always seizes|Cannot reduce shock|R18; B31|The course identifies higher cost and potentially larger size, offset by service life.|cost;high cost;larger size;size
What bearing type can be inspected without disassembly in the review?|Elastomeric bearing|Straight roller bearing|Ball bearing|Plain journal bearing|R18; B31|The one-unit elastomeric construction eliminates disassembly during inspection in course examples.|elastomeric
Which bearing is formed as one unit with controlled stiffness?|Elastomeric bearing|Needle bearing|Tapered roller bearing|Air bearing|R18; B31|Elastomeric bearings offer controlled stiffness and fewer separate parts in the course examples.|elastomeric
What service-life improvement is quoted for elastomeric bearings in the review?|Five times normal bearing life|Half normal life|No improvement|Two days only|R18; B31|The course quotes extended service life of five times normal bearing life; actual lifespan is component-dependent.|five times;5 times;5x;five;5
Which bearing material is permanently lubricated and has very low friction?|Teflon|Babbitt|Steel|Cork|R19,R20; B32,B33|Teflon is a low-friction fluoropolymer used for low-maintenance bearings.|PTFE
What temperature capability does the review quote for Teflon?|500 F|150 F|250 F|900 F|R19; B32|The review quotes up to 500 F (260 C); actual component limits are manufacturer-specific.|500;500 degrees Fahrenheit;260 C;260
What time-dependent deformation is a disadvantage of Teflon bearing material?|Creep|High friction|Rapid corrosion|Continuous grease requirement|B33|Creep is deformation over time under load; Teflon also has high thermal expansion and low mechanical strength.
What property lets Teflon bearings capture small particles in the surface?|Embeds debris|Magnetizes debris|Repels contaminants|Abrasive cutting|R20; B33|Debris embedment is an advantage together with low friction, low weight and shock resistance.|debris embedment;embedding debris
`],
["seals","Seals, gaskets and materials",`
What seal is normally used between stationary mating surfaces?|Gasket|Lip packing|Carbon face seal|Labyrinth seal|R22,R31; S3,S4,S21|Gaskets are shaped and compressed between stationary surfaces to prevent leakage.|gaskets
What type of seal is used when relative movement exists?|Packing|Gasket|Shim|Washer|R22; S3,S4|Packings accommodate moving surfaces, whereas gaskets normally serve static joints.|packings
What is the most common two-way seal?|O-ring|Chevron seal|D-ring packing|Labyrinth seal|R26; S12|O-rings may be used as either static gaskets or dynamic seals.|o ring
What must match the manufacturer's specification when replacing an O-ring?|Part number|Colour alone|Diameter alone|Wrapping colour|R26; S12|O-rings may have different material properties even at identical dimensions.|part numbers
What type of seal is also called a Garlock seal?|Lip seal|Chevron seal|O-ring|Felt seal|R25; S11|The Garlock seal described is a radial lip seal contacting the rotating shaft.|radial lip seal
What part of a radial lip seal contacts the rotating element?|Elastomer|Permanent magnet|Pole piece|Abradable shroud|R25; S11|The elastomeric lip contacts the moving part and wears over time.|lip;seal lip
Which seal has rotating fins close to a stationary abradable shroud?|Labyrinth seal|O-ring|Felt seal|Carbon seal|S9|Successive small clearances restrict airflow and progressively reduce pressure.|labyrinth
What prevents oil escaping past the labyrinth seal in the lecture example?|Positive air pressure|Leather back-up ring|Spring-loaded carbon face|Magnetic fluid|S9|Positive air pressure at the restricted fin clearances helps retain oil.|air pressure;positive pressure
What holds a carbon seal ring against the rotating shaft?|Spring|Ferrofluid|Dust shield|Cork gasket|S13|Spring loading maintains the carbon ring's sealing contact.|spring loading;springs
Which seal has a brittle face that must not be lubricated or contaminated?|Carbon seal|Felt seal|Lip seal|O-ring|R27; S14|The carbon face is brittle and sensitive to contamination; handle it with care.|carbon;carbon face seal
What fluid is used in a magnetic seal?|Ferrofluid|Mineral oil|Hydraulic fluid|Water-glycol|R28,R29; S16,S17|Ferrofluid responds to the magnetic field and forms a liquid O-ring.|ferro fluid
What provides the magnetic field in a magnetic seal?|Permanent magnet|Compression spring|Friction shoe|Elastomeric lip|R29; S17|Flux from the magnet concentrates through stationary pole pieces and a permeable shaft.|magnet
What property must the rotating shaft have in a magnetic seal?|Magnetic permeability|Electrical insulation only|High porosity|Rubber flexibility|R29; S17|A magnetically permeable shaft completes the magnetic circuit with the pole pieces.|magnetically permeable;permeability
How many pole pieces are listed in the basic magnetic seal?|Two|One|Three|Four|R29; S17|Two stationary pole pieces concentrate flux across the radial gap.|2
What kind of seal is formed by ferrofluid in the radial gap?|Hermetic seal|Vented seal|Felt seal|Open labyrinth|R29; S17|Magnetic fluid forms a liquid O-ring that closes the gap.|hermetic;liquid o ring
What one-way packing is also called a V-ring?|Chevron seal|O-ring|Carbon seal|Magnetic seal|R30; S19|Chevron or V-ring packing prevents flow in only one direction.|chevron;v ring;v ring packing
What one-way packing is used in brake assemblies and master cylinders?|U-ring packing|O-ring only|Labyrinth seal|Carbon face seal|R30; S19|The lecture identifies U-ring packings in brake systems.|u ring;u ring seal
Which packing is listed alongside V- and U-rings as one-way?|D-ring packing|O-ring|Back-up ring|Felt ring|R30; S19|D-ring packings are grouped with V- and U-rings as directional seals.|d ring;d ring seal
Which way must the open end of a Chevron V-ring face?|Pressure|Away from pressure|Shaft rotation|Gravity|S20|Pressure acts into the open V and expands its lips against the mating surfaces.|toward pressure;pressure side
What prevents an O-ring extruding into a clearance under pressure?|Back-up ring|Dust cap|Separator|Spherical bearing|S23|A back-up ring supports the O-ring against extrusion into the clearance.|backup ring;back up ring
What two materials are commonly used for back-up rings?|Teflon and leather|Copper and cork|Carbon and rubber|Steel and micarta|R24; S7,S23|Teflon tolerates chemicals and temperature extremes; leather is softened in compatible fluid.|leather and teflon;ptfe and leather;leather and ptfe
What should a leather back-up ring be soaked in before installation?|Compatible operating fluid|Water|Any degreaser|Dry solvent|R24; S7|Soaking the leather in the fluid it will be used with softens the ring.|operating fluid;compatible fluid;system fluid
What must the scarf cuts of a Teflon back-up ring be?|Parallel|Perpendicular|Rounded|Jagged|R24; S7|The review calls for parallel cuts, clean sharp edges and smooth surfaces.
What feature prevents O-ring damage at the entrance of a cylinder?|Chamfer|Sharp edge|Smaller groove|Roughened bore|S8|A chamfer provides gradual entry, helping prevent cuts or pinching.|chamfered edge
Which seal retains grease or oil and helps exclude dirt and dust?|Felt seal|Chevron seal|Magnetic seal|Copper gasket|R32; S24|Felt absorbs and retains lubricant as it filters dirt and dust from the bearing area.|felt
What viscosity of lubricant is commonly used to pre-saturate felt seals compared with bearing lubricant?|Higher|Lower|Identical only|Zero|R32; S24|The review calls for higher-viscosity lubricant to protect the bearing.|higher viscosity
Which gasket material is used for spark plug washers?|Copper|Cork|Felt|Micarta|S22|Solid copper washers provide static sealing for spark plugs and some hydraulic fittings.|solid copper
Which gasket material is used for rough or uneven stationary surfaces?|Cork|Ferrofluid|Carbon|Wire|S22|Cork conforms to irregular surfaces such as some crankcase-to-accessory joints.|cork gasket
Which gasket material is flexible and compressible but may deteriorate in incompatible fluids?|Rubber sheeting|Solid copper|Steel|Micarta|S22|Rubber sheeting compresses to seal but may deteriorate in gasoline, oil or certain hydraulic fluids.|rubber
How are unused O-rings packaged?|Hermetically sealed individually|Loose in a toolbox|Soaked together in water|Unwrapped on a bench|R33; S28|Individual sealed packaging protects seals and preserves traceability.|sealed individually;hermetically sealed;sealed packages
What package information identifies the year and quarter the O-ring was cured?|Cure date|Expiry colour|Bearing race code|Torque value|R33; S28|Packaging includes part number, composition, manufacturer and cure date.
What package entry identifies the material from which the O-ring is made?|Composition|Cure date|Quantity|Torque value|R33; S28|Composition identifies the seal material and its compatibility requirements.|material;material composition
What package entry identifies the company that produced the O-ring?|Manufacturer|Cure date|Pressure setting|Colour code|R33; S28|Manufacturer identification supports part traceability.|maker
What does the colour marking on many O-rings indicate?|Fluid compatibility|Exact pressure|Shaft speed|Cure quarter only|R33; S28|Colour may indicate compatible fluid, but the specified part number governs replacement.|fluid;compatible fluid
What defects are checked before O-ring installation?|Cuts and abrasions|Magnetism only|Race spalling|Roller elongation|R33; S28|Cuts, abrasion and imperfections compromise sealing surfaces.|cuts;abrasions;damage;surface imperfections
What should be applied to an O-ring prior to installation, as specified?|Compatible lubricant|Carbon powder|Abrasive compound|Shop air|R33; S6,S28|Approved compatible lubrication reduces tearing and pinching and assists seating.|lubricant;lubrication;approved lubricant
What hardness should an O-ring removal tool have relative to parent material?|Softer|Harder|Sharp and serrated|Same hardness with sharp edges|S27|Smooth-edged tools softer than the parent material help avoid scratching grooves and housings.
`],
["maintenance","Bearing removal, cleaning, installation and inspection",`
What is essential for the work area, hands and tools during bearing removal?|Cleanliness|High temperature|Maximum force|Magnetization|R35; S30|Clean conditions prevent dirt entering delicate bearings and damaging mating surfaces.|clean;clean working conditions
Which tool can press a bearing off a shaft without hammer impact?|Arbor press|Ball-peen hammer|Torque wrench|Wire brush|R36,R37; S31,S32|An arbor press applies controlled force with correct support; pullers may also be required.|press
What tool grips and extracts a bearing during removal?|Bearing puller|Feeler gauge|Grease gun|Magnetic detector|R36; S31|Bearing pullers and splitters extract components without striking directly.|puller
What must never be done directly to bearing races when driving off a bearing?|Hammering|Controlled pressing|Using approved pullers|Cleaning the area|R36; S31,S38|Direct hammer impact can chip races and damage rollers or balls.|hammer;striking;pounding
Which race should pressing force be applied to when removing or installing a tight-fit bearing?|Race with the tight fit|Always inner race|Always outer race|Always separator|S38|Press on the race with the interference fit rather than transmitting force through rolling elements.|tight fit race;interference fit race
What should be recorded before removing a threaded rod end to preserve original geometry?|Rod length|Shaft speed|Bearing temperature|Seal diameter|R38; S33|Record rod length or exposed thread count to restore the original adjustment as specified.|length;exposed thread count;thread count;exposed threads
What movement is checked when inspecting spherical rod-end bearings?|Radial movement|Electrical continuity|Shaft rotation only|Magnetic flux|R38; S33|Checking radial movement helps detect play in the spherical bearing; use approved limits.|radial;radial play
What nut secures the adjustment of a threaded rod end?|Jam nut|Castle nut only|Wing nut|Cap nut|S34,S49|The jam nut locks the adjusted rod end; hold the rod while loosening or securing it.|locknut;jamnut
What thread directions are possible on aircraft rod ends?|Right- and left-hand|Right-hand only|Left-hand only|No threads|B24; S34|Rod-end threads can be right- or left-handed depending on design and location.|right and left;left and right;both
What damage to the rivet holes causes a riveted rod end to be rejected?|Elongation|Lubrication|Correct alignment|Cleanliness|R39; S35|Elongation indicates that holes are no longer the required shape.|elongated holes;hole elongation;elongated
What process secures certain spherical bearings in sleeves by swaging?|Roller staking|Degaussing|Spalling|Brinelling|R40; S48|A roller stake compresses and swages the sleeve around the bearing; both sides are processed in the course example.|staking;swaging
What material is compressed during roller staking?|Sleeve|Sealing face|Ball retainer|Shaft thread|R40; S48|The sleeve is swaged to retain the bearing; base and shims center it.
Where is pressing force applied for the spherical-bearing removal illustrated in the review?|Outer race face|Inner race face|Bearing balls|Separator cage|R41; S37,S47|This example applies force to the outer race face using an anvil; follow applicable tooling instructions.|outer race;outer ring
What might be required to remove staking before pressing out a staked bearing?|Special cutting tool|Magnetic detector|Grease gun|Plumb bob|R41; S37|A cutting tool may be required to remove staked material before pressing.|cutting tool;stake removal tool
What kind of solvent is specified for cleaning a removed bearing?|Neutral solvent|Acid|Caustic solution|Water only|R42; S39|The lecture describes neutral solvent to soften and remove grease; follow approved maintenance data.|neutral
What type of brush may assist bearing cleaning?|Soft brush|Wire brush|Steel file|Abrasive wheel|R42; S39|A soft brush removes contamination without damaging delicate surfaces.|soft bristle brush
What must be avoided when drying bearings with shop air?|Spinning the bearing|Holding it still|Using a clean area|Inspecting it|R42; S39|Compressed air can spin an unlubricated bearing dangerously fast, risking damage and injury.|spinning;rotation;spinning with compressed air
Why should shop air be avoided for turbine-engine bearings in the course example?|Moisture can cause corrosion|It always magnetizes bearings|It dissolves steel|It increases oil viscosity|R42; S39|Shop air may contain moisture; the lecture advises air-drying on lint-free cloth.|moisture;corrosion;moisture corrosion
What cloth is used when air-drying turbine bearings in the review?|Lint-free cloth|Abrasive cloth|Wet cotton towel|Steel wool|R42; S39|Lint-free cloth minimizes fibers and contamination.|lint free
What should be applied to a cleaned reusable bearing before oil-proof wrapping?|Oil|Water|Abrasive paste|Ferrofluid|R42; S39|Oil and oil-proof wrapping protect reusable bearings from contamination and corrosion.|lubricating oil
What remains on a new bearing until just before installation?|Protective grease|Water|Corrosion|Abrasive grit|S46|The lecture advises retaining protective grease and wrapping until needed.|grease
What defect occurs when chips of hardened bearing surface break away?|Spalling|Brinelling|Galling|Scoring|R43,R45; S43|Spalling removes pieces of hardened surface and is a cause for rejection in the review.
What defect produces small raceway indentations from high static loads or improper removal forces?|Brinelling|Spalling|Corrosion|Scoring|R44; S44|Brinelling is indentation, not chips breaking away as with spalling.|brinneling
What can cause raceway indentations described as brinelling in the review?|Vibration or overload|Correct lubrication|Protective wrapping|Low friction alone|R44; S44|The review links indentations with overload, installation force and vibration; vibration-related wear may also be called false brinelling.|vibration;overload;high static loads;harmonics;installation force
What visual damage can indicate bearing overheating?|Discoloration|Magnetization only|Correct lubrication|Parallel scarf cuts|S42|Colour change may result from overheating; evaluate against manufacturer criteria.|discolouration;heat discoloration
What is checked by slowly rotating the outer race while holding the inner race?|Roughness|Cure date|Thread handedness|Seal viscosity|S40|Slow manual rotation lets the inspector feel roughness.|rough rotation
What first action does the lecture suggest if roughness is felt during inspection?|Re-clean bearing|Hammer bearing|Spin with compressed air|Immediately reinstall|S40|Re-cleaning helps determine if contamination causes the roughness before rejection.|reclean;clean again;recleaning
What term describes small surface cavities in a bearing surface?|Pitting|Spalling|Brinelling|Creep|S40|Pitting is localized small cavities, distinct from raceway indentations or larger chips.
What defect is associated with rust or chemical attack on a bearing?|Corrosion|Brinelling|Creep|Swaging|S40|Corrosion attacks the bearing surface and is an inspection concern.
What term describes excessive looseness in a bearing?|Play|Torque|Preload|Cure date|S40|Play indicates looseness beyond designed clearance; use the specified limits.|excessive play;looseness
What bearing is inspected for galling, burning, scoring, spalling, misalignment and out-of-round wear?|Plain journal bearing|Air bearing|Elastomeric bearing|Magnetic seal|R45|Inspection of plain inserts can reveal wear on mating surfaces and mounting bosses.|plain bearing;journal bearing;plain
What is usually done with worn bearing inserts such as bushings at overhaul?|Replaced|Hammered flat|Polished regardless of wear|Magnetized|R45|Inserts are usually replaced, but their condition can reveal mating-surface wear.|replace;replacement
What light damage to aluminum bearing surfaces may be acceptable within approved overhaul limits?|Light scoring|Spalling|Cracks|Severe galling|R45|The review accepts scratches and light scoring only within manufacturer's overhaul limits.|scratching;light scratches;scoring
What event may magnetize turbine-engine bearings?|Lightning strike|Normal grease storage|Neutral solvent cleaning|Oil-proof wrapping|R46; S45|The review also lists high-speed rotation and arc welding with improper grounding.|lightning;lightning strikes;high speed rotation;arc welding;improper grounding;improperly grounded welding
What instrument checks whether a turbine bearing is magnetized?|Magnetic field detector|Dial caliper|Micrometer|Spirit level|R46; S45|A magnetic field detector checks whether residual magnetism is present.|magnetism detector;magnetic detector
What process removes residual magnetism from a bearing?|Degaussing|Roller staking|Brinelling|Spalling|R46; S45|Degaussing or demagnetizing disrupts magnetic domains to remove residual magnetism.|demagnetizing;demagnetization;demagnetise;demagnetize;degauss
What type of current powers the coil used to demagnetize a bearing?|Alternating current|Direct current|Static charge|No current|R46; S45|AC produces alternating magnetic fields that disrupt residual magnetic domains.|AC;alternating
What packaging is specified after turbine-bearing demagnetization?|Vapour-proof packaging|Open cardboard tray|Wet cloth|Uncovered bench|R46; S45|Vapour-proof packaging protects the part against environmental contamination until reassembly.|vapor proof packaging;vapour proof;vapor proof
`],
];

const rows = groups.flatMap(([section,,text]) => text.trim().split("\n").map(line => {
  const [prompt,answer,b,c,d,source,why,synonyms=""] = line.split("|");
  return {section,prompt,answer,options:[answer,b,c,d],source,why,synonyms:synonyms.split(";").map(s=>s.trim()).filter(Boolean)};
}));
const explanation = row => `${row.why} (Course slides: ${row.source}.)`;
const choice = (row,i,prefix) => ({
  id:`engines4-${prefix}-${i+1}`,prompt:row.prompt,options:row.options,correctIndex:0,
  explanation:explanation(row),learningNotes:[["Course source",row.source]],
});
export const engines4Review = rows.filter(row=>row.source.startsWith("R")).map((row,i)=>choice(row,i,"review"));
export const engines4Medium = rows.map((row,i)=>choice(row,i,"medium"));
export const engines4Hard = rows.map((row,i)=>({
  id:`engines4-hard-${i+1}`,prompt:row.prompt,answer:row.answer,acceptedAnswers:[row.answer,...row.synonyms],
  explanation:explanation(row),learningNotes:[["Course source",row.source]],
}));

export const engines4Notes = [
 {id:"engine4-overview",title:"Bearing types and loads at a glance",items:[
 ["Bearing purpose","Support moving parts and reduce friction. Rolling action reduces sliding friction. Common reciprocating-engine types: plain, roller and ball. R2-8; B3-10."],
 ["Load directions","Radial = perpendicular to shaft. Axial/thrust = parallel. Combination = both. R8; B10."],
 ["Plain journal and bushing","Radial-only course examples: crankshaft main journals, camshaft, cam ring, connecting rod and accessory shafts. Nonferrous: silver, bronze, babbitt, tin and lead. Babbitt contains copper, tin and antimony. Smaller plain bearings are bushings. R3; B4,26."],
 ["Ball and roller","Ball bearings carry radial and thrust loads in the review: large radial-engine thrust bearing, magnetos, alternators, turbochargers and vacuum pumps. Inner/outer races, balls and cage. Straight rollers carry radial only; tapered rollers have cone-shaped races and carry radial and thrust loads. R4-13; B5-18."],
 ["Air, needle and spherical","Air bearing = pressurized air film, no solid-to-solid contact in normal operation. Needle = light radial loads. Spherical = multidirectional movement, control linkage and rod ends, may have lubrication provisions/dry film and dust seals. R14-17; B19-25."],
 ["Elastomeric","Rubber between shims; oscillating loads. No external oil/grease, disassembly for inspection, seizure, pitting/brinelling/galling in course examples; reduced shock/vibration, fewer parts, controlled stiffness, extended life (course quotes 5x), low profile. Disadvantages higher cost and potentially larger size. R18; B27-31."],
 ["Teflon (PTFE)","Low friction, permanently lubricated, low maintenance, light/low profile, embeds debris, resists shock, corrosion and chemicals. Course quotes 500 F/260 C. Disadvantages: high thermal expansion, cost, low mechanical strength, creep. R19-20; B32-33."],
 ]},
 {id:"engine4-seals",title:"Seal types at a glance",items:[
 ["Gasket vs packing","Gasket = stationary surfaces; packing = relative movement. Copper washers, cork for uneven surfaces, compressible rubber sheeting (verify fluid compatibility). R22,31; S3-4,21-22."],
 ["O-ring and back-up ring","O-ring: most common two-way seal, static or dynamic. Back-up ring prevents extrusion into mating-surface clearance; Teflon or leather. Teflon cuts parallel, clean sharp edges; leather soaked in operating fluid. Chamfer prevents entry damage. R24,26,33; S7-8,12,23,28."],
 ["Labyrinth, lip and carbon","Labyrinth: rotating fins near sacrificial shroud, pressure drops across fins; positive air pressure retains oil. Garlock lip = elastomer contacts rotating part and wears. Carbon = spring-loaded ring, brittle face, do not lubricate or contaminate. R25,27; S9-14."],
 ["Magnetic and one-way seals","Magnetic: ferrofluid, permanent magnet, two pole pieces, permeable shaft. Flux forms liquid O-ring/hermetic seal. Chevron/V, U and D packings one-way; V open end faces pressure. U-rings used in brake assemblies and master cylinders. R28-30; S16-20."],
 ["Felt and dust caps","Felt retains oil/grease and excludes dirt; often pre-saturated with higher-viscosity lubricant. Dust cap/shield protects bearing area. R32; S24-25."],
 ["O-ring storage/installation","Individual hermetic package: part number, composition, manufacturer, cure date year/quarter. Colour may identify compatible fluid; always specified part number. Inspect cuts, abrasion and imperfections; compatible lubricant and smooth softer tools. R33; S27-28."],
 ]},
 {id:"engine4-procedures",title:"Maintenance and inspection at a glance",items:[
 ["Removal","Clean hands, work area and tools. Approved puller/splitter or arbor press; never hammer directly. Press only the tight-fitting race. Specific spherical example: outer race face. R35-37,41; S30-38."],
 ["Rod ends","Inspect radial play. Record length or exposed thread count. Hold rod, loosen jam nut according to handedness. Elongated rivet holes = reject. Adjust length, align, ensure in safety, secure jam nut per data. R38-39; S33-35,49."],
 ["Roller staking","Base and shims center new sleeve and bearing; rotating roller stake swages sleeve on both sides in course example. Staked bearings may require special cutting tool. R40-41; S37,47-48."],
 ["Cleaning/storage","Approved neutral solvent, soak grease, soft brush; never spin with compressed air. Turbine bearings: avoid moist shop air; air-dry on lint-free cloth. Oil reusable bearings, oil-proof wrapping; retain new bearing protective grease and wrapping until needed. R42; S39,46."],
 ["Inspection","Hold inner race, slowly turn outer race, feel roughness; reclean if necessary. Magnifier/flashlight; check pitting, denting, scratches, corrosion, spalling, cage elongation, charring/cracks, brinelling, discoloration and play. S40,42,46."],
 ["Spalling versus brinelling","Spalling = hardened surface chips breaking off, reject. Brinelling = raceway indentations from high static loads/removal forces; review also discusses vibration/harmonics. R43-44; S43-44."],
 ["Plain journal","Galling, burning, scoring, spalling, misalignment and out-of-round. Inserts usually replaced; inspection reveals mating surface wear. Light scratch/scoring only within approved overhaul limits. R45."],
 ["Magnetism","Turbine bearings may magnetize from high speed, lightning or arc welding with improper grounding. Detect with magnetic field detector; demagnetize/degauss using AC electromagnetic coil; store vapour-proof until assembly. R46; S45."],
 ["Source checks","R = AMEM 10057 Test 4 Review; B = 11 Bearings B10.01; S = 12 Bearings B10.02-.03. Review has missing word before '-element' (rolling-element); straight/needle loading is course-specific. Vibration-related damage may be termed false brinelling. Material temperatures are course examples, not universal aircraft limits. Follow manufacturer-approved maintenance instructions."],
 ]},
 ...groups.map(([id,title])=>({id:`engine4-detail-${id}`,title:`${title} - key distinctions`,items:rows.filter(r=>r.section===id).map(r=>[r.answer,explanation(r)])})),
];
