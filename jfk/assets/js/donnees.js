/* Dossier JFK — données.
   Tout ce qui vient du rapport porte une référence de page (p. X) ; ce qui vient d'ailleurs porte sa propre source.
   Citations traduites en français par nos soins ; l'original anglais est donné quand il est court. */
var JFK = window.JFK = {};

/* ————— Les 11 déclarations officielles (chapitre 3, p. 14-25) ————— */
JFK.types = {
  seul:    { nom: "Conclut au tireur seul" },
  complot: { nom: "Conclut ou plaide le complot" },
  recit:   { nom: "Cadre le récit, sans enquêter" },
  neutre:  { nom: "Ne tranche pas, expose les failles" }
};
JFK.declarations = [
  { id: "katzenbach", court: "Mémo Katzenbach", an: "1963", date: "25 novembre 1963", titre: "Mémo Katzenbach", type: "recit", pages: "p. 15",
    qui: "Nicholas Katzenbach, numéro deux du ministère de la Justice, écrit à Bill Moyers, conseiller du président Johnson.",
    dit: "Le jour des funérailles, alors que l’enquête du FBI commence à peine, le mémo fixe l’objectif : convaincre le public qu’Oswald est l’assassin et qu’il n’a pas de complices en liberté.",
    apres: "Le mémo n’est rendu public qu’en 1994. Les sceptiques y lisent une conclusion écrite d’avance. Katzenbach a expliqué qu’il voulait couper court à des rumeurs dangereuses (complot communiste ou complot d’extrême droite) qui risquaient de dégénérer en crise internationale.",
    cit: { fr: "Le public doit être convaincu qu’Oswald était l’assassin ; qu’il n’avait pas de complices encore en liberté.", en: "The public must be satisfied that Oswald was the assassin; that he did not have confederates who are still at large.", de: "Mémo Katzenbach, 25 novembre 1963" },
    src: { t: "Témoignage de Katzenbach devant le HSCA (Mary Ferrell Foundation)", u: "https://maryferrell.org/xdoc/954#relPageId=647" } },
  { id: "warren", court: "Rapport Warren", an: "1964", date: "27 septembre 1964", titre: "Rapport Warren", type: "seul", pages: "p. 15-16",
    qui: "Commission présidentielle créée par le décret 11130 de Lyndon Johnson. Président : Earl Warren, juge en chef de la Cour suprême. Sept membres, dont l’ancien directeur de la CIA Allen Dulles et le futur président Gerald Ford.",
    dit: "888 pages et 26 volumes d’annexes. Lee Harvey Oswald a tiré trois coups de feu depuis le 6ᵉ étage du dépôt de livres scolaires. Aucune preuve qu’Oswald ou Jack Ruby aient fait partie d’un complot. Une seule balle (la pièce CE 399) aurait traversé Kennedy puis blessé le gouverneur Connally.",
    apres: "La Commission dépendait presque entièrement du FBI pour enquêter et de la CIA pour le renseignement. Elle ne dit rien de la surveillance d’Oswald par la CIA de 1959 à 1963. Le rapport mentionne la CIA quatorze fois, toujours favorablement.",
    cit: { fr: "La Commission n’a trouvé aucune preuve que Lee Harvey Oswald ou Jack Ruby ait fait partie d’un quelconque complot, intérieur ou étranger.", en: "The Commission found no evidence that either Lee Harvey Oswald or Jack Ruby was part of any conspiracy, domestic or foreign.", de: "Rapport Warren, chapitre 1" },
    src: { t: "Rapport Warren, texte intégral (Archives nationales)", u: "https://www.archives.gov/research/jfk/warren-commission-report" } },
  { id: "depeche", court: "Dépêche de la CIA", an: "1967", date: "1ᵉʳ avril 1967", titre: "Dépêche CIA 1035-960", type: "recit", pages: "p. 16-17",
    qui: "Directive interne de la CIA, diffusée sous la direction de Richard Helms à ses antennes dans le monde.",
    dit: "Ce n’est pas une enquête. La dépêche demande aux agents d’utiliser leurs contacts et leurs relais dans la presse pour répondre aux critiques du rapport Warren et les discréditer.",
    apres: "Deux de ses affirmations étaient fausses, selon le rapport. « Aucune preuve nouvelle n’est apparue » : en 1975, on apprend que la CIA avait caché à la Commission ses projets d’assassinat de Fidel Castro. Oswald « inconnu de tout service de renseignement » : son dossier à la CIA dit le contraire. Le rapport précise aussi que la dépêche n’a pas inventé l’expression « théorie du complot », contrairement à une légende d’Internet.",
    cit: { fr: "Le but de cette dépêche est de fournir de quoi contrer et discréditer les affirmations des théoriciens du complot.", en: "The aim of this dispatch is to provide material countering and discrediting the claims of the conspiracy theorists.", de: "Dépêche 1035-960, obtenue par le New York Times en 1976" },
    src: { t: "Cote aux Archives nationales : RIF 104-10406-10110", u: null } },
  { id: "clark", court: "Panel Clark", an: "1969", date: "Janvier 1969", titre: "Panel Clark", type: "seul", pages: "p. 18",
    qui: "Quatre médecins réunis par le ministre de la Justice Ramsey Clark : Carnes, Fisher, Morgan et Moritz.",
    dit: "Première expertise indépendante des photos et radiographies de l’autopsie. Elle confirme deux balles tirées d’en haut et de l’arrière.",
    apres: "Le panel place pourtant l’orifice d’entrée dans le crâne environ 10 cm plus haut que les médecins de l’autopsie. Cet écart nourrit la controverse médicale depuis.",
    cit: null,
    src: { t: "Sixth Floor Museum, fiche « Clark Panel »", u: "https://www.jfk.org/timeline-events/clark-panel/" } },
  { id: "shaw", court: "Procès Shaw", an: "1969", date: "Procès en 1969 (inculpation en 1967)", titre: "Louisiane c. Clay Shaw", type: "complot", pages: "p. 18-19",
    qui: "Jim Garrison, procureur de La Nouvelle-Orléans, poursuit l’homme d’affaires Clay Shaw pour complot en vue d’assassiner le président.",
    dit: "C’est le seul procès pénal jamais tenu sur l’assassinat. Garrison plaide un coup d’État mené par des éléments de l’appareil de sécurité et leurs alliés cubains anticastristes. Shaw est acquitté en moins d’une heure.",
    apres: "L’accusation reposait sur des témoignages jugés peu fiables. Le gouvernement fédéral n’a répondu à aucune assignation de Garrison. Selon le rapport, un mémo d’un historien de la CIA rendu public en 1992 indique que Shaw avait bien été un contractuel rémunéré de l’Agence jusqu’en 1956, ce qu’elle niait. La plaidoirie de Garrison a inspiré le film <i>JFK</i> (1991).",
    cit: { fr: "Que justice soit faite, le ciel dût-il s’écrouler.", en: "Fiat justitia ruat caelum — let justice be done though the heavens fall.", de: "Jim Garrison, plaidoirie finale" },
    src: { t: "Mémo McDonald du 10 février 1992 (Mary Ferrell Foundation)", u: "https://www.maryferrell.org/xdoc/7302?docId=7302#relPageId=3" } },
  { id: "rockefeller", court: "Rockefeller", an: "1975", date: "Juin 1975", titre: "Commission Rockefeller", type: "seul", pages: "p. 19",
    qui: "Commission créée par le président Gerald Ford et présidée par le vice-président Nelson Rockefeller. Directeur : David Belin, ancien de l’équipe Warren.",
    dit: "Chargée des abus de la CIA sur le sol américain, elle ajoute l’assassinat à son programme après la première diffusion télévisée du film de Zapruder. Elle ne trouve « aucune preuve crédible » d’une implication de la CIA et confirme deux balles tirées de l’arrière.",
    apres: "La Maison-Blanche lui a retiré le dossier des projets d’assassinat de dirigeants étrangers pour le confier au Sénat. Le rapport la décrit aujourd’hui comme une enquête « limitée et contrôlée ».",
    cit: null,
    src: { t: "National Security Archive : la Maison-Blanche de Ford a modifié le rapport Rockefeller", u: "https://nsarchive.gwu.edu/briefing-book/intelligence/2016-02-29/gerald-ford-white-house-altered-rockefeller-commission-report" } },
  { id: "church", court: "Church", an: "1976", date: "Avril 1976", titre: "Commission Church (Livre V)", type: "neutre", pages: "p. 19-21",
    qui: "Commission d’enquête du Sénat sur les activités de renseignement, présidée par Frank Church. 150 personnes y travaillent.",
    dit: "Elle ne refait pas l’enquête Warren. Elle examine comment le FBI et la CIA ont travaillé, et ce qu’ils ont caché à la Commission. Elle ne trouve pas de preuve d’un complot.",
    apres: "Son constat est sévère : l’enquête d’origine était « déficiente ». Le directeur du FBI, J. Edgar Hoover, avait ordonné de conclure vite. La CIA n’avait pas révélé ses opérations pour tuer Castro, si bien que la piste d’une vengeance cubaine n’a jamais été étudiée. La question passe de « qui a tué JFK ? » à « qui est responsable des circonstances dans lesquelles il a été tué ? ».",
    cit: { fr: "Ces éléments indiquent que l’enquête sur l’assassinat était déficiente.", en: "This evidence indicates that the investigation of the assassination was deficient.", de: "Commission Church, Livre V, 1976" },
    src: { t: "Livre V du rapport Church (Sénat des États-Unis, PDF)", u: "https://www.intelligence.senate.gov/wp-content/uploads/2024/08/sites-default-files-94755-v.pdf" } },
  { id: "hsca", court: "HSCA", an: "1979", date: "1979", titre: "Rapport du HSCA", type: "complot", pages: "p. 21",
    qui: "Commission spéciale de la Chambre des représentants sur les assassinats (1976-1978), présidée par Louis Stokes. Conseiller principal : G. Robert Blakey.",
    dit: "Oswald a tiré trois coups de feu, dont deux ont atteint le président. Mais l’analyse d’un enregistrement radio de la police conduit la commission à une « haute probabilité » de deux tireurs. Sa conclusion : Kennedy a « probablement été assassiné à la suite d’un complot ». Elle écarte l’URSS, Cuba, la CIA, le FBI et le Secret Service en tant qu’institutions.",
    apres: "La preuve acoustique est contestée presque aussitôt. En 1982, un comité de l’Académie nationale des sciences conclut que les sons ont été enregistrés environ une minute après les tirs. Le rapport juge cette réfutation elle-même discutable. Les archives de la commission sont scellées jusqu’en 2029, ce qui déclenchera la loi de 1992.",
    cit: { fr: "Le président John F. Kennedy a probablement été assassiné à la suite d’un complot.", en: "President John F. Kennedy was probably assassinated as a result of a conspiracy.", de: "HSCA, résumé des conclusions, 1979" },
    src: { t: "Rapport du HSCA (Archives nationales)", u: "https://www.archives.gov/research/jfk/select-committee-report" } },
  { id: "justice", court: "Lettre de la Justice", an: "1988", date: "Septembre 1988", titre: "Lettre de clôture du ministère de la Justice", type: "seul", pages: "p. 21-22",
    qui: "Le ministère de la Justice répond à la commission judiciaire de la Chambre sur les suites à donner au rapport du HSCA.",
    dit: "S’appuyant sur l’Académie des sciences et sur le FBI, le ministère conclut qu’aucune « preuve convaincante » ne soutient la thèse d’un complot. Il n’y aura pas de nouvelle enquête.",
    apres: "C’est le dernier jugement formel du pouvoir exécutif. Il contredit la dernière conclusion d’enquête du Congrès et rétablit le tireur seul comme position de travail du gouvernement.",
    cit: null,
    src: { t: "Washington Post, 5 septembre 1988", u: "https://www.washingtonpost.com/archive/politics/1988/09/05/assassination-probes-over-us-says/7fe8b1bf-e881-4088-afe1-5cfd57c83388/" } },
  { id: "arrb", court: "ARRB", an: "1998", date: "Septembre 1998", titre: "Rapport final de l’ARRB", type: "neutre", pages: "p. 22",
    qui: "Commission indépendante de cinq civils créée par la loi de 1992, présidée par le juge John Tunheim. Équipe de 25 personnes, de 1994 à 1998.",
    dit: "Son mandat n’est pas d’enquêter mais de rendre publics les documents. Elle fait verser au moins 319 106 documents aux Archives nationales et interroge sous serment quinze témoins de l’autopsie.",
    apres: "Aucun verdict, par construction. Ces dépositions « clarifient et compliquent à la fois » les conclusions des enquêtes précédentes.",
    cit: { fr: "Notre mandat n’était pas d’enquêter une fois de plus sur l’assassinat, mais de rendre publics autant de documents que possible.", en: "[Our] mandate was not to investigate once again the assassination, but to release as many of these heavily restricted documents as possible.", de: "ARRB, rapport final, 1998" },
    src: { t: "Rapport final de l’ARRB (Archives nationales)", u: "https://www.archives.gov/research/jfk/review-board/report" } },
  { id: "robarge", court: "Historien de la CIA", an: "2013", date: "Septembre 2013, déclassifié en 2014", titre: "Étude de l’historien de la CIA", type: "neutre", pages: "p. 22-23",
    qui: "David Robarge, historien en chef de la CIA, dans la revue interne <i>Studies in Intelligence</i>.",
    dit: "C’est le récit le plus franc de l’Agence sur son propre rôle. Il reconnaît que la CIA a caché à la Commission Warren ses projets contre Castro et des informations sur le transfuge soviétique Nosenko.",
    apres: "L’article reste en partie caviardé. La CIA a refusé en 2026 de lever ces passages, au motif qu’il ne relève ni de la loi de 1992 ni du décret 14176.",
    cit: { fr: "Le directeur McCone a bien eu sa place dans une « dissimulation bénigne » […]. Il a contribué à tenir les sujets explosifs hors de l’ordre du jour de la Commission et à la concentrer sur ce que l’Agence tenait alors pour la « meilleure vérité » : Lee Harvey Oswald […] avait agi seul.", en: "Director McCone did have a place in a “benign cover-up” […]. The DCI was complicit in keeping incendiary and diversionary issues off the commission’s agenda and focusing it on what the Agency believed at the time was the “best truth”: that Lee Harvey Oswald, for as yet undetermined motives, had acted alone in killing John Kennedy.", de: "David Robarge, 2013" },
    src: { t: "Studies in Intelligence, vol. 57, nᵒ 3, document CIA C06185413", u: null } }
];

/* ————— Les 7 divulgations (chapitre 4, p. 26-43) ————— */
JFK.preuves = {
  etabli:   "Établi par un document",
  temoin:   "Témoignage",
  interp:   "Interprétation du rapport",
  conteste: "Contesté ou à nuancer"
};
JFK.preuvesCourt = { etabli: "Document", temoin: "Témoignage", interp: "Interprétation", conteste: "Contesté" };
JFK.revelations = [
  { n: 1, id: "ampleur", pages: "p. 26-28",
    titre: "La CIA de 1963 était bien plus étendue qu’on ne l’avait dit",
    phrase: "Près de la moitié des « diplomates » politiques américains étaient en réalité des agents. Aucune enquête n’avait eu ce tableau complet.",
    faits: [
      ["etabli", "En juin 1961, le conseiller Arthur Schlesinger écrit au président que 47 % des attachés politiques des ambassades américaines sont des agents de la CIA sous couverture diplomatique. À Paris, 123 « diplomates » sont des agents. Au Chili, 11 des 13 attachés politiques."],
      ["etabli", "La CIA compte alors 3 700 personnes sous couverture officielle à l’étranger, presque autant que le département d’État en compte en poste. Ces chiffres sont restés caviardés de 1961 à 2025."],
      ["etabli", "Les notes du conseil consultatif du renseignement (PFIAB) révèlent des opérations clandestines jusque-là inconnues."],
      ["etabli", "Un dossier, public depuis 2017, confirme que le maire de Dallas, Earle Cabell, collaborait en connaissance de cause avec la CIA. Son frère Charles, ancien numéro deux de l’Agence, avait été limogé par Kennedy."],
      ["interp", "Le rapport en tire que les activités secrètes de la CIA en 1963 étaient « plus néfastes et plus étendues » qu’elle ne l’avait admis."]
    ],
    nouveau: "L’étendue de l’influence de la CIA au sein de l’État en 1963. La Commission Warren n’en parle pas, Garrison la soupçonnait sans preuve, la Commission Church n’avait décrit que les abus.",
    limite: "C’est un contexte, pas un lien avec le crime. Rien ici ne relie ces opérations à Dallas, et le rapport ne le prétend pas.",
    srcs: [
      ["National Security Archive, « CIA Covert Ops: Kennedy Assassination Records Lift Veil of Secrecy », 19 mars 2025", "https://nsarchive.gwu.edu/briefing-book/2025-03-19/cia-covert-ops-kennedy-assassination-records-lift-veil-secrecy"],
      ["National Security Archive, témoignage du chef de MKULTRA, 30 octobre 2025", "https://nsarchive.gwu.edu/briefing-book/dnsa-intelligence/2025-10-30/top-secret-testimony-cias-mkultra-chief-50-years-later"]
    ] },
  { n: 2, id: "west", pages: "p. 28-29",
    titre: "Le psychiatre qui a examiné Jack Ruby travaillait pour le programme MKULTRA",
    phrase: "Huit ans avant de déclarer Ruby fou, le Dr Louis Jolyon West disait à la CIA savoir remplacer de vrais souvenirs par de faux.",
    faits: [
      ["etabli", "En avril 1964, West est le psychiatre désigné par le tribunal pour évaluer Ruby, jugé pour le meurtre d’Oswald. Il annonce à la presse que Ruby vient de subir « une rupture psychotique aiguë »."],
      ["etabli", "Dans un mémo de 14 pages de 1956, West écrit à « Sherman Grifford », le pseudonyme de Sidney Gottlieb, patron de MKULTRA. Il affirme qu’avec le LSD et l’hypnose, il est possible de faire croire à quelqu’un qu’un événement vécu n’a jamais eu lieu."],
      ["temoin", "Le journaliste Tom O’Neill, qui a trouvé cette correspondance dans les archives de West à l’université UCLA, l’a présentée sous serment le 30 juin 2026."],
      ["etabli", "Allen Dulles, qui avait autorisé MKULTRA en 1953, siégeait à la Commission Warren. Richard Helms, qui supervisait le programme, était l’interlocuteur de la CIA auprès d’elle. Aucun des deux n’a signalé le lien de West avec l’Agence."]
    ],
    nouveau: "On savait que West avait examiné Ruby et qu’il niait avoir travaillé pour MKULTRA. On ne savait pas qu’il s’était vanté auprès de la CIA de pouvoir modifier la mémoire d’une personne à son insu, avant de rencontrer Ruby.",
    limite: "Le mémo montre ce que West prétendait savoir faire en 1956. Il ne montre pas qu’il ait fait quoi que ce soit à Ruby en 1964. Le rapport ne l’affirme pas.",
    srcs: [
      ["Témoignage écrit de Tom O’Neill, 30 juin 2026 (commission de surveillance de la Chambre)", "https://oversight.house.gov/wp-content/uploads/2026/06/ONeill-Written-Testimony.pdf"]
    ] },
  { n: 3, id: "connu", pages: "p. 29-30",
    titre: "Oswald n’était pas un inconnu pour la CIA",
    phrase: "L’Agence avait accumulé au moins 180 pages sur lui en quatre ans. La Commission Warren n’en a vu qu’une partie.",
    faits: [
      ["etabli", "Entre novembre 1959 et novembre 1963, la CIA reçoit 12 rapports du département d’État (28 pages), 11 du FBI (111 pages) et 8 pages de la Marine et de l’Immigration. Elle produit elle-même 11 documents (33 pages), dont la Commission Warren n’a pas été informée."],
      ["etabli", "Plus de 20 employés de la CIA ont rédigé ou signé des rapports sur Oswald entre 1959 et 1963. Le dossier complet n’est déclassifié qu’en 2023."],
      ["etabli", "Six semaines avant l’attentat, six hauts responsables valident un câble top secret selon lequel le séjour d’Oswald en URSS avait eu sur lui un « effet de maturation ». Aucun n’a été interrogé sur cette appréciation."],
      ["etabli", "Les 14 et 15 novembre 1963, Jane Roman, adjointe du chef du contre-espionnage James Angleton, signe la réception de deux rapports du FBI indiquant qu’Oswald vit dans la région de Dallas."],
      ["interp", "Le rapport y voit une « couverture » : présenter Oswald comme un inconnu servait à cacher l’intérêt ancien de l’Agence pour lui."]
    ],
    nouveau: "Le détail chiffré du dossier et le fait qu’aucune des onze déclarations officielles ne le mentionne.",
    limite: "Surveiller quelqu’un n’est pas le manipuler. Le dossier prouve que la CIA suivait Oswald et l’a caché. Il ne prouve pas qu’elle l’utilisait.",
    srcs: [
      ["Câble de la CIA du 10 octobre 1963 (Mary Ferrell Foundation)", "https://www.maryferrell.org/xdoc/1565#relPageId=4"],
      ["Rapport du FBI de La Nouvelle-Orléans, 25 octobre 1963", "https://www.maryferrell.org/xdoc/9533#relPageId=21"]
    ] },
  { n: 4, id: "faux", pages: "p. 30-33",
    titre: "Trois cadres de la CIA ont trompé les enquêteurs",
    phrase: "Richard Helms, James Angleton et George Joannides ont donné des réponses fausses ou trompeuses sur ce que l’Agence savait d’Oswald.",
    faits: [
      ["etabli", "En 1978, on demande à Angleton si Oswald a fait l’objet d’un projet de la CIA. Il répond « non ». Dans la foulée, il reconnaît connaître Reuben Efron et sa fonction : l’interception du courrier. Ce passage est resté caviardé 45 ans, jusqu’en avril 2023."],
      ["etabli", "Or Efron dirigeait pour Angleton le programme HTLINGUAL, qui a ouvert le courrier d’Oswald de novembre 1959 à mai 1962. La Commission Church a jugé ce programme illégal."],
      ["etabli", "En mai 1964, devant la Commission Warren, le directeur McCone dit que la CIA avait « très peu d’informations » sur Oswald. Helms ajoute : « probablement minimales ». Le dossier comptait 180 pages."],
      ["etabli", "Helms dit avoir « l’impression » que la CIA n’était pas informée « étape par étape ». Les documents montrent qu’elle l’a été à chaque déplacement d’Oswald."],
      ["interp", "Le rapport qualifie ces réponses de fausses et d’entrave à l’enquête. La défense possible : pour Angleton, une liste de surveillance du courrier n’était pas un « projet sur Oswald »."]
    ],
    nouveau: "Les passages caviardés qui permettent de confronter ces réponses aux documents. Ils ne sont publics que depuis 2023 à 2025.",
    limite: "Le mensonge sur ce que l’on savait ne dit pas pourquoi on mentait. Protéger des méthodes illégales d’écoute est une explication. Cacher un rôle dans le crime en serait une autre, et rien ne l’établit.",
    srcs: [
      ["Témoignage classifié d’Angleton devant le HSCA, 5 octobre 1978", "https://www.maryferrell.org/xdoc/234576?docId=234576#relPageId=160"],
      ["Témoignage de Helms devant la Commission Warren, vol. 5, p. 126", "https://www.maryferrell.org/xdoc/40#relPageId=136"],
      ["Mémo d’Efron du 22 juin 1962", "https://www.maryferrell.org/xdoc/234516#relPageId=1"]
    ] },
  { n: 5, id: "joannides", pages: "p. 33-34",
    titre: "« Howard » existait : l’agent Joannides et les étudiants cubains",
    phrase: "L’officier qui finançait le groupe cubain en conflit avec Oswald en 1963 est celui que la CIA a ensuite chargé de répondre aux enquêteurs du Congrès.",
    faits: [
      ["etabli", "En 1963, George Joannides dirige la guerre psychologique à la station de la CIA à Miami. Il finance et encadre le DRE, un groupe d’étudiants cubains anticastristes, sous le nom de code AMSPELL."],
      ["etabli", "En août 1963, des membres du DRE s’accrochent avec Oswald à La Nouvelle-Orléans et dénoncent publiquement ses positions pro-Castro. Après l’attentat, ce réseau alimente la presse sur Oswald."],
      ["temoin", "En 1978, la CIA rappelle Joannides de sa retraite pour faire la liaison avec le HSCA. Il ne dit rien de son rôle en 1963. L’enquêteur Dan Hardway a témoigné en 2025 qu’il a freiné l’accès aux dossiers."],
      ["etabli", "En 1998, la CIA répond à l’ARRB qu’elle n’a aucune trace d’un officier « Howard » et doute de son existence. En 2025, le dossier personnel de Joannides sort enfin : il contient un faux permis de conduire au nom de « Howard Gebler »."]
    ],
    nouveau: "La preuve matérielle que « Howard » était Joannides, donc que la réponse donnée à l’ARRB en 1998 était fausse.",
    limite: "Le rapport l’écrit lui-même : ces documents n’établissent ni que Joannides ou la CIA connaissaient un projet d’attentat, ni qu’ils y aient participé. Ils montrent un lien opérationnel avec l’entourage d’Oswald, pas avec l’assassinat.",
    srcs: [
      ["Mémo de la CIA à l’ARRB, 20 janvier 1998 (Archives nationales)", "https://www.archives.gov/files/research/jfk/releases/docid-32404090.pdf"]
    ] },
  { n: 6, id: "parkland", pages: "p. 34-39",
    titre: "Un médecin de l’hôpital Parkland témoigne sous serment pour la première fois",
    phrase: "Le Dr Donald Curtis rapporte que le chef de la neurochirurgie a décrit, sur le moment, une balle entrée par la tempe et ressortie par l’arrière du crâne.",
    faits: [
      ["temoin", "Curtis, interne en chirurgie en 1963, témoigne le 20 mai 2025. Il raconte que le Dr Kemp Clark a arrêté la réanimation puis décrit la blessure à ses collègues, un par un."],
      ["temoin", "Le comité recense 36 soignants de Parkland qui ont décrit une plaie d’entrée à la gorge, une plaie de sortie à l’arrière du crâne, ou contesté les photos de l’autopsie."],
      ["temoin", "Il recense aussi 21 policiers et agents présents qui ont cru à un tir venu de l’avant, dont le chef de la police de Dallas, Jesse Curry."],
      ["conteste", "Le rapport le reconnaît : le compte rendu écrit par Clark le jour même ne mentionne aucune plaie à la tempe, et il « doit recevoir plus de crédit » qu’un souvenir vieux de soixante ans."],
      ["conteste", "L’autopsie et trois expertises médico-légales (1969, 1975, 1978) concluent toutes à des tirs venus de l’arrière. Un des médecins cités, Robert Grossman, a fini par juger que ses collègues de Dallas s’étaient trompés."]
    ],
    nouveau: "Ce n’est pas un fait nouveau mais une pièce nouvelle au dossier : aucun témoin de la salle d’urgence n’avait encore déposé sous serment devant le Congrès sur ce que les médecins avaient conclu.",
    limite: "C’est le point le plus disputé du rapport. Les médecins de Parkland ont vu le président quelques minutes, sur le dos, dans l’urgence. Les experts qui ont examiné photos et radiographies ont conclu autrement. Le désaccord entre les deux hôpitaux reste entier.",
    srcs: [
      ["Compte rendu de l’audition du 20 mai 2025 (Congrès, PDF)", "https://www.congress.gov/119/chrg/CHRG-119hhrg60449/CHRG-119hhrg60449.pdf"],
      ["Entretien du Dr Robert McClelland, 2013 (vidéo)", "https://www.youtube.com/watch?v=VxC7YduICBY"],
      ["Histoire orale du Dr Burkley, bibliothèque JFK, 1967", "https://static.jfklibrary.org/yy21v18852lle25n8c5686053g3134sc.pdf?odc=20231115182427-0500"]
    ] },
  { n: 7, id: "rfk", pages: "p. 39-40",
    titre: "Robert Kennedy a fait dire à Moscou qu’il croyait à un complot",
    phrase: "Trois semaines après Dallas, le frère du président fait passer au Kremlin un message : l’assassinat est l’œuvre d’un « vaste complot politique ».",
    faits: [
      ["etabli", "Le message passe par William Walton, ami de la famille, qui rencontre Gueorgui Bolchakov, journaliste soviétique et colonel du renseignement militaire."],
      ["etabli", "La note de Bolchakov, datée du 12 décembre 1963, figure dans le dossier de documents russes remis à la présidente du groupe de travail, Anna Paulina Luna, en octobre 2025."],
      ["etabli", "Walton transmet aussi, au nom de Robert et de Jacqueline Kennedy, l’assurance que la politique américaine envers l’URSS ne changera pas."],
      ["interp", "Le rapport en déduit que Robert Kennedy ne croyait pas aux thèses reliant Oswald au monde communiste."]
    ],
    nouveau: "L’épisode était connu depuis 1997 par le livre des historiens Fursenko et Naftali. Il n’avait jamais été confirmé par un document d’époque. Aucune des onze déclarations officielles n’en parle.",
    limite: "La note rapporte les paroles de Walton, consignées par un officier soviétique. Elle documente une conviction privée de Robert Kennedy à chaud. Ce n’est pas une preuve qu’un complot a existé.",
    srcs: [
      ["Compilation de documents russes, collection Anna Paulina Luna (Archives nationales)", "https://catalog.archives.gov/id/603520021"]
    ],
    cit: { fr: "L’assassinat du président Kennedy, dit Walton, est sans aucun doute le résultat d’un vaste complot politique. Il n’y avait peut-être qu’un seul assassin, mais il y avait certainement davantage de complices.", de: "Note de G. Bolchakov, 12 décembre 1963" } }
];

/* ————— Chronologies ————— */
JFK.jour = {
  "22": { nom: "Vendredi 22 novembre", items: [
    ["11 h 40", "Arrivée à Dallas", "L’avion présidentiel se pose à l’aéroport de Love Field. Le couple Kennedy salue la foule.", false],
    ["11 h 55", "Départ du cortège", "La limousine décapotable quitte l’aéroport pour seize kilomètres à travers la ville.", false],
    ["12 h 30", "Coups de feu sur Dealey Plaza", "Le cortège vient de tourner sur Elm Street, devant le dépôt de livres scolaires. Le président est touché, ainsi que le gouverneur du Texas, John Connally.", true],
    ["12 h 36", "Arrivée à l’hôpital Parkland", "Les médecins tentent une trachéotomie et un massage cardiaque en salle d’urgence nᵒ 1.", false],
    ["13 h 00", "Décès du président", "Le Dr Kemp Clark, chef de la neurochirurgie, constate la mort.", true],
    ["13 h 15", "Meurtre du policier Tippit", "L’agent J. D. Tippit est abattu dans le quartier d’Oak Cliff, à quelques kilomètres de là.", false],
    ["13 h 38", "L’annonce à la télévision", "Sur CBS, Walter Cronkite lit la dépêche confirmant la mort du président.", false],
    ["13 h 50", "Arrestation d’Oswald", "Lee Harvey Oswald, 24 ans, employé du dépôt de livres, est arrêté dans un cinéma, le Texas Theatre.", true],
    ["14 h 38", "Johnson prête serment", "Lyndon Johnson devient le 36ᵉ président à bord de l’avion, encore au sol à Dallas.", false],
    ["Soir", "Autopsie à Bethesda", "Le corps est examiné à l’hôpital naval de Bethesda, près de Washington. Les constats y différeront de ceux de Dallas.", false]
  ] },
  "24": { nom: "Samedi 23 et dimanche 24", items: [
    ["Sam. 1 h 30", "Oswald inculpé", "Il est inculpé du meurtre du président, après celui de Tippit. Il nie tout. La veille, il a lancé aux journalistes : « Je ne suis qu’un pigeon. »", false],
    ["Dim. 11 h 21", "Ruby tue Oswald", "Pendant son transfert, dans le sous-sol du commissariat, Oswald est abattu par Jack Ruby, patron de boîte de nuit. La scène passe en direct à la télévision.", true],
    ["Dim. 13 h 07", "Mort d’Oswald", "Il meurt à l’hôpital Parkland, là même où le président est mort deux jours plus tôt. Il n’y aura jamais de procès.", true]
  ] },
  "25": { nom: "Lundi 25 et après", items: [
    ["25 nov.", "Funérailles nationales", "Le président est inhumé au cimetière d’Arlington.", false],
    ["25 nov.", "Mémo Katzenbach", "Le même jour, le numéro deux du ministère de la Justice écrit que le public doit être convaincu qu’Oswald a agi seul.", true],
    ["29 nov.", "Création de la Commission Warren", "Le président Johnson signe le décret 11130.", false],
    ["12 déc.", "Message de Robert Kennedy à Moscou", "Un émissaire de la famille confie à un officier soviétique que les Kennedy croient à un « vaste complot politique ».", true]
  ] }
};

JFK.plan = [
  { n: 1, x: 598, y: 122, nom: "Dépôt de livres scolaires", txt: "Oswald y travaillait depuis la mi-octobre. Selon la Commission Warren, les trois coups de feu sont partis de la fenêtre d’angle du 6ᵉ étage. On y a retrouvé une carabine Mannlicher-Carcano et trois douilles.", src: "Rapport Warren, 1964" },
  { n: 2, x: 340, y: 178, nom: "La butte herbeuse et sa palissade", txt: "Le « grassy knoll ». En 1979, le HSCA y situe un quatrième tir, d’après un enregistrement sonore contesté depuis. Le rapport de 2026 recense 21 policiers et agents qui ont cru à un tir venu de ce côté. L’expression vient du journaliste Merriman Smith, qui l’a dictée 25 minutes après les tirs.", src: "Rapport, p. 21 et 37-38" },
  { n: 3, x: 428, y: 168, nom: "Abraham Zapruder et sa caméra", txt: "Ce tailleur filme le cortège depuis un muret : 26 secondes en couleur, sans le son. Diffusé à la télévision seulement en 1975, le film montre la tête du président projetée vers l’arrière. Des millions d’Américains y voient la preuve d’un tir de face, et réclament une nouvelle enquête.", src: "Rapport, p. 19 et 34-35" },
  { n: 4, x: 412, y: 244, nom: "Position de la limousine au tir mortel", txt: "Sur Elm Street, à environ 80 mètres du dépôt de livres. La voiture roule à 18 km/h. Le gouverneur Connally, assis devant le président, est blessé lui aussi.", src: "Rapport Warren, 1964" },
  { n: 5, x: 128, y: 300, nom: "Le triple passage inférieur", txt: "Le pont de chemin de fer vers lequel roule le cortège. Premier réflexe du chef de la police, Jesse Curry, à la radio : « Mettez un homme en haut de ce passage et voyez ce qui s’est passé là-haut. »", src: "Rapport, p. 37" },
  { n: 6, x: 250, y: 92, nom: "La gare de triage", txt: "Derrière la palissade. Plusieurs adjoints du shérif y courent aussitôt. « D’après l’écho des tirs, nous pensions qu’ils venaient de cette direction », dira l’un d’eux, Luke Mooney.", src: "Rapport, p. 37-38" }
];

/* ————— Chiffres pour les graphiques ————— */
JFK.oswald = [
  { nom: "FBI", docs: "11 rapports", pages: 111, c: "var(--v-seul)" },
  { nom: "CIA (ses propres documents)", docs: "11 documents", pages: 33, c: "var(--v-complot)", note: "non signalés à la Commission Warren" },
  { nom: "Département d’État", docs: "12 rapports", pages: 28, c: "var(--v-recit)" },
  { nom: "Marine et Immigration", docs: "", pages: 8, c: "var(--v-neutre)" }
];
JFK.parcours = [
  ["Moscou", "Octobre 1959", "Oswald, ancien Marine, passe à l’Est.", "Le département d’État prévient la CIA le jour même."],
  ["Minsk", "1960-1962", "Il travaille dans une usine de radios et se marie.", "Son courrier est ouvert par la CIA. En février 1962, elle apprend qu’il veut rentrer."],
  ["Texas", "Juin 1962", "Retour aux États-Unis avec sa femme et leur fille.", "Le contre-espionnage est avisé en dix jours."],
  ["La Nouvelle-Orléans", "Août 1963", "Il distribue des tracts pro-Castro et se bat avec des militants cubains.", "Des étudiants cubains financés par la CIA le dénoncent publiquement. Le FBI informe la CIA en septembre."],
  ["Mexico", "Octobre 1963", "Il se rend à l’ambassade soviétique.", "Le contre-espionnage est avisé en une semaine."],
  ["Dallas", "Novembre 1963", "Il travaille au dépôt de livres scolaires.", "Deux rapports du FBI arrivent à la CIA les 14 et 15 novembre."]
];
JFK.scelles = [
  { nom: "HSCA (Chambre, 1976-1978)", v: 414000, txt: "414 000 pages", note: "scellées jusqu’en 2029" },
  { nom: "CIA", v: 264000, txt: "239 000 à 289 000 pages", note: "11 000 publiées sur 250 000 à 300 000", flou: true },
  { nom: "FBI", v: 260000, txt: "260 000 pages", note: "jamais traitées pour publication" },
  { nom: "Commission Church", v: 5000, txt: "5 000 pages", note: "plus les entretiens de 800 témoins" },
  { nom: "Commission Rockefeller", v: 4000, txt: "4 000 pages", note: "entièrement fermées" },
  { nom: "Commission Warren", v: 3000, txt: "3 000 pages", note: "98 % déjà publics" }
];
JFK.vagues = [
  { nom: "2017-2018 · Trump I", v: 53532, txt: "53 532", note: "versions mises à jour, souvent encore caviardées" },
  { nom: "Déc. 2021 · Biden", v: 1491, txt: "1 491", note: "" },
  { nom: "Déc. 2022 · Biden", v: 13173, txt: "13 173", note: "" },
  { nom: "Juin 2023 · Biden", v: 1103, txt: "1 103", note: "" },
  { nom: "2025-2026 · Trump II", v: 2709, txt: "2 709", note: "près de 100 000 pages, sans caviardage" }
];
JFK.temoinsHsca = [
  { nom: "Ne savent pas", v: 78, txt: "78" },
  { nom: "Dépôt de livres", v: 49, txt: "49" },
  { nom: "Ailleurs", v: 30, txt: "30" },
  { nom: "Butte herbeuse", v: 21, txt: "21" }
];
JFK.gallup = [[1963, 52], [1966, 50], [1976, 81], [1983, 74], [1992, 77], [1993, 75], [2001, 81], [2003, 75], [2013, 61], [2023, 65]];
JFK.gallupNotes = { 1964: "Rapport Warren", 1975: "Zapruder à la télé", 1979: "HSCA", 1991: "Film JFK", 2017: "Échéance de la loi" };

JFK.loi = [
  ["Déc. 1991", "Le film <i>JFK</i> d’Oliver Stone", "Le générique de fin rappelle que les archives du HSCA sont scellées jusqu’en 2029. Le bureau de Louis Stokes est « submergé de milliers de lettres et de télégrammes ».", true],
  ["10 fév. 1992", "La CIA prépare sa parade", "L’historien en chef de la CIA propose de transférer ses 64 cartons aux Archives tout en gardant la main sur leur classification, et déconseille d’y laisser entrer des historiens.", false],
  ["26 oct. 1992", "La loi est signée", "Le Congrès l’a votée à l’unanimité. George H. W. Bush la signe. Principe : tout document lié à l’assassinat est présumé public, et c’est à l’agence de prouver le contraire. Échéance finale : 25 ans.", true],
  ["1994-1998", "L’ARRB au travail", "Cinq civils indépendants examinent les refus des agences. Ils rendent plus de 27 000 décisions écrites. Le président Clinton ne casse aucune d’elles.", false],
  ["26 oct. 2017", "L’échéance… repoussée", "Les directeurs de la CIA et du FBI obtiennent du président Trump un report. Sur 3 147 documents entièrement retenus, 52 sont publiés.", true],
  ["2021-2023", "Trois vagues sous Biden", "Puis, le 30 juin 2023, un mémo présidentiel déclare la certification « la dernière requise » et confie la suite à des « plans de transparence » internes à la CIA et à la NSA. Le rapport juge cette délégation contraire à la loi.", false],
  ["23 janv. 2025", "Décret 14176", "Dès le début de son second mandat, Donald Trump ordonne la publication des dossiers JFK, et aussi de ceux sur Robert Kennedy et Martin Luther King.", true],
  ["18 mars 2025", "Mise en ligne", "Les Archives publient les documents sans caviardage, en cinq lots jusqu’au 3 avril. Les numéros de sécurité sociale de plus de 400 personnes, dont certaines vivantes, sont diffusés par erreur.", false],
  ["1ᵉʳ avril et 20 mai 2025", "Deux auditions au Congrès", "Dix témoins sous serment devant le groupe de travail sur la déclassification.", false],
  ["Oct. 2025", "Le dossier russe", "Le gouvernement russe remet à la présidente du groupe de travail une compilation de documents soviétiques sur l’assassinat.", false],
  ["30 janv. 2026", "Dernier lot", "Surtout des documents du FBI. Total depuis 2025 : 2 709 documents.", false],
  ["30 nov. 2026", "Le rapport", "<i>What We Know Now</i>, 73 pages. Conclusion : la loi est « largement » appliquée, mais pas entièrement.", true]
];

/* ————— Ce qui manque (annexes A et C, chapitre 6) ————— */
JFK.manques = [
  ["ok", "Obtenu", "216 documents des archives de Robert Kennedy sur la politique envers Cuba", "33 publiés intégralement pour la première fois, 7 encore en révision.", "Annexe A, p. 63"],
  ["ok", "Obtenu", "44 documents du dossier personnel de George Joannides", "Confirment l’alias « Howard ». En ligne sur le site de la CIA.", "Annexe A, p. 64"],
  ["mi", "Obtenu en partie", "Deux dossiers sur le programme AMSANTA (409 pages)", "Infiltration du comité pro-Castro auquel Oswald écrivait. 17 pages restent entièrement noircies.", "Annexe A, p. 64"],
  ["ok", "Obtenu", "Dossier d’Herminio Díaz García, tireur d’élite cubain", "Ne contient rien sur l’assassinat de Kennedy.", "Annexe A, p. 64-65"],
  ["ok", "Obtenu", "Dossiers du FBI sur James Files, qui s’accuse d’avoir tiré", "En 1993, le FBI avait conclu qu’il avait « fabriqué ses souvenirs ».", "Annexe A, p. 65"],
  ["mi", "En discussion", "Transcriptions de 42 témoins entendus par la Commission Church", "Le Sénat discute avec les Archives d’une révision d’ensemble.", "Annexe A, p. 63-64"],
  ["non", "Refusé", "Passages caviardés de l’étude Robarge (2013)", "Dont le récit d’un agent de la CIA envoyé à l’hôpital Parkland. La CIA estime que l’article n’est pas couvert par la loi.", "Annexe C, p. 70"],
  ["non", "Introuvable", "Rapport de l’inspecteur général de la CIA, 1978", "L’historien Thomas Pearcy dit l’avoir lu en 2009 : il décrirait comment tromper le conseiller du HSCA. La CIA dit ne pas le retrouver.", "Annexe C, p. 69"],
  ["non", "Sans réponse", "Déplacements de William Harvey en 1963", "Ce cadre de la CIA était impliqué dans les projets d’assassinat de Castro. Une question sur une fausse accréditation de l’aviation civile est restée sans réponse.", "Annexe C, p. 69-70"],
  ["non", "Non fourni", "Histoire interne de la station de la CIA à Miami", "Déjà réclamée en vain par l’ARRB dans les années 1990.", "Annexe C, p. 70"],
  ["non", "Refusé", "13 dossiers de Walter Sheridan détenus par la chaîne NBC", "Réunis pour une émission de 1967 sur l’enquête Garrison.", "Annexe C, p. 70"],
  ["non", "Scellé jusqu’en 2067", "11 pièces des archives de l’historien William Manchester", "Lettres de Jacqueline Kennedy et entretiens avec elle et Robert Kennedy. Protégées par un acte de donation, que la loi respecte.", "Annexe C, p. 70-71"],
  ["non", "Inaccessible", "450 cartons de la Commission Church", "Seuls 40 ont été transférés aux Archives.", "Chap. 6, p. 55"],
  ["non", "Introuvable", "97 % des 27 000 décisions écrites de l’ARRB", "Les Archives ne les retrouvent pas. Sans elles, impossible de vérifier si chaque ordre de publication a été exécuté.", "Chap. 6, p. 56"],
  ["non", "Introuvable", "Plus de 300 000 chemises de travail de l’ARRB", "Transférées aux Archives en 1998, introuvables en mai 2026.", "Chap. 6, p. 57"],
  ["non", "Réclamé", "L’étude interne en douze volumes sur James Angleton", "Rédigée dans les années 1980 par Cleveland Cram. Le comité exige sa déclassification.", "Chap. 7, p. 61"]
];

JFK.recos = [
  ["Blâmer la CIA", "Pour sa gestion inexpliquée des renseignements sur Oswald, le ciblage de citoyens américains, la campagne d’influence de 1967, ses fausses déclarations à trois enquêtes, la destruction de documents et sept ans de retard dans l’application de la loi."],
  ["Féliciter les responsables de 2025", "Le directeur de la CIA John Ratcliffe et la directrice du renseignement national Tulsi Gabbard, pour l’application du décret."],
  ["Publier l’étude sur Angleton", "Les douze volumes de Cleveland Cram contiennent probablement des documents liés à l’assassinat."],
  ["Entendre les Archives et la CIA", "Sur les décisions disparues, les lacunes de la collection et la numérisation complète."],
  ["Faire auditer les Archives", "Par la Cour des comptes fédérale (GAO), pour établir quels documents restent retenus."],
  ["Reprendre le modèle ailleurs", "Une commission indépendante qui publie sans interpréter : un outil éprouvé pour d’autres secrets d’État."],
  ["Ne pas déclarer la collection complète", "Tant que ces défauts ne sont pas corrigés, l’archiviste ne peut pas certifier que tout est public."]
];

/* ————— Vidéos (existence vérifiée auprès de YouTube le 2 décembre 2026) ————— */
JFK.videos = [
  { id: "4BrOqhf7gjg", cat: "Les auditions", titre: "Audition du 1ᵉʳ avril 2025 : « The JFK Files »", chaine: "Commission de surveillance de la Chambre", duree: "2 h 30", langue: "anglais",
    desc: "La première audition du groupe de travail. Les repères viennent des notes du rapport.",
    codes: [[2470, "41:10 Luna"], [3055, "50:55 Morley"], [3504, "58:24 Stone"], [4043, "1:07:23 DiEugenio"], [4588, "1:16:28 vie privée"], [6610, "1:50:10 Lee"], [7290, "2:01:30 Crockett"], [7555, "2:05:55 Burlison"]] },
  { id: "JW1enHcYgWU", cat: "Les auditions", titre: "Audition du 20 mai 2025 : obstruction et dissimulation", chaine: "Commission de surveillance de la Chambre", duree: "2 h 25", langue: "anglais",
    desc: "Le Dr Curtis, Dan Hardway, Douglas Horne, le juge Tunheim, l’historienne Alexis Coe et Abraham Bolden." },
  { id: "6uupR54Euys", cat: "Les auditions", titre: "Audition du 30 juin 2026 sur MKULTRA", chaine: "Commission de surveillance de la Chambre", duree: "1 h 44", langue: "anglais",
    desc: "Tom O’Neill y présente la correspondance entre le Dr West et le patron de MKULTRA." },
  { id: "3bgEKbdc6Ec", cat: "Les auditions", titre: "Tom O’Neill sur MKULTRA", chaine: "C-SPAN", duree: "9 min", langue: "anglais",
    desc: "L’extrait essentiel de son témoignage, en neuf minutes." },
  { id: "RBenjAJFd4Y", cat: "Novembre 1963", titre: "Walter Cronkite annonce l’attentat", chaine: "CBS News", duree: "12 min", langue: "anglais",
    desc: "Les bulletins de CBS tels que les Américains les ont vus, jusqu’à l’annonce de la mort." },
  { id: "KLeztYjYO24", cat: "Novembre 1963", titre: "Actualités filmées Universal : « President Assassinated »", chaine: "C-SPAN", duree: "7 min", langue: "anglais",
    desc: "Le journal de cinéma de 1963, document d’époque." },
  { id: "jY8fRTLtgzA", cat: "Novembre 1963", titre: "Oswald face à la presse", chaine: "CNN", duree: "1 min", langue: "anglais",
    desc: "Dans les couloirs du commissariat de Dallas, il nie avoir tiré sur quiconque." },
  { id: "BLmiOEk59n8", cat: "Novembre 1963", titre: "Discours d’investiture de Kennedy, 1961", chaine: "C-SPAN", duree: "14 min", langue: "anglais",
    desc: "Pour situer l’homme et l’époque : « Ne demandez pas ce que votre pays peut faire pour vous… »" },
  { id: "0fkKnfk4k40", cat: "Novembre 1963", titre: "Le « discours de la paix », juin 1963", chaine: "C-SPAN", duree: "27 min", langue: "anglais",
    desc: "À l’American University, cinq mois avant Dallas, Kennedy plaide pour la détente avec l’URSS." },
  { id: "WXWb33GSCiE", cat: "Les enquêtes", titre: "Johnson et Hoover au téléphone, 25 novembre 1963", chaine: "Bibliothèque présidentielle LBJ", duree: "3 min", langue: "anglais",
    desc: "Le jour du mémo Katzenbach, le président et le patron du FBI discutent de la suite à donner à l’enquête." },
  { id: "GSKJBzdhY7k", cat: "Les enquêtes", titre: "Johnson convainc le sénateur Russell, 29 novembre 1963", chaine: "Bibliothèque présidentielle LBJ", duree: "18 min", langue: "anglais",
    desc: "L’enregistrement cité par le rapport : Johnson brandit le risque d’une guerre nucléaire pour composer la Commission Warren." },
  { id: "ghmY6HmR4fs", cat: "Les enquêtes", titre: "CBS teste la carabine, 1967", chaine: "C-SPAN", duree: "2 min", langue: "anglais",
    desc: "Extrait de l’enquête télévisée « The Warren Report », au moment où les critiques se multiplient." },
  { id: "s8az13Y1rUM", cat: "Les enquêtes", titre: "Bande-annonce du film JFK, 1991", chaine: "Warner Bros.", duree: "2 min", langue: "anglais",
    desc: "Le film d’Oliver Stone, largement romancé, qui a pourtant provoqué la loi de 1992." },
  { id: "0sVLk7mhsEU", cat: "Les enquêtes", titre: "Qu’a caché le gouvernement ? Table ronde de 2017", chaine: "Sixth Floor Museum", duree: "1 h 27", langue: "anglais",
    desc: "Au musée installé dans l’ancien dépôt de livres, à la veille de l’échéance légale de 2017." },
  { id: "L6zYC6gFCdw", cat: "Les enquêtes", titre: "Jeremy Gunn, ancien directeur de l’ARRB", chaine: "University of New England", duree: "1 h 33", langue: "anglais",
    desc: "Conférence de celui qui a dirigé les dépositions médicales des années 1990. Prudent et précis." },
  { id: "PYI4PqtIyE0", cat: "Les points de vue", titre: "Qui était Lee Harvey Oswald ?", chaine: "Frontline, PBS", duree: "1 h 53", langue: "anglais",
    desc: "Le documentaire de référence de la télévision publique américaine (1993, mis à jour)." },
  { id: "gl2GaCDt8BE", cat: "Les points de vue", titre: "La thèse du tireur seul, par un homme qui a connu Oswald", chaine: "Hoover Institution", duree: "52 min", langue: "anglais",
    desc: "L’économiste Paul Gregory, qui a fréquenté Oswald au Texas en 1962, défend la conclusion de la Commission Warren." },
  { id: "VxC7YduICBY", cat: "Les points de vue", titre: "Le Dr McClelland, chirurgien à Parkland", chaine: "Plastic and Reconstructive Surgery", duree: "partie 2", langue: "anglais",
    desc: "Cité par le rapport : à 6 minutes, il dit sa certitude que la balle venait de la butte herbeuse.",
    codes: [[360, "6:00 la citation"]] },
  { id: "MM-rqHroIDs", cat: "Les points de vue", titre: "« JFK: What the Doctors Saw », bande-annonce", chaine: "Paramount+", duree: "2 min", langue: "anglais",
    desc: "Le documentaire de 2023 où des médecins de Parkland racontent ce qu’ils ont vu." }
];

/* ————— Personnages ————— */
JFK.groupes = ["1963", "CIA et FBI", "Enquêteurs", "Médecins et témoins", "2025-2026"];
JFK.gens = [
  ["John F. Kennedy", "35ᵉ président", "1963", "Élu en 1960, le plus jeune président élu. Assassiné à Dallas à 46 ans.", "jfk-portrait.jpg"],
  ["Lee Harvey Oswald", "Suspect, 24 ans", "1963", "Ancien Marine passé en URSS de 1959 à 1962. Arrêté 80 minutes après les tirs, tué deux jours plus tard sans avoir été jugé.", "oswald.jpg"],
  ["Jack Ruby", "Patron de boîte de nuit", "1963", "Tue Oswald devant les caméras le 24 novembre. Condamné, il meurt en 1967 avant son nouveau procès.", "ruby.jpg"],
  ["Lyndon B. Johnson", "Vice-président, puis président", "1963", "Prête serment à Dallas. Crée la Commission Warren et en choisit les membres.", "lbj.jpg"],
  ["Robert F. Kennedy", "Ministre de la Justice", "1963", "Frère du président. Fait savoir à Moscou, en privé, qu’il croit à un complot. Assassiné en 1968.", "rfk.jpg"],
  ["Nicholas Katzenbach", "Ministre adjoint de la Justice", "1963", "Auteur du mémo du 25 novembre 1963.", "katzenbach.jpg"],
  ["William Walton", "Ami des Kennedy", "1963", "Peintre et journaliste. Porte à Moscou le message de Robert Kennedy.", null],
  ["Gueorgui Bolchakov", "Officier soviétique", "1963", "Journaliste et colonel du renseignement militaire. Consigne les propos de Walton le 12 décembre 1963.", null],
  ["J. Edgar Hoover", "Directeur du FBI", "CIA et FBI", "Ordonne de conclure vite l’enquête, selon la Commission Church.", "hoover.jpg"],
  ["Allen Dulles", "Ancien directeur de la CIA", "CIA et FBI", "Limogé par Kennedy en 1961. Siège à la Commission Warren. Avait autorisé MKULTRA en 1953.", "dulles.jpg"],
  ["John McCone", "Directeur de la CIA en 1963", "CIA et FBI", "Selon l’historien de l’Agence, il a pris part à une « dissimulation bénigne ».", "mccone.jpg"],
  ["Richard Helms", "Directeur adjoint, puis directeur de la CIA", "CIA et FBI", "Interlocuteur de la Commission Warren. Diffuse la dépêche de 1967.", "helms.jpg"],
  ["James Angleton", "Chef du contre-espionnage de la CIA", "CIA et FBI", "Fait ouvrir le courrier d’Oswald dès 1959. Nie en 1978 tout « projet » le concernant.", "angleton.jpg"],
  ["George Joannides", "Officier de la CIA à Miami", "CIA et FBI", "Alias « Howard ». Encadre les étudiants cubains en 1963, puis fait la liaison avec le HSCA en 1978.", null],
  ["Reuben Efron", "Officier de la CIA", "CIA et FBI", "Lit le courrier d’Oswald dans le programme HTLINGUAL. Son nom reste caviardé jusqu’en 2023.", null],
  ["Jane Roman", "Adjointe d’Angleton", "CIA et FBI", "Signe la réception de rapports sur Oswald une semaine avant l’attentat.", null],
  ["Sidney Gottlieb", "Chef du programme MKULTRA", "CIA et FBI", "Chimiste de la CIA. Correspond sous pseudonyme avec le Dr West.", null],
  ["William Harvey", "Cadre de la CIA", "CIA et FBI", "Impliqué dans les projets d’assassinat de Castro. Ses déplacements de 1963 restent introuvables.", null],
  ["Earl Warren", "Président de la Commission Warren", "Enquêteurs", "Juge en chef de la Cour suprême. Accepte la mission à contrecœur.", "warren.jpg"],
  ["Gerald Ford", "Membre de la Commission Warren", "Enquêteurs", "Futur président. Crée en 1975 la Commission Rockefeller.", "ford.jpg"],
  ["Jim Garrison", "Procureur de La Nouvelle-Orléans", "Enquêteurs", "Mène le seul procès pénal, perdu en 1969. Héros du film de 1991.", "garrison.jpg"],
  ["Frank Church", "Sénateur de l’Idaho", "Enquêteurs", "Préside en 1975-1976 l’enquête du Sénat sur les services secrets.", "church.png"],
  ["Louis Stokes", "Représentant de l’Ohio", "Enquêteurs", "Préside le HSCA, puis porte la loi de 1992.", "stokes.jpg"],
  ["G. Robert Blakey", "Conseiller principal du HSCA", "Enquêteurs", "Ancien procureur fédéral. Dira plus tard avoir été trompé par la CIA.", null],
  ["John Tunheim", "Président de l’ARRB", "Enquêteurs", "Juge fédéral du Minnesota. « Clairement, nous avons été induits en erreur », dit-il de l’affaire Joannides.", "tunheim.jpg"],
  ["Oliver Stone", "Cinéaste", "Enquêteurs", "Son film <i>JFK</i> (1991) déclenche la loi. Témoin en 2025.", null],
  ["Dr Kemp Clark", "Chef de la neurochirurgie, Parkland", "Médecins et témoins", "Constate le décès. Décrit une grande plaie à l’arrière droit du crâne.", null],
  ["Dr Donald Curtis", "Interne en chirurgie, Parkland", "Médecins et témoins", "Parmi les derniers témoins vivants. Dépose sous serment en mai 2025.", null],
  ["Dr George Burkley", "Médecin personnel du président", "Médecins et témoins", "Présent à Dallas puis à l’autopsie. Sur le nombre de balles : « Je préfère ne pas être cité. »", null],
  ["Dr Louis Jolyon West", "Psychiatre", "Médecins et témoins", "Examine Ruby en 1964. Financé par MKULTRA.", null],
  ["Abraham Bolden", "Agent du Secret Service", "Médecins et témoins", "Premier Afro-Américain de la garde présidentielle. Arrêté après avoir voulu parler à la Commission Warren.", null],
  ["Abraham Zapruder", "Tailleur à Dallas", "Médecins et témoins", "Filme l’attentat avec sa caméra d’amateur.", null],
  ["Anna Paulina Luna", "Présidente du groupe de travail", "2025-2026", "Représentante républicaine de Floride. Reçoit le dossier russe en octobre 2025.", "luna.jpg"],
  ["Robert Garcia", "Chef de file démocrate du groupe", "2025-2026", "Représentant de Californie. « Ce groupe n’a pas été créé pour courir après les théories du complot. »", "garcia.jpeg"],
  ["James Comer", "Président de la commission de surveillance", "2025-2026", "Représentant républicain du Kentucky. Le rapport paraît sous son autorité.", "comer.jpg"],
  ["Jefferson Morley", "Journaliste", "2025-2026", "Premier témoin entendu, et premier nom cité parmi les contributeurs du rapport. Auteur de livres sur la CIA.", null],
  ["Dan Hardway", "Ancien enquêteur du HSCA", "2025-2026", "Témoigne de l’obstruction qu’il dit avoir subie de Joannides en 1978.", null],
  ["Douglas Horne", "Ancien analyste de l’ARRB", "2025-2026", "Affirme que des photos d’autopsie manquent ou ne correspondent pas aux blessures décrites.", null],
  ["Alexis Coe", "Historienne", "2025-2026", "La voix sceptique des auditions : « La même fin, en meilleure résolution. »", null],
  ["Tom O’Neill", "Journaliste", "2025-2026", "Auteur de <i>Chaos</i>. Révèle la correspondance West-Gottlieb.", null]
];

/* ————— Lexique ————— */
JFK.lexique = [
  ["ARRB", "Assassination Records Review Board", "Commission indépendante de cinq civils (1994-1998) chargée d’appliquer la loi de 1992. Elle décide ce que les agences doivent publier. Elle n’enquête pas."],
  ["HSCA", "House Select Committee on Assassinations", "Commission de la Chambre des représentants (1976-1978) qui conclut en 1979 à un complot « probable »."],
  ["NARA", "National Archives and Records Administration", "Les Archives nationales américaines. La collection JFK est conservée à College Park, dans le Maryland."],
  ["Loi de 1992", "JFK Records Act", "Loi votée à l’unanimité. Tout document lié à l’assassinat est présumé public. Les reports devaient cesser le 26 octobre 2017."],
  ["Décret 14176", "Executive Order 14176", "Signé par Donald Trump le 23 janvier 2025. Ordonne la publication complète des dossiers JFK, Robert Kennedy et Martin Luther King."],
  ["FDN", "Final Determination Notification", "Décision écrite de l’ARRB pour chaque document dont la publication est reportée, avec une date de sortie obligatoire. Il y en a plus de 27 000."],
  ["RIF", "Record Identification Form", "La fiche d’identité d’un document de la collection, avec un numéro du type 104-10406-10110. Le préfixe désigne l’agence (104 pour la CIA)."],
  ["Caviardage", "Redaction", "Passage noirci dans un document publié. Jusqu’en 2025, des noms, des pseudonymes et des paragraphes entiers l’étaient encore."],
  ["Report", "Postponement", "Terme de la loi pour désigner un document ou un passage dont la publication est retardée à la demande d’une agence."],
  ["Tireur seul", "Lone gunman", "Thèse officielle depuis 1964 : Oswald a agi seul, sans complice."],
  ["Balle unique", "Single-bullet theory", "Conclusion de la Commission Warren : une même balle, la pièce CE 399, a traversé le cou du président puis blessé le gouverneur Connally."],
  ["CE 399", "Commission Exhibit 399", "La balle presque intacte retrouvée sur un brancard à l’hôpital Parkland."],
  ["Butte herbeuse", "Grassy knoll", "Le talus au nord d’Elm Street, surmonté d’une palissade. Lieu supposé d’un second tireur."],
  ["Dictabelt", "", "Bande d’enregistrement du canal radio de la police de Dallas. Base de la preuve acoustique du HSCA, réfutée par l’Académie des sciences en 1982."],
  ["Parkland", "", "L’hôpital de Dallas où le président est mort. Ses médecins ont décrit une grande plaie à l’arrière du crâne."],
  ["Bethesda", "", "L’hôpital naval près de Washington où a eu lieu l’autopsie, le soir du 22 novembre."],
  ["Occipital, pariétal", "", "L’os occipital forme l’arrière du crâne, le pariétal le dessus et les côtés. « Occipito-pariétal droit » veut dire à l’arrière droit de la tête."],
  ["Dossier 201", "201 file", "Le dossier personnel que la CIA ouvre sur un individu qui l’intéresse. Celui d’Oswald date de décembre 1960."],
  ["Cryptonyme", "", "Nom de code de la CIA. Les deux premières lettres désignent souvent la zone ou le thème : AM pour Cuba."],
  ["HTLINGUAL", "", "Programme de la CIA d’ouverture du courrier entre les États-Unis et l’URSS. Jugé illégal par la Commission Church."],
  ["AMSPELL", "", "Nom de code du DRE dans les dossiers de la CIA."],
  ["DRE", "Directorio Revolucionario Estudiantil", "Groupe d’étudiants cubains en exil, anticastristes, financé par la CIA."],
  ["JM/WAVE", "", "La station de la CIA à Miami, base des opérations contre Cuba."],
  ["AMSANTA", "", "Programme, révélé en 2025, d’envoi d’informateurs à Cuba sous couvert de militantisme pro-Castro."],
  ["FPCC", "Fair Play for Cuba Committee", "Comité américain de soutien à Cuba. Oswald en distribuait les tracts à La Nouvelle-Orléans à l’été 1963."],
  ["MKULTRA", "", "Programme de la CIA (1953-1973) d’expériences sur le contrôle du comportement, notamment avec le LSD. Ses archives ont été en grande partie détruites en 1973."],
  ["CHAOS", "", "Opération de la CIA de surveillance des opposants à la guerre du Vietnam aux États-Unis."],
  ["CAS", "Controlled American Source", "Dans le jargon diplomatique, un agent de la CIA en poste sous couverture d’ambassade."],
  ["PFIAB", "President’s Foreign Intelligence Advisory Board", "Conseil qui informe le président sur le renseignement extérieur."],
  ["Opération Northwoods", "", "Plan de l’état-major (1962) proposant de faux attentats attribués à Cuba pour justifier une invasion. Kennedy l’a rejeté. Révélé par l’ARRB."],
  ["Secret Service", "", "Le service fédéral chargé de la protection du président."],
  ["Commission Schweiker-Hart", "", "Sous-commission de la Commission Church consacrée aux défaillances des agences après l’assassinat. Ses dossiers de travail restent introuvables."],
  ["Dissimulation bénigne", "Benign cover-up", "Expression de l’historien de la CIA en 2013 pour décrire l’attitude de l’Agence face à la Commission Warren."],
  ["Studies in Intelligence", "", "La revue professionnelle interne de la CIA."],
  ["SCIF", "", "Local sécurisé où l’on consulte les documents classifiés."],
  ["FOIA", "Freedom of Information Act", "Loi de 1966 sur l’accès aux documents administratifs. C’est par elle que le New York Times obtient la dépêche de 1967."]
];

/* ————— Bibliothèque ————— */
JFK.livres = [
  ["1964", "Rapport de la Commission Warren", "888 pages et 26 volumes. Le point de départ de tout.", "seul", "Officiel"],
  ["1966", "Edward Jay Epstein, <i>Inquest</i>", "Tiré d’un mémoire universitaire. Première critique méthodique du fonctionnement de la Commission.", "neutre", "Critique"],
  ["1966", "Mark Lane, <i>Rush to Judgment</i>", "Le réquisitoire d’un avocat. Best-seller qui installe le doute dans le grand public.", "complot", "Critique"],
  ["1967", "Sylvia Meagher, <i>Accessories After the Fact</i>", "Confrontation minutieuse du rapport avec ses propres 26 volumes.", "complot", "Critique"],
  ["1967", "Josiah Thompson, <i>Six Seconds in Dallas</i>", "Étude image par image du film de Zapruder.", "complot", "Critique"],
  ["1967", "William Manchester, <i>The Death of a President</i>", "Le récit autorisé par la famille. Ses sources restent en partie scellées jusqu’en 2067.", "seul", "Récit"],
  ["1976", "Commission Church, Livre V", "L’enquête d’origine était « déficiente ».", "neutre", "Officiel"],
  ["1979", "Rapport du HSCA et 12 volumes", "Complot « probable », sur une preuve acoustique contestée.", "complot", "Officiel"],
  ["1981", "G. Robert Blakey et Richard Billings, <i>The Plot to Kill the President</i>", "Le conseiller du HSCA défend la piste de la mafia.", "complot", "Enquêteur"],
  ["1993", "Gerald Posner, <i>Case Closed</i>", "La défense la plus lue de la thèse du tireur seul.", "seul", "Défense"],
  ["1995", "John Newman, <i>Oswald and the CIA</i>", "Un ancien officier du renseignement militaire lit les dossiers tout juste ouverts.", "neutre", "Archives"],
  ["1997", "Alexandre Foursenko et Timothy Naftali, <i>One Hell of a Gamble</i>", "Histoire de la crise de Cuba à partir des archives soviétiques. Première mention du message de Robert Kennedy à Moscou.", "neutre", "Universitaire"],
  ["1998", "Rapport final de l’ARRB", "Le bilan de quatre ans de déclassification.", "neutre", "Officiel"],
  ["1998", "Daniel Patrick Moynihan, <i>Secrecy</i>", "Un sénateur analyse la culture américaine du secret. Abondamment cité par le rapport de 2026.", "neutre", "Universitaire"],
  ["2005", "Gerald McKnight, <i>Breach of Trust</i>", "Un historien reprend, archives à l’appui, les défaillances de la Commission Warren.", "complot", "Universitaire"],
  ["2007", "Vincent Bugliosi, <i>Reclaiming History</i>", "1 600 pages d’un ancien procureur pour réfuter une à une les thèses du complot.", "seul", "Défense"],
  ["2008", "David Kaiser, <i>The Road to Dallas</i>", "Un historien publié par Harvard défend un complot de la mafia et d’exilés cubains.", "complot", "Universitaire"],
  ["2008", "Jefferson Morley, <i>Our Man in Mexico</i>", "Biographie du chef de station de la CIA à Mexico. Suivie en 2017 de <i>The Ghost</i>, sur Angleton.", "neutre", "Archives"],
  ["2013", "Philip Shenon, <i>A Cruel and Shocking Act</i>", "Histoire interne de la Commission Warren par un journaliste du New York Times.", "neutre", "Récit"],
  ["2013", "Howard Willens, <i>History Will Prove Us Right</i>", "Un ancien juriste de la Commission Warren défend son travail.", "seul", "Défense"],
  ["2019", "Tom O’Neill, <i>Chaos</i>", "Vingt ans d’enquête sur la CIA et le Dr West.", "neutre", "Archives"]
];

/* ————— Sources ————— */
JFK.sources = [
  { titre: "Le rapport", items: [
    ["House Committee on Oversight and Government Reform, Task Force on the Declassification of Federal Secrets, <i>What We Know Now: The Status of JFK Assassination Files Since Executive Order 14176</i>, rapport des services de la commission, 30 novembre 2026, 73 pages.", "rapport-source.pdf", "local"],
    ["Décret présidentiel 14176 du 23 janvier 2025 (The American Presidency Project)", "https://www.presidency.ucsb.edu/node/376005"],
    ["Compte rendu de l’audition du 20 mai 2025 (Congrès, PDF)", "https://www.congress.gov/119/chrg/CHRG-119hhrg60449/CHRG-119hhrg60449.pdf"],
    ["Page de l’audition du 1ᵉʳ avril 2025", "https://oversight.house.gov/hearing/task-force-on-the-declassification-of-federal-secrets-the-jfk-files/"],
    ["Page de l’audition du 20 mai 2025", "https://oversight.house.gov/hearing/the-jfk-files-assessing-over-60-years-of-the-federal-governments-obstruction-obfuscation-and-deception"]
  ] },
  { titre: "Les enquêtes officielles", items: [
    ["Rapport de la Commission Warren, 1964 (Archives nationales)", "https://www.archives.gov/research/jfk/warren-commission-report"],
    ["Commission Church, Livre V, 1976 (Sénat, PDF)", "https://www.intelligence.senate.gov/wp-content/uploads/2024/08/sites-default-files-94755-v.pdf"],
    ["La Commission Church, présentation par le Sénat", "https://www.senate.gov/about/powers-procedures/investigations/church-committee.htm"],
    ["Rapport du HSCA, 1979 (Archives nationales)", "https://www.archives.gov/research/jfk/select-committee-report"],
    ["Rapport final de l’ARRB, 1998 (Archives nationales)", "https://www.archives.gov/research/jfk/review-board/report"],
    ["Texte de la loi de 1992 (Congrès)", "https://www.congress.gov/bill/102nd-congress/senate-bill/3006/text/es"],
    ["Mémorandum du président Biden, 30 juin 2023", "https://www.presidency.ucsb.edu/documents/memorandum-certification-regarding-disclosure-information-certain-records-related-the"]
  ] },
  { titre: "Les fonds d’archives", items: [
    ["Archives nationales : collection des documents sur l’assassinat de JFK", "https://www.archives.gov/research/jfk"],
    ["Mary Ferrell Foundation : la plus grande bibliothèque en ligne de documents sur l’affaire", "https://www.maryferrell.org/"],
    ["National Security Archive (université George Washington)", "https://nsarchive.gwu.edu/"],
    ["Sixth Floor Museum at Dealey Plaza, Dallas", "https://www.jfk.org/"],
    ["Bibliothèque présidentielle John F. Kennedy", "https://www.jfklibrary.org/"],
    ["Bibliothèque présidentielle Lyndon B. Johnson (enregistrements téléphoniques)", "https://www.discoverlbj.org/"]
  ] },
  { titre: "Travaux et articles cités", items: [
    ["National Security Archive, « CIA Covert Ops: Kennedy Assassination Records Lift Veil of Secrecy », 19 mars 2025", "https://nsarchive.gwu.edu/briefing-book/2025-03-19/cia-covert-ops-kennedy-assassination-records-lift-veil-secrecy"],
    ["National Security Archive, « Gerald Ford White House Altered Rockefeller Commission Report in 1975 », 2016", "https://nsarchive.gwu.edu/briefing-book/intelligence/2016-02-29/gerald-ford-white-house-altered-rockefeller-commission-report"],
    ["Washington Post, « Assassination Probes Over, U.S. Says », 5 septembre 1988", "https://www.washingtonpost.com/archive/politics/1988/09/05/assassination-probes-over-us-says/7fe8b1bf-e881-4088-afe1-5cfd57c83388/"],
    ["New York Times, nécrologie de Nicholas Katzenbach, 2012", "https://www.nytimes.com/2012/05/10/us/nicholas-katzenbach-1960s-political-shaper-dies-at-90.html"],
    ["New York Times, « J.F.K. Assassination Witness Breaks His Silence », 9 septembre 2023", "https://www.nytimes.com/2023/09/09/us/politics/jfk-assassination-witness-paul-landis.html"],
    ["Témoignage écrit de Tom O’Neill, 30 juin 2026", "https://oversight.house.gov/wp-content/uploads/2026/06/ONeill-Written-Testimony.pdf"],
    ["A. Iler et M. Adamczyk, « The War on Oliver Stone’s JFK Records Act, Part III », Kennedys and King, 2 avril 2026", "https://www.kennedysandking.com/john-f-kennedy-articles/the-war-on-oliver-stone-s-jfk-records-act-part-3"],
    ["Gary Mack, « The Man Who Named the Grassy Knoll »", "https://www.jfk-assassination.net/gk_name.htm"]
  ] },
  { titre: "Hors rapport", items: [
    ["Gallup, « Decades Later, Most Americans Doubt Lone Gunman Killed JFK », 2023 (sondages de 1963 à 2023)", "https://news.gallup.com/poll/514310/decades-later-americans-doubt-lone-gunman-killed-jfk.aspx"],
    ["National Research Council, <i>Report of the Committee on Ballistic Acoustics</i>, 1982", "https://nap.nationalacademies.org/catalog/10264/report-of-the-committee-on-ballistic-acoustics"],
    ["HSCA, rapport final, section I.B : recensement des 178 témoins de Dealey Plaza", "https://www.archives.gov/research/jfk/select-committee-report/part-1b.html"]
  ] }
];

JFK.credits = [
  ["Portrait de John F. Kennedy, 11 juillet 1963", "Cecil Stoughton, Maison-Blanche"],
  ["Le cortège à Dallas, 22 novembre 1963", "Walt Cisco, Dallas Morning News"],
  ["Arrivée à Love Field ; prestation de serment de Lyndon Johnson ; remise du rapport Warren", "Cecil Stoughton, Maison-Blanche"],
  ["Lee Harvey Oswald et Jack Ruby, photos d’identité judiciaire", "Police de Dallas"],
  ["Oswald distribuant des tracts ; vue aérienne de Dealey Plaza ; balle CE 399 ; carabine", "Pièces de la Commission Warren"],
  ["Dépôt de livres scolaires, novembre 1963", "Auteur inconnu"],
  ["Dealey Plaza, 2003", "Brodie319"],
  ["Archives nationales à College Park", "NARA"],
  ["Portraits officiels (Dulles, McCone, Helms, Angleton, Hoover, Warren, Ford, Church, Stokes, Katzenbach, R. Kennedy, Johnson, Tunheim, Luna, Garcia, Comer, Garrison)", "Gouvernement fédéral des États-Unis, Bibliothèque du Congrès et auteurs cités sur Wikimedia Commons"]
];
