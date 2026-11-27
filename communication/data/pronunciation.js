// Verified pronunciation annotations from Pas de Sousi A1 + safe French phonetic fallback
(function () {
  const MAP = new Map([["Bonjour !", "B{on}|jour !"], ["Bonsoir !", "B{on}|soir !"], ["Salut !", "Sa|lu[t] !"], ["Au revoir !", "Au|re|voir !"], ["À bientôt !", "À|b{ien}|tô[t] !"], ["À demain !", "À|de|m{ain} !"], ["Bonne nuit !", "Bonn[e]|nui[t] !"], ["Comment ça va ?", "Co|mm{en}[t]|ça|va ?"], ["Ça va bien, merci.", "Ça|va|b{ien},|mer|ci."], ["Et vous ?", "E[t]|vou[s] ?"], ["Je m'appelle Ahmed.", "Je|m'a|ppe|ll[e]>l Ah|med."], ["Comment tu t'appelles ?", "Co|mm{en}[t]|tu|t'a|ppell[es] ?"], ["Comment vous appelez-vous ?", "Co|mm{en}[t]|vou|s+z a|ppe|le[z]-vou[s] ?"], ["Enchanté !", "{En}|ch{an}|té !"], ["Je suis égyptien.", "Je|sui[s]?z|é|gyp|t{ien}."], ["Je viens d'Égypte.", "Je|v{ien}[s]|d'É|gypt[e]."], ["J'habite en Arabie saoudite.", "J'[h]a|bi|t[e]>t {en}|+n A|ra|bi[e]|sa|ou|dit[e]."], ["Je suis pharmacien.", "Je|sui[s]|phar|ma|c{ien}."], ["Merci beaucoup !", "Mer|ci|beau|cou[p] !"], ["De rien.", "De|r{ien}."], ["S'il vous plaît.", "S'il|vou[s]|plaî[t]."], ["Excusez-moi.", "Ex|cu|se[z]-moi."], ["Pardon !", "Par|d{on} !"], ["Oui.", "Oui."], ["Non.", "N{on}."], ["Je ne comprends pas.", "Je|ne|c{om}|pr{en}[ds]|pa[s]."], ["Vous parlez anglais ?", "Vou[s]|par|le[z]?z|{an}|glai[s] ?"], ["Je parle un peu français.", "Je|par|l[e]>l {un}|peu|fr{an}|çai[s]."], ["Bonne journée !", "Bonn[e]|jour|né[e] !"], ["Bienvenue !", "B{ien}|ve|nu[e] !"], ["Un, deux, trois.", "{Un},|deu[x],|troi[s]."], ["Quatre, cinq, six.", "Quatr[e],|cinq,|six."], ["Sept, huit, neuf, dix.", "Se[p]t,|[h]uit,|neuf,|dix."], ["J'ai trente ans.", "J'ai|tr{en}|t[e]>t {an}[s]."], ["Tu as quel âge ?", "Tu|a[s]|que|l>l âg[e] ?"], ["Mon fils a deux ans.", "M{on}|fi[l]|s>s a|deu|x+z {an}[s]."], ["Elle a deux enfants.", "E|ll[e]>l a|deu|x+z {en}|f{an}[ts]."], ["Il y a vingt étudiants.", "I|l>l y|a|v{in}[g]|t+t é|tu|di{an}[ts]."], ["C'est le numéro douze.", "C'e[st]|le|nu|mé|ro|douz[e]."], ["Mon numéro de téléphone est…", "M{on}|nu|mé|ro|de|té|lé|pho|n[e]>n e[st]…"], ["Quel est ton numéro ?", "Que|l>l e[st]|t{on}|nu|mé|ro ?"], ["J'ai cent euros.", "J'ai|c{en}|t+t eu|ro[s]."], ["Il y a sept jours dans une semaine.", "I|l>l y|a|se[p]t|jour[s]|d{an}|s+z un[e]|se|main[e]."], ["Il y a douze mois dans une année.", "I|l>l y|a|douz[e]|moi[s]|d{an}|s+z u|n[e]>n a|nné[e]."], ["Le premier jour.", "Le|pre|mie[r]|jour."], ["La deuxième rue.", "La|deu|xiè|m[e]|ru[e]."], ["J'habite au troisième étage.", "J'[h]a|bi|t[e]>t au|troi|siè|m[e]>m é|tag[e]."], ["Combien de personnes ?", "C{om}|b{ien}|de|per|sonn[es] ?"], ["Nous sommes quatre.", "Nou[s]|somm[es]|quatr[e]."], ["Quinze plus cinq font vingt.", "Qu{in}z[e]|plus|cinq|f{on}[t]|v{in}[gt]."], ["Il a cinquante ans.", "I|l>l a|c{in}|qu{an}|t[e]>t {an}[s]."], ["Ma mère a soixante ans.", "Ma|mè|r[e]>r a|soi|x{an}|t[e]>t {an}[s]."], ["C'est mille euros.", "C'e[st]|mi|ll[e]>l eu|ro[s]."], ["Un café et deux thés.", "{Un}|ca|fé|e[t]|deu[x]|thé[s]."], ["Encore une fois, s'il vous plaît.", "{En}|co|r[e]>r un[e]|foi[s],|s'il|vou[s]|plaî[t]."], ["Quelle heure est-il ?", "Que|ll[e]>l [h]eu|r[e]>r e[s]|t+t-il ?"], ["Il est huit heures.", "I|l>l e[s][t]=t|[h]ui|t>t [h]eur[es]."], ["Il est midi.", "I|l>l e[st]|mi|di."], ["Il est minuit.", "I|l>l e[st]|mi|nui[t]."], ["Il est trois heures et demie.", "I|l>l e[st]|troi|s+z [h]eu|r[es]>r e[t]|de|mi[e]."], ["Il est dix heures moins le quart.", "I|l>l e[st]|di|x+z [h]eur[es]|m{oin}[s]|le|quar[t]."], ["Aujourd'hui, c'est lundi.", "Au|jour|d'hui,|c'e[st]|l{un}|di."], ["Demain, c'est mardi.", "De|m{ain},|c'e[st]|mar|di."], ["Hier, c'était dimanche.", "[H]ier,|c'é|tai[t]|di|m{an}ch[e]."], ["Je travaille le mercredi.", "Je|tra|vaill[e]|le|mer|cre|di."], ["Le jeudi, je vais au cours.", "Le|jeu|di,|je|vai[s]?z|au|cour[s]."], ["Le vendredi, je me repose.", "Le|v{en}|dre|di,|je|me|re|pos[e]."], ["Le samedi et le dimanche.", "Le|sa|me|di|e[t]|le|di|m{an}ch[e]."], ["Le matin, je bois du café.", "Le|ma|t{in},|je|boi[s]|du|ca|fé."], ["L'après-midi, je travaille.", "L'a|prè[s]-mi|di,|je|tra|vaill[e]."], ["Le soir, je regarde la télé.", "Le|soir,|je|re|gard[e]|la|té|lé."], ["La nuit, je dors.", "La|nui[t],|je|dor[s]."], ["On est en novembre.", "{On}|+n e[st]?t|{en}|no|v{em}br[e]."], ["Mon anniversaire est en mai.", "M{on}|+n a|nni|ver|sai|r[e]>r e[st]?t|{en}|mai."], ["C'est le quinze janvier.", "C'e[st]|le|qu{in}z[e]|j{an}|vier."], ["Je suis en retard.", "Je|sui[s]?z|{en}|re|tar[d]."], ["Je suis à l'heure.", "Je|sui[s]?z|à|l'[h]eur[e]."], ["À quelle heure ?", "À|que|ll[e]>l [h]eur[e] ?"], ["Le cours commence à neuf heures.", "Le|cour[s]|co|mm{en}|c[e]>s à|neu|f>v [h]eur[es]."], ["Cette semaine, je suis occupé.", "Cett[e]|se|main[e],|je|sui[s]?z|o|ccu|pé."], ["Voici ma famille.", "Voi|ci|ma|fa|mill[e]."], ["J'ai un frère.", "J'ai|{un}|frèr[e]."], ["Ma sœur s'appelle Sara.", "Ma|sœur|s'a|ppell[e]|Sa|ra."], ["Mon père est médecin.", "M{on}|pè|r[e]>r e[st]|mé|de|c{in}."], ["Ma mère est gentille.", "Ma|mè|r[e]>r e[st]|g{en}|till[e]."], ["Je suis marié.", "Je|sui[s]|ma|rié."], ["Elle est professeure.", "E|ll[e]>l e[st]|pro|fe|sseur[e]."], ["J'ai un fils.", "J'ai|{un}|fi[l]s."], ["Mon fils est petit.", "M{on}|fi[l]|s>s e[st]|pe|ti[t]."], ["Il a une fille.", "I|l>l a|un[e]|fill[e]."], ["Mes parents habitent en Égypte.", "Me[s]|pa|r{en}[ts]?z|[h]a|bi|t[ent]>t {en}|+n É|gypt[e]."], ["Mon grand-père est vieux.", "M{on}|gr{an}[d]-pè|r[e]>r e[st]|vieu[x]."], ["Ma grand-mère fait la cuisine.", "Ma|gr{an}[d]-mè|r[e]|fai[t]|la|cui|sin[e]."], ["J'aime ma famille.", "J'aim[e]|ma|fa|mill[e]."], ["Tu as des frères et sœurs ?", "Tu|a[s]|de[s]|frè|r[es]>r e[t]|sœur[s] ?"], ["Il est grand et brun.", "I|l>l e[st]|gr{an}[d]=t|e[t]|br{un}."], ["Elle est petite et blonde.", "E|ll[e]>l e[st]|pe|ti|t[e]>t e[t]|bl{on}d[e]."], ["C'est mon cousin.", "C'e[st]|m{on}|cou|s{in}."], ["Mon oncle habite au Caire.", "M{on}|+n {on}|cl[e]>kl [h]a|bi|t[e]>t au|Cair[e]."], ["Ma tante a trois enfants.", "Ma|t{an}|t[e]>t a|troi|s+z {en}|f{an}[ts]."], ["Nous sommes une grande famille.", "Nou[s]|so|mm[es]>m un[e]|gr{an}d[e]|fa|mill[e]."], ["Il est célibataire.", "I|l>l e[st]|cé|li|ba|tair[e]."], ["Mon frère est plus âgé que moi.", "M{on}|frè|r[e]>r e[st]|plu|s+z â|gé|que|moi."], ["Je téléphone à ma mère.", "Je|té|lé|pho|n[e]>n à|ma|mèr[e]."], ["On mange ensemble le vendredi.", "{On}|m{an}|g[e]>j {en}|s{em}bl[e]|le|v{en}|dre|di."], ["J'ai faim.", "J'ai|f{aim}."], ["J'ai soif.", "J'ai|soif."], ["Je bois du café.", "Je|boi[s]|du|ca|fé."], ["Je bois de l'eau.", "Je|boi[s]|de|l'eau."], ["Je voudrais un thé, s'il vous plaît.", "Je|vou|drai[s]?z|{un}|thé,|s'il|vou[s]|plaî[t]."], ["Je mange du pain.", "Je|m{an}g[e]|du|p{ain}."], ["J'aime le poulet.", "J'aim[e]|le|pou|le[t]."], ["Je n'aime pas le poisson.", "Je|n'aim[e]|pa[s]|le|poi|ss{on}."], ["Je mange du riz.", "Je|m{an}g[e]|du|ri[z]."], ["C'est délicieux !", "C'e[st]|dé|li|cieu[x] !"], ["L'addition, s'il vous plaît.", "L'a|ddi|ti{on},|s'il|vou[s]|plaî[t]."], ["Une table pour deux.", "Un[e]|tabl[e]|pour|deu[x]."], ["Le menu, s'il vous plaît.", "Le|me|nu,|s'il|vou[s]|plaî[t]."], ["Je prends une salade.", "Je|pr{en}[ds]?z|un[e]|sa|lad[e]."], ["Il y a des œufs ?", "I|l>l y|a|de|s+z œu[f][s] ?"], ["Je mange une pomme.", "Je|m{an}|g[e]>j un[e]|pomm[e]."], ["Les fruits sont bons.", "Le[s]|frui[ts]|s{on}[t]|b{on}[s]."], ["Je ne mange pas de porc.", "Je|ne|m{an}g[e]|pa[s]|de|por[c]."], ["Le petit-déjeuner est à sept heures.", "Le|pe|ti[t]-dé|jeu|ne[r]=r|e[st]?t|à|se[p]|t>t [h]eur[es]."], ["Le déjeuner est prêt.", "Le|dé|jeu|ne[r]=r|e[st]|prê[t]."], ["Qu'est-ce qu'on mange ce soir ?", "Qu'e[st]-c[e]|qu'{on}|m{an}g[e]|ce|soir ?"], ["J'aime le chocolat.", "J'aim[e]|le|cho|co|la[t]."], ["Avec du sucre ?", "A|vec|du|sucr[e] ?"], ["Sans sucre, merci.", "S{an}[s]|sucr[e],|mer|ci."], ["Un jus d'orange.", "{Un}|ju[s]|d'o|r{an}g[e]."], ["C'est trop salé.", "C'e[st]|tro[p]|sa|lé."], ["Elle est végétarienne.", "E|ll[e]>l e[st]|vé|gé|ta|rienn[e]."], ["Bon appétit !", "Bo|n+n a|ppé|ti[t] !"], ["Je fais la cuisine.", "Je|fai[s]|la|cui|sin[e]."], ["J'ai bien mangé.", "J'ai|b{ien}|m{an}|gé."], ["J'habite dans un appartement.", "J'[h]a|bit[e]|d{an}|s+z {un}|+n a|ppar|te|m{en}[t]."], ["La maison est grande.", "La|mai|s{on}|e[st]|gr{an}d[e]."], ["Il y a trois chambres.", "I|l>l y|a|troi[s]|ch{am}br[es]."], ["La cuisine est petite.", "La|cui|si|n[e]>n e[st]|pe|tit[e]."], ["Le salon est beau.", "Le|sa|l{on}|e[st]|beau."], ["La salle de bain est à droite.", "La|sall[e]|de|b{ain}|e[st]?t|à|droit[e]."], ["Les toilettes sont où ?", "Le[s]|toi|lett[es]|s{on}[t]?t|où ?"], ["Il y a une table et quatre chaises.", "I|l>l y|a|un[e]|ta|bl[e]>bl e[t]|quatr[e]|chais[es]."], ["Le lit est confortable.", "Le|li[t]=t|e[st]|c{on}|for|tabl[e]."], ["J'ouvre la fenêtre.", "J'ouvr[e]|la|fe|nêtr[e]."], ["Je ferme la porte.", "Je|ferm[e]|la|port[e]."], ["La clé est sur la table.", "La|clé|e[st]|sur|la|tabl[e]."], ["Le livre est sous le lit.", "Le|li|vr[e]>vr e[st]|sou[s]|le|li[t]."], ["Le téléphone est dans mon sac.", "Le|té|lé|pho|n[e]>n e[st]|d{an}[s]|m{on}|sac."], ["J'allume la lumière.", "J'a|llum[e]|la|lu|mièr[e]."], ["J'éteins la télé.", "J'é|t{ein}[s]|la|té|lé."], ["Il fait chaud dans la maison.", "Il|fai[t]|chau[d]|d{an}[s]|la|mai|s{on}."], ["Mon appartement a un balcon.", "M{on}|+n a|ppar|te|m{en}[t]=t|a|{un}|bal|c{on}."], ["J'habite près de mon travail.", "J'[h]a|bit[e]|prè[s]|de|m{on}|tra|vail."], ["Le loyer est cher.", "Le|lo|ye[r]=r|e[st]|cher."], ["Je range ma chambre.", "Je|r{an}g[e]|ma|ch{am}br[e]."], ["Je fais le ménage le samedi.", "Je|fai[s]|le|mé|nag[e]|le|sa|me|di."], ["Il y a un jardin.", "I|l>l y|a|{un}|jar|d{in}."], ["Bienvenue chez moi !", "B{ien}|ve|nu[e]|che[z]|moi !"], ["Entrez, s'il vous plaît.", "{En}|tre[z],|s'il|vou[s]|plaî[t]."], ["Je me réveille à six heures.", "Je|me|ré|vei|ll[e]>y à|si|x+z [h]eur[es]."], ["Je me lève tôt.", "Je|me|lèv[e]|tô[t]."], ["Je prends une douche.", "Je|pr{en}[ds]?z|un[e]|douch[e]."], ["Je me brosse les dents.", "Je|me|bross[e]|le[s]|d{en}[ts]."], ["Je m'habille.", "Je|m'[h]abill[e]."], ["Je prends le petit-déjeuner.", "Je|pr{en}[ds]|le|pe|ti[t]-dé|jeu|ne[r]."], ["Je pars au travail à sept heures.", "Je|par[s]?z|au|tra|va|il>y à|se[p]|t>t [h]eur[es]."], ["Je conduis vingt minutes.", "Je|c{on}|dui[s]|v{in}[gt]|mi|nut[es]."], ["Je commence à huit heures.", "Je|co|mm{en}|c[e]>s à|[h]ui|t>t [h]eur[es]."], ["Je travaille toute la journée.", "Je|tra|vaill[e]|tout[e]|la|jour|né[e]."], ["Je déjeune à une heure.", "Je|dé|jeu|n[e]>n à|u|n[e]>n [h]eur[e]."], ["Je finis à cinq heures.", "Je|fi|ni[s]?z|à|c{in}|q>k [h]eur[es]."], ["Je rentre à la maison.", "Je|r{en}|tr[e]>tr à|la|mai|s{on}."], ["Je suis fatigué.", "Je|sui[s]|fa|ti|gué."], ["Je me repose un peu.", "Je|me|re|po|s[e]>z {un}|peu."], ["Je joue avec mon fils.", "Je|jou[e]|a|vec|m{on}|fi[l]s."], ["Je dîne avec ma famille.", "Je|dî|n[e]>n a|vec|ma|fa|mill[e]."], ["J'étudie le français le soir.", "J'é|tu|di[e]|le|fr{an}|çai[s]|le|soir."], ["Je lis un livre.", "Je|li[s]?z|{un}|livr[e]."], ["J'écoute de la musique.", "J'é|cout[e]|de|la|mu|siqu[e]."], ["Je regarde mon téléphone.", "Je|re|gard[e]|m{on}|té|lé|phon[e]."], ["Je me couche à onze heures.", "Je|me|cou|ch[e]>ch à|{on}|z[e]>z [h]eur[es]."], ["Je dors huit heures.", "Je|dor[s]=z|[h]ui|t>t [h]eur[es]."], ["Je fais du sport.", "Je|fai[s]|du|spor[t]."], ["Je marche trente minutes.", "Je|march[e]|tr{en}t[e]|mi|nut[es]."], ["Je fais les courses.", "Je|fai[s]|le[s]|cours[es]."], ["D'habitude, je suis occupé.", "D'[h]a|bi|tud[e],|je|sui[s]?z|o|ccu|pé."], ["Le week-end, je dors tard.", "Le|wee|k-end,|je|dor[s]|tar[d]."], ["Je fais une pause.", "Je|fai[s]?z|un[e]|paus[e]."], ["Tous les jours, c'est pareil.", "Tou[s]|le[s]|jour[s],|c'e[st]|pa|reil."], ["C'est combien ?", "C'e[st]|c{om}|b{ien} ?"], ["Ça coûte dix euros.", "Ça|coût[e]|di|x+z eu|ro[s]."], ["C'est cher.", "C'e[st]|cher."], ["Ce n'est pas cher.", "Ce|n'e[st]|pa[s]|cher."], ["Je voudrais acheter du pain.", "Je|vou|drai[s]?z|a|che|te[r]|du|p{ain}."], ["Vous avez du lait ?", "Vou|s+z a|ve[z]|du|lai[t] ?"], ["Je cherche une chemise.", "Je|cher|ch[e]>ch un[e]|che|mis[e]."], ["Quelle taille ?", "Quell[e]|taill[e] ?"], ["Je peux essayer ?", "Je|peu[x]?z|e|ssa|ye[r] ?"], ["C'est trop grand.", "C'e[st]|tro[p]|gr{an}[d]."], ["C'est trop petit.", "C'e[st]|tro[p]|pe|ti[t]."], ["Vous avez une autre couleur ?", "Vou|s+z a|ve[z]?z|u|n[e]>n autr[e]|cou|leur ?"], ["Je prends celui-ci.", "Je|pr{en}[ds]|ce|lui-ci."], ["Je paie par carte.", "Je|pai[e]|par|cart[e]."], ["Je paie en espèces.", "Je|pai[e]|{en}|+n es|pèc[es]."], ["Où est la caisse ?", "Où|e[st]|la|caiss[e] ?"], ["Un kilo de tomates, s'il vous plaît.", "{Un}|ki|lo|de|to|mat[es],|s'il|vou[s]|plaî[t]."], ["C'est tout, merci.", "C'e[st]|tou[t],|mer|ci."], ["Vous voulez un sac ?", "Vou[s]|vou|le[z]?z|{un}|sac ?"], ["Le magasin est ouvert.", "Le|ma|ga|s{in}|e[st]?t|ou|ver[t]."], ["Le magasin est fermé.", "Le|ma|ga|s{in}|e[st]|fer|mé."], ["La pharmacie ouvre à neuf heures.", "La|phar|ma|ci[e]|ou|vr[e]>vr à|neu|f>v [h]eur[es]."], ["Il y a une promotion.", "I|l>l y|a|un[e]|pro|mo|ti{on}."], ["Je regarde seulement.", "Je|re|gard[e]|seu|le|m{en}[t]."], ["Je voudrais ce pantalon noir.", "Je|vou|drai[s]|ce|p{an}|ta|l{on}|noir."], ["Les chaussures sont belles.", "Le[s]|chau|ssur[es]|s{on}[t]|bell[es]."], ["Le supermarché est grand.", "Le|su|per|mar|ché|e[st]|gr{an}[d]."], ["J'ai besoin d'un sac.", "J'ai|be|s{oin}|d'{un}|sac."], ["Voici votre monnaie.", "Voi|ci|votr[e]|mo|nnai[e]."], ["Merci, au revoir !", "Mer|ci,|au|re|voir !"], ["Où est la gare ?", "Où|e[st]|la|gar[e] ?"], ["C'est loin ?", "C'e[st]|l{oin} ?"], ["C'est près d'ici.", "C'e[st]|prè[s]|d'i|ci."], ["Allez tout droit.", "A|lle[z]|tou[t]|droi[t]."], ["Tournez à gauche.", "Tour|ne[z]?z|à|gauch[e]."], ["Tournez à droite.", "Tour|ne[z]?z|à|droit[e]."], ["C'est à côté de la banque.", "C'e[s]|t+t à|cô|té|de|la|b{an}qu[e]."], ["C'est en face de l'hôpital.", "C'e[s]|t+t {en}|fa|c[e]|de|l'[h]ô|pi|tal."], ["C'est entre le café et la poste.", "C'e[s]|t+t {en}tr[e]|le|ca|fé|e[t]|la|post[e]."], ["Je cherche la pharmacie.", "Je|cherch[e]|la|phar|ma|ci[e]."], ["Il y a un restaurant ici ?", "I|l>l y|a|{un}|res|tau|r{an}[t]=t|i|ci ?"], ["La rue est longue.", "La|ru[e]|e[st]|l{on}gu[e]."], ["Je suis perdu.", "Je|sui[s]|per|du."], ["Vous pouvez m'aider ?", "Vou[s]|pou|ve[z]|m'ai|de[r] ?"], ["C'est à dix minutes à pied.", "C'e[s]|t+t à|di[x]|mi|nu|t[es]>t à|pie[d]."], ["Traversez la rue.", "Tra|ver|se[z]|la|ru[e]."], ["Au coin de la rue.", "Au|c{oin}|de|la|ru[e]."], ["La mosquée est derrière le parc.", "La|mos|qué[e]|e[st]|de|rrièr[e]|le|parc."], ["Le musée est au centre-ville.", "Le|mu|sé[e]|e[st]?t|au|c{en}tr[e]-vill[e]."], ["J'habite dans une petite ville.", "J'[h]a|bit[e]|d{an}|s+z un[e]|pe|tit[e]|vill[e]."], ["Paris est une grande ville.", "Pa|ri[s]=z|e[st]?t|un[e]|gr{an}d[e]|vill[e]."], ["Il y a beaucoup de monde.", "I|l>l y|a|beau|cou[p]|de|m{on}d[e]."], ["La ville est belle la nuit.", "La|vi|ll[e]>l e[st]|bell[e]|la|nui[t]."], ["Je vais au parc.", "Je|vai[s]?z|au|parc."], ["Je vais à la banque.", "Je|vai[s]?z|à|la|b{an}qu[e]."], ["Je suis devant l'hôtel.", "Je|sui[s]|de|v{an}[t]|l'[h]ô|tel."], ["Où est l'arrêt de bus ?", "Où|e[st]|l'a|rrê[t]|de|bus ?"], ["Continuez jusqu'au feu.", "C{on}|ti|nue[z]|jus|qu'au|feu."], ["Prenez la première rue à droite.", "Pre|ne[z]|la|pre|mièr[e]|ru[e]|à|droit[e]."], ["Merci pour votre aide !", "Mer|ci|pour|vo|tr[e]>tr aid[e] !"], ["Ce n'est pas grave.", "Ce|n'e[st]|pa[s]|grav[e]."], ["Je voudrais un croissant, s'il vous plaît.", "Je|vou|drai[s]?z|{un}|croi|ss{an}[t],|s'il|vou[s]|plaî[t]."], ["Et avec ceci ?", "E[t]=t|a|vec|ce|ci ?"], ["Je vais prendre une tarte aux fraises.", "Je|vai[s]|pr{en}|dr[e]>dr un[e]|tar|t[e]>t au[x]|frais[es]."], ["Je voudrais envoyer ce paquet.", "Je|vou|drai[s]?z|{en}|vo|ye[r]|ce|pa|que[t]."], ["Est-ce que vous avez des timbres ?", "E[st]-c[e]|que|vou|s+z a|ve[z]|de[s]|t{im}br[es] ?"], ["Ce sera tout ?", "Ce|se|ra|tou[t] ?"], ["Donnez-moi un carnet de timbres.", "Do|nne[z]-moi|{un}|car|ne[t]|de|t{im}br[es]."], ["Je voudrais un kilo de tomates.", "Je|vou|drai[s]?z|{un}|ki|lo|de|to|mat[es]."], ["Une livre de fraises, s'il vous plaît.", "Un[e]|livr[e]|de|frais[es],|s'il|vou[s]|plaî[t]."], ["Je voudrais aussi un peu de persil.", "Je|vou|drai[s]?z|au|ssi|{un}|peu|de|per|si[l]."], ["Il me faut une douzaine d'œufs.", "Il|me|fau[t]?t|un[e]|dou|zain[e]|d'œu[f][s]."], ["Je vais prendre deux bouteilles d'eau.", "Je|vai[s]|pr{en}dr[e]|deu[x]|bou|teill[es]|d'eau."], ["Il me faut du jambon et de la crème.", "Il|me|fau[t]|du|j{am}|b{on}|e[t]|de|la|crèm[e]."], ["J'ai beaucoup d'amis.", "J'ai|beau|cou[p]|d'a|mi[s]."], ["Ce stylo fait combien ?", "Ce|sty|lo|fai[t]|c{om}|b{ien} ?"], ["Ça fait combien ?", "Ça|fai[t]|c{om}|b{ien} ?"], ["Vous pouvez répéter ?", "Vou[s]|pou|ve[z]|ré|pé|te[r] ?"], ["C'est pour offrir.", "C'e[st]|pou|r>r o|ffrir."], ["Je voudrais commander un plateau de fruits de mer.", "Je|vou|drai[s]|co|mm{an}|de[r]?r|{un}|pla|teau|de|frui[ts]|de|mer."], ["Pour combien de personnes ?", "Pour|c{om}|b{ien}|de|per|sonn[es] ?"], ["C'est à quel nom ?", "C'e[s]|t+t à|quel|n{om} ?"], ["Vous avez choisi ?", "Vou|s+z a|ve[z]|choi|si ?"], ["Je vais prendre le menu à douze euros.", "Je|vai[s]|pr{en}dr[e]|le|me|nu|à|dou|z[e]>z eu|ro[s]."], ["Et comme boisson ?", "E[t]|comm[e]|boi|ss{on} ?"], ["Une carafe d'eau, s'il vous plaît.", "Un[e]|ca|raf[e]|d'eau,|s'il|vou[s]|plaî[t]."], ["Est-ce que vous avez une chambre libre ?", "E[st]-c[e]|que|vou|s+z a|ve[z]?z|un[e]|ch{am}br[e]|libr[e] ?"], ["Le petit-déjeuner est compris ?", "Le|pe|ti[t]-dé|jeu|ne[r]=r|e[st]|c{om}|pri[s] ?"], ["Désolé, l'hôtel est complet.", "Dé|so|lé,|l'[h]ô|te|l>l e[st]|c{om}|ple[t]."], ["Je voudrais un aller-retour Paris-Lille.", "Je|vou|drai[s]?z|{un}|+n a|lle[r]-re|tour|Pa|ri[s]-Lill[e]."], ["Quels sont les horaires ?", "Quel[s]|s{on}[t]|le|s+z [h]o|rair[es] ?"], ["En première ou en seconde ?", "{En}|pre|miè|r[e]>r ou|{en}|se|c{on}d[e] ?"], ["Est-ce que je peux essayer cette jupe ?", "E[st]-c[e]|que|je|peu[x]?z|e|ssa|ye[r]|cett[e]|jup[e] ?"], ["C'est trop court.", "C'e[st]|tro[p]|cour[t]."], ["Quelle taille faites-vous ?", "Quell[e]|taill[e]|fait[es]-vou[s] ?"], ["Cette couleur vous va très bien.", "Cett[e]|cou|leur|vou[s]|va|trè[s]|b{ien}."], ["Quelle pointure faites-vous ?", "Quell[e]|p{oin}|tur[e]|fait[es]-vou[s] ?"], ["Vous avez ce modèle en trente-neuf ?", "Vou|s+z a|ve[z]|ce|mo|dè|l[e]>l {en}|tr{en}t[e]-neuf ?"], ["Je vais réfléchir.", "Je|vai[s]|ré|flé|chir."], ["Je ne sais pas vraiment.", "Je|ne|sai[s]|pa[s]|vrai|m{en}[t]."], ["Je crois que ce modèle est bien.", "Je|croi[s]|que|ce|mo|dè|l[e]>l e[st]|b{ien}."], ["J'hésite un peu.", "J'[h]é|si|t[e]>t {un}|peu."], ["Vous croyez ?", "Vou[s]|cro|ye[z] ?"], ["Je voudrais prendre rendez-vous.", "Je|vou|drai[s]|pr{en}dr[e]|r{en}|de[z]-vou[s]."], ["Le plus tôt possible, s'il vous plaît.", "Le|plu[s]|tô[t]|po|ssibl[e],|s'il|vou[s]|plaî[t]."], ["Lundi à dix-huit heures trente, ça vous convient ?", "L{un}|di|à|di|x+z-[h]ui|t>t [h]eur[es]|tr{en}t[e],|ça|vou[s]|c{on}|v{ien}[t] ?"], ["C'est la première fois que je viens.", "C'e[st]|la|pre|mièr[e]|foi[s]|que|je|v{ien}[s]."], ["J'avais rendez-vous mercredi.", "J'a|vai[s]|r{en}|de[z]-vou[s]|mer|cre|di."], ["J'ai un empêchement.", "J'ai|{un}|+n {em}|pê|che|m{en}[t]."], ["Je voudrais reporter mon rendez-vous.", "Je|vou|drai[s]|re|por|te[r]|m{on}|r{en}|de[z]-vou[s]."], ["Où est-ce que je peux acheter des tickets ?", "Où|e[st]-c[e]|que|je|peu[x]?z|a|che|te[r]|de[s]|ti|cke[t][s] ?"], ["À quelle station est-ce que je dois descendre ?", "À|quell[e]|sta|ti{on}|e[st]-c[e]|que|je|doi[s]|de[s]|c{en}dr[e] ?"], ["Vous devez changer à Palais-Royal.", "Vou[s]|de|ve[z]|ch{an}|ge[r]?r|à|Pa|lai[s]-Ro|yal."], ["C'est direct ?", "C'e[st]|di|rect ?"], ["Je voudrais des renseignements, s'il vous plaît.", "Je|vou|drai[s]|de[s]|r{en}|sei|gne|m{en}[ts],|s'il|vou[s]|plaî[t]."], ["Est-ce que vous avez une brochure ?", "E[st]-c[e]|que|vou|s+z a|ve[z]?z|un[e]|bro|chur[e] ?"], ["Les inscriptions commencent à partir du premier juin.", "Le|s+z {in}|scrip|ti{on}[s]|co|mm{en}|c[ent]>s à|par|tir|du|pre|mie[r]|ju{in}."], ["Qu'est-ce qui se passe ?", "Qu'e[st]-c[e]|qui|se|pass[e] ?"], ["À quelle heure est-ce que ça commence ?", "À|que|ll[e]>l [h]eu|r[e]>r e[st]-c[e]|que|ça|co|mm{en}c[e] ?"], ["D'où est-ce que vous venez ?", "D'où|e[st]-c[e]|que|vou[s]|ve|ne[z] ?"], ["Qu'est-ce que je dois faire ?", "Qu'e[st]-c[e]|que|je|doi[s]|fair[e] ?"], ["Vous devez aller à l'ambassade.", "Vou[s]|de|ve[z]?z|a|lle[r]?r|à|l'{am}|ba|ssad[e]."], ["Il faut un visa.", "Il|fau[t]?t|{un}|vi|sa."], ["Est-ce que je peux prendre une photo ?", "E[st]-c[e]|que|je|peu[x]|pr{en}|dr[e]>dr un[e]|pho|to ?"], ["Il est interdit de fumer.", "I|l>l e[s]|t+t {in}|ter|di[t]|de|fu|me[r]."], ["C'est dangereux.", "C'e[st]|d{an}|ge|reu[x]."], ["Ce n'est pas autorisé.", "Ce|n'e[st]|pa[s]?z|au|to|ri|sé."], ["Vous êtes bien le moniteur ?", "Vou|s+z êt[es]|b{ien}|le|mo|ni|teur ?"], ["Il y a bien une piscine ?", "I|l>l y|a|b{ien}?n|un[e]|pi|scin[e] ?"], ["Tu es sûr ?", "Tu|e[s]|sûr ?"], ["Ce n'est pas normal !", "Ce|n'e[st]|pa[s]|nor|mal !"], ["Vous plaisantez !", "Vou[s]|plai|s{an}|te[z] !"], ["Je vais en parler au directeur.", "Je|vai[s]?z|{en}|par|le[r]?r|au|di|rec|teur."], ["Nous allons partir en vacances.", "Nou|s+z a|ll{on}[s]|par|ti|r>r {en}|va|c{an}c[es]."], ["Nous avons l'intention de louer des vélos.", "Nou|s+z a|v{on}[s]|l'{in}|t{en}|ti{on}|de|lou|e[r]|de[s]|vé|lo[s]."], ["Je voudrais ouvrir un compte.", "Je|vou|drai[s]?z|ou|vri|r>r {un}|c{om}[p]t[e]."], ["Un jour, j'achèterai une maison.", "{Un}|jour,|j'a|chè|te|rai|un[e]|mai|s{on}."], ["Je dois d'abord faire des économies.", "Je|doi[s]|d'a|bor[d]|fair[e]|de|s+z é|co|no|mi[es]."], ["Je cherche le rayon papeterie.", "Je|cherch[e]|le|ra|y{on}|pa|pe|te|ri[e]."], ["C'est au fond du magasin.", "C'e[s]|t+t au|f{on}[d]|du|ma|ga|s{in}."], ["C'est au deuxième étage, à gauche.", "C'e[s]|t+t au|deu|xiè|m[e]>m é|tag[e],|à|gauch[e]."], ["Ils sont derrière vous.", "Il[s]|s{on}[t]|de|rrièr[e]|vou[s]."], ["Nous sommes perdus.", "Nou[s]|somm[es]|per|du[s]."], ["C'est loin d'ici ?", "C'e[st]|l{oin}|d'i|ci ?"], ["Vous prenez la deuxième rue à droite.", "Vou[s]|pre|ne[z]|la|deu|xiè|m[e]|ru[e]|à|droit[e]."], ["Je ne trouve plus mon portefeuille.", "Je|ne|trouv[e]|plu[s]|m{on}|por|te|feuill[e]."], ["Je l'ai perdu.", "Je|l'ai|per|du."], ["On m'a volé mon sac.", "{On}|m'a|vo|lé|m{on}|sac."], ["Je vous téléphone à propos de l'annonce.", "Je|vou[s]|té|lé|pho|n[e]>n à|pro|po[s]|de|l'a|nn{on}c[e]."], ["La cuisine est équipée ?", "La|cui|si|n[e]>n e[st]?t|é|qui|pé[e] ?"], ["Il y a un garage ? — Oui, il y en a un.", "I|l>l y|a|{un}|ga|rag[e] ? —|Oui,|i|l>l y|{en}|+n a|{un}."], ["Vous avez des enfants ? — Oui, j'en ai un.", "Vou|s+z a|ve[z]|de|s+z {en}|f{an}[ts] ? —|Oui,|j'{en}|+n ai|{un}."], ["La Bretagne est plus belle que la Normandie.", "La|Bre|ta|gn[e]>gn e[st]|plu[s]|bell[e]|que|la|Nor|m{an}|di[e]."], ["C'est moins loin.", "C'e[st]|m{oin}[s]|l{oin}."], ["Il y a autant de choses à voir.", "I|l>l y|a|au|t{an}[t]|de|cho|s[es]>z à|voir."], ["Je préfère celui-ci.", "Je|pré|fèr[e]|ce|lui-ci."], ["Celle qui est dans le placard.", "Cell[e]|qui|e[st]|d{an}[s]|le|pla|car[d]."], ["S'il fait beau, nous irons à la plage.", "S'il|fai[t]|beau,|nou|s+z i|r{on}[s]?z|à|la|plag[e]."], ["Si j'ai le temps, je téléphonerai à ma cousine.", "Si|j'ai|le|t{em}[ps],|je|té|lé|pho|ne|rai|à|ma|cou|sin[e]."], ["Il fait gris.", "Il|fai[t]|gri[s]."], ["Même s'il pleut, ce sera agréable.", "Mêm[e]|s'il|pleu[t],|ce|se|ra|a|gré|abl[e]."], ["De quoi avons-nous besoin ?", "De|quoi|a|v{on}[s]-nou[s]|be|s{oin} ?"], ["Il nous faut deux ordinateurs.", "Il|nou[s]|fau[t]|deu|x+z or|di|na|teur[s]."], ["J'ai besoin d'un téléphone mobile.", "J'ai|be|s{oin}|d'{un}|té|lé|phon[e]|mo|bil[e]."], ["Ça fait plaisir de te voir !", "Ça|fai[t]|plai|sir|de|te|voir !"], ["Vous vous connaissez ?", "Vou[s]|vou[s]|co|nnai|sse[z] ?"], ["Voici Léo, mon voisin.", "Voi|ci|Lé|o,|m{on}|voi|s{in}."], ["Dis bonjour à Renaud de ma part !", "Di[s]|b{on}|jou|r>r à|Re|nau[d]|de|ma|par[t] !"], ["Je suis désolé d'être en retard.", "Je|sui[s]|dé|so|lé|d'ê|tr[e]>tr {en}|re|tar[d]."], ["Il n'y a pas de mal !", "Il|n'y|a|pa[s]|de|mal !"], ["Est-ce que je pourrais parler à Guillaume ?", "E[st]-c[e]|que|je|pour|rai[s]|par|le[r]?r|à|Gui|llaum[e] ?"], ["Il n'est pas là.", "Il|n'e[st]|pa[s]|là."], ["Je peux prendre un message ?", "Je|peu[x]|pr{en}|dr[e]>dr {un}|me|ssag[e] ?"], ["D'accord, je lui dirai !", "D'a|ccor[d],|je|lui|di|rai !"], ["C'est de la part de qui ?", "C'e[st]|de|la|par[t]|de|qui ?"], ["Ne quittez pas, je vous le passe.", "Ne|qui|tte[z]|pa[s],|je|vou[s]|le|pass[e]."], ["Son poste est occupé.", "S{on}|pos|t[e]>t e[st]?t|o|ccu|pé."], ["Je le rappellerai plus tard.", "Je|le|ra|ppe|lle|rai|plu[s]|tar[d]."], ["Levez la jambe droite.", "Le|ve[z]|la|j{am}b[e]|droit[e]."], ["N'oubliez pas de souffler !", "N'ou|blie[z]|pa[s]|de|sou|ffle[r] !"], ["Allongez-vous par terre.", "A|ll{on}|ge[z]-vou[s]|par|terr[e]."], ["Viens avec moi !", "V{ien}[s]?z|a|vec|moi !"], ["Prends le ballon !", "Pr{en}[ds]|le|ba|ll{on} !"], ["Ne le mets pas dans ta bouche !", "Ne|le|me[ts]|pa[s]|d{an}[s]|ta|bouch[e] !"], ["Je n'ai pas cassé le plat !", "Je|n'ai|pa[s]|ca|ssé|le|pla[t] !"], ["Ce n'est pas moi !", "Ce|n'e[st]|pa[s]|moi !"], ["Je ne l'ai pas vu.", "Je|ne|l'ai|pa[s]|vu."], ["Je n'ai rien mangé.", "Je|n'ai|r{ien}|m{an}|gé."], ["Vous êtes libres vendredi soir ?", "Vou|s+z êt[es]|libr[es]|v{en}|dre|di|soir ?"], ["C'est gentil de nous inviter.", "C'e[st]|g{en}|ti[l]|de|nou|s+z {in}|vi|te[r]."], ["Je viendrai avec plaisir.", "Je|v{ien}|drai|a|vec|plai|sir."], ["Je suis vraiment désolé, je ne serai pas là.", "Je|sui[s]|vrai|m{en}[t]|dé|so|lé,|je|ne|se|rai|pa[s]|là."], ["Une autre fois, j'espère !", "U|n[e]>n autr[e]|foi[s],|j'es|pèr[e] !"], ["Tu es libre pour déjeuner ?", "Tu|e[s]|libr[e]|pour|dé|jeu|ne[r] ?"], ["On va déjeuner ?", "{On}|va|dé|jeu|ne[r] ?"], ["Vous pouvez lui dire que je serai en retard ?", "Vou[s]|pou|ve[z]|lui|dir[e]|que|je|se|rai|{en}|re|tar[d] ?"], ["Je m'en occupe tout de suite.", "Je|m'{en}|+n o|ccup[e]|tou[t]|de|suit[e]."], ["Ça t'ennuierait de répondre au téléphone ?", "Ça|t'{en}|nuie|rai[t]|de|ré|p{on}|dr[e]>dr au|té|lé|phon[e] ?"], ["Et si on faisait un pique-nique ?", "E[t]|si|{on}|fai|sai[t]?t|{un}|piqu[e]-niqu[e] ?"], ["On pourrait aller dans la forêt.", "{On}|pour|rai[t]?t|a|lle[r]|d{an}[s]|la|fo|rê[t]."], ["Bonne idée !", "Bo|nn[e]>n i|dé[e] !"], ["Qu'est-ce que tu dirais d'un café ?", "Qu'e[st]-c[e]|que|tu|di|rai[s]|d'{un}|ca|fé ?"], ["Je voudrais quelque chose pour la digestion.", "Je|vou|drai[s]|quelqu[e]|chos[e]|pour|la|di|ges|ti{on}."], ["Vous avez de la fièvre ?", "Vou|s+z a|ve[z]|de|la|fièvr[e] ?"], ["Il tousse et il a mal à la gorge.", "Il|tou|ss[e]>s e[t]=t|i|l>l a|ma|l>l à|la|gorg[e]."], ["Qu'est-ce qui vous est arrivé ?", "Qu'e[st]-c[e]|qui|vou|s+z e[st]?t|a|rri|vé ?"], ["Je me suis cassé la jambe.", "Je|me|sui[s]|ca|ssé|la|j{am}b[e]."], ["Je suis tombée dans l'escalier.", "Je|sui[s]|t{om}|bé[e]|d{an}[s]|l'es|ca|lie[r]."], ["Qu'est-ce qui ne va pas ?", "Qu'e[st]-c[e]|qui|ne|va|pa[s] ?"], ["Je me suis fait mal à la cheville.", "Je|me|sui[s]|fai[t]|ma|l>l à|la|che|vill[e]."], ["Quand j'appuie là, ça fait mal ?", "Qu{an}[d]|j'a|ppui[e]|là,|ça|fai[t]|mal ?"], ["Je vais vous prescrire une radio.", "Je|vai[s]|vou[s]|pres|cri|r[e]>r un[e]|ra|dio."], ["J'aime bien sortir.", "J'aim[e]|b{ien}|sor|tir."], ["Je déteste faire la queue.", "Je|dé|test[e]|fair[e]|la|queu[e]."], ["J'ai horreur du cirque.", "J'ai|[h]o|rreur|du|cirqu[e]."], ["Je sais conduire.", "Je|sai[s]|c{on}|duir[e]."], ["Je connais bien les enfants.", "Je|co|nnai[s]|b{ien}|le|s+z {en}|f{an}[ts]."], ["Je suis libre tous les soirs.", "Je|sui[s]|libr[e]|tou[s]|le[s]|soir[s]."], ["Qu'est-ce que tu penses de ce projet ?", "Qu'e[st]-c[e]|que|tu|p{en}s[es]|de|ce|pro|je[t] ?"], ["À mon avis, c'est trop cher.", "À|m{on}|+n a|vi[s],|c'e[st]|tro[p]|cher."], ["Je trouve que c'est intéressant.", "Je|trouv[e]|que|c'e[s]|t+t {in}|té|re|ss{an}[t]."], ["Je viens d'arriver.", "Je|v{ien}[s]|d'a|rri|ve[r]."], ["Quelle bonne surprise !", "Quell[e]|bonn[e]|sur|pris[e] !"], ["Ça alors !", "Ça|a|lor[s] !"], ["Je suis étonné.", "Je|sui[s]?z|é|to|nné."], ["J'en suis sûr !", "J'{en}|sui[s]|sûr !"], ["Il sait ce qu'il veut.", "Il|sai[t]|ce|qu'il|veu[t]."], ["Ce qui est certain, c'est qu'il trouvera du travail.", "Ce|qui|e[st]|cer|t{ain},|c'e[st]|qu'il|trou|ve|ra|du|tra|vail."], ["Je ne me rappelle pas bien.", "Je|ne|me|ra|ppell[e]|pa[s]|b{ien}."], ["Il me semble que j'ai entendu du bruit.", "Il|me|s{em}bl[e]|que|j'ai|{en}|t{en}|du|du|brui[t]."], ["Vous n'êtes pas sorti ?", "Vou[s]|n'êt[es]|pa[s]|sor|ti ?"], ["Il était assez grand et brun.", "I|l>l é|tai[t]?t|a|sse[z]|gr{an}[d]=t|e[t]|br{un}."], ["Il portait des lunettes de soleil.", "Il|por|tai[t]|de[s]|lu|nett[es]|de|so|leil."], ["Quand il est arrivé, il faisait beau.", "Qu{an}|d+t i|l>l e[st]?t|a|rri|vé,|il|fai|sai[t]|beau."], ["Je n'ai rien remarqué de spécial.", "Je|n'ai|r{ien}|re|mar|qué|de|spé|cial."], ["Qu'il est beau, ce collier !", "Qu'i|l>l e[st]|beau,|ce|co|llier !"], ["Ça te va très bien.", "Ça|te|va|trè[s]|b{ien}."], ["Que tu es élégante !", "Que|tu|e[s]?z|é|lé|g{an}t[e] !"], ["J'ai une bonne nouvelle !", "J'ai|un[e]|bonn[e]|nou|vell[e] !"], ["Bravo ! Je te félicite !", "Bra|vo !|Je|te|fé|li|cit[e] !"], ["Toutes mes félicitations !", "Tout[es]|me[s]|fé|li|ci|ta|ti{on}[s] !"], ["Tout va bien.", "Tou[t]|va|b{ien}."], ["Courage ! Tu feras mieux la prochaine fois.", "Cou|rag[e] !|Tu|fe|ra[s]|mieu[x]|la|pro|chain[e]|foi[s]."], ["Ne t'inquiète pas.", "Ne|t'{in}|quièt[e]|pa[s]."], ["Ce n'est pas grave, c'est juste un match.", "Ce|n'e[st]|pa[s]|grav[e],|c'e[st]|jus|t[e]>t {un}|match."], ["Le match a été gagné par notre équipe.", "Le|ma|tch>ch a|é|té|ga|gné|par|no|tr[e]>tr é|quip[e]."], ["À cause de la pluie, le match est annulé.", "À|caus[e]|de|la|plui[e],|le|ma|tch>ch e[st]?t|a|nnu|lé."], ["Grâce à toi, nous avons gagné.", "Grâ|c[e]>s à|toi,|nou|s+z a|v{on}[s]|ga|gné."], ["Je ne suis pas d'accord.", "Je|ne|sui[s]|pa[s]|d'a|ccor[d]."], ["C'était magnifique !", "C'é|tai[t]|ma|gni|fiqu[e] !"], ["Quel beau spectacle !", "Quel|beau|spec|tacl[e] !"], ["J'ai adoré !", "J'ai|a|do|ré !"], ["Les acteurs sont extraordinaires.", "Le|s+z ac|teur[s]|s{on}[t]?t|ex|tra|or|di|nair[es]."], ["C'est un peu long, mais c'est génial.", "C'e[s]|t+t {un}|peu|l{on}[g],|mai[s]|c'e[st]|gé|nial."], ["Je suis impressionné.", "Je|sui[s]?z|{im}|pre|ssio|nné."]]);

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function renderAnnotated(entry, original, withSyllables) {
    var pos = 0;
    var out = '';
    var chunks = entry.split('|');
    for (var i = 0; i < chunks.length; i++) {
      var chunk = chunks[i];
      var plain = chunk
        .replace(/\{([^}]+)\}/g, '$1')
        .replace(/\[([^\]]+)\]/g, '$1')
        .replace(/([+?>=])([a-z]+)/g, '');
      var leadingSpace = '';
      if (i > 0 && pos < original.length && /\s/.test(original.charAt(pos)) && !/^\s/.test(plain)) {
        while (pos < original.length && /\s/.test(original.charAt(pos))) {
          leadingSpace += original.charAt(pos);
          pos++;
        }
      }
      var html = chunk.replace(/\{([^}]+)\}|\[([^\]]+)\]|([+?>=])([a-z]+)/g, function (_, nasal, silent, mark) {
        if (nasal) return '<span class="na">' + esc(nasal) + '</span>';
        if (silent) return '<span class="sl' + (withSyllables ? ' sylSl' : '') + '">' + esc(silent) + '</span>';
        if (mark === '+' || mark === '>') return '<span class="liaison" aria-hidden="true">‿</span>';
        return '';
      });
      if (withSyllables && i > 0) {
        out += '<span class="sylSep"> | </span>' + html;
      } else {
        out += leadingSpace + html;
      }
      pos += plain.length;
    }
    return out;
  }

  function formatWordParts(core, sylSl) {
    if (/^monsieurs?$/i.test(core)) {
      var rIdx = core.toLowerCase().lastIndexOf('r');
      return {
        stem: core.slice(0, rIdx),
        silentTail: core.slice(rIdx, rIdx + 1) + core.slice(rIdx + 1),
        directHtml: esc(core.slice(0, rIdx)) + '<span class="sl' + (sylSl ? ' sylSl' : '') + '">' + esc(core.slice(rIdx)) + '</span>'
      };
    }
    var silentTail = '';
    var stem = core;
    if (core.length > 3 && /(?:ent|es)$/i.test(core) && !/^(?:les|des|mes|tes|ses|ces|nos|vos|est)$/i.test(core)) {
      var sm = core.match(/^(.*?)(ent|es)$/i);
      stem = sm[1];
      silentTail = sm[2];
    } else if (core.length > 2 && /[stdxzp]$/i.test(core) && !/^(?:est|et|avec|bus|fils|ours|plus|tous|six|dix)$/i.test(core)) {
      stem = core.slice(0, -1);
      silentTail = core.slice(-1);
    } else if (core.length > 2 && /e$/i.test(core) && !/^(?:je|me|te|se|le|de|ne|ce|que)$/i.test(core)) {
      stem = core.slice(0, -1);
      silentTail = core.slice(-1);
    }
    return { stem: stem, silentTail: silentTail };
  }

  function colorSegment(seg, nextCharInWord) {
    var html = '';
    var reNasal = /(oin|ain|aim|ein|an|am|en|em|in|im|on|om|un|um)/gi;
    var last = 0, match;
    while ((match = reNasal.exec(seg)) !== null) {
      var afterPos = match.index + match[0].length;
      var after = afterPos < seg.length ? seg.charAt(afterPos) : nextCharInWord;
      var isNasal = !after || !/[aeiouyàâäéèêëîïôöùûüÿhnm]/i.test(after);
      if (!isNasal) continue;
      html += esc(seg.slice(last, match.index));
      html += '<span class="na">' + esc(match[0]) + '</span>';
      last = match.index + match[0].length;
    }
    html += esc(seg.slice(last));
    return html;
  }

  function renderHeuristicWord(word) {
    var m = word.match(/^([^\p{L}]*)([\p{L}'’-]+)([^\p{L}]*)$/u);
    if (!m) return esc(word);
    var pre = m[1], core = m[2], post = m[3];
    var parts = formatWordParts(core, false);
    if (parts.directHtml) return esc(pre) + parts.directHtml + esc(post);
    var html = colorSegment(parts.stem, parts.silentTail.charAt(0));
    if (parts.silentTail) html += '<span class="sl">' + esc(parts.silentTail) + '</span>';
    return esc(pre) + html + esc(post);
  }

  function splitFrenchSyllables(stem) {
    if (stem.length <= 3) return [stem];
    var V = /[aeiouyàâäéèêëîïôöùûüÿœæ]/i;
    var C = /[^aeiouyàâäéèêëîïôöùûüÿœæ'’-]/i;
    var CLUSTERS = /^(?:bl|br|ch|cl|cr|dr|fl|fr|gl|gr|gn|ph|pl|pr|qu|th|tr|vr)/i;
    var syls = [];
    var cur = '';
    for (var i = 0; i < stem.length; i++) {
      var ch = stem.charAt(i);
      cur += ch;
      if (ch === '-' || ch === "'" || ch === '’') {
        if (cur.length > 0 && i < stem.length - 1) {
          if (cur.length >= 2) { syls.push(cur); cur = ''; }
        }
        continue;
      }
      // Split after a vowel cluster when followed by CV or CCV
      if (V.test(ch) && i + 1 < stem.length && !V.test(stem.charAt(i + 1))) {
        var rest = stem.slice(i + 1);
        var restV = rest.search(V);
        if (restV > 0) {
          // Vowel follows ahead: decide consonant split
          if (restV === 1) {
            // V-CV (unless single C + apostrophe)
            if (cur.length >= 1 && rest.length >= 2) {
              syls.push(cur);
              cur = '';
            }
          } else if (restV === 2 && CLUSTERS.test(rest)) {
            syls.push(cur);
            cur = '';
          } else if (restV >= 2 && C.test(rest.charAt(0))) {
            // VC-CV: keep first consonant with current syllable
            cur += stem.charAt(i + 1);
            i++;
            if (i + 1 < stem.length) {
              syls.push(cur);
              cur = '';
            }
          }
        }
      }
    }
    if (cur) {
      if (syls.length > 0 && /^[^aeiouyàâäéèêëîïôöùûüÿœæ]+$/i.test(cur)) {
        syls[syls.length - 1] += cur;
      } else {
        syls.push(cur);
      }
    }
    return syls.length ? syls : [stem];
  }

  function syllabifyHeuristicWord(word) {
    var m = word.match(/^([^\p{L}]*)([\p{L}'’-]+)([^\p{L}]*)$/u);
    if (!m) return esc(word);
    var pre = m[1], core = m[2], post = m[3];
    var parts = formatWordParts(core, true);
    if (parts.directHtml) return esc(pre) + parts.directHtml + esc(post);
    var rawSyls = splitFrenchSyllables(parts.stem);
    var offset = 0;
    var rendered = rawSyls.map(function (syl, idx) {
      var nextCh = (idx < rawSyls.length - 1) ? rawSyls[idx + 1].charAt(0) : parts.silentTail.charAt(0);
      var out = colorSegment(syl, nextCh);
      offset += syl.length;
      if (idx === rawSyls.length - 1 && parts.silentTail) {
        out += '<span class="sl sylSl">' + esc(parts.silentTail) + '</span>';
      }
      return out;
    });
    return esc(pre) + rendered.join('<span class="sylSep"> | </span>') + esc(post);
  }

  function render(sentence, enabled) {
    if (!enabled) return esc(sentence);
    var entry = MAP.get(sentence);
    if (entry) return renderAnnotated(entry, sentence, false);
    return String(sentence).split(' ').map(renderHeuristicWord).join(' ');
  }

  function syllables(sentence, enabled) {
    if (!enabled) return esc(sentence);
    var entry = MAP.get(sentence);
    if (entry) return renderAnnotated(entry, sentence, true);
    var parts = String(sentence).split(' ');
    var out = '';
    for (var i = 0; i < parts.length; i++) {
      var tok = parts[i];
      if (!tok) continue;
      if (/^[?!:;»«.,…]+$/.test(tok)) {
        out += (out ? ' ' : '') + esc(tok);
      } else {
        out += (out ? '<span class="sylSep"> | </span>' : '') + syllabifyHeuristicWord(tok);
      }
    }
    return out;
  }

  window.COMM_PRON = {
    count: MAP.size,
    render: render,
    syllables: syllables
  };
})();
