/* =====================================================
   PROYECTOS DEL PORTAFOLIO
   -----------------------------------------------------
   Aquí vive todo el contenido de los proyectos.
   Para agregar uno nuevo, copia un bloque { ... } y
   cambia los datos. La página de portafolio y la de
   cada proyecto se arman solas a partir de esta lista.

   NOTA: por ahora las fotos se cargan desde el CDN de
   su Adobe Portfolio actual (cdn.myportfolio.com).
   Cuando tengamos las fotos originales, se guardan en
   assets/images/gallery/<slug>/ y se cambia la ruta.
===================================================== */

const CDN = "https://cdn.myportfolio.com/e273aa5a-2081-4756-90ce-8c5c4a905bd0/";

const SITE = {
  name: "Lale Hernández",
  email: "alehernare@gmail.com",
  logo: CDN + "2fede3d0-4f90-4043-9530-c3d655e27284_rwc_0x0x1404x1404x4096.jpg?h=20b62b0ef4596b9dc2dc4c6bc67796e5",
  aboutPhoto: CDN + "1a2ed8e6-6f3d-4cf5-8e4b-9dbef457b46d_rw_3840.jpg?h=55a24c34afb88b370f49c9f112f737e0",
  contactPhoto: CDN + "d49cf793-36c6-4975-a82f-4413ee2671ee_rw_1920.JPG?h=e0c6d2306631448da42015421acbff72",
  reel: {
    // Reproductor de Adobe (el mismo que usa su sitio actual)
    embed: "https://www-ccv.adobe.io/v1/player/ccv/MdzWQMrshuv/embed?bgcolor=%23191919&lazyLoading=true&api_key=BehancePro2View",
    poster: CDN + "ce9158d5-cdd4-4147-bddb-48f1d0e0aed8_rw_1920.jpg?h=58f258a3696028392b7531be29318f0b",
  },
  links: {
    instagram: "https://www.instagram.com/lalehdez4",
    vimeo: "https://vimeo.com/user187248027",
    linkedin: "http://www.linkedin.com/in/alejandra-hernandez-928143447",
    // CV y portafolio: PDFs en Google Drive. Se abren en el visor de "Sobre mí" (sólo ver).
    // La descarga se bloquea en Drive, en cada archivo: ver "CV y portafolio" en el README.
    cv: "https://drive.google.com/file/d/160thCo3wNYzCrLzCrpKZEaCERzr31l1A/preview",
    portfolioPdf: "https://drive.google.com/file/d/126CReYJ_AqHFvfyWNx_DvSUfeRduXUu_/preview",
  },
};

const PROJECTS = [
  {
    slug: "enraizar",
    title: "Enraizar",
    year: 2025,
    category: "film", // film | photo
    cover: CDN + "e5b7010c-e13d-4d9a-89ff-7e830fd22e1f_rwc_242x0x1439x1080x1439.jpg?h=1bf3a404e6e7d381088356543c698223",
    video: "https://www-ccv.adobe.io/v1/player/ccv/VuxVYjRINog/embed?bgcolor=%23191919&lazyLoading=true&api_key=BehancePro2View",
    roles: {
      es: "Co-directora · Fotógrafa · Editora",
      en: "Co-director · Cinematographer · Editor",
      fr: "Co-réalisatrice · Directrice de la photographie · Monteuse",
    },
    description: {
      es: "Cortometraje documental que cuenta la historia de Luca y Andrea y de cómo encuentran en una comunidad de cuidado, el amor y la conexión, una forma de comprender y resignificar su historia.",
      en: "A short documentary about Luca and Andrea, and how they find in a community of care, love and connection a way to understand and reframe their story.",
      fr: "Court métrage documentaire qui raconte l’histoire de Luca et Andrea, et comment ils trouvent dans une communauté de soin, d’amour et de lien une façon de comprendre et de redonner sens à leur histoire.",
    },
    awards: [
      { es: "Mejor fotografía — Noche en Corto 2025", en: "Best Cinematography — Noche en Corto 2025", fr: "Meilleure photographie — Noche en Corto 2025" },
      { es: "Mejor dirección — Noche en Corto 2025", en: "Best Director — Noche en Corto 2025", fr: "Meilleure réalisation — Noche en Corto 2025" },
    ],
    images: [
      "47094846-1afa-4da6-abc0-efcb9a9b4e2c_rw_1920.jpg?h=1f6a75b643307ac12ee3f762fbf1d613",
      "e5fe2887-85b8-4d07-94c2-630ed3ecbaa0_rw_1920.jpg?h=35f977ec07fc543822a9317ae8a3f944",
      "3b06baea-09c8-451d-9a6e-9883563805ef_rw_1920.jpg?h=86b4807fc1a8d32e72ce6e46c95c1b71",
      "27bb2f86-2f4e-4b8f-acb7-01423166428f_rw_1920.jpg?h=6d16b5bb03f2961796ed05c9e3383959",
      "14fca41f-35ba-497f-be97-b9e0301efc9c_rw_1920.jpg?h=246e4fc97c71a515dda172d8286ff15c",
      "de9bc077-f624-42a0-8a6a-de7278e85973_rw_1920.jpg?h=cd9020c755e24033aed1e6af7af02161",
    ],
  },
  {
    slug: "el-origen-que-heredamos",
    title: "El origen que heredamos",
    year: 2025,
    category: "film",
    cover: CDN + "3da4282c-e31e-43d9-926b-72aa5c0a4a33_rwc_242x0x1439x1080x1439.png?h=6842af9221b1b977079b2e4d36818ccd",
    roles: {
      es: "Directora · Fotógrafa · Editora",
      en: "Director · Cinematographer · Editor",
      fr: "Réalisatrice · Directrice de la photographie · Monteuse",
    },
    description: {
      es: "Cortometraje documental que habla sobre Rosa, una mujer casada con hijos que recurre al pasado para entender su presente y las heridas que se le heredaron. A través del perdón y la fe, Rosa encuentra su refugio, su manera de sanar.",
      en: "A short documentary about Rosa, a married mother who turns to the past to understand her present and the wounds she inherited. Through forgiveness and faith, Rosa finds her refuge, her way to heal.",
      fr: "Court métrage documentaire sur Rosa, une femme mariée et mère, qui se tourne vers le passé pour comprendre son présent et les blessures dont elle a hérité. À travers le pardon et la foi, Rosa trouve son refuge, sa manière de guérir.",
    },
    awards: [
      { es: "Mejor dirección — Noche en Corto 2024", en: "Best Director — Noche en Corto 2024", fr: "Meilleure réalisation — Noche en Corto 2024" },
    ],
    images: [
      "e45a4d7e-e474-49da-8fa1-bac55d0d1a67_rw_1920.png?h=9c1076aefeb77cdbeb70c4c4410b14bd",
      "e718aab6-e4a5-4a00-bea9-76f769982725_rw_1920.png?h=38658e5e5fb37fb90e1d5f487efc0970",
      "920d37c8-20ae-49e9-a48c-470144d902e2_rw_1920.png?h=7559f132dc42d2bfec55745a708c6ecb",
      "dc31f542-8f40-4d70-8c1e-98db821a4ea7_rw_1920.png?h=56b0694908377a6a149ea7c30eb2728f",
      "580cf5fa-154d-4bb6-9dbc-3ef3260aefa5_rw_1920.png?h=1e38040b712e3ab27abbd1ca3d167bf2",
    ],
  },
  {
    slug: "fotografia-callejera",
    title: "Fotografía callejera",
    year: 2026,
    category: "photo",
    cover: CDN + "cb8f4026-a5e7-4654-aa96-a80c29337d92_rwc_217x0x3413x2560x3413.jpg?h=7e333e4b955a9426e3c8c085b6caa1d7",
    description: {
      es: "A lo largo de seis años he fotografiado mi alrededor, la calle, la gente. Es mi forma de entenderme a mí como humano y encontrar ternura en el mundo que me rodea.",
      en: "For six years I have photographed my surroundings, the street, the people. It is my way of understanding myself as a human being and finding tenderness in the world around me.",
      fr: "Depuis six ans, je photographie ce qui m’entoure, la rue, les gens. C’est ma façon de me comprendre en tant qu’être humain et de trouver de la tendresse dans le monde qui m’entoure.",
    },
    images: [
      "3fa65f0f-2a24-40fb-8a3a-a6748b3bc765_rw_3840.jpg?h=2b31dbfa8027e248c15ad389689a62f2",
      "2bc96099-67ce-4d1d-bd86-07f34e2ba453_rw_1920.JPG?h=20526b35c9631f23623900ce257ba802",
      "d9da6b92-a8a9-48e2-b004-02dd8727a9d2_rw_3840.JPG?h=07d303647bf92c2d959a9a4fbd5a7bca",
      "27f37f20-a188-43d9-a3b7-cb5810873d43_rw_3840.JPG?h=c22b81e60f7db348423dc18fe65a1969",
      "c16eb2c1-c973-4eaa-a579-01519724df29_rw_1920.jpg?h=688c2e2b29606eebe1e1ae3c393ce73b",
      "fcb74d67-a4ac-4396-813f-a0721ba1bae7_rw_1200.jpg?h=6564f1c100407aa8c4d4e596011408a7",
      "feeeb434-dc26-47d4-91ff-f7642878f152_rw_3840.JPG?h=5c4eec9b998ff46521dc25efa52cf76f",
      "d157358d-d92b-4905-93ed-8117656180c6_rw_1920.JPG?h=7017d636ba8e1ef7151ac5028876815e",
      "c041b35f-e47e-4694-99eb-a5af160437cf_rw_3840.JPG?h=502554bb17e4cd04a1de5c6788cb49fd",
      "e9a0947c-3f77-4bb7-b7e6-3c40e788d2b0_rw_3840.JPG?h=edee250f1fcfd73f8c876a1b151c69e6",
      "621f471c-80a4-415a-98ab-66a0a6312296_rw_3840.JPG?h=32c45fffbf4a4f7e10a7703a3c37c08d",
    ],
  },
  {
    slug: "fotografia-publicitaria",
    title: "Fotografía publicitaria",
    year: 2026,
    category: "photo",
    cover: CDN + "69430826-1d44-45e4-9091-8cc9f40d5489_rwc_0x472x1252x939x1252.jpg?h=9d576640045e5cdc63568d650f65bafd",
    description: {
      es: "En 2026 me fui seis meses a estudiar a TAI Madrid. Ahí logré explorar nuevos caminos fotográficos y surgieron estos trabajos publicitarios, con la asesoría de Ale Megale.",
      en: "In 2026 I spent six months studying at TAI Madrid. There I explored new photographic paths, and these advertising works were born, under the guidance of Ale Megale.",
      fr: "En 2026, je suis partie six mois étudier à TAI Madrid. J’y ai exploré de nouvelles voies photographiques et ces travaux publicitaires sont nés, avec l’accompagnement d’Ale Megale.",
    },
    images: [
      "8f6a0c2d-52cb-45f7-a8cd-98f6084e1acf_rw_1920.jpg?h=bf93a942c7bf4cb5b235c37911427109",
      "7a3fcf1b-73b8-4524-956d-dc0d6b23587b_rw_1920.jpg?h=9167de15deb9401c2141625f08c2d354",
      "26d2a43d-e130-49d0-b96d-8c97666f2274_rw_1920.jpg?h=ce1508457c22008fbbd2fae4d9e6aa1d",
      "9aa6d105-d0cb-4d78-a3e5-ca702f930735_rw_1920.jpg?h=f25703eee9fc06f57ae49c6b7b3d0d82",
      "892567a7-f932-4dfd-bb0c-191eb7b58c41_rw_1920.jpg?h=3d76a712d34b8bc701bc0cc3c09823f8",
      "1ecc4fdc-a144-4cc9-866c-76a0410b78d5_rw_1920.jpg?h=6061c8e348fbe444fec3ac63a95d09ac",
      "c917702f-b128-4c5f-b23d-9d37f0af4fe5_rw_3840.jpg?h=9c6dd47cc7c611cafac745e3c10a81fd",
      "00b77617-e959-4c64-a541-106794cb2a23_rw_3840.jpg?h=27d9a7784c96232b6d2f8fc291f43266",
      "12879e16-339c-430d-8141-c0e7921a19e4_rw_3840.jpg?h=4afb093fc675bdd527eb22c0c9d283d0",
    ],
  },
  {
    slug: "algo-que-hice-con-mi-dolor",
    title: "Algo que hice con mi dolor",
    year: 2025,
    category: "film",
    cover: CDN + "69860c27-36b2-482e-9ba4-bdf4e0a85ebc_rwc_202x0x1204x903x1204.png?h=325a06bbc9627c9208fb0bf3094d2d88",
    video: "https://www-ccv.adobe.io/v1/player/ccv/FVLvXLhIVzh/embed?bgcolor=%23191919&lazyLoading=true&api_key=BehancePro2View",
    description: {
      es: "Teaser realizado para Narrativas Experimentales que explora el sentimiento de la ruptura amorosa y sus etapas emocionales.",
      en: "A teaser made for Experimental Narratives that explores the feeling of a breakup and its emotional stages.",
      fr: "Teaser réalisé pour le cours de Narrations expérimentales, qui explore le sentiment de la rupture amoureuse et ses étapes émotionnelles.",
    },
    images: [],
  },
  {
    slug: "la-vida-de-una-dj",
    title: "La vida de una DJ",
    year: 2025,
    category: "photo",
    cover: CDN + "5ef88eb0-8cb2-4b7c-98ab-148f2ba36b7e_rwc_208x0x3274x2456x3274.jpg?h=70d772b56b321ff7a74d505da065dc5f",
    description: {
      es: "",
      en: "",
      fr: "",
    },
    images: [
      "2e94385d-f329-42d1-b921-bc379a851786_rw_1920.jpg?h=0b5fbd019fec03a760faa3fc4a20dad2",
      "f143f79b-6648-4594-b95b-b4e8be086e91_rw_1920.jpg?h=8b9550b3d016f1d7ecb87de675598cef",
      "997737f3-3803-490f-a12d-45e55b1fa589_rw_1920.jpg?h=83c851ca080f0ce878d315e0b592fa57",
      "311c030f-61fd-4ab6-856a-8dbb6fd86a57_rw_3840.jpg?h=d560eff4c03b73724144fe4c785f0d14",
      "a89ec04d-0a0c-4b21-af23-f9af56dbefac_rw_3840.jpg?h=fbcdcc3c09625aadbdb18eeb1f24c899",
      "7f4d6f47-1d2d-401f-a11b-4393cb5650e4_rw_3840.jpg?h=c355b2c39c834014146c42ae11c2c548",
    ],
  },
];

// Convierte los nombres de archivo en URLs completas
PROJECTS.forEach((p) => {
  p.images = p.images.map((img) => (img.startsWith("http") || img.startsWith("assets/") ? img : CDN + img));
});
