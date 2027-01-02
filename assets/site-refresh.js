(function () {
  "use strict";

  var d = document;
  var fr = d.documentElement.lang === "fr";
  var stylesheet = d.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = new URL("./site-refresh.css", import.meta.url).href;
  stylesheet.addEventListener("error", function () {
    console.error("Unable to load site refresh styles.");
  });
  d.head.appendChild(stylesheet);
  var copy = {
    en: {
      teamHeading: "The people behind the work",
      teamIntro: "Meet the people guiding design, coordination and delivery across our Nairobi and Montréal offices.",
      joinHeading: "Join our team",
      joinIntro: "Interested in joining Stratos? We welcome engineers, architects and graduates who care about thoughtful, practical work. Send us your CV and a short introduction about what you would like to contribute.",
      careers: "Interested in joining Stratos? Send us your CV and a short introduction. We welcome engineers, architects and graduates who value thoughtful, practical work.",
      policy: '<h3>Privacy at Stratos</h3><p><strong>Last updated: December 2026</strong></p><p>We respect your privacy and keep this site simple. This website does not run advertising or analytics trackers.</p><h4>Information you choose to share</h4><p>The project enquiry form is handled in your browser and opens your email application with the details you enter. The website does not submit or store that form on a Stratos server. If you send us an email, we receive the contact details and project information in your message so we can respond and, where relevant, discuss the work with you.</p><h4>How we use and retain it</h4><p>We use enquiry information to reply, prepare a proposal and manage any resulting professional engagement. We do not sell personal information. We keep correspondence only as long as reasonably needed for those purposes and applicable record-keeping requirements. You can ask us to correct or delete enquiry information by emailing <a href="mailto:info@stratosengineering.com">info@stratosengineering.com</a>.</p><h4>Browser preferences and external services</h4><p>Your selected colour theme and the optional French-language notice may be saved in your browser storage. Pages also load typefaces from Google Fonts and some project images from our image host; those providers may receive technical request information such as your IP address when your browser requests those assets. Their own privacy terms apply to those requests.</p><h4>Questions</h4><p>For questions about this notice or a request concerning your information, contact <a href="mailto:info@stratosengineering.com">info@stratosengineering.com</a>.</p><h3>Website terms</h3><p>Website content is provided for general information about Stratos Engineering Group and its services. It is not a substitute for project-specific engineering, architectural, legal or construction advice, and using this site does not create a client relationship.</p><p>Every project depends on its location, conditions and applicable codes. Do not rely on drawings, images, descriptions or other material here for construction, permitting, pricing or safety decisions without written confirmation from the responsible qualified professionals. Any engagement, deliverables, fees, responsibilities and approvals are governed by a separate written agreement.</p><p>We take reasonable care to keep information current, but make no promise that every page is complete, error-free or available at all times. Project images and examples are illustrative and do not guarantee a particular outcome. External links and services are provided for convenience and are governed by their own terms.</p><p>All rights in the site’s original text, graphics and identity are reserved by their respective owners. You may link to this site and quote brief excerpts with clear attribution; do not republish substantial material or imply endorsement without written permission. These terms do not limit any rights that cannot lawfully be excluded.</p>'
    },
    fr: {
      teamHeading: "Les personnes derrière vos projets",
      teamIntro: "Découvrez les professionnels qui pilotent la conception, la coordination et la réalisation depuis nos bureaux de Nairobi et de Montréal.",
      joinHeading: "Rejoignez notre équipe",
      joinIntro: "Vous souhaitez rejoindre Stratos ? Nous accueillons les ingénieurs, architectes et jeunes diplômés qui privilégient un travail réfléchi et concret. Envoyez-nous votre CV et quelques lignes sur votre contribution.",
      careers: "Vous souhaitez rejoindre Stratos ? Envoyez-nous votre CV et une courte présentation. Nous sommes heureux d’échanger avec des ingénieurs, architectes et jeunes diplômés qui privilégient un travail réfléchi et concret.",
      policy: '<h3>Votre vie privée chez Stratos</h3><p><strong>Dernière mise à jour : décembre 2026</strong></p><p>Nous respectons votre vie privée et gardons ce site simple. Il n’utilise ni publicité ni outil de suivi analytique.</p><h4>Les informations que vous choisissez de partager</h4><p>Le formulaire de demande de projet est traité dans votre navigateur et ouvre votre messagerie avec les renseignements saisis. Le site ne transmet pas ces données et ne les conserve pas sur un serveur Stratos. Si vous nous écrivez, nous recevons les coordonnées et les informations sur le projet afin de vous répondre et, le cas échéant, d’en discuter avec vous.</p><h4>Utilisation et conservation</h4><p>Nous utilisons ces renseignements pour répondre, préparer une proposition et gérer toute relation professionnelle qui en découle. Nous ne vendons pas de renseignements personnels. Nous conservons les échanges uniquement pendant la période raisonnablement nécessaire à ces fins et aux obligations de tenue de dossiers applicables. Vous pouvez demander la correction ou la suppression des renseignements en écrivant à <a href="mailto:info@stratosengineering.com">info@stratosengineering.com</a>.</p><h4>Préférences du navigateur et services externes</h4><p>Le thème de couleur choisi et l’avis facultatif sur la version française peuvent être enregistrés dans le stockage de votre navigateur. Les pages chargent également des polices depuis Google Fonts et certaines images depuis notre hébergeur d’images. Ces fournisseurs peuvent recevoir des données techniques, comme votre adresse IP, lors de ces requêtes; leurs propres politiques de confidentialité s’appliquent.</p><h4>Nous joindre</h4><p>Pour toute question ou demande concernant vos renseignements, écrivez à <a href="mailto:info@stratosengineering.com">info@stratosengineering.com</a>.</p><h3>Conditions d’utilisation</h3><p>Le contenu du site présente Stratos Engineering Group et ses services à titre d’information générale. Il ne remplace pas les conseils d’ingénierie, d’architecture, juridiques ou de construction propres à un projet, et la consultation du site ne crée pas de relation client.</p><p>Chaque projet dépend de son emplacement, de ses conditions et des codes applicables. Ne vous fondez pas sur les plans, images ou descriptions de ce site pour construire, obtenir un permis, établir un prix ou prendre une décision de sécurité sans confirmation écrite des professionnels qualifiés responsables. Toute mission, ses livrables, honoraires, responsabilités et approbations font l’objet d’une entente écrite distincte.</p><p>Nous prenons des mesures raisonnables pour tenir le contenu à jour, sans garantir que chaque page est complète, exempte d’erreurs ou toujours accessible. Les images et exemples de projets sont illustratifs et ne garantissent aucun résultat particulier. Les liens et services externes sont fournis pour faciliter la navigation et demeurent soumis à leurs propres conditions.</p><p>Les droits sur les textes, visuels et éléments d’identité originaux du site appartiennent à leurs titulaires respectifs. Vous pouvez créer un lien vers le site et citer de courts extraits avec attribution; ne republiez pas de contenu substantiel et ne laissez pas entendre une approbation sans autorisation écrite. Ces conditions ne limitent aucun droit qui ne peut légalement être exclu.</p>'
    }
  };
  var t = fr ? copy.fr : copy.en;

  d.querySelectorAll("[data-print], #cp, .n, .nm").forEach(function (el) {
    el.remove();
  });

  d.documentElement.classList.add("redesign-v2");

  var team = d.querySelector("#team");
  if (team) {
    var teamHeading = team.querySelector(".head h2");
    var teamIntro = team.querySelector(".head > p:not(.label)");
    var teamNav = team.querySelector(".tnav");
    if (teamHeading) teamHeading.textContent = t.teamHeading;
    if (teamIntro) teamIntro.textContent = t.teamIntro;
    if (teamNav) teamNav.setAttribute("aria-label", fr ? "Profils de l’équipe" : "Team profiles");
    var joinHeading = team.querySelector(".joinc h3");
    var joinIntro = team.querySelector(".joinc p");
    if (joinHeading) joinHeading.textContent = t.joinHeading;
    if (joinIntro) joinIntro.textContent = t.joinIntro;
  }

  var careerLabel = Array.from(d.querySelectorAll("#contact .ci b")).find(function (el) {
    return el.textContent.trim() === (fr ? "Carrières" : "Careers");
  });
  var careerBlock = careerLabel && careerLabel.parentElement;
  if (careerBlock && careerBlock.querySelector('a[data-mail="careers"]')) {
    careerBlock.childNodes.forEach(function (node) {
      if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
        node.textContent = " " + t.careers + " ";
      }
    });
  }

  var policy = d.querySelector("#t-pv");
  if (policy) policy.innerHTML = t.policy;
})();
