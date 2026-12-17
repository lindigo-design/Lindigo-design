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
            { p: '{{À COMPLÉTER : numéro de téléphone officiel de l’hébergeur}}' },
            { p: '{{À COMPLÉTER : pays d’hébergement du site}}' },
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
                ['Police Martian Mono', `The Martian Mono Project Authors (Evil Martians) — ${OFL}`],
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
          title: 'Médiation de la consommation',
          blocks: [
            { p: `Si vous êtes un particulier agissant en dehors de votre activité professionnelle et que vous rencontrez un problème avec l’une de nos prestations, vous pouvez nous adresser une réclamation écrite à ${MAIL}.` },
            { p: 'Si notre réponse ne permet pas de résoudre le problème, ou en l’absence de réponse dans les conditions prévues par la loi, vous pouvez faire appel gratuitement à un médiateur de la consommation.' },
            { p: '{{À COMPLÉTER : nom du médiateur désigné}}' },
            { p: '{{À COMPLÉTER : adresse postale du médiateur}}' },
            { p: '{{À COMPLÉTER : site internet du médiateur}}' },
            { p: 'Votre demande de médiation doit être présentée dans un délai d’un an à compter de votre réclamation écrite auprès de notre entreprise.' },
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
            { p: 'Votre nom et votre adresse e-mail sont obligatoires. Sans ces informations, nous ne pouvons pas traiter votre demande via ce formulaire. Vous pouvez aussi préciser le service qui vous intéresse, votre entreprise, votre site internet et votre budget estimé, écrire un message et joindre des fichiers. Ces champs sont facultatifs.' },
            { h3: 'Estimation du prix d’un projet' },
            { p: 'Lorsque vous envoyez une demande via le calculateur, nous pouvons recevoir le type de prestation, les caractéristiques du projet, les délais, votre budget, votre nom, votre adresse e-mail et votre message.' },
            { p: '{{À COMPLÉTER : champs obligatoires du calculateur et conséquences si ces informations ne sont pas fournies}}' },
            { h3: 'Prise de rendez-vous' },
            { p: '{{À COMPLÉTER : service de réservation utilisé, données recueillies et fonctionnement, ou supprimer cette rubrique}}' },
            { h3: 'Données techniques et statistiques' },
            { p: '{{À COMPLÉTER : données techniques enregistrées par l’hébergement et éventuel outil de mesure d’audience}}' },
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
                  ['Autres services', '{{À COMPLÉTER : finalités et bases légales des éventuels services supplémentaires}}'],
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
                ],
              },
            },
            { p: 'Ces prestataires peuvent traiter les données nécessaires au fonctionnement de leurs services, dans le cadre de leurs missions techniques.' },
            { p: `Les informations envoyées par les formulaires sont reçues par e-mail à l’adresse ${MAIL}. Le site ne dispose pas d’une base de données distincte pour conserver ces demandes.` },
            { p: 'Nous ne vendons pas vos données personnelles et ne les transmettons pas à des tiers à des fins publicitaires.' },
            { p: '{{À COMPLÉTER : éventuels autres destinataires et sous-traitants liés aux services supplémentaires du site}}' },
          ],
        },
        {
          title: 'Vos données sont-elles transférées en dehors de l’Union européenne ?',
          blocks: [
            { p: `Notre hébergeur, ${HOST}, est établi à Chypre, dans l’Union européenne. Le siège social d’un prestataire ne détermine pas nécessairement le lieu où les données sont traitées.` },
            { p: '{{À COMPLÉTER : pays de stockage et de traitement des données du site et de la messagerie, éventuels transferts hors de l’Espace économique européen, garanties applicables et moyen d’en obtenir une copie}}' },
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
                  ['Demandes de contact', '{{À COMPLÉTER : durée ou critère de suppression après traitement de la demande}}'],
                  ['Demandes de devis et estimations', '{{À COMPLÉTER : durée ou critère de suppression après le dernier échange}}'],
                  ['Messages et fichiers joints', '{{À COMPLÉTER : durée dans la messagerie et les éventuelles sauvegardes}}'],
                  ['Données techniques', '{{À COMPLÉTER : durée de conservation des journaux techniques}}'],
                  ['Autres services éventuels', '{{À COMPLÉTER : durées applicables ou supprimer cette ligne}}'],
                ],
              },
            },
          ],
        },
        {
          title: 'Comment protégeons-nous vos données ?',
          blocks: [
            { p: 'L’accès aux demandes reçues est limité à Yana Levchenko au sein du studio. Les messages et les documents joints sont reçus dans la messagerie professionnelle du studio.' },
            { p: '{{À COMPLÉTER : mesures de sécurité techniques et organisationnelles réellement mises en place}}' },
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
            { p: '{{À COMPLÉTER : confirmer l’utilisation du localStorage pour la langue et le thème clair ou sombre, les informations enregistrées et leur durée de conservation}}' },
            { p: '{{À COMPLÉTER : liste des cookies et autres traceurs, fournisseurs, finalités, durées et modalités de gestion du consentement}}' },
            { p: '{{À COMPLÉTER : confirmer la présence ou l’absence de cookies publicitaires}}' },
            { p: 'Vous pouvez supprimer les données enregistrées localement depuis les paramètres de votre navigateur. Certaines préférences devront alors être sélectionnées à nouveau.' },
          ],
        },
        {
          title: 'Services externes et réseaux sociaux',
          blocks: [
            { p: 'Notre site contient des liens vers LinkedIn, Behance et Instagram. Ces liens sont de simples liens externes. Aucun widget de ces réseaux sociaux n’est intégré au site. Lorsque vous cliquez sur un lien, la plateforme concernée applique sa propre politique de confidentialité.' },
            { p: '{{À COMPLÉTER : éventuels services externes chargés sur le site, notamment les polices, vidéos, cartes et autres contenus intégrés, ainsi que leurs conditions de traitement des données}}' },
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
            { p: '{{À COMPLÉTER : official telephone number of the hosting provider}}' },
            { p: '{{À COMPLÉTER : website server location}}' },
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
                ['Typeface Martian Mono', `The Martian Mono Project Authors (Evil Martians) — ${OFL}`],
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
          title: 'Consumer mediation',
          blocks: [
            { p: `If you are a consumer acting outside your professional activity and experience a problem with one of our services, you can send a written complaint to ${MAIL}.` },
            { p: 'If our response does not resolve the issue, or if you receive no response under the conditions established by law, you may contact a consumer mediator free of charge.' },
            { p: '{{À COMPLÉTER : appointed mediator’s name}}' },
            { p: '{{À COMPLÉTER : mediator’s postal address}}' },
            { p: '{{À COMPLÉTER : mediator’s website}}' },
            { p: 'You must submit your mediation request within one year of sending your written complaint to our business.' },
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
            { p: 'Your name and email address are required. Without them, we cannot process your request through this form. You may also share the service you need, your company name, website, estimated budget, message and attachments. These fields are optional.' },
            { h3: 'Project cost estimate' },
            { p: 'When you submit a calculator request, we may receive the service type, project specifications, timeline, budget, name, email address and message.' },
            { p: '{{À COMPLÉTER : required calculator fields and consequences of leaving them empty}}' },
            { h3: 'Appointment booking' },
            { p: '{{À COMPLÉTER : booking service, information collected and how it works, or remove this section}}' },
            { h3: 'Technical and analytics data' },
            { p: '{{À COMPLÉTER : technical data recorded by the host and any analytics service}}' },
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
                  ['Other services', '{{À COMPLÉTER : purposes and legal grounds for any additional services}}'],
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
                ],
              },
            },
            { p: 'These providers may process information needed to deliver their technical services.' },
            { p: `Information submitted through our forms is sent by email to ${MAIL}. The website does not have a separate database for storing these enquiries.` },
            { p: 'We do not sell your personal information or share it with third parties for advertising purposes.' },
            { p: '{{À COMPLÉTER : any additional recipients and data processors associated with other website services}}' },
          ],
        },
        {
          title: 'Is your information transferred outside the European Union?',
          blocks: [
            { p: `Our hosting provider, ${HOST}, is based in Cyprus, within the European Union. A provider’s registered office does not necessarily determine where information is processed.` },
            { p: '{{À COMPLÉTER : countries where website and email data are stored and processed, any transfers outside the European Economic Area, applicable safeguards and how to obtain a copy of them}}' },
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
                  ['Contact enquiries', '{{À COMPLÉTER : retention period or deletion criteria after handling the enquiry}}'],
                  ['Quote requests and estimates', '{{À COMPLÉTER : retention period or deletion criteria following the last exchange}}'],
                  ['Messages and attachments', '{{À COMPLÉTER : retention in email and any backups}}'],
                  ['Technical data', '{{À COMPLÉTER : technical log retention period}}'],
                  ['Other services, if applicable', '{{À COMPLÉTER : retention periods or remove this row}}'],
                ],
              },
            },
          ],
        },
        {
          title: 'How do we protect your information?',
          blocks: [
            { p: 'Within the studio, access to enquiries is restricted to Yana Levchenko. Messages and attachments are received through the studio’s business email account.' },
            { p: '{{À COMPLÉTER : technical and organisational security measures actually in place}}' },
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
            { p: '{{À COMPLÉTER : confirm whether localStorage remembers the language and light or dark theme, what information is stored and for how long}}' },
            { p: '{{À COMPLÉTER : list of cookies and other tracking technologies, providers, purposes, retention periods and consent management options}}' },
            { p: '{{À COMPLÉTER : confirm whether advertising cookies are used}}' },
            { p: 'You can delete locally stored information through your browser settings. You may then need to select some preferences again.' },
          ],
        },
        {
          title: 'External services and social media',
          blocks: [
            { p: 'Our website contains links to LinkedIn, Behance and Instagram. These are standard external links. The website does not include embedded widgets from these social networks. When you follow a link, the relevant platform’s privacy policy applies.' },
            { p: '{{À COMPLÉTER : any external services loaded by the website, including fonts, videos, maps and embedded content, and their data processing practices}}' },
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
            { p: '{{À COMPLÉTER : офіційний телефон хостинг-провайдера}}' },
            { p: '{{À COMPLÉTER : країна розташування серверів сайту}}' },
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
                ['Шрифт Martian Mono', `The Martian Mono Project Authors (Evil Martians) — ${OFL}`],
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
          title: 'Споживча медіація',
          blocks: [
            { p: `Якщо ви замовляєте послуги як споживач для особистих потреб, у разі виникнення проблеми ви можете надіслати письмову претензію на ${MAIL}.` },
            { p: 'Якщо наша відповідь не допомогла вирішити проблему або ви не отримали відповіді за передбачених законом умов, ви можете безкоштовно звернутися до споживчого медіатора (médiateur de la consommation).' },
            { p: '{{À COMPLÉTER : назва обраного медіатора}}' },
            { p: '{{À COMPLÉTER : поштова адреса медіатора}}' },
            { p: '{{À COMPLÉTER : вебсайт медіатора}}' },
            { p: 'Звернутися до медіатора потрібно протягом одного року з моменту подання письмової претензії нашому підприємству.' },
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
            { p: 'Ім’я та електронна пошта обов’язкові. Без них ми не зможемо опрацювати запит через цю форму. За бажанням зазначте послугу, назву компанії, сайт та орієнтовний бюджет, напишіть повідомлення й додайте файли.' },
            { h3: 'Розрахунок вартості проєкту' },
            { p: 'Коли ви надсилаєте запит через калькулятор, ми можемо отримати тип послуги, характеристики проєкту, терміни, бюджет, ім’я, електронну адресу та повідомлення.' },
            { p: '{{À COMPLÉTER : обов’язкові поля калькулятора та наслідки їх незаповнення}}' },
            { h3: 'Запис на зустріч' },
            { p: '{{À COMPLÉTER : сервіс бронювання, дані й принцип роботи або видалити цей розділ}}' },
            { h3: 'Технічні дані та статистика' },
            { p: '{{À COMPLÉTER : технічні дані хостингу та можливий сервіс аналітики}}' },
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
                  ['Інші сервіси', '{{À COMPLÉTER : цілі та правові підстави для додаткових сервісів}}'],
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
                ],
              },
            },
            { p: 'Ці постачальники можуть обробляти інформацію, необхідну для надання технічних послуг, як обробники даних (sous-traitants).' },
            { p: `Інформація з форм надходить електронною поштою на ${MAIL}. На сайті немає окремої бази даних для зберігання цих запитів.` },
            { p: 'Ми не продаємо ваші персональні дані та не передаємо їх третім особам із рекламною метою.' },
            { p: '{{À COMPLÉTER : інші можливі отримувачі інформації та обробники даних додаткових сервісів}}' },
          ],
        },
        {
          title: 'Чи передаються ваші дані за межі Європейського Союзу?',
          blocks: [
            { p: `Наш хостинг-провайдер ${HOST} зареєстрований на Кіпрі, у Європейському Союзі. Країна реєстрації постачальника не завжди збігається з країною, у якій обробляються дані.` },
            { p: '{{À COMPLÉTER : країни зберігання та обробки даних сайту й електронної пошти, можлива передача за межі Європейського економічного простору, відповідні гарантії та спосіб отримання їх копії}}' },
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
                  ['Контактна форма', '{{À COMPLÉTER : строк або критерій видалення після опрацювання запиту}}'],
                  ['Запити на розрахунок вартості', '{{À COMPLÉTER : строк або критерій видалення після останнього листування}}'],
                  ['Повідомлення та прикріплені файли', '{{À COMPLÉTER : строк зберігання в пошті й резервних копіях}}'],
                  ['Технічні дані', '{{À COMPLÉTER : строк зберігання технічних журналів}}'],
                  ['Інші можливі сервіси', '{{À COMPLÉTER : відповідні строки або видалити цей рядок}}'],
                ],
              },
            },
          ],
        },
        {
          title: 'Як ми захищаємо ваші дані?',
          blocks: [
            { p: 'У межах студії доступ до отриманих запитів має лише Яна Левченко. Повідомлення та прикріплені документи надходять на професійну електронну пошту студії.' },
            { p: '{{À COMPLÉTER : фактично впроваджені технічні та організаційні заходи безпеки}}' },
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
            { p: '{{À COMPLÉTER : підтвердити використання localStorage для збереження мови й світлої або темної теми, перелік даних і строк зберігання}}' },
            { p: '{{À COMPLÉTER : перелік cookies та інших технологій відстеження, постачальники, цілі, строки зберігання та способи керування згодою}}' },
            { p: '{{À COMPLÉTER : підтвердити наявність або відсутність рекламних cookies}}' },
            { p: 'Ви можете видалити локально збережену інформацію через налаштування браузера. Після цього деякі параметри потрібно буде вибрати повторно.' },
          ],
        },
        {
          title: 'Зовнішні сервіси та соціальні мережі',
          blocks: [
            { p: 'Наш сайт містить посилання на LinkedIn, Behance та Instagram. Це звичайні зовнішні посилання. На сайті немає вбудованих віджетів цих соціальних мереж. Коли ви переходите за посиланням, починає діяти політика конфіденційності відповідної платформи.' },
            { p: '{{À COMPLÉTER : зовнішні сервіси, які завантажуються на сайті, зокрема шрифти, відео, карти й інший вбудований контент, а також умови обробки даних}}' },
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
