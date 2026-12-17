/**
 * Юридичні сторінки: «Mentions légales» (/mentions-legales/) і «Politique de confidentialité» (/confidentialite/), трьома мовами.
 * Тексти — з документа власниці «Lindigo_Legal_FR_EN_UK.md» (чернетка 17.12.2026), без змін; адреса — від власниці.
 *
 * Розмітка в рядках (її розбирає LegalPage.astro):
 *  [текст](адреса)  — посилання; адреса з «/» — сторінка сайту (додається мовний префікс);
 *  **текст**        — жирний;
 *  {{…}}            — ще не заповнене («À COMPLÉTER»): на сайті видно як позначку. Перед запуском основного домену заповнити.
 * Нерозривні пробіли (французька типографіка, останнє слово абзацу) додає компонент.
 */
import type { Locale } from './ui';

export type LegalBlock =
  | { p: string }
  | { h3: string }
  /** Пари «назва — значення» (реквізити, права) */
  | { dl: [string, string][] }
  | { table: { head: [string, string]; rows: [string, string][] } };

export interface LegalSection {
  title: string;
  blocks: LegalBlock[];
}

export interface LegalDoc {
  title: string;
  description: string;
  /** Дата оновлення під заголовком */
  updated?: string;
  intro?: string[];
  sections: LegalSection[];
}

export type LegalSlug = 'legal' | 'privacy';

export const legalPaths: Record<LegalSlug, string> = {
  legal: '/mentions-legales/',
  privacy: '/confidentialite/',
};

const MAIL = '[contact@lindigo-design.com](mailto:contact@lindigo-design.com)';
const SITE = '[lindigo-design.com](https://lindigo-design.com)';
const SIRET = '953 350 394 00011';
/** Реєстрація й телефон — з виписки Guichet unique (формальність J00248717886, 08.06.2026) */
/** Шрифти: ліцензії з пакетів @fontsource-variable (OFL 1.1) і сертифіката Envato Elements 3D29CZ6PMK (13.12.2026) */
const OFL = '[SIL Open Font License 1.1](https://openfontlicense.org)';
const PHONE = '[+33 7 82 05 71 53](tel:+33782057153)';
const ADDRESS_FR = '1625 rue de Coquereaumont, 76690 Saint-Georges-sur-Fontaine, France';
const ADDRESS_UK = '1625 rue de Coquereaumont, 76690 Saint-Georges-sur-Fontaine, Франція';
const HOST = 'Hostinger International Limited';
const HOST_ADDRESS = '61 Lordou Vironos Street, 6023 Larnaca';
/** Телефон і e-mail — з офіційних сторінок Hostinger (registrar-information, terms of service), 17.12.2026.
 *  Сервери: IP сайту в мережі Hostinger (AS47583), Париж; сайт віддається через Hostinger CDN */
const HOST_PHONE = '[+370 645 03378](tel:+37064503378)';
const HOST_MAIL = '[compliance@hostinger.com](mailto:compliance@hostinger.com)';
const CNIL = '[www.cnil.fr](https://www.cnil.fr)';
const CNIL_COMPLAINT = 'https://www.cnil.fr/fr/plaintes';

export const legalText: Record<Locale, Record<LegalSlug, LegalDoc>> = {
  /* ============================== FR ============================== */
  fr: {
    legal: {
      title: 'Mentions légales',
      description: 'Mentions légales du site lindigo-design.com : éditeur, hébergement, propriété intellectuelle, crédits et médiation de la consommation.',
      sections: [
        {
          title: 'Éditeur du site',
          blocks: [
            { p: `Le site ${SITE} est édité par Yana Levchenko, entrepreneur individuel (EI), sous le régime de la micro-entreprise.` },
            {
              dl: [
                ['Nom commercial', 'Lindigo Design'],
                ['Nom utilisé sur le site', 'Lindigo Design Studio'],
                ['SIRET', SIRET],
                ['Immatriculation', 'Registre national des entreprises (RNE), SIREN 953 350 394'],
                ['Adresse', ADDRESS_FR],
                ['E-mail', MAIL],
                ['Téléphone', PHONE],
                ['TVA', 'Franchise en base de TVA : TVA non applicable, article 293 B du CGI.'],
              ],
            },
          ],
        },
        {
          title: 'Directeur de la publication',
          blocks: [{ p: `La directrice de la publication est Yana Levchenko. Vous pouvez la contacter à l’adresse ${MAIL}.` }],
        },
        {
          title: 'Hébergement',
          blocks: [
            { p: `Le site est hébergé par **${HOST}**, ${HOST_ADDRESS}, Chypre.` },
            { p: '[hostinger.com](https://www.hostinger.com)' },
            { dl: [['Téléphone', HOST_PHONE], ['E-mail', HOST_MAIL], ['Serveurs', 'France (Paris)']] },
          ],
        },
        {
          title: 'Propriété intellectuelle',
          blocks: [
            { p: 'Les textes, le design, les photographies et le logo créés par Lindigo Design appartiennent à Yana Levchenko, qui exerce son activité sous ce nom commercial.' },
            { p: 'Ces contenus sont protégés par le droit de la propriété intellectuelle. Toute reproduction, modification, diffusion ou utilisation nécessite une autorisation préalable, sauf dans les cas prévus par la loi.' },
            { p: 'Les projets réalisés pour nos clients sont présentés avec leur accord. Les marques, logos et autres éléments appartenant à nos clients restent la propriété de leurs titulaires respectifs.' },
            { p: `Pour toute demande d’utilisation, contactez-nous à ${MAIL}.` },
          ],
        },
        {
          title: 'Crédits',
          blocks: [
            {
              dl: [
                ['Conception et design du site', 'Lindigo Design Studio'],
                ['Police Unbounded', `The Unbounded Project Authors — ${OFL}`],
                ['Police Mulish', `The Mulish Project Authors — ${OFL}`],
                ['Police Rockidate', 'GranzCreative — licence commerciale Envato Elements'],
                ['Photographies et images', 'Yana Levchenko, Lindigo Design'],
              ],
            },
          ],
        },
        {
          title: 'Responsabilité et liens externes',
          blocks: [
            { p: 'Le site contient des liens vers des sites externes, notamment LinkedIn, Behance et Instagram. Lorsque vous suivez ces liens, vous quittez notre site. Ces plateformes disposent de leurs propres conditions d’utilisation et politiques de confidentialité.' },
            { p: 'Nous ne contrôlons pas leur contenu ni les modifications qu’elles peuvent y apporter. Nous vous invitons à consulter leurs conditions avant de leur communiquer des informations personnelles.' },
          ],
        },
        {
          title: 'Clientèle professionnelle',
          blocks: [
            { p: 'Nos prestations sont destinées exclusivement aux professionnels : entreprises, indépendants et micro-entrepreneurs, y compris les créateurs de contenu, qui nous confient un projet pour les besoins de leur activité. Nous ne concluons pas de contrats avec des consommateurs.' },
            { p: 'Le dispositif de médiation de la consommation prévu par le Code de la consommation ne s’applique donc pas à nos prestations.' },
            { p: `Pour toute réclamation, écrivez-nous à ${MAIL}.` },
          ],
        },
        {
          title: 'Droit applicable',
          blocks: [
            { p: 'Le présent site et ses mentions légales sont soumis au droit français. Si vous êtes consommateur, vous bénéficiez également des règles obligatoires de protection qui vous sont applicables dans votre pays de résidence, lorsque la loi le prévoit.' },
          ],
        },
      ],
    },

    privacy: {
      title: 'Politique de confidentialité',
      description: 'Quelles informations nous recueillons sur lindigo-design.com, pourquoi nous les utilisons et comment exercer vos droits.',
      updated: 'Dernière mise à jour – 17 décembre 2026',
      intro: [
        `Cette politique explique quelles informations nous recueillons lorsque vous utilisez ${SITE}, pourquoi nous les utilisons et comment vous pouvez exercer vos droits. Elle s’applique aux différentes versions linguistiques du site.`,
      ],
      sections: [
        {
          title: 'Qui est responsable de vos données ?',
          blocks: [
            { p: 'Le responsable du traitement de vos données personnelles est **Yana Levchenko**, entrepreneur individuel exerçant sous le nom Lindigo Design.' },
            {
              dl: [
                ['SIRET', SIRET],
                ['Adresse', ADDRESS_FR],
                ['E-mail', MAIL],
              ],
            },
            { p: 'Le responsable du traitement est la personne qui décide pourquoi et comment vos données sont utilisées.' },
          ],
        },
        {
          title: 'Quelles données recueillons-nous ?',
          blocks: [
            { p: 'Nous recueillons les informations que vous nous communiquez directement lorsque vous utilisez nos formulaires.' },
            { h3: 'Formulaire de contact' },
            { p: 'Votre nom, votre adresse e-mail et un message d’au moins 20 caractères sont obligatoires. Sans ces informations, nous ne pouvons pas traiter votre demande via ce formulaire. Vous pouvez aussi préciser le service qui vous intéresse, votre entreprise, votre site internet et votre budget estimé, et joindre un fichier. Ces champs sont facultatifs.' },
            { p: 'Le formulaire en bas des pages de projets recueille les mêmes informations : votre nom et votre adresse e-mail sont obligatoires, votre entreprise, votre site internet et votre message sont facultatifs.' },
            { h3: 'Estimation du prix d’un projet' },
            { p: 'Lorsque vous envoyez une demande via le calculateur, nous pouvons recevoir le type de prestation, les caractéristiques du projet, les délais, votre budget, votre nom, votre adresse e-mail et votre message.' },
            { p: 'Votre nom et votre adresse e-mail sont obligatoires : sans eux, la demande ne peut pas être envoyée. Votre site internet et votre commentaire sont facultatifs.' },
            { h3: 'Prise de rendez-vous' },
            { p: 'Vous pouvez réserver un appel via notre page de réservation Google Agenda : le bouton « Réserver un appel » l’ouvre dans un nouvel onglet, sur le site de Google. Pour réserver, vous indiquez votre prénom, votre nom et votre adresse e-mail. Le rendez-vous est enregistré dans notre agenda Google et vous recevez une invitation avec un lien Google Meet.' },
            { h3: 'Données techniques et statistiques' },
            { p: 'Avec votre accord, le site utilise Google Analytics 4 pour mesurer son audience : pages consultées, durée de la visite, type d’appareil et de navigateur, provenance de la visite et localisation approximative (pays, ville). Google Analytics 4 n’enregistre pas les adresses IP. Ces statistiques nous servent uniquement à comprendre comment le site est utilisé et à l’améliorer ; nous ne les utilisons pas pour vous identifier. Sans votre accord, Google Analytics n’est pas chargé.' },
            { p: 'Comme tout serveur web, celui de notre hébergeur enregistre automatiquement certaines données techniques à chaque visite (adresse IP, date et heure, page demandée, type de navigateur) dans des journaux de connexion. Ces journaux servent au fonctionnement et à la sécurité du site. Nous ne les utilisons pas pour mesurer l’audience ni pour vous identifier.' },
            { p: 'Joignez uniquement les documents utiles à votre demande. Évitez les informations personnelles sensibles qui ne sont pas nécessaires à votre projet.' },
          ],
        },
        {
          title: 'Pourquoi utilisons-nous vos données ?',
          blocks: [
            { p: 'Nous utilisons vos informations pour comprendre votre demande, répondre à vos questions, étudier les besoins du projet, préparer une proposition adaptée et en discuter avec vous.' },
            { p: 'Nous n’utilisons pas les informations de ces formulaires pour envoyer des newsletters.' },
          ],
        },
        {
          title: 'Sur quelles bases légales utilisons-nous vos données ?',
          blocks: [
            { p: 'Le Règlement général sur la protection des données (RGPD) prévoit plusieurs bases légales.' },
            {
              table: {
                head: ['Utilisation', 'Base légale'],
                rows: [
                  ['Répondre à une demande de devis pour votre propre projet', 'Mesures précontractuelles prises à votre demande – article 6(1)(b) du RGPD'],
                  ['Étudier votre projet et préparer une proposition en vue d’un contrat avec vous', 'Mesures précontractuelles – article 6(1)(b) du RGPD'],
                  ['Répondre à une question générale', 'Intérêt légitime à répondre aux demandes reçues – article 6(1)(f) du RGPD'],
                  ['Échanger avec vous lorsque vous représentez une entreprise', 'Intérêt légitime à gérer les demandes professionnelles et les échanges commerciaux – article 6(1)(f) du RGPD'],
                  ['Organiser l’appel que vous réservez', 'Mesures précontractuelles prises à votre demande – article 6(1)(b) du RGPD'],
                  ['Journaux techniques du serveur', 'Intérêt légitime à assurer le fonctionnement et la sécurité du site – article 6(1)(f) du RGPD'],
                  ['Mesure d’audience (Google Analytics)', 'Votre consentement – article 6(1)(a) du RGPD'],
                ],
              },
            },
            { p: 'Les mesures précontractuelles sont les démarches nécessaires pour préparer un éventuel contrat à votre demande. L’intérêt légitime nous permet de répondre aux demandes reçues, à condition de respecter vos droits et vos intérêts.' },
          ],
        },
        {
          title: 'Qui peut accéder à vos données ?',
          blocks: [
            { p: 'Au sein de Lindigo Design, seule Yana Levchenko a accès aux demandes reçues.' },
            {
              table: {
                head: ['Prestataire', 'Service'],
                rows: [
                  [HOST, 'Hébergement du site'],
                  ['Hostinger Business Email', 'Réception et gestion des e-mails'],
                  ['Google Ireland Limited', 'Prise de rendez-vous (Google Agenda), appels vidéo (Google Meet) et, avec votre accord, mesure d’audience (Google Analytics)'],
                ],
              },
            },
            { p: 'Ces prestataires peuvent traiter les données nécessaires au fonctionnement de leurs services, dans le cadre de leurs missions techniques.' },
            { p: `Les informations envoyées par les formulaires sont reçues par e-mail à l’adresse ${MAIL}. Le site ne dispose pas d’une base de données distincte pour conserver ces demandes.` },
            { p: 'Nous ne vendons pas vos données personnelles et ne les transmettons pas à des tiers à des fins publicitaires.' },
            { p: 'Le site n’a recours à aucun autre prestataire : pas de publicité ni de service tiers intégré.' },
          ],
        },
        {
          title: 'Vos données sont-elles transférées en dehors de l’Union européenne ?',
          blocks: [
            { p: `Notre hébergeur, ${HOST}, est établi à Chypre, dans l’Union européenne. Le siège social d’un prestataire ne détermine pas nécessairement le lieu où les données sont traitées.` },
            { p: 'Le site est hébergé sur des serveurs situés en France (Paris). Selon Hostinger, les données de la messagerie Hostinger sont stockées dans des centres de données en France et en Allemagne. Les données de prise de rendez-vous et, si vous l’acceptez, de mesure d’audience sont traitées par Google, qui peut les transférer aux États-Unis. Ces transferts reposent sur le cadre de protection des données UE–États-Unis (Data Privacy Framework), auquel Google est certifié, et sur les clauses contractuelles types de la Commission européenne.' },
          ],
        },
        {
          title: 'Combien de temps conservons-nous vos données ?',
          blocks: [
            { p: 'La durée de conservation dépend de la raison pour laquelle nous utilisons vos informations.' },
            {
              table: {
                head: ['Données', 'Durée de conservation'],
                rows: [
                  ['Demandes de contact', 'Six mois après la fin de nos échanges, si la demande ne donne pas lieu à un contrat'],
                  ['Demandes de devis et estimations', 'Douze mois après le dernier échange utile concernant le projet, si aucun contrat n’est conclu'],
                  ['Messages et fichiers joints', 'Supprimés avec la demande correspondante. Les pièces jointes sont supprimées dès qu’elles ne sont plus nécessaires à l’étude du projet'],
                  ['Rendez-vous', 'Douze mois après l’appel dans notre agenda Google, si aucun contrat n’est conclu'],
                  ['Statistiques de visite (Google Analytics)', 'Quatorze mois dans Google Analytics. Les cookies _ga sont valables treize mois au maximum'],
                  ['Votre choix concernant les cookies', 'Six mois, puis nous vous le demandons à nouveau'],
                  ['Données techniques', 'Conservées par notre hébergeur, au maximum un an, conformément aux obligations légales des hébergeurs (décret n° 2021-1362)'],
                ],
              },
            },
            { p: 'Lorsqu’un projet donne lieu à un contrat, les données nécessaires à son exécution et au respect de nos obligations légales sont conservées pendant les durées prévues par la loi, notamment dix ans pour les factures et les pièces comptables (article L123-22 du Code de commerce).' },
          ],
        },
        {
          title: 'Comment protégeons-nous vos données ?',
          blocks: [
            { p: 'L’accès aux demandes reçues est limité à Yana Levchenko au sein du studio. Les messages et les documents joints sont reçus dans la messagerie professionnelle du studio.' },
            { p: 'Le site est accessible uniquement via une connexion chiffrée (HTTPS). Les formulaires transmettent les demandes directement par e-mail, sans les enregistrer dans une base de données sur le serveur, et sont protégés contre les envois automatisés.' },
          ],
        },
        {
          title: 'Quels sont vos droits ?',
          blocks: [
            {
              dl: [
                ['Droit d’accès', 'Vous pouvez demander quelles données nous détenons sur vous et en obtenir une copie.'],
                ['Droit de rectification', 'Vous pouvez demander la correction d’informations inexactes ou incomplètes.'],
                ['Droit à l’effacement', 'Vous pouvez demander la suppression de vos données lorsque les conditions prévues par la loi sont réunies.'],
                ['Droit à la limitation du traitement', 'Dans certains cas, vous pouvez nous demander de suspendre l’utilisation de vos données tout en les conservant.'],
                ['Droit d’opposition', 'Vous pouvez vous opposer, pour des raisons liées à votre situation, à un traitement fondé sur notre intérêt légitime. Nous devons alors cesser ce traitement, sauf si la loi nous permet de le poursuivre.'],
                ['Droit à la portabilité', 'Lorsque le traitement est automatisé et repose sur votre consentement ou sur un contrat, vous pouvez récupérer les données que vous nous avez fournies dans un format structuré et réutilisable. Vous pouvez également demander leur transmission à un autre responsable du traitement lorsque cela est techniquement possible.'],
                ['Droit de retirer votre consentement', 'Lorsqu’un traitement repose sur votre consentement, vous pouvez le retirer à tout moment. Ce retrait ne remet pas en cause les traitements déjà effectués légalement.'],
                ['Directives après votre décès', 'Vous pouvez définir des instructions concernant la conservation, la suppression ou la communication de vos données après votre décès, dans les conditions prévues par la loi française.'],
              ],
            },
          ],
        },
        {
          title: 'Comment exercer vos droits ?',
          blocks: [
            { p: `Écrivez-nous à ${MAIL}. Indiquez le droit que vous souhaitez exercer et les informations nécessaires pour retrouver votre demande.` },
            { p: 'Si nous avons un doute raisonnable sur votre identité, nous pouvons vous demander des informations supplémentaires pour la vérifier.' },
            { p: 'Nous devons vous répondre dans un délai d’un mois à compter de la réception de votre demande. Ce délai peut être prolongé de deux mois si votre demande est complexe ou si nous recevons de nombreuses demandes. Dans ce cas, nous vous informons de cette prolongation et de ses raisons pendant le premier mois.' },
          ],
        },
        {
          title: 'Comment déposer une réclamation ?',
          blocks: [
            { p: 'Si vous estimez que vos données personnelles ne sont pas traitées conformément à la loi, vous pouvez déposer une réclamation auprès de la Commission nationale de l’informatique et des libertés (CNIL).' },
            { p: `${CNIL} · [Déposer une plainte](${CNIL_COMPLAINT})` },
            { p: 'Vous pouvez également vous adresser à une autre autorité de contrôle compétente, notamment dans votre pays de résidence habituelle, lorsque le RGPD s’applique.' },
          ],
        },
        {
          title: 'Cookies et stockage local',
          blocks: [
            { p: 'Les cookies et les technologies similaires permettent à un site d’enregistrer ou de lire certaines informations sur votre appareil. Le stockage local de votre navigateur, appelé localStorage, peut notamment servir à mémoriser vos préférences.' },
            { p: 'Le site enregistre dans le stockage local de votre navigateur (localStorage) la langue que vous choisissez, votre préférence pour le thème clair ou sombre et votre choix concernant les cookies de mesure d’audience (pendant six mois). Ces informations restent sur votre appareil, ne nous sont pas transmises et sont conservées jusqu’à ce que vous les supprimiez. Lorsque vous passez du calculateur à la page de contact, votre estimation est gardée dans le stockage de session (sessionStorage) jusqu’à la fermeture de l’onglet.' },
            { p: 'Ces préférences sont strictement nécessaires aux fonctions que vous choisissez et ne demandent pas votre accord.' },
            { p: 'Avec votre accord uniquement, Google Analytics dépose les cookies _ga et _ga_<identifiant>, qui permettent de distinguer les visites et de mesurer l’audience. Ils sont conservés treize mois au maximum. Si vous refusez, Google Analytics n’est pas chargé et aucun cookie de mesure d’audience n’est déposé.' },
            { p: 'Vous pouvez accepter ou refuser ces cookies dans le bandeau affiché lors de votre première visite, et changer d’avis à tout moment via « Gestion des cookies » en bas de page. Refuser est aussi simple qu’accepter.' },
            { p: 'Nous n’utilisons pas de cookies publicitaires.' },
            { p: 'Vous pouvez supprimer les données enregistrées localement depuis les paramètres de votre navigateur. Certaines préférences devront alors être sélectionnées à nouveau.' },
          ],
        },
        {
          title: 'Services externes et réseaux sociaux',
          blocks: [
            { p: 'Notre site contient des liens vers LinkedIn, Behance et Instagram. Ces liens sont de simples liens externes. Aucun widget de ces réseaux sociaux n’est intégré au site. Lorsque vous cliquez sur un lien, la plateforme concernée applique sa propre politique de confidentialité.' },
            { p: 'À l’exception de Google Analytics, chargé uniquement avec votre accord, le site ne charge aucun contenu depuis des services tiers : les polices, les images et les vidéos sont hébergées sur notre propre serveur. Aucune carte, vidéo ou autre contenu externe n’est intégré. La page de réservation Google Agenda s’ouvre sur le site de Google, qui applique sa propre politique de confidentialité.' },
          ],
        },
        {
          title: 'Mise à jour de cette politique',
          blocks: [
            { p: 'Cette politique peut évoluer lorsque le fonctionnement du site, les services utilisés ou les règles applicables changent. La date de la dernière mise à jour figure en haut de cette page.' },
          ],
        },
      ],
    },
  },

  /* ============================== EN ============================== */
  en: {
    legal: {
      title: 'Legal notice',
      description: 'Legal notice for lindigo-design.com: publisher, hosting, intellectual property, credits and consumer mediation.',
      sections: [
        {
          title: 'Website publisher',
          blocks: [
            { p: `The website ${SITE} is published by Yana Levchenko, a sole trader registered under the French micro-entrepreneur scheme.` },
            {
              dl: [
                ['Trading name', 'Lindigo Design'],
                ['Name used on the website', 'Lindigo Design Studio'],
                ['SIRET', SIRET],
                ['Business registration', 'French National Business Register (Registre national des entreprises, RNE), SIREN 953 350 394'],
                ['Address', ADDRESS_FR],
                ['Email', MAIL],
                ['Telephone', PHONE],
                ['VAT', 'French VAT exemption scheme (franchise en base de TVA): VAT not applicable, Article 293 B of the French General Tax Code (CGI).'],
              ],
            },
          ],
        },
        {
          title: 'Publication director',
          blocks: [{ p: `The publication director is Yana Levchenko. You can contact her at ${MAIL}.` }],
        },
        {
          title: 'Website hosting',
          blocks: [
            { p: `This website is hosted by **${HOST}**, ${HOST_ADDRESS}, Cyprus.` },
            { p: '[hostinger.com](https://www.hostinger.com)' },
            { dl: [['Telephone', HOST_PHONE], ['Email', HOST_MAIL], ['Servers', 'France (Paris)']] },
          ],
        },
        {
          title: 'Intellectual property',
          blocks: [
            { p: 'The texts, design, photographs and logo created by Lindigo Design belong to Yana Levchenko, who operates under this trading name.' },
            { p: 'These materials are protected by intellectual property law. Reproduction, modification, distribution or use requires prior permission, except where permitted by law.' },
            { p: 'Client projects are displayed with their permission. Trademarks, logos and other materials belonging to our clients remain the property of their respective owners.' },
            { p: `For permission to use any material, please contact ${MAIL}.` },
          ],
        },
        {
          title: 'Credits',
          blocks: [
            {
              dl: [
                ['Website concept and design', 'Lindigo Design Studio'],
                ['Typeface Unbounded', `The Unbounded Project Authors — ${OFL}`],
                ['Typeface Mulish', `The Mulish Project Authors — ${OFL}`],
                ['Typeface Rockidate', 'GranzCreative — Envato Elements commercial licence'],
                ['Photography and images', 'Yana Levchenko, Lindigo Design'],
              ],
            },
          ],
        },
        {
          title: 'Liability and external links',
          blocks: [
            { p: 'This website contains links to external websites, including LinkedIn, Behance and Instagram. When you follow these links, you leave our website. These platforms have their own terms of use and privacy policies.' },
            { p: 'We do not control their content or any changes they may make. We encourage you to review their terms before sharing personal information with them.' },
          ],
        },
        {
          title: 'Business clients only',
          blocks: [
            { p: 'Our services are intended exclusively for professionals: companies, freelancers and micro-entrepreneurs, including content creators, who commission a project for their business activity. We do not enter into contracts with consumers.' },
            { p: 'The consumer mediation scheme provided for by the French Consumer Code therefore does not apply to our services.' },
            { p: `For any complaint, please write to us at ${MAIL}.` },
          ],
        },
        {
          title: 'Applicable law',
          blocks: [
            { p: 'This website and its legal notice are governed by French law. If you are a consumer, you also benefit from any mandatory consumer protection rules that apply in your country of residence, where required by law.' },
          ],
        },
      ],
    },

    privacy: {
      title: 'Privacy policy',
      description: 'What information we collect on lindigo-design.com, why we use it and how you can exercise your rights.',
      updated: 'Last updated – 17 December 2026',
      intro: [
        `This policy explains what information we collect when you use ${SITE}, why we use it and how you can exercise your rights. It applies to all language versions of the website.`,
      ],
      sections: [
        {
          title: 'Who is responsible for your data?',
          blocks: [
            { p: 'The data controller responsible for your personal information is **Yana Levchenko**, a sole trader trading as Lindigo Design.' },
            {
              dl: [
                ['SIRET', SIRET],
                ['Address', ADDRESS_FR],
                ['Email', MAIL],
              ],
            },
            { p: 'The data controller is the person who decides why and how your personal information is used.' },
          ],
        },
        {
          title: 'What information do we collect?',
          blocks: [
            { p: 'We collect the information you provide directly through our forms.' },
            { h3: 'Contact form' },
            { p: 'Your name, email address and a message of at least 20 characters are required. Without them, we cannot process your request through this form. You may also share the service you need, your company name, website and estimated budget, and attach a file. These fields are optional.' },
            { p: 'The form at the bottom of our project pages collects the same information: your name and email address are required, while your company, website and message are optional.' },
            { h3: 'Project cost estimate' },
            { p: 'When you submit a calculator request, we may receive the service type, project specifications, timeline, budget, name, email address and message.' },
            { p: 'Your name and email address are required: without them, the request cannot be sent. Your website and comment are optional.' },
            { h3: 'Appointment booking' },
            { p: 'You can book a call through our Google Calendar booking page: the “Book a call” button opens it in a new tab on Google’s website. To book, you enter your first name, last name and email address. The appointment is saved in our Google Calendar and you receive an invitation with a Google Meet link.' },
            { h3: 'Technical and analytics data' },
            { p: 'With your consent, the website uses Google Analytics 4 to measure its audience: pages viewed, visit duration, device and browser type, where the visit came from and approximate location (country, city). Google Analytics 4 does not store IP addresses. We use these statistics only to understand how the website is used and improve it; we do not use them to identify you. Without your consent, Google Analytics is not loaded.' },
            { p: 'Like any web server, our hosting provider’s server automatically records certain technical data on each visit (IP address, date and time, requested page, browser type) in server logs. These logs are used to run and secure the website. We do not use them to measure traffic or to identify you.' },
            { p: 'Please attach only relevant documents. Avoid sharing sensitive personal information your project does not require.' },
          ],
        },
        {
          title: 'Why do we use your information?',
          blocks: [
            { p: 'We use your information to understand your request, answer questions, review project requirements, prepare a tailored proposal and discuss it with you.' },
            { p: 'We do not use information from these forms to send newsletters.' },
          ],
        },
        {
          title: 'What are our legal grounds for using your data?',
          blocks: [
            { p: 'The General Data Protection Regulation (GDPR) sets out several legal grounds for processing personal information.' },
            {
              table: {
                head: ['Purpose', 'Legal basis'],
                rows: [
                  ['Responding to a quote request for your own project', 'Steps taken at your request before entering into a contract – Article 6(1)(b) GDPR'],
                  ['Reviewing your project and preparing a proposal for a potential contract with you', 'Pre-contractual steps – Article 6(1)(b) GDPR'],
                  ['Responding to a general enquiry', 'Legitimate interest in answering enquiries – Article 6(1)(f) GDPR'],
                  ['Communicating with you when you represent a company', 'Legitimate interest in managing business enquiries and professional communications – Article 6(1)(f) GDPR'],
                  ['Arranging the call you book', 'Steps taken at your request before entering into a contract – Article 6(1)(b) GDPR'],
                  ['Server logs', 'Legitimate interest in running and securing the website – Article 6(1)(f) GDPR'],
                  ['Audience measurement (Google Analytics)', 'Your consent – Article 6(1)(a) GDPR'],
                ],
              },
            },
            { p: 'Pre-contractual steps are actions needed to prepare a possible contract at your request. Legitimate interest allows us to respond to enquiries while respecting your rights and interests.' },
          ],
        },
        {
          title: 'Who can access your information?',
          blocks: [
            { p: 'Within Lindigo Design, only Yana Levchenko has access to the enquiries we receive.' },
            {
              table: {
                head: ['Provider', 'Service'],
                rows: [
                  [HOST, 'Website hosting'],
                  ['Hostinger Business Email', 'Receiving and managing emails'],
                  ['Google Ireland Limited', 'Appointment booking (Google Calendar), video calls (Google Meet) and, with your consent, audience measurement (Google Analytics)'],
                ],
              },
            },
            { p: 'These providers may process information needed to deliver their technical services.' },
            { p: `Information submitted through our forms is sent by email to ${MAIL}. The website does not have a separate database for storing these enquiries.` },
            { p: 'We do not sell your personal information or share it with third parties for advertising purposes.' },
            { p: 'The website uses no other providers: no advertising or embedded third-party services.' },
          ],
        },
        {
          title: 'Is your information transferred outside the European Union?',
          blocks: [
            { p: `Our hosting provider, ${HOST}, is based in Cyprus, within the European Union. A provider’s registered office does not necessarily determine where information is processed.` },
            { p: 'The website is hosted on servers located in France (Paris). According to Hostinger, Hostinger email data is stored in data centres in France and Germany. Booking data and, if you accept, audience measurement data are processed by Google, which may transfer them to the United States. These transfers rely on the EU–US Data Privacy Framework, under which Google is certified, and on the European Commission’s standard contractual clauses.' },
          ],
        },
        {
          title: 'How long do we keep your information?',
          blocks: [
            { p: 'The retention period depends on why we use your information.' },
            {
              table: {
                head: ['Information', 'Retention period'],
                rows: [
                  ['Contact enquiries', 'Six months after our last exchange, if the enquiry does not lead to a contract'],
                  ['Quote requests and estimates', 'Twelve months after the last relevant exchange about the project, if no contract is signed'],
                  ['Messages and attachments', 'Deleted together with the related enquiry. Attachments are deleted as soon as they are no longer needed to review the project'],
                  ['Appointments', 'Twelve months after the call in our Google Calendar, if no contract is signed'],
                  ['Visit statistics (Google Analytics)', 'Fourteen months in Google Analytics. The _ga cookies last thirteen months at most'],
                  ['Your cookie choice', 'Six months, after which we ask you again'],
                  ['Technical data', 'Kept by our hosting provider for up to one year, in line with the legal obligations of hosting providers (Decree No. 2021-1362)'],
                ],
              },
            },
            { p: 'When a project leads to a contract, the information needed to perform it and meet our legal obligations is kept for the periods required by law, including ten years for invoices and accounting records (Article L123-22 of the French Commercial Code).' },
          ],
        },
        {
          title: 'How do we protect your information?',
          blocks: [
            { p: 'Within the studio, access to enquiries is restricted to Yana Levchenko. Messages and attachments are received through the studio’s business email account.' },
            { p: 'The website is only accessible over an encrypted connection (HTTPS). Our forms send enquiries directly by email without storing them in a database on the server, and they are protected against automated submissions.' },
          ],
        },
        {
          title: 'What are your rights?',
          blocks: [
            {
              dl: [
                ['Right of access', 'You can ask what information we hold about you and request a copy.'],
                ['Right to rectification', 'You can ask us to correct inaccurate or incomplete information.'],
                ['Right to erasure', 'You can ask us to delete your information when the legal conditions are met.'],
                ['Right to restriction of processing', 'In certain situations, you can ask us to stop using your information while keeping it stored.'],
                ['Right to object', 'You can object to processing based on our legitimate interests for reasons related to your circumstances. We must then stop that processing unless the law allows us to continue.'],
                ['Right to data portability', 'When processing is automated and based on your consent or a contract, you can receive the information you provided in a structured, reusable format. You may also request its transfer to another data controller where technically possible.'],
                ['Right to withdraw consent', 'When processing relies on your consent, you can withdraw it at any time. This does not affect the lawfulness of processing carried out before withdrawal.'],
                ['Instructions after your death', 'Under French law, you may provide instructions about how your information should be stored, deleted or shared after your death.'],
              ],
            },
          ],
        },
        {
          title: 'How can you exercise your rights?',
          blocks: [
            { p: `Email us at ${MAIL}. Tell us which right you wish to exercise and provide the information needed to locate your enquiry.` },
            { p: 'If we have reasonable doubts about your identity, we may ask for additional information to verify it.' },
            { p: 'We must respond within one month of receiving your request. This period may be extended by two months if your request is complex or we receive a large number of requests. In that case, we will inform you of the extension and the reasons for it within the first month.' },
          ],
        },
        {
          title: 'How can you make a complaint?',
          blocks: [
            { p: 'If you believe your personal information has been handled unlawfully, you can lodge a complaint with the French data protection authority, the Commission nationale de l’informatique et des libertés (CNIL).' },
            { p: `${CNIL} · [Submit a complaint](${CNIL_COMPLAINT})` },
            { p: 'Where the GDPR applies, you may also contact another competent supervisory authority, particularly in your country of habitual residence.' },
          ],
        },
        {
          title: 'Cookies and local storage',
          blocks: [
            { p: 'Cookies and similar technologies allow websites to store or read information on your device. Your browser’s local storage, known as localStorage, can be used to remember your preferences.' },
            { p: 'The website uses your browser’s local storage (localStorage) to remember the language you choose, your light or dark theme preference and your choice about analytics cookies (for six months). This information stays on your device, is not sent to us and is kept until you delete it. When you go from the calculator to the contact page, your estimate is kept in session storage (sessionStorage) until you close the tab.' },
            { p: 'These preferences are strictly necessary for features you choose and do not require your consent.' },
            { p: 'Only with your consent, Google Analytics sets the _ga and _ga_<ID> cookies, which tell visits apart and measure the audience. They are kept for thirteen months at most. If you decline, Google Analytics is not loaded and no analytics cookies are set.' },
            { p: 'You can accept or decline these cookies in the banner shown on your first visit, and change your mind at any time via “Cookie settings” at the bottom of the page. Declining is as easy as accepting.' },
            { p: 'We do not use advertising cookies.' },
            { p: 'You can delete locally stored information through your browser settings. You may then need to select some preferences again.' },
          ],
        },
        {
          title: 'External services and social media',
          blocks: [
            { p: 'Our website contains links to LinkedIn, Behance and Instagram. These are standard external links. The website does not include embedded widgets from these social networks. When you follow a link, the relevant platform’s privacy policy applies.' },
            { p: 'Apart from Google Analytics, which is loaded only with your consent, the website does not load content from third-party services: fonts, images and videos are hosted on our own server. No maps, videos or other external content are embedded. The Google Calendar booking page opens on Google’s website, and Google’s own privacy policy applies there.' },
          ],
        },
        {
          title: 'Changes to this policy',
          blocks: [
            { p: 'This policy may change when the website, the services we use or the applicable rules change. The latest update date appears at the top of this page.' },
          ],
        },
      ],
    },
  },

  /* ============================== UK ============================== */
  uk: {
    legal: {
      title: 'Юридична інформація',
      description: 'Юридична інформація сайту lindigo-design.com: видавець, хостинг, інтелектуальна власність, авторство та споживча медіація.',
      sections: [
        {
          title: 'Видавець сайту',
          blocks: [
            { p: `Видавцем сайту (éditeur du site) ${SITE} є Яна Левченко (Yana Levchenko), індивідуальна підприємниця (entrepreneur individuel, EI), яка працює за французьким режимом мікропідприємництва (micro-entreprise).` },
            {
              dl: [
                ['Комерційна назва (nom commercial)', 'Lindigo Design'],
                ['Назва на сайті', 'Lindigo Design Studio'],
                ['SIRET', SIRET],
                ['Реєстрація (immatriculation)', 'Національний реєстр підприємств Франції (Registre national des entreprises, RNE), SIREN 953 350 394'],
                ['Адреса', ADDRESS_UK],
                ['Email', MAIL],
                ['Телефон', PHONE],
                ['ПДВ (TVA)', 'Режим звільнення від нарахування ПДВ (franchise en base de TVA): ПДВ не нараховується, стаття 293 B Податкового кодексу Франції (CGI).'],
              ],
            },
          ],
        },
        {
          title: 'Відповідальна за публікацію',
          blocks: [{ p: `Відповідальною за публікацію (directrice de la publication) є Яна Левченко. Зв’язатися з нею можна за адресою ${MAIL}.` }],
        },
        {
          title: 'Хостинг',
          blocks: [
            { p: `Постачальник послуг хостингу (hébergeur) — **${HOST}**, ${HOST_ADDRESS}, Кіпр.` },
            { p: '[hostinger.com](https://www.hostinger.com)' },
            { dl: [['Телефон', HOST_PHONE], ['Email', HOST_MAIL], ['Сервери', 'Франція (Париж)']] },
          ],
        },
        {
          title: 'Інтелектуальна власність',
          blocks: [
            { p: 'Тексти, дизайн, фотографії та логотип, створені Lindigo Design, належать Яні Левченко, яка працює під цією комерційною назвою.' },
            { p: 'Ці матеріали захищені законодавством про інтелектуальну власність (propriété intellectuelle). Для копіювання, зміни, поширення або використання потрібно отримати попередній дозвіл, крім випадків, передбачених законом.' },
            { p: 'Проєкти клієнтів представлені за їхньою згодою. Торговельні марки, логотипи та інші матеріали клієнтів залишаються власністю відповідних правовласників.' },
            { p: `Щоб отримати дозвіл на використання матеріалів, напишіть нам на ${MAIL}.` },
          ],
        },
        {
          title: 'Авторство та використані матеріали',
          blocks: [
            {
              dl: [
                ['Концепція та дизайн сайту', 'Lindigo Design Studio'],
                ['Шрифт Unbounded', `The Unbounded Project Authors — ${OFL}`],
                ['Шрифт Mulish', `The Mulish Project Authors — ${OFL}`],
                ['Шрифт Rockidate', 'GranzCreative — комерційна ліцензія Envato Elements'],
                ['Фотографії та зображення', 'Яна Левченко, Lindigo Design'],
              ],
            },
          ],
        },
        {
          title: 'Відповідальність і зовнішні посилання',
          blocks: [
            { p: 'Сайт містить посилання на зовнішні ресурси, зокрема LinkedIn, Behance та Instagram. Коли ви переходите за ними, ви залишаєте наш сайт. Кожна платформа має власні умови використання та політику конфіденційності.' },
            { p: 'Ми не контролюємо їхній вміст або зміни, які вони можуть вносити. Рекомендуємо ознайомитися з їхніми умовами, перш ніж передавати їм особисту інформацію.' },
          ],
        },
        {
          title: 'Лише професійні клієнти',
          blocks: [
            { p: 'Наші послуги призначені виключно для професіоналів: компаній, фрилансерів і мікропідприємців, зокрема авторів контенту, які замовляють проєкт для своєї професійної діяльності. Ми не укладаємо договорів зі споживачами.' },
            { p: 'Тому процедура споживчої медіації (médiation de la consommation), передбачена Кодексом споживання Франції (Code de la consommation), на наші послуги не поширюється.' },
            { p: `З будь-якою претензією пишіть нам на ${MAIL}.` },
          ],
        },
        {
          title: 'Застосовне право',
          blocks: [
            { p: 'На цей сайт і його юридичну інформацію поширюється законодавство Франції (droit français). Якщо ви є споживачем, ви також користуєтеся обов’язковими гарантіями захисту прав споживачів у країні проживання, коли це передбачено законом.' },
          ],
        },
      ],
    },

    privacy: {
      title: 'Політика конфіденційності',
      description: 'Яку інформацію ми отримуємо на сайті lindigo-design.com, навіщо вона нам потрібна та як ви можете скористатися своїми правами.',
      updated: 'Останнє оновлення – 17 грудня 2026 року',
      intro: [
        `Ця політика пояснює, яку інформацію ми отримуємо, коли ви користуєтеся сайтом ${SITE}, навіщо вона нам потрібна та як ви можете скористатися своїми правами. Політика поширюється на всі мовні версії сайту.`,
      ],
      sections: [
        {
          title: 'Хто відповідає за ваші дані?',
          blocks: [
            { p: 'Оператор персональних даних (responsable du traitement) — **Яна Левченко (Yana Levchenko)**, індивідуальна підприємниця, яка працює під комерційною назвою Lindigo Design.' },
            {
              dl: [
                ['SIRET', SIRET],
                ['Адреса', ADDRESS_UK],
                ['Email', MAIL],
              ],
            },
            { p: 'Оператор даних визначає, навіщо та як використовуються ваші персональні дані.' },
          ],
        },
        {
          title: 'Які дані ми збираємо?',
          blocks: [
            { p: 'Ми отримуємо інформацію, яку ви самостійно надаєте через форми на сайті.' },
            { h3: 'Контактна форма' },
            { p: 'Ім’я, електронна пошта й повідомлення щонайменше з 20 символів обов’язкові. Без них ми не зможемо опрацювати запит через цю форму. За бажанням зазначте послугу, назву компанії, сайт та орієнтовний бюджет і додайте файл.' },
            { p: 'Форма внизу сторінок проєктів збирає ту саму інформацію: ім’я та електронна пошта обов’язкові, компанія, сайт і повідомлення — за бажанням.' },
            { h3: 'Розрахунок вартості проєкту' },
            { p: 'Коли ви надсилаєте запит через калькулятор, ми можемо отримати тип послуги, характеристики проєкту, терміни, бюджет, ім’я, електронну адресу та повідомлення.' },
            { p: 'Ім’я та електронна пошта обов’язкові: без них запит не надішлеться. Сайт і коментар — за бажанням.' },
            { h3: 'Запис на зустріч' },
            { p: 'Записатися на дзвінок можна через нашу сторінку бронювання в Google Календарі: кнопка «Записатися на дзвінок» відкриває її в новій вкладці на сайті Google. Для запису ви вказуєте ім’я, прізвище та електронну адресу. Зустріч зберігається в нашому Google Календарі, а ви отримуєте запрошення з посиланням на Google Meet.' },
            { h3: 'Технічні дані та статистика' },
            { p: 'З вашої згоди сайт використовує Google Analytics 4 для статистики відвідувань: переглянуті сторінки, тривалість візиту, тип пристрою й браузера, звідки прийшов відвідувач і приблизне місцезнаходження (країна, місто). Google Analytics 4 не зберігає IP-адрес. Ця статистика потрібна нам лише для того, щоб розуміти, як користуються сайтом, і покращувати його; ми не використовуємо її для вашої ідентифікації. Без вашої згоди Google Analytics не завантажується.' },
            { p: 'Як і будь-який вебсервер, сервер нашого хостинг-провайдера автоматично записує під час кожного відвідування технічні дані (IP-адресу, дату й час, запитану сторінку, тип браузера) у журнали підключень. Ці журнали потрібні для роботи й безпеки сайту. Ми не використовуємо їх для вимірювання відвідуваності чи вашої ідентифікації.' },
            { p: 'Додавайте лише потрібні документи. Уникайте надсилання чутливих персональних даних, які не потрібні для проєкту.' },
          ],
        },
        {
          title: 'Навіщо ми використовуємо ваші дані?',
          blocks: [
            { p: 'Ми використовуємо інформацію, щоб зрозуміти запит, відповісти на запитання, вивчити потреби проєкту, підготувати індивідуальну пропозицію та обговорити її з вами.' },
            { p: 'Ми не використовуємо інформацію з цих форм для надсилання інформаційних розсилок.' },
          ],
        },
        {
          title: 'На яких правових підставах ми використовуємо дані?',
          blocks: [
            { p: 'Загальний регламент захисту даних (Règlement général sur la protection des données, RGPD) передбачає кілька правових підстав (bases légales) для обробки даних.' },
            {
              table: {
                head: ['Мета обробки', 'Правова підстава'],
                rows: [
                  ['Відповідь на запит щодо вартості власного проєкту', 'Переддоговірні заходи на ваш запит (mesures précontractuelles) – стаття 6(1)(b) RGPD'],
                  ['Аналіз проєкту та підготовка пропозиції для можливого договору з вами', 'Переддоговірні заходи – стаття 6(1)(b) RGPD'],
                  ['Відповідь на загальне запитання', 'Законний інтерес (intérêt légitime) у наданні відповідей – стаття 6(1)(f) RGPD'],
                  ['Спілкування з представником компанії', 'Законний інтерес в опрацюванні професійних запитів і діловому листуванні – стаття 6(1)(f) RGPD'],
                  ['Організація дзвінка, на який ви записалися', 'Переддоговірні заходи на ваш запит – стаття 6(1)(b) RGPD'],
                  ['Технічні журнали сервера', 'Законний інтерес у забезпеченні роботи й безпеки сайту – стаття 6(1)(f) RGPD'],
                  ['Статистика відвідувань (Google Analytics)', 'Ваша згода – стаття 6(1)(a) RGPD'],
                ],
              },
            },
            { p: 'Переддоговірні заходи — це дії, необхідні для підготовки можливого договору на ваш запит. Законний інтерес дозволяє нам відповідати на звернення за умови дотримання ваших прав та інтересів.' },
          ],
        },
        {
          title: 'Хто має доступ до ваших даних?',
          blocks: [
            { p: 'У межах Lindigo Design доступ до отриманих запитів має лише Яна Левченко.' },
            {
              table: {
                head: ['Постачальник', 'Послуга'],
                rows: [
                  [HOST, 'Хостинг сайту'],
                  ['Hostinger Business Email', 'Отримання та опрацювання електронних листів'],
                  ['Google Ireland Limited', 'Запис на зустріч (Google Календар), відеодзвінки (Google Meet) і, з вашої згоди, статистика відвідувань (Google Analytics)'],
                ],
              },
            },
            { p: 'Ці постачальники можуть обробляти інформацію, необхідну для надання технічних послуг, як обробники даних (sous-traitants).' },
            { p: `Інформація з форм надходить електронною поштою на ${MAIL}. На сайті немає окремої бази даних для зберігання цих запитів.` },
            { p: 'Ми не продаємо ваші персональні дані та не передаємо їх третім особам із рекламною метою.' },
            { p: 'Сайт не користується послугами інших постачальників: немає реклами чи вбудованих сторонніх сервісів.' },
          ],
        },
        {
          title: 'Чи передаються ваші дані за межі Європейського Союзу?',
          blocks: [
            { p: `Наш хостинг-провайдер ${HOST} зареєстрований на Кіпрі, у Європейському Союзі. Країна реєстрації постачальника не завжди збігається з країною, у якій обробляються дані.` },
            { p: 'Сайт розміщено на серверах у Франції (Париж). За даними Hostinger, дані пошти Hostinger зберігаються в дата-центрах у Франції та Німеччині. Дані запису на дзвінок і, якщо ви погодилися, статистики відвідувань обробляє Google, який може передавати їх до США. Така передача ґрунтується на Рамковій угоді ЄС–США про захист даних (Data Privacy Framework), до якої приєднався Google, і на стандартних договірних положеннях Європейської комісії.' },
          ],
        },
        {
          title: 'Як довго ми зберігаємо ваші дані?',
          blocks: [
            { p: 'Строк зберігання (durée de conservation) залежить від мети використання інформації.' },
            {
              table: {
                head: ['Дані', 'Строк зберігання'],
                rows: [
                  ['Контактна форма', 'Шість місяців після завершення листування, якщо запит не завершився договором'],
                  ['Запити на розрахунок вартості', 'Дванадцять місяців після останнього змістовного листування щодо проєкту, якщо договір не укладено'],
                  ['Повідомлення та прикріплені файли', 'Видаляються разом із відповідним запитом. Прикріплені файли видаляються, щойно вони більше не потрібні для розгляду проєкту'],
                  ['Запис на дзвінок', 'Дванадцять місяців після дзвінка в нашому Google Календарі, якщо договір не укладено'],
                  ['Статистика відвідувань (Google Analytics)', 'Чотирнадцять місяців у Google Analytics. Cookies _ga діють не довше тринадцяти місяців'],
                  ['Ваш вибір щодо cookies', 'Шість місяців, після цього ми запитаємо знову'],
                  ['Технічні дані', 'Зберігаються хостинг-провайдером не довше одного року відповідно до законних обов’язків хостинг-провайдерів (декрет № 2021-1362)'],
                ],
              },
            },
            { p: 'Якщо проєкт завершується договором, дані, потрібні для його виконання й дотримання наших законних обов’язків, зберігаються протягом строків, визначених законом, зокрема десять років для рахунків і бухгалтерських документів (стаття L123-22 Комерційного кодексу Франції).' },
          ],
        },
        {
          title: 'Як ми захищаємо ваші дані?',
          blocks: [
            { p: 'У межах студії доступ до отриманих запитів має лише Яна Левченко. Повідомлення та прикріплені документи надходять на професійну електронну пошту студії.' },
            { p: 'Сайт доступний лише через зашифроване з’єднання (HTTPS). Форми надсилають запити безпосередньо електронною поштою, не зберігаючи їх у базі даних на сервері, і захищені від автоматичного надсилання.' },
          ],
        },
        {
          title: 'Які права ви маєте?',
          blocks: [
            {
              dl: [
                ['Право на доступ (droit d’accès)', 'Ви можете дізнатися, які дані ми зберігаємо про вас, та отримати їх копію.'],
                ['Право на виправлення (droit de rectification)', 'Ви можете попросити виправити неправильну або неповну інформацію.'],
                ['Право на видалення (droit à l’effacement)', 'Ви можете попросити видалити ваші дані, якщо виконані передбачені законом умови.'],
                ['Право на обмеження обробки (droit à la limitation du traitement)', 'У певних випадках ви можете попросити тимчасово припинити використання даних, продовжуючи їх зберігання.'],
                ['Право на заперечення (droit d’opposition)', 'Ви можете заперечити проти обробки на підставі нашого законного інтересу з огляду на особисту ситуацію. Ми повинні припинити таку обробку, якщо закон не дозволяє її продовжити.'],
                ['Право на переносимість даних (droit à la portabilité)', 'Якщо обробка автоматизована та ґрунтується на вашій згоді або договорі, ви можете отримати надані вами дані у структурованому форматі, придатному для повторного використання. Ви також можете попросити передати їх іншому оператору, якщо це технічно можливо.'],
                ['Право відкликати згоду (droit de retirer son consentement)', 'Якщо обробка ґрунтується на вашій згоді, ви можете відкликати її будь-коли. Це не впливає на законність попередньої обробки.'],
                ['Вказівки щодо даних після смерті (directives après le décès)', 'Відповідно до французького законодавства ви можете визначити, як зберігати, видаляти або передавати ваші дані після вашої смерті.'],
              ],
            },
          ],
        },
        {
          title: 'Як скористатися своїми правами?',
          blocks: [
            { p: `Напишіть нам на ${MAIL}. Вкажіть, яким правом ви хочете скористатися, та надайте інформацію, необхідну для пошуку вашого звернення.` },
            { p: 'Якщо у нас виникнуть обґрунтовані сумніви щодо вашої особи, ми можемо попросити додаткову інформацію для її підтвердження.' },
            { p: 'Ми повинні відповісти протягом одного місяця з моменту отримання запиту. Цей строк може бути продовжений ще на два місяці, якщо запит складний або ми отримали багато звернень. У такому разі протягом першого місяця ми повідомимо вас про продовження строку та його причини.' },
          ],
        },
        {
          title: 'Як подати скаргу?',
          blocks: [
            { p: 'Якщо ви вважаєте, що ваші персональні дані обробляються з порушенням законодавства, ви можете подати скаргу до Національної комісії Франції з інформатики та свобод (Commission nationale de l’informatique et des libertés, CNIL).' },
            { p: `${CNIL} · [Подати скаргу](${CNIL_COMPLAINT})` },
            { p: 'Якщо застосовується RGPD, ви також можете звернутися до іншого компетентного наглядового органу, зокрема у країні вашого постійного проживання.' },
          ],
        },
        {
          title: 'Cookies і локальне сховище',
          blocks: [
            { p: 'Файли cookies та схожі технології дозволяють сайту записувати або зчитувати певну інформацію на вашому пристрої. Локальне сховище браузера (localStorage) може використовуватися для запам’ятовування ваших налаштувань.' },
            { p: 'Сайт зберігає в локальному сховищі браузера (localStorage) обрану мову, світлу або темну тему і ваш вибір щодо cookies для статистики (протягом шести місяців). Ця інформація залишається на вашому пристрої, не передається нам і зберігається, доки ви її не видалите. Коли ви переходите з калькулятора на сторінку контактів, ваш розрахунок зберігається в сховищі сеансу (sessionStorage), доки ви не закриєте вкладку.' },
            { p: 'Ці налаштування потрібні лише для функцій, які ви самі обираєте, і не потребують вашої згоди.' },
            { p: 'Лише з вашої згоди Google Analytics встановлює cookies _ga і _ga_<ідентифікатор>, які розрізняють візити й рахують відвідуваність. Вони діють не довше тринадцяти місяців. Якщо ви відмовитеся, Google Analytics не завантажується і cookies для статистики не встановлюються.' },
            { p: 'Прийняти чи відхилити ці cookies можна в банері під час першого відвідування, а змінити рішення — будь-коли через «Налаштування cookies» внизу сторінки. Відмовитися так само просто, як погодитися.' },
            { p: 'Ми не використовуємо рекламних cookies.' },
            { p: 'Ви можете видалити локально збережену інформацію через налаштування браузера. Після цього деякі параметри потрібно буде вибрати повторно.' },
          ],
        },
        {
          title: 'Зовнішні сервіси та соціальні мережі',
          blocks: [
            { p: 'Наш сайт містить посилання на LinkedIn, Behance та Instagram. Це звичайні зовнішні посилання. На сайті немає вбудованих віджетів цих соціальних мереж. Коли ви переходите за посиланням, починає діяти політика конфіденційності відповідної платформи.' },
            { p: 'Крім Google Analytics, який завантажується лише з вашої згоди, сайт не завантажує вміст зі сторонніх сервісів: шрифти, зображення й відео розміщені на нашому сервері. Карт, відео чи іншого зовнішнього вмісту на сайті немає. Сторінка бронювання Google Календаря відкривається на сайті Google, де діє власна політика конфіденційності Google.' },
          ],
        },
        {
          title: 'Оновлення політики',
          blocks: [
            { p: 'Ця політика може змінюватися, якщо змінюється робота сайту, сервіси, які ми використовуємо, або вимоги законодавства. Дата останнього оновлення зазначена на початку сторінки.' },
          ],
        },
      ],
    },
  },
};
