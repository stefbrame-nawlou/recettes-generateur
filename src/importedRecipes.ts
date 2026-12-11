// Généré depuis import/zero-sucre-batch-*.txt (lecture des photos du livre « Zéro sucre & ig bas le déclic santé »).
type ImportedRecipe = {
  id: string
  name: string
  category: string
  types: string[]
  time: number
  servings: number
  ingredients: { name: string; amount: number; unit: string; stores: { name: string; preference: number }[]; note?: string }[]
  instructions: string[]
  source: { book: string; page: number | null; confidence?: number; image?: string; notes?: string }
}

export const importedRecipes: ImportedRecipe[] = [
  {
    "id": "zs-p177-bowl-cake-sale-a-la-grecque",
    "name": "Bowl cake salé à la grecque",
    "category": "PETIT-DÉJEUNER",
    "types": [
      "Petit-déjeuner",
      "Rapide",
      "Cuisine grecque"
    ],
    "time": 12,
    "servings": 1,
    "ingredients": [
      {
        "name": "Son d'avoine",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Amandes en poudre",
        "amount": 10,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Levure chimique",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Skyr",
        "amount": 70,
        "unit": "g",
        "stores": [],
        "note": "skyr (ou fromage blanc de brebis)"
      },
      {
        "name": "Fromage frais",
        "amount": 30,
        "unit": "g",
        "stores": [],
        "note": "fromage frais type Boursin, St Môret ou Chavroux"
      },
      {
        "name": "Œuf",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Kitipi",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": [],
        "note": "kitipi (coulis de tomate épaissi)"
      },
      {
        "name": "Olives",
        "amount": 3,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Coulis de tomate",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Jambon cru",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "tranche de jambon cru"
      },
      {
        "name": "Noix",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Coriandre",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "coriandre (ou persil)"
      }
    ],
    "instructions": [
      "Préparez le bowl cake. Dans un bol, mélangez dans l'ordre les ingrédients. Salez et poivrez.",
      "Faites chauffer 2 min et 10 s au micro-ondes à 850 W.",
      "Laissez refroidir 2 min avant de retourner le bol pour démouler.",
      "Ajoutez le topping."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 177,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.17.54 PM.jpeg",
      "notes": "Préparation 10 min + cuisson 2 min. Variante: topping au choix (guacamole, tzatziki, houmous, caviar d'aubergines, pesto). Contient du jambon cru (topping)."
    }
  },
  {
    "id": "zs-p175-crackers-aux-graines-et-herbes",
    "name": "Crackers aux graines et herbes",
    "category": "APERO",
    "types": [
      "Végétarien",
      "Végétal",
      "Cuisine française"
    ],
    "time": 100,
    "servings": 13,
    "ingredients": [
      {
        "name": "Graines de chia",
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 220,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Graines de courge",
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Graines de tournesol",
        "amount": 25,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Graines de sésame",
        "amount": 25,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Noisettes",
        "amount": 15,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine de sarrasin",
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Herbes de Provence",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      }
    ],
    "instructions": [
      "Fouettez les graines de chia avec 150 g d'eau et laissez gonfler environ 40 min pour former une sorte de gel. Fouettez de nouveau.",
      "Dans un autre récipient, mélangez les autres graines, les noisettes concassées et la farine. Salez et poivrez. Versez 70 g d'eau, ajoutez le gel de chia et mélangez.",
      "Sur une plaque perforée (30 x 40 cm) recouverte de papier sulfurisé, étalez la préparation avec une spatule. Parsemez d'herbes de Provence.",
      "Enfournez pour 20 min à 180 °C, puis retournez la pâte et poursuivez la cuisson 15 à 20 min.",
      "Laissez refroidir et découpez les crackers avec un gros couteau."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 175,
      "confidence": 0.9,
      "image": "WhatsApp Image 2026-12-10 at 6.17.54 PM (1).jpeg",
      "notes": "Préparation 20 min + repos 40 min + cuisson 35 à 40 min. PORTIONS = 13 à 14 crackers. Sans gluten, sans lactose. Conseil: à déguster en avocado toast ou en version sucrée (cannelle à la place des herbes) ou avec purée d'oléagineux. Eau: 150 g pour le gel de chia + 70 g ajoutés plus tard = 220 g."
    }
  },
  {
    "id": "zs-p173-pain-de-mie",
    "name": "Pain de mie",
    "category": "PETIT-DÉJEUNER",
    "types": [
      "Végétarien",
      "Petit-déjeuner",
      "Cuisine française"
    ],
    "time": 95,
    "servings": 1,
    "ingredients": [
      {
        "name": "Farine de blé T150",
        "amount": 75,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine de coco",
        "amount": 80,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Psyllium",
        "amount": 45,
        "unit": "g",
        "stores": [],
        "note": "psyllium blond"
      },
      {
        "name": "Levure chimique",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "sachet de levure chimique (10 g)"
      },
      {
        "name": "Sel",
        "amount": 1,
        "unit": "c. à café",
        "stores": [],
        "note": "sel rase"
      },
      {
        "name": "Graines de chia",
        "amount": 15,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 450,
        "unit": "ml",
        "stores": [],
        "note": "eau tiède à 50 °C environ"
      },
      {
        "name": "Huile d'olive",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      }
    ],
    "instructions": [
      "Mélangez les deux farines, le psyllium, la levure chimique et le sel. Versez les graines de chia. Mélangez.",
      "Ajoutez l'eau tiède en même temps que l'huile. Mélangez avec les mains. Formez une boule (elle est un peu collante), aplatissez-la sur 5 cm sur une plaque perforée munie d'un tapis antiadhésif et laissez reposer 15 min.",
      "Enfournez pour 1 h à 1 h 10 à 190 °C (préchauffage à chaleur tournante) sans ouvrir le four. Laissez le pain refroidir avant de le couper."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 173,
      "confidence": 0.9,
      "image": "WhatsApp Image 2026-12-10 at 6.17.55 PM.jpeg",
      "notes": "Préparation 10 min + repos 15 min + cuisson 1 h 10. PORTIONS = 1 pain (nombre de tranches non indiqué). Sans lactose. Quantité de farine de coco (80 g) à vérifier sur l'image. Conseil: déguster avec de la pâte à tartiner à IG bas ou purée d'oléagineux."
    }
  },
  {
    "id": "zs-p167-fromage-blanc-aux-fruits-rouges-et-noisettes",
    "name": "Fromage blanc aux fruits rouges et noisettes",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Petit-déjeuner",
      "Rapide"
    ],
    "time": 5,
    "servings": 1,
    "ingredients": [
      {
        "name": "Fromage blanc de brebis",
        "amount": 200,
        "unit": "g",
        "stores": [],
        "note": "fromage blanc de brebis (ou yaourt végétal nature)"
      },
      {
        "name": "Purée de noisette",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Fruits rouges",
        "amount": 1,
        "unit": "poignée",
        "stores": []
      },
      {
        "name": "Feuille de menthe",
        "amount": 3,
        "unit": "pièce",
        "stores": []
      }
    ],
    "instructions": [
      "Déposez le fromage blanc dans un bol.",
      "Ajoutez la purée de noisette (délayée dans un peu d'eau si elle est trop épaisse), puis les fruits rouges. Ciselez la menthe au-dessus."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 167,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.17.55 PM (1).jpeg",
      "notes": "Deux recettes sur la même page (l'autre: Panna cotta express citron et passion). Sans gluten, sans lactose (avec yaourt végétal)."
    }
  },
  {
    "id": "zs-p167-panna-cotta-express-citron-et-passion",
    "name": "Panna cotta express citron et passion",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert"
    ],
    "time": 70,
    "servings": 2,
    "ingredients": [
      {
        "name": "Citron",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Fruit de la passion",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Purée de cajou",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Yaourt végétal amande",
        "amount": 200,
        "unit": "g",
        "stores": [],
        "note": "yaourt végétal amande nature"
      },
      {
        "name": "Sirop d'agave",
        "amount": 20,
        "unit": "g",
        "stores": [],
        "note": "sirop d'agave (ou de yacon)"
      },
      {
        "name": "Psyllium",
        "amount": 1,
        "unit": "c. à café",
        "stores": [],
        "note": "psyllium (environ 3 g)"
      }
    ],
    "instructions": [
      "Délayez la purée de cajou avec 5 cl de jus de citron. Ajoutez le zeste (plus ou moins selon votre goût), puis le yaourt végétal, le sirop d'agave et le psyllium. Mélangez bien au fouet.",
      "Versez la panna cotta dans les verrines et réservez 1 h au frais (pour laisser le temps au psyllium de gonfler).",
      "Au moment de servir, ajoutez le jus et les graines du fruit de la Passion."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 167,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.17.55 PM (1).jpeg",
      "notes": "Préparation 10 min + réfrigération 1 h. Sans gluten, sans lactose. Le psyllium permet d'épaissir la préparation et apporte des fibres."
    }
  },
  {
    "id": "zs-p163-cookies-moelleux-et-epais",
    "name": "Cookies moelleux et épais",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert"
    ],
    "time": 22,
    "servings": 10,
    "ingredients": [
      {
        "name": "Farine de pois chiche",
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine de quinoa",
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Amandes en poudre",
        "amount": 60,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Sucre de coco",
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Levure chimique",
        "amount": 1,
        "unit": "pincée",
        "stores": []
      },
      {
        "name": "Compote de pomme",
        "amount": 60,
        "unit": "g",
        "stores": [],
        "note": "compote de pomme sans sucre ajouté"
      },
      {
        "name": "Purée de noisette",
        "amount": 60,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Pépites de chocolat à 70 % de cacao",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Graines de tournesol",
        "amount": 20,
        "unit": "g",
        "stores": []
      }
    ],
    "instructions": [
      "Mélangez les deux farines, les amandes en poudre, le sucre de coco et la levure chimique. Ajoutez la compote et la purée de noisette. Tassez bien avec une cuillère pour mélanger et obtenir une pâte qui se tient en main.",
      "Incorporez les pépites de chocolat et les graines de tournesol.",
      "Sur un tapis antiadhésif, formez des tas d'environ 1,5 cm d'épaisseur à l'aide de 2 cuillères. Enfournez pour 12 min à 190 °C. Le dessus doit être doré."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 163,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.17.55 PM (2).jpeg",
      "notes": "Préparation 10 min + cuisson 12 min. PORTIONS = 10 cookies. Sans gluten, sans lactose."
    }
  },
  {
    "id": "zs-p161-amandier-ou-gateau-des-rois",
    "name": "Amandier ou gâteau des rois",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine française"
    ],
    "time": 40,
    "servings": 6,
    "ingredients": [
      {
        "name": "Œuf",
        "amount": 3,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Xylitol",
        "amount": 60,
        "unit": "g",
        "stores": [],
        "note": "xylitol (sucre de bouleau) ou 50 g de sirop d'agave"
      },
      {
        "name": "Amandes en poudre",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Noisettes en poudre",
        "amount": 70,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Beurre",
        "amount": 70,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Lait d'amande sans sucre ajouté",
        "amount": 70,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Extrait d'amande amère",
        "amount": 2,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Amandes effilées",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Fouettez les œufs avec le xylitol. Ajoutez les amandes et les noisettes en poudre, le beurre fondu, puis le lait d'amande et l'extrait d'amande amère.",
      "Versez la pâte dans un moule rond en silicone (Ø 17 cm) ou un moule à cake (24 cm de long) et enfournez pour 30 min à 175 °C.",
      "Parsemez d'amandes effilées grillées à la sortie du four."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 161,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.17.55 PM (3).jpeg",
      "notes": "Préparation 10 min + cuisson 30 min. Sans gluten. Variante sans lactose: remplacer le beurre par de la margarine sans graisse hydrogénée. Conseil: ne pas utiliser un moule trop grand; attendre que le gâteau refroidisse avant dégustation."
    }
  },
  {
    "id": "zs-p159-gateau-invisible-aux-pommes",
    "name": "Gâteau invisible aux pommes",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine française"
    ],
    "time": 55,
    "servings": 6,
    "ingredients": [
      {
        "name": "Pomme",
        "amount": 3,
        "unit": "pièce",
        "stores": [],
        "note": "grosse pomme (environ 350 g)"
      },
      {
        "name": "Farine d'orge mondé",
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Boisson végétale",
        "amount": 125,
        "unit": "g",
        "stores": [],
        "note": "boisson végétale à 2 % de MG (coco ou autre)"
      },
      {
        "name": "Crème légère de coco",
        "amount": 125,
        "unit": "g",
        "stores": [],
        "note": "crème légère de coco à 15 % de MG"
      },
      {
        "name": "Œuf",
        "amount": 3,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Sirop d'agave",
        "amount": 40,
        "unit": "g",
        "stores": [],
        "note": "sirop d'agave (ou 50 g de xylitol)"
      },
      {
        "name": "Extrait de vanille liquide",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      }
    ],
    "instructions": [
      "Épluchez les pommes, puis coupez-les en lamelles très fines à la mandoline.",
      "Mélangez doucement la farine avec la boisson végétale pour éviter les grumeaux. Ajoutez les œufs et fouettez. Versez la crème, le sirop d'agave, la vanille et mélangez bien. Ajoutez les pommes.",
      "Versez la pâte dans un moule rond en silicone (Ø 17 cm) ou un moule à cake (24 cm de long) et enfournez pour 45 min à 190 °C."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 159,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.17.55 PM (4).jpeg",
      "notes": "Préparation 10 min + cuisson 45 min. Sans lactose. 3 grosses pommes = environ 350 g. La farine d'orge mondé demande une cuisson un peu plus longue que la farine de blé."
    }
  },
  {
    "id": "zs-p155-tarte-rustique-aux-prunes",
    "name": "Tarte rustique aux prunes",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine française"
    ],
    "time": 55,
    "servings": 4,
    "ingredients": [
      {
        "name": "Mirabelle",
        "amount": 24,
        "unit": "pièce",
        "stores": [],
        "note": "mirabelle (ou 12 autres prunes)"
      },
      {
        "name": "Amandes en poudre",
        "amount": 3,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Miel d'acacia",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Amandes effilées",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Farine d'orge mondé",
        "amount": 150,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Noisettes en poudre",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Sirop d'agave",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Sel",
        "amount": 1,
        "unit": "pincée",
        "stores": []
      },
      {
        "name": "Huile de coco désodorisée",
        "amount": 45,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 60,
        "unit": "g",
        "stores": []
      }
    ],
    "instructions": [
      "Préparez la pâte à tarte. Mélangez la farine, les noisettes en poudre, le sirop d'agave et le sel, puis ajoutez l'huile fondue et l'eau. Malaxez et formez une boule. Étalez-la au rouleau à pâtisserie directement sur une feuille de papier sulfurisé.",
      "Coupez les mirabelles en deux, dénoyautez-les et disposez-les sur la pâte en laissant 3 cm de bord libre. Saupoudrez d'amandes en poudre, versez le miel, puis rabattez les bords de la pâte vers l'intérieur.",
      "Enfournez pour 40 min à 190 °C. Environ 10 min avant la fin de la cuisson, ajoutez les amandes effilées."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 155,
      "confidence": 0.9,
      "image": "WhatsApp Image 2026-12-10 at 6.17.56 PM.jpeg",
      "notes": "Préparation 15 min + cuisson 40 min. Sans lactose. 24 mirabelles ou 12 autres prunes (abricots, quetsches...). Quantité de purée d'amandes \"3 à 4 c. à soupe\": 3 retenu. Conseil sans gluten: remplacer la farine d'orge mondé par de la farine de quinoa."
    }
  },
  {
    "id": "zs-p153-rosti-de-patate-douce-et-sauce-blanche",
    "name": "Rösti de patate douce et sauce blanche",
    "category": "PLAT UNIQUE",
    "types": [
      "Végétarien",
      "Plat unique",
      "Cuisine française"
    ],
    "time": 35,
    "servings": 12,
    "ingredients": [
      {
        "name": "Patate douce",
        "amount": 330,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Son d'avoine",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Oignon",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Gruyère râpé",
        "amount": 30,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Purée de sésame blanc",
        "amount": 1,
        "unit": "c. à café",
        "stores": [],
        "note": "purée de sésame blanc (tahin)"
      },
      {
        "name": "Eau",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Fromage blanc de brebis",
        "amount": 90,
        "unit": "g",
        "stores": [],
        "note": "fromage blanc de brebis (ou yaourt végétal)"
      },
      {
        "name": "Moutarde à l'ancienne",
        "amount": 1.5,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Ciboulette",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Battez les œufs avec le son d'avoine. Salez et poivrez.",
      "Râpez finement la patate douce et mélangez-la avec l'oignon émincé et le gruyère. Mélangez les 2 préparations.",
      "Dans une poêle huilée chaude, posez un petit cercle en inox et déposez-y la préparation. Tassez avec une cuillère, puis retirez le cercle. Faites cuire au moins 10 min de chaque côté à feu moyen. Le rösti doit être doré à l'extérieur et fondant à l'intérieur.",
      "Préparez la sauce blanche. Délayez le tahin dans l'eau. Ajoutez le fromage blanc, la moutarde et de la ciboulette ciselée. Salez et poivrez."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 153,
      "confidence": 0.9,
      "image": "WhatsApp Image 2026-12-10 at 6.17.56 PM (1).jpeg",
      "notes": "Préparation 15 min + cuisson 20 min. PORTIONS = 12 à 13 rösti. Variante sans gluten: remplacer le son d'avoine par de la farine de sarrasin. Quantité d'eau de la sauce lue \"1 c. à soupe\"."
    }
  },
  {
    "id": "zs-p151-croque-monsieur-revisites",
    "name": "Croque-monsieur revisités",
    "category": "RAPIDE",
    "types": [
      "Viande",
      "Rapide",
      "Cuisine française"
    ],
    "time": 20,
    "servings": 12,
    "ingredients": [
      {
        "name": "Farine d'orge mondé",
        "amount": 75,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine de blé T150",
        "amount": 75,
        "unit": "g",
        "stores": [],
        "note": "farine de blé T150 (ou de petit épeautre)"
      },
      {
        "name": "Amandes en poudre",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Levure chimique",
        "amount": 0.5,
        "unit": "pièce",
        "stores": [],
        "note": "sachet de levure chimique"
      },
      {
        "name": "Boisson végétale",
        "amount": 280,
        "unit": "g",
        "stores": [],
        "note": "boisson végétale (cajou, avoine, soja...)"
      },
      {
        "name": "Fromage blanc de brebis",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Sel",
        "amount": 1,
        "unit": "pincée",
        "stores": []
      },
      {
        "name": "Huile",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Fromage de brebis",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "tranche de fromage de brebis"
      },
      {
        "name": "Jambon",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "petite tranche de jambon"
      }
    ],
    "instructions": [
      "Mélangez les deux farines, les amandes en poudre et la levure, puis ajoutez la boisson végétale, le fromage blanc et les jaunes d'œufs. Battez les blancs en neige avec le sel, puis incorporez-les délicatement à la pâte.",
      "Faites cuire les pancakes environ 5 min dans une poêle huilée chaude ou un appareil à petites crêpes. Retournez-les, déposez 1 tranche de fromage dessus et laissez fondre.",
      "Ajoutez le jambon et fermez par un autre pancake."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 151,
      "confidence": 0.8,
      "image": "WhatsApp Image 2026-12-10 at 6.17.56 PM (2).jpeg",
      "notes": "Préparation 15 min + cuisson 5 min par croque. Le tableau indique \"croques 12\" (chaque croque = 2 pancakes; à vérifier). Les 2 premières quantités de farine (75 g d'orge mondé, 75 g de blé T150) sont à vérifier sur l'image. Garniture par croque (1 tranche de fromage de brebis, 1 petite tranche de jambon) listée une seule fois; ne pas multiplier sans vérifier."
    }
  },
  {
    "id": "zs-p149-fingers-de-tofu-a-la-panure-de-graines",
    "name": "Fingers de tofu à la panure de graines",
    "category": "APERO",
    "types": [
      "Végétarien",
      "Cuisine française"
    ],
    "time": 30,
    "servings": 8,
    "ingredients": [
      {
        "name": "Tofu frais",
        "amount": 200,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine de sarrasin",
        "amount": 20,
        "unit": "g",
        "stores": [],
        "note": "farine de sarrasin (ou de blé T150)"
      },
      {
        "name": "Œuf",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Graines de tournesol",
        "amount": 10,
        "unit": "g",
        "stores": [],
        "note": "graines de tournesol concassées"
      },
      {
        "name": "Sésame doré",
        "amount": 10,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Noisettes",
        "amount": 10,
        "unit": "g",
        "stores": [],
        "note": "noisettes concassées"
      },
      {
        "name": "Son d'avoine",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Parmesan",
        "amount": 20,
        "unit": "g",
        "stores": [],
        "note": "parmesan râpé (ou amandes en poudre)"
      },
      {
        "name": "Huile d'olive",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Préparez un bol avec la farine, un autre avec l'œuf battu et un dernier avec les graines, le son d'avoine, le parmesan, du poivre et du sel.",
      "Coupez le tofu en tranches d'environ 1 cm d'épaisseur. Roulez chaque finger dans la farine, trempez-le dans l'œuf battu, égouttez l'excédent et enfin roulez-le dans les graines.",
      "Huilez une plaque munie d'un tapis antiadhésif, déposez les fingers et enfournez pour 15 min à 200 °C en les retournant à mi-cuisson."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 149,
      "confidence": 0.9,
      "image": "WhatsApp Image 2026-12-10 at 6.17.56 PM (3).jpeg",
      "notes": "Préparation 15 min + cuisson 15 min. PORTIONS = 8 fingers. Mélange de graines 30 g = 10 g tournesol concassé + 10 g sésame doré + 10 g noisettes concassées. Conseil: servir avec une sauce tomate mélangée avec un peu de moutarde à l'ancienne."
    }
  },
  {
    "id": "zs-p147-galettes-de-thon",
    "name": "Galettes de thon",
    "category": "PLAT UNIQUE",
    "types": [
      "Poisson",
      "Plat unique",
      "Rapide",
      "Cuisine française"
    ],
    "time": 25,
    "servings": 8,
    "ingredients": [
      {
        "name": "Thon au naturel",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Courgette",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "courgette moyenne"
      },
      {
        "name": "Gruyère râpé",
        "amount": 30,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Gousse d'ail",
        "amount": 0.5,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Œuf",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Farine de petit épeautre",
        "amount": 40,
        "unit": "g",
        "stores": [],
        "note": "farine de petit épeautre (ou de blé T150)"
      },
      {
        "name": "Son d'avoine",
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Râpez finement la courgette et pressez-la entre les mains pour en retirer le maximum d'eau. Mélangez le thon émietté, la courgette râpée, le gruyère et l'ail pressé.",
      "Dans un récipient, battez l'œuf avec la farine et le son d'avoine. Mélangez les deux préparations. Salez et poivrez.",
      "Dans une poêle huilée chaude, posez un petit cercle en inox et versez-y la préparation. Tassez avec une cuillère, puis retirez le cercle.",
      "Faites cuire à feu moyen environ 10 min en retournant les galettes avec une large spatule à mi-cuisson. Servez avec des haricots verts ou une salade verte."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 147,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.17.57 PM.jpeg",
      "notes": "Préparation 15 min + cuisson 10 min. PORTIONS = 8 galettes. Servir avec des haricots verts ou une salade verte."
    }
  },
  {
    "id": "zs-p145-cake-au-potimarron",
    "name": "Cake au potimarron",
    "category": "PLAT UNIQUE",
    "types": [
      "Végétarien",
      "Plat unique",
      "Cuisine française"
    ],
    "time": 65,
    "servings": 8,
    "ingredients": [
      {
        "name": "Potimarron",
        "amount": 200,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Bûche de chèvre",
        "amount": 0.5,
        "unit": "pièce",
        "stores": [],
        "note": "bûche de chèvre sans la peau (ou du roquefort)"
      },
      {
        "name": "Farine de blé T150",
        "amount": 150,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Amandes en poudre",
        "amount": 60,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Cumin",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Levure chimique",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "sachet de levure chimique"
      },
      {
        "name": "Boisson végétale",
        "amount": 125,
        "unit": "g",
        "stores": [],
        "note": "boisson végétale (cajou, avoine...)"
      },
      {
        "name": "Œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 35,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Graines de courge",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Faites cuire le potimarron en cubes (avec la peau) à l'eau ou à la vapeur jusqu'à ce qu'il soit fondant, puis écrasez-le en purée à la fourchette.",
      "Dans un récipient, mélangez la farine, les amandes en poudre, le cumin et la levure. Versez la boisson végétale, puis les œufs et mélangez. Incorporez l'huile et la purée de potimarron. Salez et poivrez.",
      "Versez la pâte dans un moule à cake en silicone (24 cm de long). Enfoncez le chèvre en morceaux dans la pâte et parsemez de graines de courge. Enfournez pour 35 à 40 min à 190 °C. Servez tiède ou chaud avec une salade verte."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 145,
      "confidence": 0.85,
      "image": "WhatsApp Image 2026-12-10 at 6.17.57 PM (1).jpeg",
      "notes": "Numéro de page non visible, déduit (145) entre les pages 147 et 143. Préparation 15 min + cuisson 50 min. Cumin \"1 à 2 c. à café\": 1 retenu. Le potimarron a un IG de 65 mais une charge glycémique faible."
    }
  },
  {
    "id": "zs-p143-quiche-aux-oignons-et-fromage-bleu",
    "name": "Quiche aux oignons et fromage bleu",
    "category": "PLAT UNIQUE",
    "types": [
      "Végétarien",
      "Plat unique",
      "Cuisine française"
    ],
    "time": 72,
    "servings": 6,
    "ingredients": [
      {
        "name": "Oignon",
        "amount": 700,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 3,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Œuf",
        "amount": 3,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Crème végétale",
        "amount": 200,
        "unit": "ml",
        "stores": [],
        "note": "crème végétale (cajou ou une autre)"
      },
      {
        "name": "Fromage bleu",
        "amount": 80,
        "unit": "g",
        "stores": [],
        "note": "fromage bleu type Saint Agur"
      },
      {
        "name": "Farine de blé T150",
        "amount": 120,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine d'orge mondé",
        "amount": 100,
        "unit": "g",
        "stores": [],
        "note": "farine d'orge mondé (ou de petit épeautre)"
      },
      {
        "name": "Sel",
        "amount": 0.5,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Huile d'olive pour la pâte",
        "amount": 65,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 80,
        "unit": "g",
        "stores": []
      }
    ],
    "instructions": [
      "Préparez la pâte à tarte. Mélangez tous les ingrédients secs, puis ajoutez l'huile et l'eau. Malaxez, puis formez une boule. Étalez-la au rouleau à pâtisserie directement sur une feuille de papier sulfurisé. Garnissez-en un moule à tarte (Ø 28 cm), puis faites précuire le fond de pâte 7 min à 200 °C.",
      "Faites cuire les oignons émincés 15 à 20 min dans une poêle avec l'huile à feu moyen, jusqu'à ce qu'ils soient bien dorés et fondants. Remuez de temps en temps.",
      "Pendant ce temps, fouettez les œufs avec la crème. Salez et poivrez.",
      "Déposez les oignons sur le fond de tarte, répartissez le fromage en morceaux et versez la préparation aux œufs. Enfournez pour 25 min à 200 °C."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 143,
      "confidence": 0.9,
      "image": "WhatsApp Image 2026-12-10 at 6.17.57 PM (2).jpeg",
      "notes": "Préparation 20 min + cuisson 52 min. Variante sans gluten: pâte avec farine de quinoa et de sarrasin. Crème végétale 20 cl = 200 ml."
    }
  },
  {
    "id": "zs-p141-quiche-sans-pate-saumon-et-brocoli",
    "name": "Quiche sans pâte saumon et brocoli",
    "category": "PLAT UNIQUE",
    "types": [
      "Poisson",
      "Plat unique",
      "Cuisine française"
    ],
    "time": 50,
    "servings": 4,
    "ingredients": [
      {
        "name": "Saumon fumé",
        "amount": 5,
        "unit": "pièce",
        "stores": [],
        "note": "tranche de saumon fumé"
      },
      {
        "name": "Brocoli",
        "amount": 400,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Œuf",
        "amount": 3,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Son d'avoine",
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Parmesan",
        "amount": 35,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Amandes en poudre",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Crème végétale",
        "amount": 200,
        "unit": "ml",
        "stores": [],
        "note": "crème végétale (cajou ou une autre)"
      },
      {
        "name": "Skyr",
        "amount": 100,
        "unit": "g",
        "stores": [],
        "note": "skyr (ou yaourt à la grecque au lait de brebis ou fromage blanc)"
      }
    ],
    "instructions": [
      "Faites cuire les fleurettes de brocoli à l'eau ou à la vapeur.",
      "Battez les œufs et ajoutez le son d'avoine, le parmesan et les amandes en poudre. Versez la crème, le skyr et mélangez. Salez et poivrez. Ajoutez le brocoli en petits morceaux et le saumon fumé en lanières.",
      "Versez la préparation dans un moule rond en silicone (Ø 17 cm) ou un moule à cake (24 cm de long). Enfournez pour 35 min à 190 °C. Laissez tiédir avant de démouler."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 141,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.17.58 PM.jpeg",
      "notes": "Préparation 10 min + cuisson 40 min. Variante: remplacer le brocoli par du chou-fleur. Astuce: ajouter un peu de curry. Parmesan facultatif."
    }
  },
  {
    "id": "zs-p137-gratin-de-blettes-a-la-tomate-et-au-gorgonzola",
    "name": "Gratin de blettes à la tomate et au gorgonzola",
    "category": "PLAT UNIQUE",
    "types": [
      "Végétarien",
      "Plat unique",
      "Cuisine italienne"
    ],
    "time": 55,
    "servings": 4,
    "ingredients": [
      {
        "name": "Blettes",
        "amount": 500,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Tomates pelées concassées",
        "amount": 450,
        "unit": "g",
        "stores": [],
        "note": "tomates pelées concassées avec le jus"
      },
      {
        "name": "Gorgonzola",
        "amount": 140,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Œuf",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Skyr",
        "amount": 120,
        "unit": "g",
        "stores": [],
        "note": "skyr (ou fromage blanc de brebis)"
      },
      {
        "name": "Oignon",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Gousse d'ail",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Gruyère râpé",
        "amount": 1,
        "unit": "poignée",
        "stores": []
      },
      {
        "name": "Herbes de Provence",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Pignons de pin",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Séparez les feuilles et les côtes des blettes. Coupez les côtes en petits morceaux et les feuilles en lanières. Faites cuire les côtes 15 min à l'eau salée, puis ajoutez les feuilles et poursuivez la cuisson 7 min.",
      "Pendant ce temps, faites rissoler l'oignon et l'ail émincés dans l'huile pendant 3 min à la poêle. Fouettez l'œuf avec le skyr, ajoutez les tomates, les herbes de Provence, salez et poivrez. Ajoutez l'oignon et l'ail.",
      "Dans un plat à gratin, déposez les blettes égouttées, puis répartissez le gorgonzola en morceaux. Versez la préparation à la tomate et parsemez de gruyère. Enfournez pour 20 min à 200 °C. Décorez éventuellement de pignons avant de servir."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 137,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.17.58 PM (1).jpeg",
      "notes": "Préparation 15 min + cuisson 40 min environ. Sans gluten. 1 grosse botte de blettes = environ 500 g."
    }
  },
  {
    "id": "zs-p135-gratin-d-aubergines-a-la-parmigiana",
    "name": "Gratin d'aubergines à la parmigiana",
    "category": "PLAT UNIQUE",
    "types": [
      "Végétarien",
      "Plat unique",
      "Cuisine italienne"
    ],
    "time": 60,
    "servings": 4,
    "ingredients": [
      {
        "name": "Aubergine",
        "amount": 2,
        "unit": "pièce",
        "stores": [],
        "note": "grosse aubergine"
      },
      {
        "name": "Sauce tomate",
        "amount": 200,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Tomates pelées concassées",
        "amount": 400,
        "unit": "g",
        "stores": [],
        "note": "tomates pelées concassées avec le jus"
      },
      {
        "name": "Amandes en poudre",
        "amount": 30,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Son d'avoine",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Parmesan",
        "amount": 40,
        "unit": "g",
        "stores": [],
        "note": "parmesan râpé"
      },
      {
        "name": "Gruyère râpé",
        "amount": 1,
        "unit": "poignée",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Pelez une bonne partie de la peau des aubergines, puis coupez-les en fines rondelles. Déposez-les sur une plaque perforée munie d'un tapis antiadhésif. Badigeonnez d'huile, salez et poivrez. Enfournez pour 15 à 20 min à 195 °C.",
      "Mélangez les amandes en poudre, le son d'avoine et le parmesan. Ajoutez la sauce tomate, puis les tomates concassées. Salez et poivrez.",
      "Dans un plat à gratin, alternez les rondelles d'aubergines et la sauce. Pour finir, parsemez de gruyère. Enfournez pour 25 min à 195 °C."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 135,
      "confidence": 0.9,
      "image": "WhatsApp Image 2026-12-10 at 6.17.58 PM (2).jpeg",
      "notes": "Numéro de page non visible, déduit (135) entre les pages 137 et 133. Préparation 15 min + cuisson 45 min. Astuce: pour aller plus vite, utiliser 400 g d'aubergines grillées surgelées en tranches avec un filet d'huile."
    }
  },
  {
    "id": "zs-p133-clafoutis-de-butternut-au-saumon-et-poireaux",
    "name": "Clafoutis de butternut au saumon et poireaux",
    "category": "PLAT UNIQUE",
    "types": [
      "Poisson",
      "Plat unique",
      "Cuisine française"
    ],
    "time": 60,
    "servings": 4,
    "ingredients": [
      {
        "name": "Courge butternut",
        "amount": 550,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Saumon",
        "amount": 3,
        "unit": "pièce",
        "stores": [],
        "note": "pavé de saumon"
      },
      {
        "name": "Poireau",
        "amount": 550,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 50,
        "unit": "ml",
        "stores": []
      },
      {
        "name": "Gousse d'ail",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Œuf",
        "amount": 3,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Crème végétale",
        "amount": 200,
        "unit": "ml",
        "stores": [],
        "note": "crème végétale (cajou ou une autre)"
      },
      {
        "name": "Curcuma",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Curry",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Pelez la courge, coupez-la en morceaux et faites-la cuire à l'eau 10 à 15 min jusqu'à ce qu'elle soit tendre.",
      "Coupez les poireaux en rondelles et faites-les fondre environ 10 min dans une poêle avec de l'huile, l'eau, l'ail émincé et du sel à feu moyen et à couvert (retirez le couvercle 2 min avant la fin).",
      "Mixez la courge cuite avec les œufs, la crème et les épices. Salez et poivrez.",
      "Dans un plat à gratin, déposez les poireaux, puis ajoutez le saumon en dés. Versez la purée de butternut et enfournez pour 20 min à 200 °C."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 133,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.17.58 PM (3).jpeg",
      "notes": "Préparation 15 min + cuisson 45 min. Sans gluten, sans lactose. Eau 5 cl = 50 ml; crème 20 cl = 200 ml."
    }
  },
  {
    "id": "zs-p131-gratin-de-poireaux-bacon-et-chevre",
    "name": "Gratin de poireaux, bacon et chèvre",
    "category": "PLAT UNIQUE",
    "types": [
      "Viande",
      "Plat unique",
      "Cuisine française"
    ],
    "time": 50,
    "servings": 4,
    "ingredients": [
      {
        "name": "Poireau",
        "amount": 3,
        "unit": "pièce",
        "stores": [],
        "note": "blanc de poireau"
      },
      {
        "name": "Courgette",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Crottin de chèvre",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Allumettes de bacon",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Œuf",
        "amount": 3,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Crème végétale",
        "amount": 250,
        "unit": "ml",
        "stores": [],
        "note": "crème végétale (cajou, avoine...)"
      },
      {
        "name": "Huile d'olive",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      }
    ],
    "instructions": [
      "Coupez les poireaux et les courgettes en rondelles. Faites-les cuire dans une poêle avec l'huile jusqu'à ce qu'ils soient fondants. Salez et poivrez.",
      "Versez le tout dans un plat à gratin et ajoutez le bacon.",
      "Fouettez les œufs et la crème, salez et poivrez, puis versez cette préparation sur les légumes.",
      "Coupez le fromage en rondelles et déposez-les dessus. Enfournez pour 25 min à 200 °C."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 131,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.17.58 PM (4).jpeg",
      "notes": "Préparation 15 min + cuisson 35 min. Sans gluten. Variantes: remplacer le crottin par du Saint Agur ou de la fourme d'Ambert; ou la courgette par 2 autres poireaux. Crème 25 cl = 250 ml."
    }
  },
  {
    "id": "zs-p129-carottes-roties-et-champignons-houmous-cremeux-et-ufs-au-plat",
    "name": "Carottes rôties et champignons, houmous crémeux et œufs au plat",
    "category": "PLAT UNIQUE",
    "types": [
      "Végétarien",
      "Plat unique",
      "Cuisine méditerranéenne"
    ],
    "time": 60,
    "servings": 2,
    "ingredients": [
      {
        "name": "Carotte",
        "amount": 8,
        "unit": "pièce",
        "stores": [],
        "note": "carotte très fine"
      },
      {
        "name": "Chanterelles",
        "amount": 250,
        "unit": "g",
        "stores": [],
        "note": "chanterelles (ou autres champignons)"
      },
      {
        "name": "Œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Miel d'acacia",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Cannelle",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "cannelle (ou paprika fumé)"
      },
      {
        "name": "Oignon",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Coriandre",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Pois chiches",
        "amount": 250,
        "unit": "g",
        "stores": [],
        "note": "pois chiches en bocal rincés"
      },
      {
        "name": "Purée de sésame blanc",
        "amount": 60,
        "unit": "g",
        "stores": [],
        "note": "crème de sésame blanc (tahin)"
      },
      {
        "name": "Gousse d'ail",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Jus de citron",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 150,
        "unit": "ml",
        "stores": []
      }
    ],
    "instructions": [
      "Lavez les carottes sans les éplucher et déposez-les sur une plaque perforée munie d'un tapis antiadhésif. Badigeonnez d'huile, ajoutez le miel, salez et saupoudrez d'épices. Enfournez pour environ 40 min à 190 °C.",
      "Pendant ce temps, préparez le houmous. Mixez tous les ingrédients dans un blender. Rajoutez si besoin de l'eau pour avoir la consistance souhaitée. Salez et poivrez.",
      "Faites dorer l'oignon émincé à la poêle avec 1 c. à soupe d'huile. Ajoutez les chanterelles et laissez cuire jusqu'à ce qu'elles soient dorées et que leur eau se soit évaporée.",
      "Faites cuire les œufs au plat.",
      "Dans les assiettes, déposez le houmous, puis les carottes, les champignons et les œufs, poivrez et parsemez de coriandre ciselée."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 129,
      "confidence": 0.9,
      "image": "WhatsApp Image 2026-12-10 at 6.17.59 PM.jpeg",
      "notes": "Préparation 20 min + cuisson 40 min. Sans gluten, sans lactose. Eau du houmous 15 cl = 150 ml. Cannelle (ou paprika fumé) sans quantité indiquée."
    }
  },
  {
    "id": "zs-p125-cabillaud-a-la-tapenade-et-puree-de-potimarron",
    "name": "Cabillaud à la tapenade et purée de potimarron",
    "category": "PLAT UNIQUE",
    "types": [
      "Poisson",
      "Plat unique",
      "Cuisine méditerranéenne"
    ],
    "time": 35,
    "servings": 4,
    "ingredients": [
      {
        "name": "Cabillaud",
        "amount": 4,
        "unit": "pièce",
        "stores": [],
        "note": "pavé de cabillaud"
      },
      {
        "name": "Champignon de Paris",
        "amount": 400,
        "unit": "g",
        "stores": [],
        "note": "champignons de Paris (ou d'autres)"
      },
      {
        "name": "Tapenade verte",
        "amount": 4,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Aneth",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Potimarron",
        "amount": 600,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Purée de sésame blanc",
        "amount": 80,
        "unit": "g",
        "stores": [],
        "note": "crème de sésame blanc (tahin)"
      },
      {
        "name": "Eau",
        "amount": 300,
        "unit": "ml",
        "stores": []
      },
      {
        "name": "Épices cajuns",
        "amount": 2,
        "unit": "c. à café",
        "stores": []
      }
    ],
    "instructions": [
      "Préparez la purée de potimarron. Faites cuire le potimarron en morceaux (avec la peau) à l'eau jusqu'à ce qu'il soit fondant. Mixez-le avec le tahin, les épices éventuellement et l'eau. Salez et poivrez.",
      "Préparez les champignons. Faites sauter les champignons émincés à la poêle dans de l'huile, jusqu'à ce que l'eau se soit évaporée. Salez et poivrez.",
      "Faites cuire le cabillaud 3 à 4 min à la poêle dans un peu d'huile en le retournant à mi-cuisson.",
      "Servez le poisson tartiné de tapenade et accompagné de la purée et des champignons. Parsemez éventuellement d'aneth."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 125,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.17.59 PM (1).jpeg",
      "notes": "Préparation 20 min + cuisson 15 min. Sans gluten, sans lactose. Eau 30 cl = 300 ml. Épices cajuns et aneth facultatifs."
    }
  },
  {
    "id": "zs-p123-poelee-de-quinoa-epice-aux-haricots-rouges-et-burrata",
    "name": "Poêlée de quinoa épicé aux haricots rouges et burrata",
    "category": "PLAT UNIQUE",
    "types": [
      "Végétarien",
      "Plat unique",
      "Cuisine indienne"
    ],
    "time": 45,
    "servings": 2,
    "ingredients": [
      {
        "name": "Quinoa",
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Haricots rouges",
        "amount": 250,
        "unit": "g",
        "stores": [],
        "note": "haricots rouges en bocal"
      },
      {
        "name": "Sauce tomate",
        "amount": 150,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Épinards",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Tomate cerise",
        "amount": 12,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Oignon",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Burrata",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Gousse d'ail",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Tikka masala",
        "amount": 2,
        "unit": "c. à café",
        "stores": [],
        "note": "tikka masala (ou cumin et coriandre en poudre)"
      },
      {
        "name": "Amandes effilées",
        "amount": 1,
        "unit": "poignée",
        "stores": [],
        "note": "amandes effilées ou pignons de pin"
      },
      {
        "name": "Cébette",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "cébette (ou quelques brins de ciboulette)"
      }
    ],
    "instructions": [
      "Faites cuire le quinoa environ 12 min à l'eau salée.",
      "Pendant ce temps, faites dorer les amandes effilées 1 min dans une poêle sans matière grasse. Réservez.",
      "Faites dorer l'oignon et l'ail émincés dans l'huile. Ajoutez les épinards et les tomates cerises. Laissez cuire 10 min environ à feu moyen. Ajoutez les haricots rouges rincés et la sauce tomate, puis réchauffez. Versez le quinoa égoutté, les épices et mélangez.",
      "Dans les assiettes, déposez la poêlée chaude et des petits morceaux de burrata. Parsemez d'amandes grillées et éventuellement de cébette émincée."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 123,
      "confidence": 0.8,
      "image": "WhatsApp Image 2026-12-10 at 6.17.59 PM (2).jpeg",
      "notes": "Préparation 20 min + cuisson 25 min. Portions \"2 ou 3\": 2 retenu. Quantité de quinoa lue \"40 g\" (peut-être 140 g): à vérifier. Tikka masala \"2 à 3 c. à café\": 2 retenu. Sans gluten."
    }
  },
  {
    "id": "zs-p119-lentilles-corail-a-la-grecque",
    "name": "Lentilles corail à la grecque",
    "category": "PLAT UNIQUE",
    "types": [
      "Végétarien",
      "Plat unique",
      "Cuisine grecque"
    ],
    "time": 35,
    "servings": 4,
    "ingredients": [
      {
        "name": "Lentilles corail",
        "amount": 300,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Feta",
        "amount": 200,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Sauce tomate",
        "amount": 450,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Herbes de Provence",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Basilic",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "basilic (ou coriandre)"
      },
      {
        "name": "Graines de sésame",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Déposez la feta entière dans un plat à gratin, versez l'huile et parsemez d'herbes de Provence. Enfournez pour 20 min à 190 °C.",
      "Pendant ce temps, faites cuire les lentilles à l'eau pas trop longtemps pour éviter qu'elles ne se transforment en purée.",
      "Environ 5 min avant la fin de la cuisson de la feta, versez la sauce tomate dans le plat et remettez au four.",
      "Sortez le plat du four, salez un peu, poivrez, puis mélangez. Ajoutez les lentilles et mélangez. Servez parsemé de basilic ciselé et de sésame éventuellement."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 119,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.18.00 PM.jpeg",
      "notes": "Préparation 10 min + cuisson 25 min. Sans gluten."
    }
  },
  {
    "id": "zs-p117-pates-aux-legumes-verts-et-aux-sardines",
    "name": "Pâtes aux légumes verts et aux sardines",
    "category": "PLAT UNIQUE",
    "types": [
      "Poisson",
      "Pâtes",
      "Plat unique",
      "Cuisine méditerranéenne"
    ],
    "time": 35,
    "servings": 2,
    "ingredients": [
      {
        "name": "Pâtes de sarrasin",
        "amount": 90,
        "unit": "g",
        "stores": [],
        "note": "pâtes de sarrasin ou de légumineuses crues"
      },
      {
        "name": "Courgette",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "grosse courgette"
      },
      {
        "name": "Brocoli",
        "amount": 10,
        "unit": "pièce",
        "stores": [],
        "note": "fleurette de brocoli"
      },
      {
        "name": "Sardine au citron sans huile",
        "amount": 5,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Noix",
        "amount": 10,
        "unit": "pièce",
        "stores": [],
        "note": "cerneau de noix"
      },
      {
        "name": "Huile de lin",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Gousse d'ail",
        "amount": 1.5,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Basilic",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Purée de cajou",
        "amount": 60,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 60,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Jus de citron",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Coriandre",
        "amount": 30,
        "unit": "g",
        "stores": [],
        "note": "coriandre (ou persil)"
      }
    ],
    "instructions": [
      "Faites cuire les pâtes al dente à l'eau bouillante salée et le brocoli à la vapeur.",
      "Pendant ce temps, préparez la sauce aux herbes en mixant tous les ingrédients.",
      "Égouttez les pâtes et le brocoli.",
      "Coupez la courgette en spaghettis à l'aide d'un spiraliseur ou en tagliatelle avec un économe. Faites-la cuire à la poêle dans un filet d'huile d'olive avec l'ail émincé. En fin de cuisson, ajoutez les pâtes et le brocoli cuits et réchauffez 1 min. Salez et poivrez.",
      "Au moment de servir, répartissez les pâtes aux légumes dans les assiettes et versez la sauce froide. Ajoutez les sardines, le basilic ciselé et les noix, puis arrosez d'un filet d'huile de lin."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 117,
      "confidence": 0.9,
      "image": "WhatsApp Image 2026-12-10 at 6.18.00 PM (1).jpeg",
      "notes": "Préparation 15 min + cuisson 20 min. Sans lactose, sans gluten (pâtes de sarrasin). Sardines \"4 à 6\": 5 retenu; noix \"10 à 12\": 10 retenu. Sauce: 60 g purée de cajou, 60 g eau, 20 g jus de citron, 30 g coriandre (ou persil), 1/2 gousse d'ail."
    }
  },
  {
    "id": "zs-p113-poisson-blanc-a-la-mexicaine-et-quinoa",
    "name": "Poisson blanc à la mexicaine et quinoa",
    "category": "PLAT UNIQUE",
    "types": [
      "Poisson",
      "Riz",
      "Plat unique",
      "Cuisine mexicaine"
    ],
    "time": 35,
    "servings": 4,
    "ingredients": [
      {
        "name": "Poisson blanc",
        "amount": 3,
        "unit": "pièce",
        "stores": [],
        "note": "pavé de poisson blanc (cabillaud ou un autre)"
      },
      {
        "name": "Quinoa",
        "amount": 110,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Haricots rouges",
        "amount": 250,
        "unit": "g",
        "stores": [],
        "note": "haricots rouges en bocal"
      },
      {
        "name": "Sauce tomate",
        "amount": 250,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Poivron",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Courgette",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Oignon",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 3,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Cumin",
        "amount": 2,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Mélange d'épices mexicaines",
        "amount": 2,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Crème végétale",
        "amount": 100,
        "unit": "ml",
        "stores": [],
        "note": "crème végétale (cajou ou une autre)"
      },
      {
        "name": "Coriandre",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Faites cuire le quinoa environ 12 min à l'eau salée.",
      "Dans une poêle, faites rissoler le poivron en petits dés et l'oignon émincé avec l'huile pendant 5 min.",
      "Coupez la courgette en fines rondelles à la mandoline et ajoutez-la dans la poêle.",
      "Lorsque les légumes sont tendres, ajoutez les haricots rouges rincés, la sauce tomate, les épices et le poisson en morceaux. Salez et poivrez et laissez mijoter quelques minutes. Incorporez la crème au dernier moment.",
      "Servez le poisson avec le quinoa et la coriandre ciselée."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 113,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.18.00 PM (2).jpeg",
      "notes": "Préparation 15 min + cuisson 20 min. Sans gluten, sans lactose. Crème 10 cl = 100 ml."
    }
  },
  {
    "id": "zs-p109-mijote-de-poisson-blanc-aux-tomates-et-olives",
    "name": "Mijoté de poisson blanc aux tomates et olives",
    "category": "PLAT UNIQUE",
    "types": [
      "Poisson",
      "Plat unique",
      "Cuisine méditerranéenne"
    ],
    "time": 25,
    "servings": 4,
    "ingredients": [
      {
        "name": "Poisson blanc",
        "amount": 3,
        "unit": "pièce",
        "stores": [],
        "note": "pavé de poisson blanc"
      },
      {
        "name": "Tomates cerises en conserve",
        "amount": 450,
        "unit": "g",
        "stores": [],
        "note": "tomates cerises en conserve avec le jus"
      },
      {
        "name": "Olives",
        "amount": 100,
        "unit": "g",
        "stores": [],
        "note": "olives vertes dénoyautées"
      },
      {
        "name": "Oignon",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Gousse d'ail",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Feuille de laurier",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 400,
        "unit": "ml",
        "stores": []
      },
      {
        "name": "Pesto",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Pignons de pin",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Basilic",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Semoule complète",
        "amount": 150,
        "unit": "g",
        "stores": [],
        "note": "semoule complète de blé ou de sarrasin"
      },
      {
        "name": "Beurre",
        "amount": 10,
        "unit": "g",
        "stores": []
      }
    ],
    "instructions": [
      "Dans une poêle, faites rissoler l'oignon et l'ail émincés avec l'huile pendant 5 min. Ajoutez les tomates, le laurier et l'eau, puis faites chauffer 3 min à feu doux. Ajoutez le pesto, salez et poivrez.",
      "Ajoutez le poisson en gros morceaux et les olives et laissez mijoter 5 min. Le poisson doit être juste cuit.",
      "Pendant la cuisson du poisson, préparez la semoule. Portez l'eau à ébullition, puis versez sur la semoule, couvrez pendant 7 min. Ajoutez le beurre et égrainez la semoule avec une fourchette. Salez.",
      "Servez le poisson parsemé de pignons et de basilic ciselé et accompagné de semoule."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 109,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.18.00 PM (3).jpeg",
      "notes": "Déjà présente dans le fichier Word (même page); ici le temps de repos de la semoule est lisible: 7 min. Préparation 10 min + cuisson 15 min. Sans gluten (semoule de sarrasin), sans lactose. Pavés \"3 ou 4\": 3 retenu. Eau 15 cl = 150 ml; semoule: 25 cl = 250 ml d'eau."
    }
  },
  {
    "id": "zs-p107-chili-con-carne",
    "name": "Chili con carne",
    "category": "PLAT UNIQUE",
    "types": [
      "Viande",
      "Plat unique",
      "Cuisine mexicaine"
    ],
    "time": 30,
    "servings": 4,
    "ingredients": [
      {
        "name": "Viande hachée",
        "amount": 350,
        "unit": "g",
        "stores": [],
        "note": "viande hachée à 5 % de MG"
      },
      {
        "name": "Haricots rouges",
        "amount": 450,
        "unit": "g",
        "stores": [],
        "note": "haricots rouges en bocal"
      },
      {
        "name": "Tomates pelées concassées",
        "amount": 400,
        "unit": "g",
        "stores": [],
        "note": "tomates pelées concassées avec le jus"
      },
      {
        "name": "Poivron",
        "amount": 200,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Oignon",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Gousse d'ail",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Cumin",
        "amount": 3,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Piment",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Cheddar râpé",
        "amount": 2,
        "unit": "poignée",
        "stores": []
      },
      {
        "name": "Coriandre",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 100,
        "unit": "ml",
        "stores": []
      }
    ],
    "instructions": [
      "Dans une poêle, faites suer les poivrons en lanières, l'oignon et l'ail émincés avec l'huile environ 10 min à feu moyen et à couvert, jusqu'à ce que les légumes soient tendres.",
      "Ajoutez la viande hachée, les haricots rouges rincés, les tomates, le cumin, éventuellement du piment, puis un petit verre d'eau (10 cl). Salez et poivrez. Laissez mijoter environ 5 min, jusqu'à ce que la viande soit cuite.",
      "En fin de cuisson, parsemez éventuellement de cheddar et laissez fondre 1 min. Servez parsemé de coriandre ciselée."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 107,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.18.00 PM (4).jpeg",
      "notes": "Préparation 15 min + cuisson 15 min. Sans gluten, sans lactose. Cumin \"3 à 4 c. à café\": 3 retenu. Cheddar facultatif (sans lactose: l'omettre). Piment facultatif. Petit verre d'eau = 10 cl = 100 ml (non listé dans les ingrédients)."
    }
  },
  {
    "id": "zs-p105-lentilles-au-caviar-d-aubergines-et-au-chevre",
    "name": "Lentilles au caviar d'aubergines et au chèvre",
    "category": "PLAT UNIQUE",
    "types": [
      "Viande",
      "Plat unique",
      "Cuisine méditerranéenne"
    ],
    "time": 48,
    "servings": 4,
    "ingredients": [
      {
        "name": "Lentilles vertes",
        "amount": 250,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Crottin de chèvre",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Jambon sec",
        "amount": 8,
        "unit": "pièce",
        "stores": [],
        "note": "tranche de jambon sec"
      },
      {
        "name": "Huile de colza",
        "amount": 4,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Vinaigre balsamique",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Cumin",
        "amount": 4,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Coriandre",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Aubergine",
        "amount": 500,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Citron",
        "amount": 0.5,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Gousse d'ail",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 4,
        "unit": "c. à soupe",
        "stores": []
      }
    ],
    "instructions": [
      "Préparez le caviar d'aubergines. Pelez les aubergines et coupez-les en dés. Déposez-les dans un plat en verre et ajoutez un verre d'eau. Faites chauffer 8 min au micro-ondes à 850 W. Mélangez à mi-parcours. Les aubergines doivent être fondantes. Égouttez les aubergines. Épluchez l'ail. Mixez tous les ingrédients. Salez et poivrez.",
      "Faites cuire les lentilles à l'eau le temps indiqué sur le paquet (environ 20 à 25 min). Égouttez-les et ajoutez l'huile de colza, le vinaigre et le cumin. Salez et poivrez.",
      "Dans les assiettes, déposez les lentilles chaudes, ajoutez le caviar d'aubergines froid ou tiède, un demi-crottin de chèvre par personne (réchauffé quelques secondes au micro-ondes) et le jambon. Parsemez éventuellement de coriandre ciselée."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 105,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.18.01 PM.jpeg",
      "notes": "Préparation 15 min + cuisson 33 min. Sans gluten. Conseil: sans micro-ondes, cuire les aubergines en tranches au four avec un filet d'huile 25 min à 180 °C. Contient du jambon sec."
    }
  },
  {
    "id": "zs-p101-butternut-et-aubergine-rotis-au-quinoa-et-ufs-mollets",
    "name": "Butternut et aubergine rôtis au quinoa et œufs mollets",
    "category": "PLAT UNIQUE",
    "types": [
      "Végétarien",
      "Plat unique",
      "Cuisine méditerranéenne"
    ],
    "time": 50,
    "servings": 4,
    "ingredients": [
      {
        "name": "Courge butternut",
        "amount": 0.5,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Aubergine",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Quinoa",
        "amount": 110,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Œuf",
        "amount": 4,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Cumin",
        "amount": 2,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Cannelle",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 3,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Miel d'acacia",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Graines de courge et de tournesol",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Purée de sésame blanc",
        "amount": 4,
        "unit": "c. à soupe",
        "stores": [],
        "note": "crème de sésame blanc (tahin)"
      },
      {
        "name": "Jus de citron",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 4,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Crème végétale",
        "amount": 4,
        "unit": "c. à soupe",
        "stores": [],
        "note": "crème végétale (cajou ou une autre)"
      }
    ],
    "instructions": [
      "Préparez la courge et l'aubergine rôties. Pelez et coupez la courge ainsi que l'aubergine en petits morceaux. Déposez-les sur une plaque munie d'un tapis antiadhésif. Saupoudrez de cumin et de cannelle, salez et poivrez.",
      "Badigeonnez l'aubergine d'huile et versez juste un filet sur les morceaux de courge, puis arrosez-les de miel. Enfournez pour environ 25 min à 200 °C. La courge doit être fondante.",
      "Pendant ce temps, faites cuire le quinoa environ 12 min à l'eau salée.",
      "Préparez la sauce sésame. Délayez le tahin dans l'eau et le jus de citron. Ajoutez la crème. Salez et poivrez.",
      "Préparez les œufs mollets. Faites bouillir de l'eau, puis plongez-y les œufs pendant 5 min. Mettez-les 1 min dans de l'eau froide, puis écalez-les.",
      "Dans les assiettes, déposez le quinoa cuit, les légumes rôtis, des graines de courge et de tournesol, arrosez de sauce sésame et déposez les œufs mollets."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 101,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.18.01 PM (1).jpeg",
      "notes": "Préparation 20 min + cuisson 30 min. Sans gluten, sans lactose. Variante: remplacer la courge butternut par du potimarron."
    }
  },
  {
    "id": "zs-p99-patate-douce-rotie-et-creme-de-poisson-legere",
    "name": "Patate douce rôtie et crème de poisson légère",
    "category": "PLAT UNIQUE",
    "types": [
      "Poisson",
      "Plat unique",
      "Cuisine méditerranéenne"
    ],
    "time": 50,
    "servings": 2,
    "ingredients": [
      {
        "name": "Patate douce",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "patate douce (environ 500 g)"
      },
      {
        "name": "Poisson blanc",
        "amount": 2,
        "unit": "pièce",
        "stores": [],
        "note": "poisson blanc (cabillaud ou un autre)"
      },
      {
        "name": "Concombre",
        "amount": 0.25,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Échalote",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Brousse de brebis",
        "amount": 125,
        "unit": "g",
        "stores": [],
        "note": "brousse de brebis (brocciu)"
      },
      {
        "name": "Skyr",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Jus de citron",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Curcuma",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Gingembre",
        "amount": 0.5,
        "unit": "c. à café",
        "stores": [],
        "note": "gingembre en poudre"
      },
      {
        "name": "Ciboulette",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      }
    ],
    "instructions": [
      "Coupez la patate douce en deux dans la longueur et quadrillez la chair avec un couteau. Badigeonnez d'huile, salez et enfournez pour 35 min à 200 °C.",
      "Pendant ce temps, plongez le poisson 2-3 min dans de l'eau bouillante salée. Égouttez et réservez.",
      "Dans un récipient, mélangez la brousse, le skyr, le jus de citron, 1 c. à soupe d'huile, le curcuma, le gingembre et la ciboulette ciselée.",
      "Coupez le concombre et l'échalote en petits dés, puis ajoutez-les au mélange. Incorporez le poisson refroidi et coupé en petits morceaux. Salez et poivrez. Dans l'assiette, mettez cette crème de poisson dans des cercles en inox, tassez et démoulez.",
      "Servez la crème de poisson froide avec la patate douce chaude."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 99,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.18.01 PM (2).jpeg",
      "notes": "Préparation 15 min + cuisson 35 min. Sans gluten. Poisson blanc: cabillaud ou un autre. Le contraste chaud-froid passe bien auprès des enfants."
    }
  },
  {
    "id": "zs-p93-courgettes-farcies-vegetariennes",
    "name": "Courgettes farcies végétariennes",
    "category": "PLAT UNIQUE",
    "types": [
      "Végétarien",
      "Plat unique",
      "Cuisine méditerranéenne"
    ],
    "time": 45,
    "servings": 2,
    "ingredients": [
      {
        "name": "Courgette",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Tomate",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Gousse d'ail",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Œuf",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Parmesan",
        "amount": 6,
        "unit": "c. à soupe",
        "stores": [],
        "note": "parmesan râpé"
      },
      {
        "name": "Amandes en poudre",
        "amount": 4,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Noisettes",
        "amount": 12,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Basilic",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Coupez les courgettes en deux dans la longueur et videz le centre avec une petite cuillère en laissant environ 5 mm de chair. Versez un filet d'huile, salez et enfournez pour 10 min à 200 °C.",
      "Mettez la chair prélevée des courgettes dans une passoire avec un peu de sel et laissez dégorger. Coupez les tomates en dés et salez-les pour les faire dégorger.",
      "Égouttez la chair des courgettes et mettez-la dans un récipient. Écrasez avec une fourchette et ajoutez l'ail émincé, l'œuf, le parmesan, les amandes en poudre et l'huile. Poivrez, mélangez, puis ajoutez les tomates égouttées.",
      "Garnissez les demi-courgettes avec cette farce, parsemez de noisettes concassées et enfournez pour 20 min à 200 °C."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 93,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.18.02 PM.jpeg",
      "notes": "Préparation 15 min + cuisson 30 min. Sans gluten. Ail \"1 ou 2 gousses\": 1 retenu. Conseil: parsemer de basilic ciselé et accompagner d'une salade de roquette et de crudités."
    }
  },
  {
    "id": "zs-p91-burgers-de-butternut",
    "name": "Burgers de butternut",
    "category": "PLAT UNIQUE",
    "types": [
      "Viande",
      "Plat unique",
      "Cuisine américaine"
    ],
    "time": 50,
    "servings": 4,
    "ingredients": [
      {
        "name": "Courge butternut",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Oignon",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "gros oignon"
      },
      {
        "name": "Steak haché",
        "amount": 4,
        "unit": "pièce",
        "stores": [],
        "note": "steak haché à 5 % de MG (ou galette végétale)"
      },
      {
        "name": "Fromage à raclette",
        "amount": 4,
        "unit": "pièce",
        "stores": [],
        "note": "tranche de fromage à raclette"
      },
      {
        "name": "Épinards",
        "amount": 1,
        "unit": "poignée",
        "stores": [],
        "note": "jeunes pousses d'épinards (ou 4 feuilles de salade)"
      },
      {
        "name": "Guacamole",
        "amount": 4,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Ne gardez que le haut de la courge. Enlevez la peau et coupez 8 tranches de 8 mm d'épaisseur environ. Badigeonnez d'huile, salez et enfournez pour 30 min à 190 °C, jusqu'à ce que les tranches soient fondantes.",
      "Faites dorer l'oignon émincé à la poêle avec un peu d'huile. Faites cuire également les steaks et déposez 1 tranche de fromage sur chacun d'eux à la dernière minute pour les faire fondre.",
      "Assemblez les burgers. Sur 1 tranche de courge, déposez quelques pousses d'épinards, 1 steak avec son fromage fondu et 1 c. à soupe de guacamole. Refermez avec 1 autre tranche de courge et un peu d'oignon sur le dessus."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 91,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.18.02 PM (1).jpeg",
      "notes": "Préparation 15 min + cuisson 35 min. Sans gluten. Steps: la tranche de courge remplace le pain. Variante: galettes végétales à la place des steaks hachés. Le guacamole renvoie à la page 62."
    }
  },
  {
    "id": "zs-p87-aubergine-farcie-au-quinoa-saveur-provencale",
    "name": "Aubergine farcie au quinoa, saveur provençale",
    "category": "PLAT UNIQUE",
    "types": [
      "Végétarien",
      "Plat unique",
      "Cuisine française"
    ],
    "time": 67,
    "servings": 2,
    "ingredients": [
      {
        "name": "Aubergine",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "grosse aubergine"
      },
      {
        "name": "Quinoa",
        "amount": 30,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 3,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Sauce tomate",
        "amount": 110,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Graines d'anis vert",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Gruyère râpé",
        "amount": 1,
        "unit": "poignée",
        "stores": [],
        "note": "gruyère ou cheddar râpé"
      },
      {
        "name": "Herbes de Provence",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Coriandre",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Coupez l'aubergine en deux dans la longueur et quadrillez la chair en profondeur avec un couteau. Badigeonnez d'huile, salez et enfournez pour 30 min à 195 °C.",
      "Pendant ce temps, faites cuire le quinoa environ 12 min à l'eau salée. Faites cuire les œufs durs, mollets ou au plat.",
      "Préparez la farce. Mélangez le quinoa cuit, la sauce tomate, l'anis vert et des herbes de Provence. Grattez doucement la chair cuite des aubergines en laissant environ 5 mm d'épaisseur. Mélangez-la à la farce.",
      "Garnissez les demi-aubergines de cette farce, parsemez de gruyère si vous le souhaitez et remettez au four pour 10 min.",
      "Servez avec 1 œuf par personne, poivrez et parsemez de coriandre ciselée."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 87,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.18.02 PM (2).jpeg",
      "notes": "Préparation 15 min + cuisson 52 min. Sans gluten, sans lactose (sans le fromage). Variante: remplacer l'œuf par du fromage de chèvre. Astuce: pour les enfants, gratter l'aubergine entièrement et mélanger toute la chair avec la farce. Peau cuite 4 à 5 min à l'huile en chips."
    }
  },
  {
    "id": "zs-p85-soupe-de-pois-chiches-et-de-chou-fleur",
    "name": "Soupe de pois chiches et de chou-fleur",
    "category": "SOUPE",
    "types": [
      "Soupe",
      "Végétarien",
      "Cuisine française"
    ],
    "time": 40,
    "servings": 4,
    "ingredients": [
      {
        "name": "Pois chiches",
        "amount": 150,
        "unit": "g",
        "stores": [],
        "note": "pois chiches en bocal"
      },
      {
        "name": "Chou-fleur",
        "amount": 600,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Courgette",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Céleri",
        "amount": 2,
        "unit": "pièce",
        "stores": [],
        "note": "branche de céleri"
      },
      {
        "name": "Huile d'olive",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Roquefort en miettes",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "roquefort en miettes (topping)"
      },
      {
        "name": "Coriandre",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "coriandre ciselée (topping)"
      },
      {
        "name": "Crème végétale",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "crème végétale (topping)"
      }
    ],
    "instructions": [
      "Faites cuire les fleurettes de chou-fleur, la courgette en rondelles et le céleri en petits morceaux 30 min dans une casserole avec de l'eau à hauteur.",
      "En fin de cuisson, ajoutez les pois chiches rincés et l'huile, puis mixez à pleine puissance. Salez et poivrez. Rajoutez de l'eau si besoin. Servez en ajoutant éventuellement le topping de votre choix."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 85,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.18.02 PM (3).jpeg",
      "notes": "Préparation 10 min + cuisson 30 min. Sans gluten, sans lactose. Variante: remplacer le chou-fleur par des champignons. Topping facultatif au choix."
    }
  },
  {
    "id": "zs-p83-soupe-de-legumes-au-thon",
    "name": "Soupe de légumes au thon",
    "category": "SOUPE",
    "types": [
      "Soupe",
      "Poisson",
      "Plat unique",
      "Cuisine française"
    ],
    "time": 35,
    "servings": 4,
    "ingredients": [
      {
        "name": "Poireau",
        "amount": 2,
        "unit": "pièce",
        "stores": [],
        "note": "blanc de poireau"
      },
      {
        "name": "Petits pois",
        "amount": 170,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Champignon de Paris",
        "amount": 5,
        "unit": "pièce",
        "stores": [],
        "note": "gros champignon de Paris"
      },
      {
        "name": "Thon au naturel",
        "amount": 150,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Oignon",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Gousse d'ail",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Concentré de tomate",
        "amount": 5,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Sauce soja",
        "amount": 3,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Gingembre",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 900,
        "unit": "ml",
        "stores": []
      },
      {
        "name": "Persil",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Faites cuire les poireaux en rondelles et les petits pois à la vapeur jusqu'à ce qu'ils soient tendres.",
      "Dans une casserole, faites suer les champignons et l'oignon émincés, et l'ail en morceaux avec l'huile.",
      "Ajoutez le concentré de tomate, la sauce soja et le gingembre. Versez l'eau et mélangez. Salez et poivrez. Faites chauffer, puis ajoutez les poireaux, les petits pois et le thon émietté. Servez parsemé de persil ciselé."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 83,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.18.02 PM (4).jpeg",
      "notes": "Préparation 15 min + cuisson 20 min. Sans gluten, sans lactose. Eau 90 cl = 900 ml. Variante végétarienne: remplacer le thon par des œufs ou du tofu fumé."
    }
  },
  {
    "id": "zs-p79-salade-mexicaine",
    "name": "Salade mexicaine",
    "category": "SALADE",
    "types": [
      "Salade",
      "Végétarien",
      "Cuisine mexicaine"
    ],
    "time": 10,
    "servings": 2,
    "ingredients": [
      {
        "name": "Salade verte",
        "amount": 2,
        "unit": "poignée",
        "stores": []
      },
      {
        "name": "Haricots rouges",
        "amount": 125,
        "unit": "g",
        "stores": [],
        "note": "haricots rouges en bocal"
      },
      {
        "name": "Poivron jaune",
        "amount": 0.5,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Tomate cerise",
        "amount": 10,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Avocat",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Cornichon",
        "amount": 4,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Noix de cajou",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Cumin",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Huile de lin",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Moutarde à l'ancienne",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Curcuma",
        "amount": 2,
        "unit": "pincée",
        "stores": []
      },
      {
        "name": "Vinaigre",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      }
    ],
    "instructions": [
      "Préparez la vinaigrette en mélangeant tous les ingrédients. Salez et poivrez.",
      "Dans les assiettes, déposez la salade verte. Ajoutez les haricots rouges rincés, le poivron finement coupé à la mandoline, les tomates cerises coupées en deux et un demi-avocat par personne.",
      "Finissez par les cornichons en rondelles, les noix de cajou, saupoudrez de cumin et versez la vinaigrette."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 79,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.18.03 PM.jpeg",
      "notes": "Préparation 10 min. Sans gluten, sans lactose."
    }
  },
  {
    "id": "zs-p71-salade-de-crevettes-avocat-mangue-et-pois-chiches-aux-epices",
    "name": "Salade de crevettes, avocat, mangue et pois chiches aux épices",
    "category": "SALADE",
    "types": [
      "Salade",
      "Poisson",
      "Rapide"
    ],
    "time": 22,
    "servings": 2,
    "ingredients": [
      {
        "name": "Crevette cuite décortiquée",
        "amount": 14,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Avocat",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Mangue",
        "amount": 0.5,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Pois chiches",
        "amount": 250,
        "unit": "g",
        "stores": [],
        "note": "pois chiches en bocal"
      },
      {
        "name": "Roquette",
        "amount": 2,
        "unit": "poignée",
        "stores": [],
        "note": "roquette (ou autre salade)"
      },
      {
        "name": "Cumin",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Paprika fumé",
        "amount": 2,
        "unit": "pincée",
        "stores": []
      },
      {
        "name": "Gousse d'ail",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Jus de citron",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Graines de sésame",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Coriandre",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "menthe ou coriandre"
      },
      {
        "name": "Huile d'olive",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Rincez les pois chiches, puis faites-les revenir quelques minutes à la poêle dans un filet d'huile avec les épices, du sel et du poivre. Faites aussi revenir les crevettes à la poêle dans de l'huile avec l'ail pressé.",
      "Dans les assiettes, déposez la roquette, l'avocat coupé en lamelles, la mangue en morceaux, un filet d'huile et de jus de citron. Ajoutez les crevettes et les pois chiches encore chauds. Parsemez de sésame et poivrez. Ajoutez les herbes ciselées."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 71,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.18.03 PM (1).jpeg",
      "notes": "Préparation 15 min + cuisson 7 min. Sans gluten, sans lactose. Variante: remplacer la demi-mangue par une pêche. Les pois chiches ont un IG de 35."
    }
  },
  {
    "id": "zs-p67-champignons-farcis-aux-deux-fromages",
    "name": "Champignons farcis aux deux fromages",
    "category": "ENTREE",
    "types": [
      "Végétarien",
      "Cuisine française"
    ],
    "time": 28,
    "servings": 2,
    "ingredients": [
      {
        "name": "Champignon de Paris",
        "amount": 6,
        "unit": "pièce",
        "stores": [],
        "note": "très gros champignon de Paris"
      },
      {
        "name": "Fourme d'Ambert",
        "amount": 35,
        "unit": "g",
        "stores": [],
        "note": "fourme d'Ambert (ou Saint Agur)"
      },
      {
        "name": "Fromage frais",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Échalote",
        "amount": 0.5,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Épinards",
        "amount": 80,
        "unit": "g",
        "stores": []
      }
    ],
    "instructions": [
      "Enlevez le pied des champignons en entier pour avoir un creux dans le chapeau.",
      "Faites fondre la fourme dans une casserole à feu doux. Hors du feu, ajoutez le fromage frais et l'échalote émincée, puis les épinards hachés. Salez et poivrez.",
      "Remplissez les champignons de cette farce et enfournez pour 15 min à 200 °C."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 67,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.18.03 PM (2).jpeg",
      "notes": "Deux recettes sur la même page (l'autre: Asperges à l'italienne). Préparation 10 min + cuisson 18 min. Sans gluten."
    }
  },
  {
    "id": "zs-p67-asperges-a-l-italienne",
    "name": "Asperges à l'italienne",
    "category": "ENTREE",
    "types": [
      "Viande",
      "Cuisine italienne"
    ],
    "time": 27,
    "servings": 2,
    "ingredients": [
      {
        "name": "Asperge verte",
        "amount": 10,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Jambon cru",
        "amount": 10,
        "unit": "pièce",
        "stores": [],
        "note": "petite tranche de jambon cru"
      },
      {
        "name": "Parmesan",
        "amount": 3,
        "unit": "c. à soupe",
        "stores": [],
        "note": "parmesan râpé"
      },
      {
        "name": "Baie de poivre",
        "amount": 5,
        "unit": "pièce",
        "stores": []
      }
    ],
    "instructions": [
      "Épluchez les asperges et faites-les cuire 10 à 15 min à la vapeur ou à l'eau; elles doivent être tendres.",
      "Enroulez 1 tranche de jambon autour de chaque asperge et déposez-les dans un plat allant au four. Saupoudrez de parmesan et enfournez pour 7 min à 180 °C. Poivrez."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 67,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.18.03 PM (2).jpeg",
      "notes": "Préparation 5 min + cuisson 22 min. Sans gluten. Le parmesan ne contient quasiment pas de lactose. Contient du jambon cru."
    }
  },
  {
    "id": "zs-p63-sauce-vegetale-poivron-et-noix",
    "name": "Sauce végétale poivron et noix",
    "category": "SAUCE",
    "types": [
      "Végétarien",
      "Végétal",
      "Cuisine méditerranéenne"
    ],
    "time": 5,
    "servings": 4,
    "ingredients": [
      {
        "name": "Poivrons rouges grillés",
        "amount": 300,
        "unit": "g",
        "stores": [],
        "note": "poivrons rouges grillés sans huile en bocal"
      },
      {
        "name": "Noix",
        "amount": 45,
        "unit": "g",
        "stores": [],
        "note": "noix (ou noix de cajou)"
      },
      {
        "name": "Gousse d'ail",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "petite gousse d'ail"
      },
      {
        "name": "Persil",
        "amount": 1,
        "unit": "poignée",
        "stores": [],
        "note": "persil (ou basilic)"
      },
      {
        "name": "Huile d'olive",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      }
    ],
    "instructions": [
      "Mettez tous les ingrédients dans un blender et mixez. Salez et poivrez."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 63,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.18.03 PM (3).jpeg",
      "notes": "Trois recettes sur la même page (Sauce poivron et noix, Sauce curcuma cajou, Crème d'asperges). Sans gluten, sans lactose. Suggestion: en sauce chaude pour des pâtes, du poulet, du poisson ou froide pour accompagner des œufs durs ou des crudités."
    }
  },
  {
    "id": "zs-p63-sauce-vegetale-curcuma-cajou",
    "name": "Sauce végétale curcuma cajou",
    "category": "SAUCE",
    "types": [
      "Végétarien",
      "Végétal",
      "Cuisine indienne"
    ],
    "time": 5,
    "servings": 2,
    "ingredients": [
      {
        "name": "Purée de cajou",
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Jus de citron",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Curcuma",
        "amount": 2,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Levure maltée",
        "amount": 2,
        "unit": "c. à café",
        "stores": []
      }
    ],
    "instructions": [
      "Mélangez la purée de cajou avec l'eau et le jus de citron. Fouettez jusqu'à obtenir une préparation lisse. Ajoutez le curcuma et éventuellement la levure maltée. Salez et poivrez."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 63,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.18.03 PM (3).jpeg",
      "notes": "Sans gluten, sans lactose. Levure maltée facultative. Suggestion: pour assaisonner des salades, des féculents ou des légumes. Le curcuma est plus efficace associé au poivre."
    }
  },
  {
    "id": "zs-p63-creme-d-asperges",
    "name": "Crème d'asperges",
    "category": "SAUCE",
    "types": [
      "Végétarien",
      "Cuisine française"
    ],
    "time": 15,
    "servings": 4,
    "ingredients": [
      {
        "name": "Asperge verte",
        "amount": 24,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Boisson végétale",
        "amount": 100,
        "unit": "g",
        "stores": [],
        "note": "boisson végétale (cajou, avoine ou soja)"
      },
      {
        "name": "Chèvre frais",
        "amount": 80,
        "unit": "g",
        "stores": [],
        "note": "chèvre frais type Chavroux"
      },
      {
        "name": "Parmesan",
        "amount": 40,
        "unit": "g",
        "stores": [],
        "note": "parmesan râpé"
      }
    ],
    "instructions": [
      "Épluchez les asperges et faites-les cuire à l'eau environ 10 min, jusqu'à ce qu'elles soient tendres. Ensuite, mixez tous les ingrédients dans un blender. Salez et poivrez."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 63,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.18.03 PM (3).jpeg",
      "notes": "Préparation 5 min + cuisson 10 min. Sans gluten. Suggestion: à verser sur des légumes, des légumineuses, des pâtes, du riz, du poisson ou du poulet."
    }
  },
  {
    "id": "zs-p61-chips-de-chou-kale",
    "name": "Chips de chou kale",
    "category": "APERO",
    "types": [
      "Végétarien",
      "Végétal",
      "Rapide"
    ],
    "time": 15,
    "servings": 4,
    "ingredients": [
      {
        "name": "Chou kale",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "bouquet de chou kale"
      },
      {
        "name": "Huile d'olive",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "huile d'olive (ou de sésame)"
      }
    ],
    "instructions": [
      "Nettoyez le chou kale et versez un peu d'huile dessus. Avec les mains, massez les feuilles pour bien les imprégner d'huile. Salez et poivrez.",
      "Déposez-les sur un tapis antiadhésif et enfournez pour environ 10 min à 180 °C. Les feuilles doivent être croustillantes."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 61,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.18.04 PM.jpeg",
      "notes": "Deux recettes sur la même page (l'autre: Bouchées crevette, mangue et radis noir). Préparation 5 min + cuisson 10 min. Sans gluten, sans lactose. Conseil: aromatiser les chips avec un peu de curry ou de cumin en poudre."
    }
  },
  {
    "id": "zs-p61-bouchees-crevette-mangue-et-radis-noir",
    "name": "Bouchées crevette, mangue et radis noir",
    "category": "APERO",
    "types": [
      "Poisson",
      "Rapide",
      "Cuisine française"
    ],
    "time": 13,
    "servings": 10,
    "ingredients": [
      {
        "name": "Crevette cuite décortiquée",
        "amount": 10,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Mangue",
        "amount": 0.25,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Radis noir",
        "amount": 0.25,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Gousse d'ail",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Feuille de menthe",
        "amount": 10,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Faites revenir l'ail émincé avec les crevettes 2 à 3 min dans un filet d'huile.",
      "Coupez le radis noir à la mandoline et tranchez finement la mangue.",
      "Prenez une lamelle de radis, posez dessus une lamelle de mangue et 1 feuille de menthe. Ajoutez 1 crevette et pliez le tout en deux. Maintenez avec un cure-dents ou une mini-pince à linge."
    ],
    "source": {
      "book": "Zéro sucre & ig bas le déclic santé",
      "page": 61,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-10 at 6.18.04 PM.jpeg",
      "notes": "Préparation 10 min + cuisson 3 min. PORTIONS = 10 bouchées. Sans gluten, sans lactose."
    }
  }
]
