# La recette des vidéos IA virales, décortiquée (09/12/2026)

10 TikTok IA virales (1,8 M à 94 M vues) comparées à 2 Reels à nous : « Il a entouré la date » (notre meilleur) et « Le secret de ma sœur » (moyen).
Méthode, sans rien regarder ni écouter à l'écran :
- vidéos récupérées depuis leur page publique (`recuperer.py`, sans yt-dlp) ;
- transcription par le Whisper local de Voicebox (`analyser.py`), d'abord en entier, puis par fenêtres de 3 s pour situer les phrases dans le temps ;
- coupes de plans mesurées par ffmpeg (seuil 0,3) ;
- images à 0 ; 0,5 ; 1 ; 2 ; 3 ; 4 et 5 s, regardées une par une.

Limites :
- La transcription est le petit modèle de Whisper, déformé par la musique (mots inventés, boucles du type « wrestling », retirées). Le sens est fiable, le mot à mot ne l'est qu'à peu près. Les horodatages sont à ± 3 s.
- Le seuil de coupe 0,3 ne compte pas les plans qui se transforment sans coupe nette (animation continue), donc certaines vidéos affichent 1 à 4 « plans » alors que l'image change sans arrêt.

## 1. Les chiffres

| Vidéo | Vues | Partages | % partages | Durée | Plans détectés | Plan moyen | Type |
|---|---|---|---|---|---|---|---|
| 01 She Stole Youth | 94,3 M | 133 900 | 0,14 % | 111 s | 41 | 2,7 s | feuilleton, fruits humains |
| 02 L'honnêteté de la banane (FR) | 11,4 M | 17 400 | 0,15 % | 60 s | 1 | (animation continue) | feuilleton, fruits humains |
| 03 Une sœur en or (FR) | 7,5 M | 8 400 | 0,11 % | 70 s | 12 | 5,8 s | feuilleton, fruits humains |
| 04 Le diamant (FR) | 8,1 M | 11 800 | 0,15 % | 76 s | 3 | (animation continue) | feuilleton, fruits humains |
| 05 10/10 (sœurs notées) | 43,5 M | 37 800 | 0,09 % | 73 s | 13 | 5,6 s | feuilleton, fruits humains |
| 06 Les raisins qui font pousser les cheveux | 20,1 M | 30 000 | 0,15 % | 79 s | 2 | (animation continue) | feuilleton, fruits humains |
| 07 Une belle-mère méchante (FR) | 5,0 M | 3 000 | 0,06 % | 66 s | 4 | (animation continue) | conte africain, personnages stylisés |
| 08 Belle-mère méchante partie 2 (FR) | 2,4 M | 3 200 | 0,13 % | 118 s | 4 | (animation continue) | drame familial réaliste |
| 09 Grandma is out of control | 1,8 M | 100 500 | **5,6 %** | 7 s | 1 | 7 s | sketch d'une réplique, réaliste |
| 10 Belle-mère / fils (la gifle) | 3,7 M | 31 800 | **0,86 %** | 62 s | 32 | 1,9 s | drame à morale, réaliste |
| **Nous : Il a entouré la date** | ~130 | 0 | 0 % | 20 s | 9 | 2,2 s | duo 3D, raconté |
| **Nous : Le secret de ma sœur** | ~130 | 0 | 0 % | 20 s | 5 | 4,0 s | motion, raconté |

Les deux vidéos les plus partagées en proportion ne sont pas des feuilletons :
- la 09, une réplique méchante et absurde de mamie en 7 s ;
- la 10, une morale de couple à transmettre (« Tag someone who needs to hear this »).

Un sketch qu'on envoie à quelqu'un fait partager, un feuilleton fait regarder.

**Le rythme des coupes n'est pas ce qui nous manque** : notre plan moyen (2,2 à 4 s) est déjà dans la fourchette des virales (1,9 à 5,8 s). Plusieurs virales n'ont presque aucune coupe : c'est l'action dans l'image qui bouge sans arrêt.

## 2. Seconde par seconde, les 5 premières secondes

| Vidéo | 0 s (1re image) | 0,5 → 2 s | 3 → 5 s | 1re phrase dite |
|---|---|---|---|---|
| 01 | Une femme-pastèque obèse pendue à une barre au-dessus d'une marmite, une femme-banane squelettique à côté, dans un labo | Elle commence à fondre en gelée verte dans la marmite | Elle est mince, la marmite est pleine de gelée verte | Cris, « Good, keep going! » (aucun texte à l'écran) |
| 02 | Un patron-grenade tend une enveloppe « PAIEMENT » à un mineur-banane, liasses de billets sur la table | Sous-titre 1 mot : LE / DE / ARRIVÉ | RASSEMBLEZ-VOUS / VOS, puis noir | « Le jour de paye est arrivé. » |
| 03 | Une mère-banane en robe verte entre deux filles, des seaux d'or et de boue | Elle verse l'or sur une fille (TOI / ALLER / RICHE) | Une fille est en or, l'autre attend la boue (TU / DE) | « Toi, tu vas aller dans une école riche, je t'aime. Toi… école de pauvre, je te déteste. » |
| 04 | Au bord d'une falaise au coucher du soleil, une femme tend la main à un homme suspendu qui tient un diamant | DONNE-MOI / DIAMANT / ET / PROMIS | Elle prend le diamant… et le lâche (PAS) | « Donne-moi ce diamant mon cœur, et je te remonte, promis. » |
| 05 | Maternité, des notes au-dessus des têtes : la mère « 8/10 », le médecin « 6/10 », un bébé « 10/10 », l'autre bébé caché sous ses cheveux | La mère touche le bébé 10/10 | Elle désigne l'autre bébé, celui qu'on ne voit pas | « Doctor, she's a 10 out of 10! Why can't I see her sister's number? » |
| 06 | Un mari-concombre chauve qui dort à côté de sa femme-raisin | Les cheveux lui poussent | Il se réveille avec des cheveux : SINCE WHEN DO YOU HAVE HAIR | « Since when do you have hair? » |
| 07 | La belle-mère tend un pagne noir à la belle-fille, devant toute la famille | « prends ce / pagne / tant qu'il » | « ne rentres / d'accord belle-mère / marigot » | « Prends ce pagne. Tant qu'il n'est pas blanc, tu ne rentres pas. » |
| 08 | Une famille à table, plan fixe réaliste | Plan fixe, aucun texte | Plan fixe | « Pourquoi la nourriture de David est-elle si petite ? » |
| 09 | Bandeau « Wait… what did grandma just say 😂😂💀 » au-dessus, deux mamies au lit, sous-titres karaoké en dessous | WHY YOU SMILING / LIKE THAT | TO TAKE THESE / AND GUM YOU / MCDONALD'S SOFT SERVE CONE | « Why you smile like that? » (la chute à 3–5 s) |
| 10 | Un homme gifle sa femme en robe rouge dans un salon de palais | MY SON SLAP / YOUR WIFE (la mère est entre eux) | Il gifle, elle pleure : HONEY WHY | « My son, slap your wife! » |
| **Nous : entouré la date** | Grand titre « Mon mari m'a demandé si ça sert à quelque chose » + « ÇA SERT À QUOI ? », fond rose pâle, personnage coupé au bord | Martine masque sur le visage, sous-titre | Le mari arrive : « Je lui ai répondu : dans un mois » | « Mon mari m'a demandé si ce truc servait à quelque chose. » |
| **Nous : secret de ma sœur** | Fond rose presque vide, personnage qui entre par le bas, pas encore de titre | Titre « MA SŒUR A 56 ANS. ELLE A ROUGI. » + Martine en buste | Martine raconte, rien ne se passe à l'image | « Ma sœur a 56 ans. » |

## 3. La structure de chaque feuilleton

| Vidéo | Méchant / injustice | 1er retournement | Fin de la partie |
|---|---|---|---|
| 01 | 0 s : on « vide » une femme de sa graisse pour une crème | ~75 s : « Elle m'a utilisée, elle a gardé tout le profit » | Vengeance en marche, pas résolue (cliffhanger) |
| 02 | ~30 s : la femme du patron garde l'argent rendu par l'ouvrier honnête | ~15 s : le patron avoue que c'est un test (« s'il le rend, je le nomme directeur ») | 60 s : l'ouvrier, accusé de vol, montre une preuve : « Regardez ça ! », coupé net (cliffhanger) |
| 03 | 0 s : « Toi, je t'aime / toi, je te déteste » | ~57–66 s : la fille en or ne doit pas toucher l'eau… et a cours de natation | « Comment je vais faire ? » (cliffhanger) |
| 04 | 0 s : sa femme le lâche dans le vide pour un diamant | ~9 s : il tombe dans une mine de diamants | 72 s : l'ex-femme entre dans sa bijouterie et demande le prix (cliffhanger) |
| 05 | 0 s : une sœur 10/10, l'autre cachée et rejetée | ~30–36 s : le garçon populaire s'intéresse à la sœur cachée | 66–72 s : « J'ai 18 ans demain, je vais enfin voir ma note » + « To be continued » |
| 06 | Pas de méchant : un don magique (ses raisins font pousser les cheveux) | ~27 s : il décide de les vendre | 72 s : « Ils ne repoussent pas » (cliffhanger) |
| 07 | 0 s : la belle-mère exige un pagne blanc | ~18–24 s : une inconnue magique l'aide | Un arbre qui parle lui demande de l'aide (cliffhanger) |
| 08 | 0 s : l'enfant mal nourri, puis 15–24 s : enfermé dehors la nuit | ~54–90 s : le « masque » (monstre) le trouve et l'épargne | Prière, nouveau jour (suite promise) |
| 10 | 0 s : « Mon fils, gifle ta femme » | ~18 s : la mère révèle que c'était un test | Morale (« ta femme, tu la protèges »), résolue |
| 09 | 0 s : la question innocente | 3 s : la réplique méchante | Fin à 7 s, on relance la vidéo |

**La règle commune** :
- l'injustice ou le méchant est à l'image dès la 1re image, dans 9 virales sur 10 ;
- le 1er retournement arrive entre 3 et 30 s ;
- la partie s'arrête sur une question non résolue.

## 4. Ce qui est commun aux virales

1. **La 1re image est déjà le milieu de l'action**, et elle est spectaculaire : une falaise, une gifle, de l'or versé sur un enfant, une femme qui fond, des notes au-dessus des têtes. Pas d'intro, pas de titre, pas de personnage qui entre.
2. **Une idée visuelle qu'on comprend sans le son** : fruits-humains, note sur la tête, une fille en or et l'autre en boue, des cheveux qui poussent. Ça se transforme à l'image dans les 5 premières secondes.
3. **On montre, on ne raconte pas** : 100 % de dialogue entre personnages, aucune narratrice. La 1re phrase est un ordre, une injustice ou une accusation dite à quelqu'un (« Prends ce pagne… tu ne rentres pas », « Gifle ta femme », « Toi je t'aime, toi je te déteste »).
4. **Des émotions extrêmes et simples** : cruauté, trahison, injustice entre sœurs, belle-mère méchante, argent. Le spectateur veut voir le méchant puni.
5. **Peu de texte** : un seul mot de sous-titre à la fois, en gros au centre, ou rien du tout. Pas de bandeau titre, sauf le sketch 09 qui a une phrase d'appel (« Wait… what did grandma just say »).
6. **Le format** :
   - Long, 60 à 118 s, en « Partie 1 / Partie 2 » qui finissent sur un cliffhanger : on s'abonne pour la suite.
   - Ou très court (7 s), une réplique qui fait partager.
7. **Une image riche** : 3D façon film d'animation, saturée, détaillée, plein cadre, avec les personnages en grand.

## 5. Ce qui nous manque le plus (comparaison chiffrée)

| | Virales | Nous |
|---|---|---|
| 1re image | action et conflit déjà visibles (10 sur 10 hors 08) | bandeau titre, fond rose pâle, personnage petit, coupé ou qui entre |
| Texte à l'écran | 1 mot à la fois, ou rien | titre fixe + mot-clé + sous-titres : 3 blocs de texte |
| Qui parle | les personnages entre eux, au présent | Martine raconte ce qui s'est passé (« Mon mari m'a demandé… ») |
| 1re phrase | un ordre ou une injustice dite à quelqu'un | une phrase de récit |
| Moment du 1er retournement | 3 à 30 s | 5–8 s (« dans un mois »), sans enjeu fort |
| Enjeu | injustice, argent, trahison, humiliation | petite gêne du quotidien, enjeu faible |
| Idée visuelle | une transformation magique ou un objet absurde | le masque, montré mais qui ne fait rien d'extraordinaire |
| Fin | cliffhanger (« partie 2 ») ou réplique à envoyer | question au public (« Et vous ? ») |
| Durée | 60–118 s (feuilleton) ou 7 s (réplique) | 16–20 s, entre les deux |
| Plan moyen | 1,9 à 5,8 s | 2,2 à 4 s, **comparable** |

**Ce qui nous manque le plus** :
- On raconte au lieu de montrer une scène qui oppose deux personnes.
- Il n'y a pas de vrai conflit ou d'injustice à l'image dès la 1re seconde.
- Notre 1re image est un titre sur fond pâle.

Le rythme n'est pas le problème.

## 6. Ce qu'on pourrait tester (à valider par axel)

- **A. Feuilleton « la belle-mère qui se moque du masque »** :
  - 45–70 s, en parties ;
  - la 1re image montre la belle-mère qui arrache le masque des mains de Martine devant la famille (« À ton âge, c'est de l'argent jeté ») ;
  - retournement vers 15–20 s ;
  - fin de partie sur un cliffhanger (« Le lendemain, c'est elle qu'on a surprise avec… »).
- **B. Réplique de 7 s** :
  - deux mamies au lit, une réplique méchante et drôle sur le masque, bandeau « Attends… qu'est-ce qu'elle vient de dire 😂 » ;
  - but : le partage.
- **C. Pour toutes les vidéos** :
  - supprimer le bandeau titre fixe ;
  - sous-titres 1 mot à la fois au centre ;
  - 1re image = la scène de conflit en plein cadre ;
  - que des dialogues, plus de narratrice.

Fichiers :
- `analyse/<vidéo>/` : transcription horodatée (.json) + images à 0 ; 0,5 ; 1 ; 2 et 3 s.
- `videos/` : les 12 vidéos.
- `infos.jsonl` : vues, partages et légendes au 09/12.
