// Exercices : id|nom|groupe|niveau|matériel|lieux (M maison, S salle, E extérieur)|mode (r répétitions, k avec charge, t secondes, c continu)|zones sollicitées|animation|consigne
// Matériel : H haltères, E élastique, K kettlebell, T barre de traction, C chaise ou banc, R corde, V vélo d'appartement, M machine de salle
// Zones : n nuque, e épaules, p poignets et coudes, d dos, h hanches, g genoux, c chevilles, x impact (sauts)
const EX=`
squat|Squat|jambes|1||MSE|r|g|squat|Descends les fesses en arrière, dos droit, talons au sol.
squatchaise|Squat sur chaise|jambes|1|C|MSE|r||squatc|Assieds-toi sans te laisser tomber, puis relève-toi.
goblet|Squat goblet|jambes|2|H|MS|k|gd|goblet|Garde la charge contre la poitrine, coudes serrés.
fente|Fente statique|jambes|1||MSE|r|g|fente|Descends à la verticale, le genou avant reste au-dessus du pied.
fentehalt|Fente avec haltères|jambes|2|H|MS|k|g|fenteh|Bras le long du corps, buste droit, descends lentement.
chaisemur|Chaise contre un mur|jambes|1||MSE|t|g|mur|Dos plaqué au mur, cuisses à l'horizontale, respire.
squatsaut|Squat sauté|jambes|3||MSE|r|gcx|squatj|Saute vers le haut et amortis en souplesse.
montee|Montée sur banc|jambes|2|C|SE|r|g|step|Pose tout le pied sur le banc et pousse dans le talon.
lateral|Fente latérale|jambes|2||MSE|r|gh|lat|Un pas de côté, fléchis une jambe, garde l'autre tendue.
presse|Presse à cuisses|jambes|1|M|S|k|g|presse|Pousse sans verrouiller les genoux, dos collé au dossier.
legext|Extension de jambes|jambes|1|M|S|k|g|legext|Tends les jambes, retiens une seconde, redescends lentement.
squatbarre|Squat à la barre|jambes|3|M|S|k|gd|squatb|Barre sur le haut du dos, gaine le ventre avant de descendre.
pont|Pont fessier|fessiers|1||MSE|r||pont|Pousse dans les talons et serre les fessiers en haut.
pontcharge|Pont fessier lesté|fessiers|2|H|MS|k||pontc|Pose la charge sur les hanches et monte sans cambrer.
sdt|Soulevé de terre jambes semi-tendues|fessiers|2|H|MS|k|d|rdl|Recule les hanches, dos plat, charges près des jambes.
sdtbarre|Soulevé de terre à la barre|fessiers|3|M|S|k|d|rdlb|Dos plat du début à la fin, pousse le sol avec les pieds.
swing|Swing kettlebell|fessiers|2|K|MS|k|d|swing|L'élan vient des hanches, les bras restent relâchés.
bonjour|Bonjour sans charge|fessiers|1||MSE|r|d|hinge|Mains sur les hanches, penche le buste, dos plat.
quadri|Extension de hanche au sol|fessiers|1||MSE|r|p|donkey|À quatre pattes, monte le talon vers le ciel sans cambrer.
mollet|Montée sur pointes|mollets|1||MSE|r|c|mollet|Monte le plus haut possible, redescends lentement.
mollethalt|Mollets avec haltères|mollets|2|H|MS|k|c|molleth|Une seconde en haut à chaque répétition.
pompegenou|Pompes sur les genoux|pecs|1||MSE|r|p|pompeg|Corps aligné des genoux à la tête, descends la poitrine.
pompeincl|Pompes inclinées|pecs|1|C|MSE|r|p|pompei|Mains sur un banc stable, corps bien droit.
pompe|Pompes|pecs|2||MSE|r|pe|pompe|Ventre gainé, coudes à 45 degrés du corps.
pompelente|Pompes lentes|pecs|3||MSE|r|pe|pompe|Trois secondes pour descendre, une pour remonter.
devhalt|Développé haltères|pecs|1|H|MS|k|e|devc|Descends les charges près de la poitrine, puis pousse.
devcouche|Développé couché à la barre|pecs|2|M|S|k|e|devb|Omoplates serrées, pieds au sol, barre au milieu de la poitrine.
presspec|Presse pectorale|pecs|1|M|S|k||presspec|Pousse devant toi sans décoller le dos du dossier.
pousselast|Poussée avec élastique|pecs|1|E|MSE|r||pousse|Élastique dans le dos, pousse devant toi en soufflant.
superman|Superman|dos|1||MSE|r|d|superman|Décolle bras et jambes, regarde le sol, tiens une seconde.
ysol|Ouverture en Y au sol|dos|1||MSE|r|e|ysol|Allongé sur le ventre, monte les bras en Y, pouces au ciel.
rowsac|Rowing avec un sac|dos|1||M|k|d|row|Remplis un sac à dos, tire-le vers la hanche, dos plat.
rowhalt|Rowing haltère|dos|1|H|MS|k|d|row|Tire le coude vers l'arrière, dos plat.
rowelast|Rowing élastique assis|dos|1|E|MSE|r||rowa|Tire vers le ventre en serrant les omoplates.
rowinv|Traction inversée|dos|2|T|SE|r|p|rowi|Sous une barre basse, tire la poitrine vers la barre.
traction|Traction|dos|3|T|MSE|r|ep|traction|Épaules basses, monte le menton au-dessus de la barre.
tirage|Tirage vertical|dos|1|M|S|k|e|tirage|Tire la barre vers le haut de la poitrine sans te pencher.
rowpoulie|Rowing à la poulie|dos|1|M|S|k||rowa|Buste droit, tire la poignée vers le nombril.
devep|Développé épaules|epaules|1|H|MS|k|en|devep|Pousse au-dessus de la tête sans cambrer.
elev|Élévations latérales|epaules|1|H|MS|k|e|elev|Monte les bras jusqu'à l'horizontale, coudes souples.
elevelast|Élévations avec élastique|epaules|1|E|MSE|r|e|eleve|Un pied sur l'élastique, monte les bras de côté.
pike|Pompes piquées|epaules|2||MSE|r|epn|pike|Hanches hautes, descends la tête entre les mains.
cercles|Cercles de bras|epaules|1||MSE|t||cercle|Bras tendus, petits cercles puis grands cercles.
touchep|Planche, touche d'épaules|epaules|2||MSE|r|p|touche|En planche, touche une épaule puis l'autre sans bouger les hanches.
devepmach|Presse épaules guidée|epaules|1|M|S|k|e|devepa|Dos collé au dossier, pousse sans verrouiller les coudes.
curl|Curl haltères|biceps|1|H|MS|k|p|curl|Coudes fixes contre le corps, descends lentement.
curlelast|Curl élastique|biceps|1|E|MSE|r|p|curle|Élastique sous les pieds, coudes fixes.
curlsac|Curl avec un sac|biceps|1||M|k|p|curl|Tiens un sac chargé à deux mains, coudes contre le corps.
curlpoulie|Curl à la poulie|biceps|1|M|S|k|p|curlc|Garde la tension du début à la fin.
tractionsup|Traction prise serrée|biceps|3|T|MSE|r|ep|traction|Paumes vers toi, monte en contrôlant.
dips|Dips sur banc|triceps|1|C|MSE|r|ep|dips|Dos près du banc, fléchis les coudes vers l'arrière.
pompeserre|Pompes serrées|triceps|2||MSE|r|p|pompe|Mains sous les épaules, coudes le long du corps.
tripoulie|Extension triceps à la poulie|triceps|1|M|S|k|p|tri|Coudes collés, tends les bras vers le bas.
trielast|Extension triceps élastique|triceps|1|E|MSE|r|p|tri|Élastique accroché en hauteur, coudes fixes.
kickback|Extension arrière haltère|triceps|1|H|MS|k|p|kick|Buste penché, coude haut, tends le bras derrière toi.
planche|Planche|abdos|1||MSE|t|e|planche|Corps droit, ventre serré, ne laisse pas tomber les hanches.
crunch|Crunch|abdos|1||MSE|r|n|crunch|Décolle les omoplates, souffle en montant.
deadbug|Dead bug|abdos|1||MSE|r||deadbug|Bas du dos collé au sol, allonge bras et jambe opposés.
birddog|Bras et jambe opposés|abdos|1||MSE|r|p|birddog|À quatre pattes, allonge un bras et la jambe opposée.
releve|Relevé de jambes|abdos|2||MSE|r|d|releve|Descends les jambes sans décoller le bas du dos.
russe|Rotation du buste assis|abdos|2||MSE|r|d|russe|Buste incliné, tourne les épaules d'un côté puis de l'autre.
planchelat|Planche latérale|abdos|2||MSE|t|e|planchel|Hanches hautes, corps aligné, change de côté à mi-temps.
hollow|Gainage creux|abdos|3||MSE|t|dn|hollow|Bas du dos au sol, bras et jambes tendus décollés.
jack|Jumping jacks|cardio|1||MSE|t|gcx|jack|Saute en ouvrant bras et jambes, reste léger.
marchegenoux|Montées de genoux marchées|cardio|1||MSE|t||marche|Monte un genou après l'autre, bras actifs.
genoux|Montées de genoux|cardio|2||MSE|t|gcx|cours|Monte les genoux à hauteur de hanche, rythme vif.
grimpeur|Grimpeur|cardio|2||MSE|t|pe|grimpeur|En planche, ramène un genou puis l'autre.
boxe|Boxe dans le vide|cardio|1||MSE|t||boxe|Enchaîne les directs, garde haute, genoux souples.
burpee|Burpee|cardio|3||MSE|t|gpdx|burpee|Accroupi, planche, accroupi, saut : garde ton rythme.
corde|Corde à sauter|cardio|2|R|MSE|t|gcx|corde|Petits sauts, poignets relâchés.
velo|Vélo|cardio|1|V|MS|c||velo|Pédale à un rythme où tu peux encore parler.
marcher|Marche rapide|cardio|1||E|c||marche|Grandes foulées, bras actifs, regarde loin devant.
courir|Course à pied|cardio|2||E|c|gcx|cours|Allure confortable, foulée courte.
tapis|Course sur tapis|cardio|2|M|S|c|gcx|cours|Commence doucement, puis accélère par paliers.
rameur|Rameur|cardio|1|M|S|c|d|rameur|Pousse avec les jambes, puis tire avec les bras.
echauf|Échauffement|prep|1||MSE|c||marche|Marche sur place, cercles de bras, puis flexions douces.
retour|Retour au calme|prep|1||MSE|c||flexion|Relâche-toi, étire les muscles travaillés, respire lentement.
enfant|Posture de l'enfant|mobilite|1||MSE|t|g|enfant|Fesses vers les talons, bras loin devant, respire.
flechisseur|Étirement avant de hanche|mobilite|1||MSE|t|g|flech|Bassin vers l'avant, buste droit, change de côté.
flexav|Flexion avant|mobilite|1||MSE|t|d|flexion|Enroule le dos vers le sol, genoux souples.
`.trim().split('\n').map(l=>{const [id,n,g,lv,eq,pl,m,st,an,c]=l.split('|');return{id,n,g,lv:+lv,eq,pl,m,st,an,c}});
const X=Object.fromEntries(EX.map(e=>[e.id,e]));
const GR={jambes:'Jambes',fessiers:'Fessiers',mollets:'Mollets',pecs:'Pectoraux',dos:'Dos',epaules:'Épaules',biceps:'Biceps',triceps:'Triceps',abdos:'Abdos',cardio:'Cardio',mobilite:'Mobilité',prep:'Préparation'};
const PL={M:'Maison',S:'Salle',E:'Extérieur'};
const KIT={H:'Haltères',E:'Élastique',K:'Kettlebell',T:'Barre de traction',R:'Corde à sauter',V:"Vélo d'appartement",P:'Barre dans un parc'};
const EQN={H:'Haltères',E:'Élastique',K:'Kettlebell',T:'Barre',C:'Chaise ou banc',R:'Corde',V:'Vélo',M:'Machine'};
const GOAL={muscle:{n:'Prendre du muscle',d:'Charges progressives, repos longs',reps:10,rest:90,card:0},
perte:{n:'Perdre du poids',d:'Circuits, repos courts et cardio',reps:14,rest:30,card:.3,circuit:1},
forme:{n:'Être en forme',d:'Renforcement, cardio et mobilité',reps:12,rest:50,card:.2,mob:1},
endu:{n:"Gagner en endurance",d:'Cardio dominant, séries longues',reps:18,rest:30,card:.5}};
const LVL=['Débutant','Intermédiaire','Avancé'],LVD=['Je commence ou je reprends','Je bouge régulièrement','Je maîtrise les mouvements'];
const EFF=['Simple effort','Légère transpiration','Effort exigeant'],EFD=['Je peux parler sans être essoufflé','Mon souffle s\'accélère','Je veux me dépasser'];
const ZONE={n:'Nuque',e:'Épaules',p:'Coudes et poignets',d:'Bas du dos',h:'Hanches',g:'Genoux',c:'Chevilles'};
const BODY=['Mince','Athlétique','Moyen','Rond','Fort'];
const SPORT={course:['Course à pied',1],velo:['Vélo',1],marche:['Marche ou randonnée',0],foot:['Football',1],natation:['Natation',0],muscu:['Musculation',0],raquette:['Tennis, padel, badminton',1],combat:['Sports de combat',0],yoga:['Yoga ou Pilates',0],autre:['Autre sport',0]};
const TYPE={full:['Corps entier',['jambes','pecs','dos','fessiers','epaules','abdos','biceps','triceps','jambes','dos']],
haut:['Haut du corps',['pecs','dos','epaules','biceps','triceps','abdos','dos','pecs','epaules']],
bas:['Bas du corps',['jambes','fessiers','mollets','abdos','jambes','fessiers','abdos','jambes']],
push:['Pectoraux, épaules, triceps',['pecs','epaules','triceps','pecs','epaules','triceps','pecs']],
pull:['Dos et biceps',['dos','biceps','dos','dos','biceps','dos']],
legs:['Jambes et abdos',['jambes','fessiers','abdos','mollets','jambes','abdos','fessiers','jambes']]};
const SPLIT={1:['full'],2:['haut','bas'],3:['push','pull','legs'],4:['haut','bas','haut','bas'],5:['haut','bas','haut','bas','full'],6:['haut','bas','haut','bas','haut','bas']};
const DAYS={1:[2],2:[0,3],3:[0,2,4],4:[0,1,3,4],5:[0,1,2,3,5],6:[0,1,2,3,4,5]};
const DN=['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'];
