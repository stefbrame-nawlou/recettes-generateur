// Généré depuis import/*-batch-*.txt (lecture des photos des livres de recettes).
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
    "id": "d1-p138-creme-au-chocolat-healthy",
    "name": "Crème au chocolat healthy",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Rapide",
      "Cuisine française"
    ],
    "time": 255,
    "servings": 4,
    "ingredients": [
      {
        "name": "Chocolat noir",
        "amount": 125,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 65 % de cacao)"
      },
      {
        "name": "Jaune d'œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Crème de coco",
        "amount": 100,
        "unit": "ml",
        "stores": []
      },
      {
        "name": "Cacao en poudre",
        "amount": 1,
        "unit": "c. à café",
        "stores": [],
        "note": "Cacao en poudre (100 %)"
      },
      {
        "name": "Lait d'amande",
        "amount": 200,
        "unit": "ml",
        "stores": []
      },
      {
        "name": "Pistaches",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Pistaches (facultatif)"
      }
    ],
    "instructions": [
      "Battez les jaunes d'œufs avec la crème de coco, puis ajoutez le cacao.",
      "Dans une casserole, faites chauffer le lait d'amande avec le chocolat jusqu'à ce qu'il soit fondu.",
      "Ajoutez le mélange à la crème de coco dans la casserole et faites chauffer en fouettant sans cesse 2 à 3 min pour faire cuire l'œuf et épaissir un peu la crème comme pour une crème anglaise.",
      "Versez la crème dans des petits pots en verre et laissez refroidir au moins 4 h au réfrigérateur.",
      "Avant dégustation, ajoutez éventuellement des pistaches concassées dessus."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 138,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.56.58 AM.jpeg",
      "notes": "Section « Desserts et goûters ». Préparation 10 min + cuisson 5 min + repos 4 h au frais. #Rapide #SansGluten."
    }
  },
  {
    "id": "d1-p136-flan-creme-choco-et-poire",
    "name": "Flan-crème choco et poire",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Rapide",
      "Cuisine française"
    ],
    "time": 170,
    "servings": 6,
    "ingredients": [
      {
        "name": "Chocolat noir",
        "amount": 200,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (140 g de chocolat noir pâtissier + 60 g à 70 % de cacao)"
      },
      {
        "name": "Poire",
        "amount": 2.5,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Mascarpone",
        "amount": 250,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine d'orge mondé",
        "amount": 20,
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
        "name": "Lait de coco fluide",
        "amount": 3,
        "unit": "c. à soupe",
        "stores": [],
        "note": "Lait de coco fluide (ou autre)"
      }
    ],
    "instructions": [
      "Mélangez doucement la farine avec 1 œuf pour éviter les grumeaux. Utilisez un fouet pour que la préparation soit bien lisse. Ajoutez ensuite les autres œufs. Fouettez le tout.",
      "Dans un autre récipient, faites fondre doucement le chocolat avec le lait de coco au micro-ondes. Ajoutez le mascarpone et fouettez.",
      "Mélangez bien les deux préparations ; la texture doit être lisse. Ajoutez les poires en morceaux.",
      "Versez la préparation dans un moule à cake en silicone (24 cm de long) et enfournez pour 40 min à 150 °C.",
      "À la sortie du four, le flan est encore un peu mou. Laissez refroidir, puis réservez 2 à 3 h au réfrigérateur. Démoulez-le et servez."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 136,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.56.58 AM (1).jpeg",
      "notes": "Section « Desserts et goûters ». Préparation 10 min + cuisson 40 min + repos 2 à 3 h (2 h retenues). 200 g de chocolat noir = 140 g de chocolat noir pâtissier + 60 g à 70 % de cacao. Bon à savoir: farine d'orge remplaçable par de la farine d'épeautre; sans gluten avec de la fécule de maïs."
    }
  },
  {
    "id": "d1-p134-pancakes-aeriens-aux-pepites-de-chocolat",
    "name": "Pancakes aériens aux pépites de chocolat",
    "category": "PETIT-DÉJEUNER",
    "types": [
      "Végétarien",
      "Petit-déjeuner",
      "Dessert",
      "Rapide",
      "Cuisine américaine"
    ],
    "time": 15,
    "servings": 10,
    "ingredients": [
      {
        "name": "Pépites de chocolat noir",
        "amount": 6,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Farine d'épeautre T150",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine d'orge mondé",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Levure chimique",
        "amount": 14,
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
        "name": "Boisson végétale",
        "amount": 180,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (cajou, avoine...)"
      },
      {
        "name": "Yaourt grec de brebis",
        "amount": 2,
        "unit": "pièce",
        "stores": [],
        "note": "Yaourt grec de brebis (ou version végétale)"
      },
      {
        "name": "Huile",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Huile (pour la cuisson)"
      }
    ],
    "instructions": [
      "Mélangez les farines et la levure. Séparez les jaunes des blancs d'œufs, puis ajoutez dans l'ordre les jaunes, la boisson végétale et les yaourts. Mélangez bien.",
      "Montez les blancs en neige, puis incorporez-les délicatement. Ajoutez les pépites de chocolat.",
      "Faites cuire les pancakes 2 à 3 min de chaque côté à la poêle ou à la crêpière. Mettez suffisamment de pâte pour qu'ils soient épais. À la cuisson, ils vont aussi gonfler grâce à la levure.",
      "Dégustez-les nature, car ils sont déjà sucrés avec les pépites de chocolat."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 134,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.56.58 AM (2).jpeg",
      "notes": "Préparation 10 min + cuisson 5 min par pancake. PORTIONS = 10 pancakes. #Rapide. Version fluffy grâce aux blancs en neige et à la levure."
    }
  },
  {
    "id": "d1-p132-financiers",
    "name": "Financiers",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Rapide",
      "Cuisine française"
    ],
    "time": 20,
    "servings": 8,
    "ingredients": [
      {
        "name": "Amandes en poudre",
        "amount": 35,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Noisettes en poudre",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine d'orge mondé",
        "amount": 30,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Xylitol",
        "amount": 45,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Compote de pomme",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": [],
        "note": "Compote de pomme (sans sucre ajouté)"
      },
      {
        "name": "Extrait d'amande amère",
        "amount": 0.5,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Beurre",
        "amount": 60,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Blanc d'œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      }
    ],
    "instructions": [
      "Mélangez les amandes et les noisettes en poudre avec la farine et le xylitol. Ajoutez la compote et l'amande amère, puis le beurre fondu. Mélangez bien.",
      "Battez les blancs en neige et incorporez-les délicatement à la préparation.",
      "Versez la pâte dans des moules à financiers en silicone et enfournez pour 10 min à 215 °C."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 132,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.56.58 AM (3).jpeg",
      "notes": "Deux recettes sur la même page (l'autre: Biscuits amandes et chocolat). Préparation 10 min + cuisson 10 min. PORTIONS = 8 financiers. Bon à savoir: dorer les noisettes en poudre 8 min à 160 °C pour un goût de noisette grillée. Version vegan: blancs d'œufs remplacés par 80 g d'aquafaba et beurre par 50 g d'huile de coco désodorisée."
    }
  },
  {
    "id": "d1-p132-biscuits-amandes-et-chocolat",
    "name": "Biscuits amandes et chocolat",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Végétal",
      "Dessert",
      "Rapide",
      "Cuisine française"
    ],
    "time": 27,
    "servings": 6,
    "ingredients": [
      {
        "name": "Amandes en poudre",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine d'orge mondé",
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Compote de pomme-poire",
        "amount": 65,
        "unit": "g",
        "stores": [],
        "note": "Compote de pomme-poire (sans sucre ajouté)"
      },
      {
        "name": "Sirop d'agave",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Huile de coco désodorisée",
        "amount": 40,
        "unit": "g",
        "stores": [],
        "note": "Huile de coco désodorisée (ou de beurre)"
      },
      {
        "name": "Beurre de cacahuète",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Beurre de cacahuète (facultatif)"
      },
      {
        "name": "Chocolat noir",
        "amount": 40,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 70 % de cacao)"
      },
      {
        "name": "Lait de coco fluide",
        "amount": 30,
        "unit": "g",
        "stores": [],
        "note": "Lait de coco fluide (ou autre)"
      }
    ],
    "instructions": [
      "Mélangez les amandes en poudre et la farine. Ajoutez la compote et le sirop d'agave, puis terminez par l'huile de coco fondue.",
      "Prélevez un peu de pâte, formez une boule avec les mains, puis écrasez-la pour avoir une forme de biscuit (il doit être assez épais) sur une plaque recouverte d'un tapis antiadhésif. Recommencez l'opération jusqu'à épuisement de la pâte. Enfournez pour 10 min à 180 °C, puis laissez refroidir.",
      "Préparez la ganache chocolat en faisant fondre doucement les ingrédients au micro-ondes.",
      "Déposez éventuellement sur chaque biscuit 1 c. à café de beurre de cacahuète, puis recouvrez avec 2 c. à café bombées de ganache chocolat. Laissez figer au réfrigérateur."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 132,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.56.58 AM (3).jpeg",
      "notes": "Deux recettes sur la même page (l'autre: Financiers). Préparation 15 min + cuisson 12 min (+ refroidissement et prise de la ganache). #Rapide #Vegan (avec huile de coco). Quantité 6 à 8 biscuits: 6 retenus."
    }
  },
  {
    "id": "d1-p130-trianon-chocolat-et-orange",
    "name": "Trianon chocolat et orange",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine française"
    ],
    "time": 150,
    "servings": 6,
    "ingredients": [
      {
        "name": "Amandes",
        "amount": 25,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Noix",
        "amount": 25,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Flocons d'avoine",
        "amount": 30,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Son d'avoine",
        "amount": 10,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Amandes en poudre",
        "amount": 35,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Sucre de coco",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Huile de coco désodorisée",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Boisson végétale",
        "amount": 50,
        "unit": "ml",
        "stores": [],
        "note": "Boisson végétale (avoine ou cajou)"
      },
      {
        "name": "Chocolat noir",
        "amount": 200,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 60 % de cacao)"
      },
      {
        "name": "Orange",
        "amount": 0.5,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Crème liquide",
        "amount": 300,
        "unit": "ml",
        "stores": [],
        "note": "Crème liquide (à 30 % de MG, bien froide)"
      }
    ],
    "instructions": [
      "Préparez la base du biscuit. Concassez grossièrement les amandes et les noix. Mélangez les ingrédients en les ajoutant un à un dans l'ordre.",
      "Sur une plaque, déposez le mélange dans un cercle à pâtisserie (Ø 16 cm) et tassez bien. Enfournez pour 10 min à 180 °C, puis laissez refroidir dans le cercle.",
      "Préparez la mousse au chocolat. Montez la crème en chantilly. Faites fondre le chocolat dans une casserole à feu doux, puis incorporez-le encore chaud dans la crème en remuant délicatement.",
      "Râpez l'orange au-dessus de la mousse. Mélangez doucement pour garder la texture mousseuse.",
      "Quand la base du biscuit est froide, versez la mousse jusqu'en haut du cercle. Décorez avec un peu de zeste, puis placez 2 h au réfrigérateur avant dégustation."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 130,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.56.59 AM.jpeg",
      "notes": "Section « Desserts et goûters ». Préparation 20 min + cuisson 10 min + repos 2 h. Conseil: pour que la chantilly prenne vite, placer la crème au congélateur 30 min avant; le zeste d'orange est facultatif (goût 100 % chocolat). Cercle à pâtisserie Ø 16 cm. Crème 30 cl = 300 ml; boisson végétale 5 cl = 50 ml."
    }
  },
  {
    "id": "d1-p128-mini-banana-bread",
    "name": "Mini-banana bread",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Petit-déjeuner",
      "Rapide",
      "Cuisine américaine"
    ],
    "time": 25,
    "servings": 8,
    "ingredients": [
      {
        "name": "Banane",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Son d'avoine",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Amandes en poudre",
        "amount": 35,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Bicarbonate",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Compote banane-mangue",
        "amount": 60,
        "unit": "g",
        "stores": [],
        "note": "Compote banane-mangue (sans sucre ajouté)"
      },
      {
        "name": "Fromage blanc",
        "amount": 60,
        "unit": "g",
        "stores": [],
        "note": "Fromage blanc (ou yaourt végétal)"
      },
      {
        "name": "Œuf",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Beurre",
        "amount": 40,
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
        "name": "Pépites de chocolat noir",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Noix",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Mélangez le son d'avoine, les amandes en poudre et le bicarbonate. Ajoutez la compote et le fromage blanc, puis trois quarts de la banane écrasée.",
      "Séparez le jaune du blanc d'œuf et ajoutez le jaune. Versez le beurre fondu et mélangez.",
      "Montez le blanc en neige avec le sel et incorporez-le délicatement.",
      "Versez la pâte dans des moules à financiers, ajoutez une rondelle fine de banane sur chacun et éventuellement quelques pépites de chocolat ainsi que des morceaux de noix. Enfournez pour 15 min au maximum à 180 °C."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 128,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.56.59 AM (1).jpeg",
      "notes": "Deux recettes sur la même page (l'autre: Cake moelleux orange et amandes). Préparation 10 min + cuisson 15 min. PORTIONS = 8 mini-pains. #Rapide. Idéal petit déjeuner ou goûter. Bon à savoir: pour la version cake, multiplier les quantités par 2 et enfourner 35 min à 185 °C."
    }
  },
  {
    "id": "d1-p128-cake-moelleux-orange-et-amandes",
    "name": "Cake moelleux orange et amandes",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Petit-déjeuner",
      "Cuisine française"
    ],
    "time": 45,
    "servings": 8,
    "ingredients": [
      {
        "name": "Orange",
        "amount": 1.5,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Amandes en poudre",
        "amount": 70,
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
        "name": "Sirop d'agave",
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine d'orge mondé",
        "amount": 60,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Levure chimique",
        "amount": 0.5,
        "unit": "pièce",
        "stores": [],
        "note": "Sachet de levure chimique"
      },
      {
        "name": "Huile d'olive",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Amandes effilées",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Xylitol",
        "amount": 10,
        "unit": "g",
        "stores": [],
        "note": "Xylitol (ou 5 g de sirop d'agave ou de miel)"
      }
    ],
    "instructions": [
      "Séparez les jaunes des blancs d'œufs. Mélangez les jaunes avec le sirop d'agave. Râpez le zeste de l'orange au-dessus, puis pressez le jus dans la préparation.",
      "Incorporez les amandes en poudre, la farine et la levure. Ajoutez l'huile d'olive et mélangez.",
      "Montez les blancs en neige et incorporez-les délicatement.",
      "Versez la pâte dans un moule à cake (24 cm de long) beurré et parsemez d'amandes effilées. Enfournez pour 25 à 30 min à 180 °C. Laissez tiédir.",
      "Préparez le sirop. Pressez l'orange et mélangez le jus avec le xylitol. Nappez-en le cake."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 128,
      "confidence": 0.9,
      "image": "WhatsApp Image 2026-12-11 at 9.56.59 AM (1).jpeg",
      "notes": "Deux recettes sur la même page (l'autre: Mini-banana bread). Préparation 15 min + cuisson 25 à 30 min (30 retenus). Personnes « 7 à 8 »: 8 retenu. L'huile d'olive perd son goût particulier à la cuisson. Moule à cake de 24 cm, beurré."
    }
  },
  {
    "id": "d1-p126-muffins-aux-pepites-de-chocolat-et-noisettes",
    "name": "Muffins aux pépites de chocolat et noisettes",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Petit-déjeuner",
      "Rapide",
      "Cuisine américaine"
    ],
    "time": 30,
    "servings": 8,
    "ingredients": [
      {
        "name": "Farine de blé T150",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine d'orge mondé",
        "amount": 70,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Levure chimique",
        "amount": 0.5,
        "unit": "pièce",
        "stores": [],
        "note": "Sachet de levure chimique"
      },
      {
        "name": "Amandes en poudre",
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
        "name": "Lait d'amande",
        "amount": 120,
        "unit": "ml",
        "stores": [],
        "note": "Lait d'amande (ou autre)"
      },
      {
        "name": "Miel d'acacia",
        "amount": 25,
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
        "name": "Beurre",
        "amount": 100,
        "unit": "g",
        "stores": [],
        "note": "Beurre (ou de margarine)"
      },
      {
        "name": "Pépites de chocolat noir",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Noisettes",
        "amount": 30,
        "unit": "pièce",
        "stores": []
      }
    ],
    "instructions": [
      "Mélangez les farines, la levure et les amandes en poudre. Faites un trou au centre et incorporez les œufs un à un.",
      "Ajoutez le lait d'amande, puis le miel et le sirop d'agave. Mélangez doucement avec une cuillère en bois. Faites fondre le beurre et incorporez-le.",
      "Quand le mélange est bien homogène, ajoutez les pépites de chocolat en remuant délicatement.",
      "Versez la pâte dans des moules à muffins et parsemez de noisettes concassées. Enfournez pour 20 min à 180 °C. Attendez 10 min avant de démouler."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 126,
      "confidence": 0.9,
      "image": "WhatsApp Image 2026-12-11 at 9.56.59 AM (2).jpeg",
      "notes": "Préparation 10 min + cuisson 20 min + 10 min avant de démouler. PORTIONS = 8 muffins. #Rapide. Petit conseil: remplacer le miel et le sirop d'agave par 45 g de xylitol pour un IG encore plus bas. Quantité de lait d'amande lue 12 cl (= 120 ml): à vérifier."
    }
  },
  {
    "id": "d1-p124-tartelettes-aux-fraises-et-creme-d-amande",
    "name": "Tartelettes aux fraises et crème d'amande",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine française"
    ],
    "time": 40,
    "servings": 8,
    "ingredients": [
      {
        "name": "Pâte sablée",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Pâte sablée (voir recette p. 116)"
      },
      {
        "name": "Fraise",
        "amount": 24,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Menthe",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Jaune d'œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Sirop d'agave",
        "amount": 35,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Boisson végétale",
        "amount": 60,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (cajou ou avoine)"
      },
      {
        "name": "Amandes en poudre",
        "amount": 60,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Beurre",
        "amount": 30,
        "unit": "g",
        "stores": []
      }
    ],
    "instructions": [
      "Découpez 8 disques dans la pâte sablée. Garnissez-en des moules à tartelettes et enfournez pour 15 min à 180 °C. Laissez refroidir.",
      "Préparez la crème d'amande. Dans une casserole, mélangez les jaunes d'œufs et le sirop d'agave avec un fouet. Ajoutez la boisson végétale et fouettez. Incorporez les amandes en poudre.",
      "Placez la casserole à feu moyen-fort et faites chauffer en fouettant sans cesse jusqu'à épaississement de la crème. Retirez du feu et ajoutez le beurre qui va fondre. Mélangez, puis laissez refroidir.",
      "Mettez généreusement de la crème d'amande dans les tartelettes refroidies, puis complétez avec des fraises et de la menthe."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 124,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.56.59 AM (3).jpeg",
      "notes": "Préparation 25 min + cuisson 15 min. La pâte sablée renvoie à la recette de la page 116 du même livre (non incluse ici). Petit conseil: fraises et menthe remplaçables par de la poire et des pépites de chocolat noir."
    }
  },
  {
    "id": "d1-p122-houmous-de-pois-chiches",
    "name": "Houmous de pois chiches",
    "category": "SAUCE",
    "types": [
      "Végétarien",
      "Végétal",
      "Rapide",
      "Cuisine méditerranéenne"
    ],
    "time": 5,
    "servings": 4,
    "ingredients": [
      {
        "name": "Pois chiches",
        "amount": 250,
        "unit": "g",
        "stores": [],
        "note": "Pois chiches (cuits)"
      },
      {
        "name": "Purée de sésame blanc",
        "amount": 60,
        "unit": "g",
        "stores": [],
        "note": "Purée de sésame blanc (tahin)"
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
        "name": "Huile d'olive",
        "amount": 2,
        "unit": "c. à soupe",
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
      "Délayez la crème de sésame dans 10 cl d'eau jusqu'à obtenir une texture lisse.",
      "Mixez avec le reste des ingrédients. Vous pouvez ajouter des épices si vous le souhaitez : cumin, curcuma, paprika..."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 122,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.00 AM.jpeg",
      "notes": "Section « Sauces et crèmes d'accompagnement ». Trois recettes sur la même page (Caviar d'aubergines express, Sauce au yaourt). #SansGluten #Vegan #Rapide. Idéal avec des falafels, en apéro sur des crackers ou pour accompagner une salade. Eau 10 cl = 100 ml."
    }
  },
  {
    "id": "d1-p122-caviar-d-aubergines-express",
    "name": "Caviar d'aubergines express",
    "category": "SAUCE",
    "types": [
      "Végétarien",
      "Végétal",
      "Rapide",
      "Cuisine méditerranéenne"
    ],
    "time": 15,
    "servings": 4,
    "ingredients": [
      {
        "name": "Aubergine",
        "amount": 500,
        "unit": "g",
        "stores": [],
        "note": "Aubergine (environ 2)"
      },
      {
        "name": "Gousse d'ail",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Citron",
        "amount": 0.5,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 4,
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
        "name": "Eau",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Eau (1 grand verre pour la cuisson)"
      }
    ],
    "instructions": [
      "Épluchez et coupez les aubergines en cubes. Mettez-les dans un plat en verre avec 1 grand verre d'eau. Faites chauffer au micro-ondes 9 à 10 min à 850 W. Mélangez à mi-cuisson.",
      "Égouttez bien les aubergines et mixez-les dans un blender avec l'ail en morceaux, le jus de citron, l'huile et le cumin. Salez et poivrez. Laissez refroidir avant de déguster."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 122,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.00 AM.jpeg",
      "notes": "Trois recettes sur la même page. Préparation 5 min + cuisson 10 min. #SansGluten #Vegan #Rapide. Huile « 4 à 5 c. à soupe »: 4 retenues. Idéal en apéro sur des crackers ou pour accompagner une salade."
    }
  },
  {
    "id": "d1-p122-sauce-au-yaourt",
    "name": "Sauce au yaourt",
    "category": "SAUCE",
    "types": [
      "Végétarien",
      "Rapide",
      "Cuisine méditerranéenne"
    ],
    "time": 5,
    "servings": 2,
    "ingredients": [
      {
        "name": "Yaourt grec de brebis",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Fromage blanc",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Échalote",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Coriandre",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Coriandre (fraîche, en grande quantité)"
      }
    ],
    "instructions": [
      "Ciselez l'échalote. Mélangez-la avec le yaourt et le fromage blanc.",
      "Ajoutez la coriandre ciselée, du sel et du poivre."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 122,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.00 AM.jpeg",
      "notes": "Trois recettes sur la même page. #Rapide #SansGluten. Idéal pour accompagner des brochettes de poulet au curry, des falafels ou pour remplacer une sauce salade légère."
    }
  },
  {
    "id": "d1-p120-creme-d-avocat",
    "name": "Crème d'avocat",
    "category": "SAUCE",
    "types": [
      "Végétarien",
      "Végétal",
      "Rapide",
      "Cuisine mexicaine"
    ],
    "time": 3,
    "servings": 2,
    "ingredients": [
      {
        "name": "Avocat",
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
        "name": "Cumin",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      }
    ],
    "instructions": [
      "Écrasez l'avocat à la fourchette. Ajoutez le jus de citron, le cumin, du sel et du poivre. Mélangez bien et servez aussitôt."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 120,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.00 AM (1).jpeg",
      "notes": "Deux recettes sur la même page (l'autre: Ktipiti). Personnes « 2 à 3 »: 2 retenu. #Rapide #SansGluten #Vegan. Idéal pour accompagner une salade, sur des aubergines, avec un steak haché, dans des crêpes mexicaines."
    }
  },
  {
    "id": "d1-p120-ktipiti-creme-poivrons-et-feta",
    "name": "Ktipiti (crème poivrons et feta)",
    "category": "SAUCE",
    "types": [
      "Végétarien",
      "Rapide",
      "Cuisine grecque"
    ],
    "time": 30,
    "servings": 4,
    "ingredients": [
      {
        "name": "Poivron rouge",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Feta",
        "amount": 150,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Yaourt grec de brebis",
        "amount": 150,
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
        "name": "Gousse d'ail",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Gousse d'ail (petite)"
      },
      {
        "name": "Paprika doux",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Basilic",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Basilic (ou menthe)"
      },
      {
        "name": "Pignons de pin",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Coupez les poivrons en 2, retirez les graines, badigeonnez-les d'huile et enfournez pour 20 min à 200 °C. Laissez refroidir.",
      "Mixez les poivrons, l'ail, la feta, le yaourt, le paprika et du poivre doucement pour garder des petits morceaux.",
      "Ajoutez du basilic et mélangez à la cuillère. Servez éventuellement avec des pignons de pin."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 120,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.00 AM (1).jpeg",
      "notes": "Deux recettes sur la même page. Préparation 10 min + cuisson 20 min. #Rapide #SansGluten. Idéal pour accompagner une salade, sur des œufs durs; possible d'utiliser des poivrons surgelés déjà grillés pour gagner du temps."
    }
  },
  {
    "id": "d1-p118-pain-aux-graines",
    "name": "Pain aux graines",
    "category": "PAIN",
    "types": [
      "Végétarien",
      "Végétal",
      "Petit-déjeuner"
    ],
    "time": 70,
    "servings": 1,
    "ingredients": [
      {
        "name": "Flocons de sarrasin",
        "amount": 150,
        "unit": "g",
        "stores": [],
        "note": "Flocons de sarrasin (en magasin bio, ou farine de sarrasin)"
      },
      {
        "name": "Amandes en poudre",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Psyllium",
        "amount": 30,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Sel",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Sel (1 petite c. à café)"
      },
      {
        "name": "Eau",
        "amount": 400,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Lin brun",
        "amount": 70,
        "unit": "g",
        "stores": [],
        "note": "Lin brun (si possible moulu)"
      },
      {
        "name": "Graines de tournesol",
        "amount": 70,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Graines de courge",
        "amount": 70,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Graines de chia",
        "amount": 25,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Noisettes",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Noisettes (concassées)"
      }
    ],
    "instructions": [
      "Mélangez les ingrédients secs y compris le mélange de graines, puis ajoutez l'eau et l'huile. Malaxez quelques secondes à la main. La pâte est épaisse et collante, c'est normal.",
      "Tassez la pâte dans un moule à cake en silicone (24 cm de long).",
      "Enfournez pour 1 h à 180 °C. Au bout de 30 min, retournez le pain sur une plaque, retirez le moule et continuez la cuisson de l'autre côté."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 118,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.01 AM.jpeg",
      "notes": "Section « Pâtes à tarte, à pizza, à crumble et pains ». Préparation 10 min + cuisson 1 h. PORTIONS = 1 pain. #SansGluten. Petit conseil: remplacer le psyllium par un gel chia (25 g de chia + 100 g d'eau, 15 min, puis n'ajouter que 300 g d'eau); flocons de sarrasin remplaçables par des flocons d'avoine (mais ils contiennent du gluten). Bon à savoir: ne contient que de bonnes graisses et des glucides à IG bas; à déguster en toast avec du chèvre frais et de l'avocat. Eau 400 g; huile 5 cl = environ 50 g."
    }
  },
  {
    "id": "d1-p116-pate-brisee",
    "name": "Pâte brisée",
    "category": "PÂTE",
    "types": [
      "Végétarien",
      "Végétal",
      "Rapide",
      "Cuisine française"
    ],
    "time": 10,
    "servings": 1,
    "ingredients": [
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
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 65,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 75,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Sel",
        "amount": 1,
        "unit": "pincée",
        "stores": []
      }
    ],
    "instructions": [
      "Mélangez tous les ingrédients et malaxez avec les mains. Rajoutez un peu d'eau si la pâte est trop sèche ou de la farine si elle est trop collante.",
      "Sur une feuille de papier sulfurisé, étalez la pâte au rouleau, puis mettez-la dans un moule à tarte."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 116,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.01 AM (1).jpeg",
      "notes": "Deux recettes sur la même page (l'autre: Pâte sablée). PORTIONS = 1 pâte. #Rapide #Vegan. Variante: 50 g d'orge et 50 g de sarrasin pour varier les goûts."
    }
  },
  {
    "id": "d1-p116-pate-sablee",
    "name": "Pâte sablée",
    "category": "PÂTE",
    "types": [
      "Végétarien",
      "Végétal",
      "Rapide",
      "Cuisine française"
    ],
    "time": 40,
    "servings": 1,
    "ingredients": [
      {
        "name": "Farine d'orge mondé",
        "amount": 150,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Amandes en poudre",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Sucre de coco",
        "amount": 2,
        "unit": "c. à soupe",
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
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Huile de coco désodorisée (ou beurre fondu)"
      },
      {
        "name": "Eau",
        "amount": 55,
        "unit": "g",
        "stores": []
      }
    ],
    "instructions": [
      "Mélangez la farine avec les amandes en poudre, le sucre et le sel. Ajoutez l'huile fondue, puis l'eau.",
      "Malaxez avec les mains. Rajoutez un peu d'eau si la pâte est trop sèche ou de la farine si elle est trop collante.",
      "Formez une boule et réservez-la au réfrigérateur 30 min (elle sera alors plus malléable, car l'huile de coco va durcir).",
      "Sur une feuille de papier sulfurisé, étalez la pâte au rouleau, puis mettez-la dans un moule à tarte."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 116,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.01 AM (1).jpeg",
      "notes": "Deux recettes sur la même page. Préparation 10 min + repos 30 min. PORTIONS = 1 pâte. #Rapide #Vegan. Eau « 50 à 60 g »: 55 retenus."
    }
  },
  {
    "id": "d1-p114-terrine-de-haricots-verts-feta-et-menthe",
    "name": "Terrine de haricots verts, feta et menthe",
    "category": "PLAT UNIQUE",
    "types": [
      "Végétarien",
      "Plat unique",
      "Cuisine grecque"
    ],
    "time": 175,
    "servings": 6,
    "ingredients": [
      {
        "name": "Haricots verts",
        "amount": 240,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Feta",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Feuille de menthe",
        "amount": 12,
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
        "name": "Oignon",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Oignon (petit)"
      },
      {
        "name": "Œuf",
        "amount": 4,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Crème végétale",
        "amount": 200,
        "unit": "ml",
        "stores": [],
        "note": "Crème végétale (cajou, épeautre, avoine...)"
      },
      {
        "name": "Cumin",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Paprika",
        "amount": 0,
        "unit": "au goût",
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
      "Faites cuire les haricots verts à l'eau.",
      "Émincez l'oignon et hachez l'ail. Faites-les revenir dans une poêle huilée pendant 3 min.",
      "Battez les œufs avec la crème végétale et ajoutez la feta émiettée, la menthe ciselée et le cumin. Salez et poivrez.",
      "Dans un moule à cake en silicone (24 cm de long), versez une moitié de la préparation, puis mettez une moitié des haricots verts bien rangés dans la longueur.",
      "Versez le reste de la préparation, puis rangez les haricots restants. Enfournez pour 35 à 40 min à 190 °C. Laissez refroidir et mettez au frais 2 h avant de démouler. Servez saupoudré de paprika."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 114,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.01 AM (2).jpeg",
      "notes": "Section « Galettes, gaufres et cakes salés ». Préparation 15 min + cuisson 35 à 40 min (40 retenues) + repos 2 h. #SansGluten. Petit conseil: haricots verts remplaçables par des courgettes précuites à la poêle. Menthe « 10 à 15 feuilles »: 12 retenues. Sauce d'accompagnement suggérée: sauce tomate ou sauce verte (200 g d'épinards, 50 g de chèvre frais, 5 cl de crème végétale, 1 c. à café d'huile d'olive). Crème 20 cl = 200 ml."
    }
  },
  {
    "id": "d1-p112-cake-au-thon-olives-et-pesto",
    "name": "Cake au thon, olives et pesto",
    "category": "PLAT UNIQUE",
    "types": [
      "Poisson",
      "Plat unique",
      "Cuisine méditerranéenne"
    ],
    "time": 40,
    "servings": 8,
    "ingredients": [
      {
        "name": "Thon au naturel",
        "amount": 100,
        "unit": "g",
        "stores": [],
        "note": "Thon au naturel (en conserve)"
      },
      {
        "name": "Olives",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Olives vertes dénoyautées"
      },
      {
        "name": "Pesto",
        "amount": 40,
        "unit": "g",
        "stores": [],
        "note": "Pesto (à 30 % de basilic)"
      },
      {
        "name": "Farine de blé T150",
        "amount": 80,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine de lentilles",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Farine de lentilles (ou à défaut de pois chiche)"
      },
      {
        "name": "Levure chimique",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Sachet de levure chimique (11 g)"
      },
      {
        "name": "Œuf",
        "amount": 3,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 5,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Boisson végétale",
        "amount": 130,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (épeautre, cajou ou avoine)"
      },
      {
        "name": "Emmental râpé",
        "amount": 60,
        "unit": "g",
        "stores": []
      }
    ],
    "instructions": [
      "Dans un récipient, mettez les farines et la levure. Ajoutez les œufs et mélangez.",
      "Versez l'huile et le pesto, puis la boisson végétale. Mélangez bien entre chaque ajout. Incorporez l'emmental, le thon émietté et les olives en morceaux.",
      "Versez la préparation dans un moule à cake (24 cm de long) et enfournez pour 30 min à 190 °C."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 112,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.01 AM (3).jpeg",
      "notes": "Section « Galettes, gaufres et cakes salés ». Préparation 10 min + cuisson 30 min. Petit conseil: à déguster tiède, nature, avec un coulis de tomates ou tartiné de chèvre frais; idéal pour remplacer le pain et accompagner des salades. Pesto « à 30 % de basilic »."
    }
  },
  {
    "id": "d1-p110-galettes-de-champignons",
    "name": "Galettes de champignons",
    "category": "APERO",
    "types": [
      "Végétarien",
      "Rapide",
      "Cuisine française"
    ],
    "time": 20,
    "servings": 8,
    "ingredients": [
      {
        "name": "Champignon de Paris",
        "amount": 250,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Oignon",
        "amount": 0.5,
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
        "name": "Œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Farine de sarrasin",
        "amount": 40,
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
        "name": "Chèvre frais",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Graines germées",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Huile d'olive (pour la cuisson)"
      }
    ],
    "instructions": [
      "Hachez très finement les champignons. Émincez l'oignon et l'échalote et faites-les revenir dans une poêle huilée 3 min. Ajoutez les champignons et poursuivez la cuisson 2 min.",
      "Dans un récipient, battez les œufs, ajoutez la farine et le cumin, mélangez. Incorporez le mélange aux champignons.",
      "Dans une poêle huilée, déposez 1 c. à soupe bombée de la préparation et faites chauffer à feu moyen, puis retournez la galette pour continuer la cuisson de l'autre côté. Renouvelez l'opération jusqu'à épuisement de la pâte.",
      "Tartinez chaque galette d'un peu de chèvre frais et décorez éventuellement de graines germées. Servez avec une salade ou une portion de légumes."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 110,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.02 AM.jpeg",
      "notes": "Deux recettes sur la même page (l'autre: Galettes de chou-fleur). Préparation 10 min + cuisson 10 min. PORTIONS = 8 galettes. #Rapide #SansGluten. Servir avec une salade ou une portion de légumes."
    }
  },
  {
    "id": "d1-p110-galettes-de-chou-fleur",
    "name": "Galettes de chou-fleur",
    "category": "APERO",
    "types": [
      "Végétarien",
      "Rapide",
      "Cuisine française"
    ],
    "time": 13,
    "servings": 6,
    "ingredients": [
      {
        "name": "Chou-fleur",
        "amount": 300,
        "unit": "g",
        "stores": [],
        "note": "Chou-fleur (cuit)"
      },
      {
        "name": "Farine de pois chiche",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Son d'avoine",
        "amount": 30,
        "unit": "g",
        "stores": [],
        "note": "Son d'avoine (ou farine de pois chiche pour une recette sans gluten)"
      },
      {
        "name": "Œuf",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Reblochon",
        "amount": 65,
        "unit": "g",
        "stores": [],
        "note": "Reblochon (ou autre fromage)"
      },
      {
        "name": "Huile d'olive",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Huile d'olive (pour la cuisson)"
      }
    ],
    "instructions": [
      "Mixez tous les ingrédients sauf le fromage dans un blender. Coupez le reblochon en petits morceaux et ajoutez-le à la pâte.",
      "Dans une poêle huilée, déposez 1 c. à soupe bombée de la préparation et étalez-la en forme de galette. Faites cuire 5 à 8 min à feu moyen, puis retournez délicatement la galette à l'aide d'une large spatule et faites cuire l'autre côté. Renouvelez l'opération jusqu'à épuisement de la pâte.",
      "Dégustez avec une salade, du jambon ou ce que vous voulez."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 110,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.02 AM.jpeg",
      "notes": "Deux recettes sur la même page. Préparation 5 min + cuisson 8 min. PORTIONS = 6 galettes. #Rapide #SansGluten (avec farine de pois chiche à la place du son d'avoine). À déguster avec une salade, du jambon..."
    }
  },
  {
    "id": "d1-p108-galettes-de-courgette-saumon-fume-et-creme-d-avocat",
    "name": "Galettes de courgette, saumon fumé et crème d'avocat",
    "category": "APERO",
    "types": [
      "Poisson",
      "Rapide",
      "Cuisine française"
    ],
    "time": 20,
    "servings": 7,
    "ingredients": [
      {
        "name": "Courgette",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Courgette (moyenne, 200 g environ)"
      },
      {
        "name": "Flocons d'avoine",
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Son d'avoine",
        "amount": 40,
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
        "name": "Boisson végétale",
        "amount": 100,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (cajou, avoine ou soja)"
      },
      {
        "name": "Gousse d'ail",
        "amount": 0.5,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Saumon fumé",
        "amount": 7,
        "unit": "pièce",
        "stores": [],
        "note": "Saumon fumé (tranche)"
      },
      {
        "name": "Avocat",
        "amount": 3.5,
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
        "name": "Cumin",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Graines germées",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Graines germées d'alfalfa"
      },
      {
        "name": "Graines de courge",
        "amount": 0,
        "unit": "au goût",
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
      "Mélangez les flocons et le son d'avoine, salez et poivrez. Ajoutez les œufs, puis la boisson végétale et l'ail haché.",
      "Râpez finement la courgette, pressez pour enlever un peu de jus, puis incorporez-la.",
      "Dans une poêle huilée, déposez de la pâte en forme de galettes et faites-les dorer de chaque côté. Attendez que ce soit suffisamment cuit pour retourner les galettes.",
      "Préparez la crème d'avocat. Écrasez l'avocat à la fourchette, puis versez un peu de jus de citron et ajoutez du cumin, du sel et du poivre.",
      "Sur chaque galette, déposez du saumon fumé, de la crème d'avocat et des graines germées. Parsemez de graines de courge et de basilic."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 108,
      "confidence": 0.9,
      "image": "WhatsApp Image 2026-12-11 at 9.57.02 AM (1).jpeg",
      "notes": "Préparation 15 min + cuisson 5 min. PORTIONS = 7 galettes. #Rapide. Les quantités d'accompagnement (indiquées « par galette » dans le livre) ont été multipliées par 7: saumon fumé 7 tranches, avocat 3,5 (arrondi à vérifier). Bon à savoir: attendre que la galette refroidisse pour que l'IG baisse un peu. Courgette moyenne = 200 g environ."
    }
  },
  {
    "id": "d1-p104-curry-de-patate-douce-courgette-et-crevettes",
    "name": "Curry de patate douce, courgette et crevettes",
    "category": "PLAT UNIQUE",
    "types": [
      "Poisson",
      "Plat unique",
      "Cuisine indienne"
    ],
    "time": 45,
    "servings": 4,
    "ingredients": [
      {
        "name": "Patate douce",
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
        "name": "Crevette",
        "amount": 16,
        "unit": "pièce",
        "stores": [],
        "note": "Crevette (grosse)"
      },
      {
        "name": "Champignon de Paris",
        "amount": 6,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Gousse d'ail",
        "amount": 2,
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
        "name": "Tomates concassées",
        "amount": 400,
        "unit": "g",
        "stores": [],
        "note": "Tomates concassées (en conserve avec le jus)"
      },
      {
        "name": "Crème de coco légère",
        "amount": 200,
        "unit": "ml",
        "stores": []
      },
      {
        "name": "Cumin",
        "amount": 2,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Curry",
        "amount": 2,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Curcuma",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Cacahuètes",
        "amount": 1,
        "unit": "poignée",
        "stores": [],
        "note": "Cacahuètes (grillées sans sel)"
      },
      {
        "name": "Coriandre",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Coupez la patate douce épluchée et la courgette en cubes. Faites-les cuire 10 min à l'eau.",
      "Dans une grande casserole, faites revenir les champignons et 1 gousse d'ail hachée avec 1 c. à soupe d'huile pendant 1 min. Ajoutez les tomates et la crème de coco, puis les épices. Salez et poivrez bien. Mélangez et faites cuire 2 min.",
      "Ajoutez ensuite les légumes bien égouttés et laissez mijoter 3 min. Ajustez en curry si besoin.",
      "Décortiquez les crevettes et faites-les sauter à la poêle avec 1 gousse d'ail hachée et 1 c. à soupe d'huile pendant quelques minutes.",
      "Répartissez le curry dans les assiettes, parsemez de cacahuètes concassées et de coriandre, puis ajoutez les crevettes."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 104,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.02 AM (2).jpeg",
      "notes": "Section « Plats avec viande ou poisson ». Préparation 25 min + cuisson 20 min. #SansGluten. Crème de coco 20 cl = 200 ml."
    }
  },
  {
    "id": "d1-p102-poivrons-farcis-au-quinoa-et-saumon-fume",
    "name": "Poivrons farcis au quinoa et saumon fumé",
    "category": "PLAT UNIQUE",
    "types": [
      "Poisson",
      "Plat unique",
      "Cuisine méditerranéenne"
    ],
    "time": 55,
    "servings": 3,
    "ingredients": [
      {
        "name": "Poivron rouge",
        "amount": 3,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Quinoa cuit",
        "amount": 110,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Saumon fumé",
        "amount": 100,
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
        "name": "Œuf",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Yaourt grec de brebis",
        "amount": 200,
        "unit": "g",
        "stores": [],
        "note": "Yaourt grec de brebis (ou fromage blanc)"
      },
      {
        "name": "Pesto",
        "amount": 30,
        "unit": "g",
        "stores": [],
        "note": "Pesto (à 30 % de basilic)"
      },
      {
        "name": "Cumin",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      }
    ],
    "instructions": [
      "Coupez les chapeaux des poivrons et retirez les pépins. Déposez-les sur une plaque recouverte d'un tapis antiadhésif, arrosez d'huile, salez et poivrez. Enfournez pour 20 min à 200 °C.",
      "Pendant ce temps, fouettez l'œuf, puis ajoutez le yaourt, le quinoa, le pesto, le cumin et du poivre. Mélangez bien. Coupez le saumon fumé en lanières et ajoutez-le à la préparation.",
      "Remplissez les poivrons de farce et continuez la cuisson 20 min à 200 °C."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 102,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.03 AM.jpeg",
      "notes": "Préparation 15 min + cuisson 40 min. #SansGluten. Petit conseil: à la place des poivrons, farcir des courgettes rondes ou des tomates."
    }
  },
  {
    "id": "d1-p100-chirashi-saumon-et-lentilles",
    "name": "Chirashi saumon et lentilles",
    "category": "PLAT UNIQUE",
    "types": [
      "Poisson",
      "Plat unique",
      "Cuisine japonaise"
    ],
    "time": 45,
    "servings": 4,
    "ingredients": [
      {
        "name": "Saumon",
        "amount": 4,
        "unit": "pièce",
        "stores": [],
        "note": "Pavé de saumon (surgelé)"
      },
      {
        "name": "Sauce soja",
        "amount": 3,
        "unit": "c. à soupe",
        "stores": [],
        "note": "Sauce soja salée"
      },
      {
        "name": "Huile d'olive",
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
        "name": "Sirop d'agave",
        "amount": 1,
        "unit": "c. à café",
        "stores": [],
        "note": "Sirop d'agave (ou miel d'acacia)"
      },
      {
        "name": "Lentilles vertes cuites",
        "amount": 500,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Échalote",
        "amount": 3,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Avocat",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Tomate cerise",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Vinaigrette",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Graines de sésame",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Graines de sésame (grillées)"
      }
    ],
    "instructions": [
      "Mélangez la sauce soja, l'huile, le jus de citron, le sirop d'agave et du poivre.",
      "Décongelez le saumon à moitié (plus facile à couper) et détaillez-le en gros cubes. Mélangez-le avec la marinade et réservez 30 min au frais.",
      "Préparez la garniture. Mélangez les lentilles avec les échalotes hachées et assaisonnez avec une vinaigrette.",
      "Composez les bols avec les cubes de saumon, les lentilles, un peu d'avocat et quelques tomates cerises. Parsemez généreusement le saumon de sésame."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 100,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.03 AM (1).jpeg",
      "notes": "Préparation 15 min + repos 30 min. #SansGluten. Le poisson doit être surgelé pour éliminer les éventuels parasites; lentilles remplaçables par du riz basmati (IG un peu plus élevé). Lentilles à prévoir cuites la veille. Échalotes « 3 ou 4 »: 3 retenues. Avocat, tomates cerises, vinaigrette et sésame sans quantité précise dans le livre."
    }
  },
  {
    "id": "d1-p98-ceviche-de-merlu-et-frites-de-patate-douce",
    "name": "Ceviche de merlu et frites de patate douce",
    "category": "PLAT UNIQUE",
    "types": [
      "Poisson",
      "Plat unique",
      "Cuisine mexicaine"
    ],
    "time": 75,
    "servings": 2,
    "ingredients": [
      {
        "name": "Filet de merlu",
        "amount": 2,
        "unit": "pièce",
        "stores": [],
        "note": "Filet de merlu (surgelé, ou autre poisson blanc)"
      },
      {
        "name": "Patate douce",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Patate douce (petite)"
      },
      {
        "name": "Huile d'olive",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Citron vert",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Lait de coco fluide",
        "amount": 100,
        "unit": "ml",
        "stores": []
      },
      {
        "name": "Gingembre",
        "amount": 0.5,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Tomate",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Concombre",
        "amount": 0.5,
        "unit": "pièce",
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
      "Préparez la marinade. Mélangez le jus et le zeste du citron vert, le lait de coco et l'huile d'olive. Ajoutez le gingembre, salez et poivrez.",
      "Coupez la tomate et le concombre en petits morceaux, ciselez de la coriandre et ajoutez-les.",
      "Décongelez le poisson quasi entièrement et coupez-le en morceaux. Plongez-le dans la marinade et réservez 30 min au réfrigérateur.",
      "Épluchez et coupez la patate douce en forme de frites. Mettez les frites sur une plaque recouverte d'un tapis antiadhésif et arrosez d'un peu d'huile. Salez et poivrez. Enfournez pour 25 min à 190 °C.",
      "Servez les frites avec le poisson mariné."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 98,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.03 AM (2).jpeg",
      "notes": "Préparation 20 min + repos 30 min + cuisson 25 min. #SansGluten. Le poisson doit être surgelé pour éliminer les éventuels parasites; piment facultatif dans la marinade. Lait de coco 10 cl = 100 ml."
    }
  },
  {
    "id": "d1-p96-quiche-aux-courgettes-chevre-et-bacon",
    "name": "Quiche aux courgettes, chèvre et bacon",
    "category": "PLAT UNIQUE",
    "types": [
      "Viande",
      "Plat unique",
      "Cuisine française"
    ],
    "time": 70,
    "servings": 6,
    "ingredients": [
      {
        "name": "Pâte brisée",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Pâte brisée (voir recette p. 116)"
      },
      {
        "name": "Courgette",
        "amount": 3,
        "unit": "pièce",
        "stores": [],
        "note": "Courgette (petite)"
      },
      {
        "name": "Bûche de chèvre",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Allumettes de bacon",
        "amount": 75,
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
        "name": "Crème végétale",
        "amount": 200,
        "unit": "ml",
        "stores": [],
        "note": "Crème végétale (avoine, cajou ou soja)"
      },
      {
        "name": "Huile d'olive",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Thym",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Étalez la pâte brisée sur du papier sulfurisé et garnissez-en un moule à tarte (Ø 30 cm). Faites-la cuire à blanc au four 10 min à 200 °C.",
      "Coupez les courgettes en rondelles et faites-les cuire à la poêle avec l'huile 10 à 15 min.",
      "Dans un bol, fouettez les œufs avec la crème végétale, salez et poivrez, ajoutez du thym.",
      "Déposez les courgettes sur la pâte, ajoutez le bacon, puis la préparation. Coupez le chèvre en rondelles et disposez-le sur la quiche. Enfournez pour 20 min à 180 °C."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 96,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.04 AM.jpeg",
      "notes": "Section « Plats avec viande ou poisson ». Deux recettes sur la même page (l'autre: Quiche au saumon et aux épinards). Préparation 25 min + cuisson 40 à 45 min (45 retenues). Utilise la pâte brisée de la page 116. Crème 20 cl = 200 ml. Moule à tarte Ø 30 cm."
    }
  },
  {
    "id": "d1-p96-quiche-au-saumon-et-aux-epinards",
    "name": "Quiche au saumon et aux épinards",
    "category": "PLAT UNIQUE",
    "types": [
      "Poisson",
      "Plat unique",
      "Cuisine française"
    ],
    "time": 55,
    "servings": 6,
    "ingredients": [
      {
        "name": "Pâte brisée",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Pâte brisée (voir recette p. 116)"
      },
      {
        "name": "Saumon",
        "amount": 320,
        "unit": "g",
        "stores": [],
        "note": "Saumon frais"
      },
      {
        "name": "Épinards hachés",
        "amount": 350,
        "unit": "g",
        "stores": [],
        "note": "Épinards hachés (surgelés)"
      },
      {
        "name": "Échalote",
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
        "note": "Crème végétale (avoine, soja, cajou...)"
      },
      {
        "name": "Fromage blanc",
        "amount": 120,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Gruyère râpé",
        "amount": 70,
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
      "Étalez la pâte brisée sur du papier sulfurisé et garnissez-en un moule à tarte (Ø 30 cm). Faites-la cuire à blanc au four 10 min à 200 °C.",
      "Pendant ce temps, faites précuire le saumon avec l'échalote émincée 3 min dans une poêle huilée. Décongelez les épinards.",
      "Dans un récipient, battez les œufs avec la crème végétale et le fromage blanc. Ajoutez les épinards et le gruyère. Salez et poivrez.",
      "Déposez le saumon en morceaux sur la pâte et versez la préparation. Enfournez pour 20 à 25 min à 200 °C."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 96,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.04 AM.jpeg",
      "notes": "Deux recettes sur la même page. Préparation 20 min + cuisson 30 à 35 min (35 retenues). Utilise la pâte brisée de la page 116. Petit conseil: remplacer les épinards par 2 ½ blancs de poireau revenus dans une poêle huilée jusqu'à ce qu'ils soient fondants. Crème 20 cl = 200 ml."
    }
  },
  {
    "id": "d1-p94-gratin-de-chou-fleur-a-la-fourme-d-ambert",
    "name": "Gratin de chou-fleur à la fourme d'Ambert",
    "category": "PLAT UNIQUE",
    "types": [
      "Viande",
      "Plat unique",
      "Cuisine française"
    ],
    "time": 40,
    "servings": 4,
    "ingredients": [
      {
        "name": "Chou-fleur",
        "amount": 500,
        "unit": "g",
        "stores": [],
        "note": "Chou-fleur (cuit)"
      },
      {
        "name": "Fourme d'Ambert",
        "amount": 120,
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
        "name": "Farine d'orge mondé",
        "amount": 60,
        "unit": "g",
        "stores": [],
        "note": "Farine d'orge mondé (ou de blé T150)"
      },
      {
        "name": "Œuf",
        "amount": 3,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Boisson végétale",
        "amount": 400,
        "unit": "ml",
        "stores": [],
        "note": "Boisson végétale (cajou, avoine...)"
      },
      {
        "name": "Allumettes de bacon",
        "amount": 120,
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
      "Faites rissoler l'oignon émincé dans une poêle huilée.",
      "Dans un récipient, mettez la farine et ajoutez 1 œuf. Mélangez doucement pour éviter les grumeaux, puis ajoutez les autres œufs. Versez la boisson végétale petit à petit et mélangez. Salez et poivrez.",
      "Dans un plat à gratin, déposez le chou-fleur cuit, le bacon, l'oignon et le fromage en petits morceaux. Versez la préparation et enfournez pour 20 min à 200 °C."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 94,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.04 AM (1).jpeg",
      "notes": "Préparation 10 à 15 min (15 retenues) + cuisson 25 min. Bon à savoir: le chou-fleur a un IG très bas et remplace très bien les pommes de terre. Boisson végétale 40 cl = 400 ml."
    }
  },
  {
    "id": "d1-p92-tajine-de-poulet-aux-olives",
    "name": "Tajine de poulet aux olives",
    "category": "PLAT UNIQUE",
    "types": [
      "Viande",
      "Plat unique",
      "Cuisine marocaine"
    ],
    "time": 50,
    "servings": 6,
    "ingredients": [
      {
        "name": "Escalope de poulet",
        "amount": 4,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Olives",
        "amount": 150,
        "unit": "g",
        "stores": [],
        "note": "Olives vertes dénoyautées"
      },
      {
        "name": "Oignon",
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
        "name": "Courgette",
        "amount": 2,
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
        "name": "Huile d'olive",
        "amount": 6,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Tomates concassées",
        "amount": 400,
        "unit": "g",
        "stores": [],
        "note": "Tomates concassées (en conserve avec le jus)"
      },
      {
        "name": "Bouillon cube de poule",
        "amount": 0.5,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Cannelle",
        "amount": 2,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Cumin",
        "amount": 2,
        "unit": "c. à café",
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
        "amount": 250,
        "unit": "ml",
        "stores": []
      }
    ],
    "instructions": [
      "Dans une casserole, faites rissoler les oignons, l'ail, les courgettes et l'aubergine en petits morceaux avec 4 c. à soupe d'huile et 2 c. à soupe d'eau 10 min à couvert.",
      "Ajoutez les tomates, le bouillon dilué dans 25 cl d'eau, le reste d'huile et les épices. Laissez mijoter 10 min à couvert.",
      "Ajoutez le poulet coupé en petits morceaux. Laissez mijoter à feu doux 10 min. Ajoutez les olives, puis laissez encore 5 min sur le feu."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 92,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.04 AM (2).jpeg",
      "notes": "Préparation 15 min + cuisson 35 min. #SansGluten. Petit conseil: servir tel quel ou avec des céréales à IG bas (épeautre, riz complet, semoule complète, quinoa). Eau: 2 c. à soupe pour la cuisson des légumes (non listée) + 25 cl (250 ml) pour diluer le bouillon."
    }
  },
  {
    "id": "d1-p90-flans-de-brocolis-et-dinde-marinee",
    "name": "Flans de brocolis et dinde marinée",
    "category": "PLAT UNIQUE",
    "types": [
      "Viande",
      "Plat unique",
      "Cuisine française"
    ],
    "time": 120,
    "servings": 4,
    "ingredients": [
      {
        "name": "Brocoli",
        "amount": 600,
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
        "name": "Crème végétale",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Crème végétale (cajou, soja ou avoine)"
      },
      {
        "name": "Chèvre frais",
        "amount": 60,
        "unit": "g",
        "stores": [],
        "note": "Chèvre frais (type Chavroux)"
      },
      {
        "name": "Mélange d'épices mexicaines",
        "amount": 0.5,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Cumin",
        "amount": 0.5,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Curcuma",
        "amount": 0.5,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Escalope de dinde",
        "amount": 3,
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
        "name": "Curry",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Gousse d'ail",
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
        "name": "Sauce tomate",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Crème de coco légère",
        "amount": 25,
        "unit": "g",
        "stores": [],
        "note": "Crème de coco légère (ou autre)"
      }
    ],
    "instructions": [
      "Préparez la dinde marinée. Coupez les escalopes en morceaux. Arrosez d'huile, saupoudrez de curry et de cumin et parsemez d'ail haché. Laissez mariner 1 h au réfrigérateur.",
      "Faites cuire les brocolis en bouquets 20 min à l'eau.",
      "Pendant ce temps, faites cuire la viande au barbecue ou au four. Parsemez éventuellement de coriandre.",
      "Préparez les flans. Battez les œufs, ajoutez la crème végétale et le chèvre frais, puis les épices. Salez et poivrez.",
      "Écrasez grossièrement les brocolis à la fourchette et incorporez-les à la préparation. Versez dans 7 ou 8 moules individuels et enfournez pour 20 min à 180 °C.",
      "Préparez la sauce express en mélangeant tous les ingrédients. Réchauffez-la au micro-ondes et servez-la avec la viande."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 90,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.05 AM.jpeg",
      "notes": "Préparation 20 min + cuisson 40 min + repos 1 h (marinade). #SansGluten. Moules individuels: 7 à 8. Les épices cumin et curry de la dinde sont sans quantité; le cumin de la sauce aussi."
    }
  },
  {
    "id": "d1-p88-wok-a-la-cantonaise-aux-pleurotes-et-tofu",
    "name": "Wok à la cantonaise aux pleurotes et tofu",
    "category": "PLAT UNIQUE",
    "types": [
      "Végétarien",
      "Plat unique",
      "Cuisine chinoise"
    ],
    "time": 45,
    "servings": 4,
    "ingredients": [
      {
        "name": "Riz basmati",
        "amount": 140,
        "unit": "g",
        "stores": [],
        "note": "Riz basmati (ou 500 g de riz de konjac)"
      },
      {
        "name": "Pleurotes",
        "amount": 250,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Tofu",
        "amount": 175,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Petits pois",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Allumettes de jambon",
        "amount": 70,
        "unit": "g",
        "stores": [],
        "note": "Allumettes de jambon (facultatif)"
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
        "name": "Sauce soja",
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
        "name": "Huile de sésame",
        "amount": 1.5,
        "unit": "c. à soupe",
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
      "Faites cuire séparément le riz et les petits pois à l'eau.",
      "Dans une poêle, faites sauter les champignons et l'oignon émincé avec 2 c. à soupe d'huile d'olive et 1 c. à soupe de sauce soja jusqu'à ce qu'ils soient dorés. Poussez-les sur le côté.",
      "Dans un bol, battez les œufs à la fourchette et ajoutez-les dans la poêle. Faites-les cuire comme des œufs brouillés, puis coupez-les en lanières. Remettez-les dans la poêle et mélangez avec les champignons.",
      "Ajoutez ensuite le riz, les petits pois, le tofu en cubes et éventuellement les allumettes de jambon. Versez le reste d'huile d'olive et de sauce soja, l'huile de sésame.",
      "Poivrez, mélangez et réchauffez 5 min à feu moyen. Servez avec de la coriandre."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 88,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.05 AM (1).jpeg",
      "notes": "Préparation 20 min + cuisson 25 min. #SansGluten. Tofu « 150 à 200 g »: 175 retenus. Version avec jambon (facultatif); tofu remplaçable par du poulet. Bon à savoir: le konjac est faible en calories et a un IG quasi nul (riz de konjac 500 g possible à la place du riz basmati)."
    }
  },
  {
    "id": "d1-p86-poulet-a-la-mexicaine-et-patates-douces-roties",
    "name": "Poulet à la mexicaine et patates douces rôties",
    "category": "PLAT UNIQUE",
    "types": [
      "Viande",
      "Plat unique",
      "Cuisine mexicaine"
    ],
    "time": 45,
    "servings": 4,
    "ingredients": [
      {
        "name": "Escalope de poulet",
        "amount": 3,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Patate douce",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Poivron jaune",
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
        "name": "Mélange d'épices mexicaines",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Cheddar râpé",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Cheddar râpé (ou gruyère râpé)"
      },
      {
        "name": "Yaourt grec de brebis",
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
        "name": "Coriandre",
        "amount": 0,
        "unit": "au goût",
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
      "Coupez les patates douces en 2 dans la longueur et faites-les cuire au four avec la peau 30 min à 210 °C avec un peu d'huile, du sel et du poivre.",
      "Pendant ce temps, faites rissoler le poivron en morceaux et l'oignon émincé dans une poêle huilée 5 min. Ajoutez les épices et le poulet en petits morceaux, et continuez la cuisson jusqu'à ce que la viande soit cuite. Parsemez de cheddar râpé et laissez fondre.",
      "Dans chaque assiette, déposez une moitié de patate douce et la garniture au poulet. Ajoutez des morceaux de tomate, 2 c. à soupe de yaourt et de la coriandre."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 86,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.05 AM (2).jpeg",
      "notes": "Section « Plats avec viande ou poisson ». Préparation 15 min + cuisson 30 min. #SansGluten. Petit conseil: remplacer le poulet par du bœuf haché. Cheddar, épices, coriandre et huile sans quantité précise dans le livre."
    }
  },
  {
    "id": "d1-p84-carbonara-healthy-de-courgettes",
    "name": "Carbonara healthy de courgettes",
    "category": "PLAT UNIQUE",
    "types": [
      "Viande",
      "Plat unique",
      "Rapide",
      "Cuisine italienne"
    ],
    "time": 15,
    "servings": 2,
    "ingredients": [
      {
        "name": "Courgette",
        "amount": 600,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Bacon",
        "amount": 3,
        "unit": "pièce",
        "stores": [],
        "note": "Bacon (tranche fine, ou lardons cuits ou dés de jambon)"
      },
      {
        "name": "Jaune d'œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Gousse d'ail",
        "amount": 0.25,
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
        "name": "Parmesan",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Parmesan (copeaux)"
      },
      {
        "name": "Noix",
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
      "Coupez les courgettes en spaghettis à l'aide d'une lame adaptée ou utilisez un économe pour les couper en forme de tagliatelles.",
      "Dans une poêle, faites cuire les spaghettis de courgettes avec l'ail haché et l'huile pendant 5 à 7 min. Salez et poivrez.",
      "Répartissez les courgettes dans les assiettes, ajoutez le parmesan et le bacon en morceaux, 1 jaune d'œuf cru au centre et parsemez éventuellement de noix et de coriandre."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 84,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.06 AM.jpeg",
      "notes": "Préparation 10 min + cuisson 5 min. #Rapide #SansGluten. Bacon « 3 ou 4 fines tranches »: 3 retenues (ou lardons cuits ou dés de jambon). Petit conseil: pour les enfants, mélanger des spaghettis de blé complet et de courgettes. Parmesan, noix et coriandre sans quantité précise."
    }
  },
  {
    "id": "d1-p82-aubergine-farcie-a-la-feta",
    "name": "Aubergine farcie à la feta",
    "category": "PLAT UNIQUE",
    "types": [
      "Végétarien",
      "Plat unique",
      "Cuisine grecque"
    ],
    "time": 52,
    "servings": 2,
    "ingredients": [
      {
        "name": "Aubergine",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Aubergine (grosse)"
      },
      {
        "name": "Feta",
        "amount": 100,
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
        "name": "Sauce tomate",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Gousse d'ail",
        "amount": 0.5,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Thym",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Basilic",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Basilic (ou coriandre)"
      }
    ],
    "instructions": [
      "Coupez l'aubergine en 2 dans la longueur. Avec un couteau, quadrillez profondément la chair. Étalez la moitié de l'huile sur chaque face, poivrez et enfournez pour 25 à 30 min à 200 °C.",
      "Grattez délicatement la chair et mélangez-la avec la feta en morceaux, la sauce tomate, l'ail haché et du thym. Poivrez, ne salez pas (la feta contient beaucoup de sel).",
      "Remplissez les moitiés d'aubergine de farce et réchauffez 10 min au four à 160 °C. Parsemez de basilic et servez."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 82,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.08 AM.jpeg",
      "notes": "Section « Plats végétariens et accompagnements ». Préparation 12 min + cuisson 35 à 40 min (40 retenues). #SansGluten. Petits conseils: servir avec un œuf au plat, des graines de courge et de la salade; cuire les aubergines la veille pour gagner du temps. Ne pas saler la farce (la feta contient beaucoup de sel). Thym sans quantité."
    }
  },
  {
    "id": "d1-p80-tatin-d-oignons-et-de-fenouil",
    "name": "Tatin d'oignons et de fenouil",
    "category": "PLAT UNIQUE",
    "types": [
      "Végétarien",
      "Plat unique",
      "Cuisine française"
    ],
    "time": 65,
    "servings": 5,
    "ingredients": [
      {
        "name": "Oignon",
        "amount": 5,
        "unit": "pièce",
        "stores": [],
        "note": "Gros oignon"
      },
      {
        "name": "Fenouil",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 4,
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
        "name": "Thym",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Farine de sarrasin",
        "amount": 110,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine de blé T150",
        "amount": 90,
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
        "name": "Huile d'olive pour la pâte",
        "amount": 60,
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
      "Préparez la garniture. Épluchez les oignons. Coupez le fenouil en 4 et les oignons en 5 dans la longueur.",
      "Dans une poêle à feu moyen, versez l'huile, ajoutez le fenouil et les oignons, puis versez le miel. Laissez dorer 20 min à couvert en remuant de temps en temps et en retournant les légumes 2 ou 3 fois.",
      "Pendant ce temps, préparez la pâte. Mélangez les farines et le sel, ajoutez l'huile, l'eau et malaxez. Étalez rapidement la pâte au rouleau sur une feuille de papier sulfurisé.",
      "Quand les légumes sont bien dorés, déposez-les dans un moule à manqué (Ø 25 cm), salez et poivrez. Parsemez de thym.",
      "Recouvrez avec la pâte. Retirez le papier et repliez les bords vers l'intérieur. Enfournez pour 20 min à 200 °C, puis démoulez à l'envers."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 80,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.08 AM (1).jpeg",
      "notes": "Préparation 25 min + cuisson 40 min. Personnes « 4 à 6 »: 5 retenues. Petit conseil: seulement des oignons (sans fenouil), ou ajouter 100 g d'allumettes de bacon si non végétarien. Bon à savoir: la pâte n'est pas très élastique; ne pas la prendre avec les mains mais la retourner avec le papier sur le moule. Moule à manqué Ø 25 cm. Le thym n'a pas de quantité."
    }
  },
  {
    "id": "d1-p78-lasagnes-de-butternut-aux-epinards",
    "name": "Lasagnes de butternut aux épinards",
    "category": "PLAT UNIQUE",
    "types": [
      "Végétarien",
      "Plat unique",
      "Cuisine italienne"
    ],
    "time": 65,
    "servings": 4,
    "ingredients": [
      {
        "name": "Courge butternut",
        "amount": 600,
        "unit": "g",
        "stores": [],
        "note": "Courge butternut (chair)"
      },
      {
        "name": "Épinards hachés",
        "amount": 200,
        "unit": "g",
        "stores": [],
        "note": "Épinards hachés (surgelés)"
      },
      {
        "name": "Chèvre frais",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Chèvre frais (type Chavroux)"
      },
      {
        "name": "Yaourt grec de brebis",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Bûche de chèvre",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Gruyère râpé",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Farine d'orge mondé",
        "amount": 20,
        "unit": "g",
        "stores": [],
        "note": "Farine d'orge mondé (ou farine de pois chiche pour une recette sans gluten)"
      },
      {
        "name": "Boisson végétale",
        "amount": 200,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (cajou ou autre)"
      },
      {
        "name": "Beurre",
        "amount": 10,
        "unit": "g",
        "stores": []
      }
    ],
    "instructions": [
      "Coupez la courge butternut en rondelles fines de 5 mm. Faites-la cuire à l'eau 20 min, jusqu'à ce qu'elle soit tendre. Décongelez les épinards.",
      "Pendant ce temps, préparez la béchamel. Dans une casserole, mélangez la farine avec 1 c. à soupe de boisson végétale (attention aux grumeaux) et ajoutez petit à petit le reste en fouettant. Mettez à feu moyen et fouettez jusqu'à ce que le mélange épaississe. Hors du feu, ajoutez le beurre qui va fondre, puis le yaourt. Salez et poivrez. Mélangez.",
      "Dans un récipient, mélangez les épinards avec le chèvre frais et le yaourt.",
      "Dans un plat à gratin, étalez une fine couche de béchamel, puis déposez une couche de butternut, une couche d'épinards et enfin des lamelles de chèvre. Recommencez 1 fois l'opération. Terminez par une couche de butternut et de la béchamel, puis parsemez de gruyère. Enfournez pour 15 min à 200 °C."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 78,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.08 AM (2).jpeg",
      "notes": "Préparation 30 min + cuisson 35 min. Variante sans gluten: farine de pois chiche à la place de la farine d'orge. Le yaourt est utilisé deux fois (½ dans la farce d'épinards, ½ dans la béchamel): 1 yaourt au total. Gruyère râpé sans quantité précise."
    }
  },
  {
    "id": "d1-p76-curry-de-legumes",
    "name": "Curry de légumes",
    "category": "PLAT UNIQUE",
    "types": [
      "Végétarien",
      "Plat unique",
      "Cuisine indienne"
    ],
    "time": 50,
    "servings": 4,
    "ingredients": [
      {
        "name": "Aubergine",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Courgette",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Épinards",
        "amount": 1,
        "unit": "poignée",
        "stores": []
      },
      {
        "name": "Pois chiches",
        "amount": 400,
        "unit": "g",
        "stores": [],
        "note": "Pois chiches (en conserve)"
      },
      {
        "name": "Œuf",
        "amount": 4,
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
      },
      {
        "name": "Curry",
        "amount": 4,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Coriandre en poudre",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Gingembre",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Crème de coco légère",
        "amount": 150,
        "unit": "ml",
        "stores": []
      },
      {
        "name": "Purée de tomates",
        "amount": 8,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 4,
        "unit": "c. à soupe",
        "stores": []
      }
    ],
    "instructions": [
      "Coupez l'aubergine en petits morceaux et faites-la revenir à la poêle 10 min à couvert avec 3 c. à soupe d'huile et 4 c. à soupe d'eau.",
      "Pendant ce temps, faites durcir les œufs.",
      "Dans une casserole, faites rissoler l'oignon émincé et les courgettes en morceaux 5 min avec le reste d'huile. Ajoutez ensuite l'ail haché, les épinards, les épices et 1 petit verre d'eau. Terminez par l'aubergine cuite à la poêle. Salez et poivrez. Faites mijoter le tout 10 min en remuant.",
      "Ajoutez les pois chiches rincés à l'eau, la crème de coco, la purée de tomates et continuez la cuisson encore 5 à 10 min. Poivrez pour bien rehausser le goût et servez avec les œufs durs."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 76,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.08 AM (3).jpeg",
      "notes": "Section « Plats végétariens et accompagnements ». Préparation 15 min + cuisson 30 à 35 min (35 retenues). #SansGluten. Petit conseil: accompagner de 1 c. à soupe de ktipiti (p. 120) par personne. Crème de coco 15 cl = 150 ml. L'huile est répartie en 3 c. à soupe pour l'aubergine + le reste pour l'oignon et les courgettes (4 au total)."
    }
  },
  {
    "id": "d1-p74-chakchouka-de-haricots-rouges-au-poivron",
    "name": "Chakchouka de haricots rouges au poivron",
    "category": "PLAT UNIQUE",
    "types": [
      "Végétarien",
      "Plat unique",
      "Cuisine méditerranéenne"
    ],
    "time": 28,
    "servings": 4,
    "ingredients": [
      {
        "name": "Haricots rouges",
        "amount": 400,
        "unit": "g",
        "stores": [],
        "note": "Haricots rouges (en conserve)"
      },
      {
        "name": "Poivron",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Poivron (gros, ou mélange de poivrons surgelés)"
      },
      {
        "name": "Huile d'olive",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Tomates concassées",
        "amount": 400,
        "unit": "g",
        "stores": [],
        "note": "Tomates concassées (en conserve avec le jus)"
      },
      {
        "name": "Cumin",
        "amount": 2,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Œuf",
        "amount": 4,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Comté râpé",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Comté râpé (ou gruyère)"
      }
    ],
    "instructions": [
      "Coupez le poivron en lamelles et faites-le revenir dans une poêle huilée 10 min, jusqu'à ce qu'il soit tendre.",
      "Ajoutez les haricots rouges, les tomates et le cumin. Salez et poivrez. Faites réchauffer 5 min.",
      "Dans une autre poêle, faites cuire les œufs au plat et parsemez de comté. Quand le fromage est fondu, déposez les œufs sur les haricots rouges et le poivron."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 74,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.08 AM (4).jpeg",
      "notes": "Préparation 10 min + cuisson 18 min. #SansGluten. Petit conseil: ajouter des oignons ou un peu de haricots verts. Poivron « ou un mélange de poivrons surgelés ». Comté râpé (ou gruyère) sans quantité précise."
    }
  },
  {
    "id": "d1-p72-bowl-fraicheur-et-falafels-maison",
    "name": "Bowl fraîcheur et falafels maison",
    "category": "PLAT UNIQUE",
    "types": [
      "Végétarien",
      "Végétal",
      "Plat unique",
      "Cuisine méditerranéenne"
    ],
    "time": 40,
    "servings": 4,
    "ingredients": [
      {
        "name": "Concombre",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Concombre (petit)"
      },
      {
        "name": "Champignon de Paris",
        "amount": 4,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Radis",
        "amount": 12,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Carotte",
        "amount": 4,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Salade verte",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Coriandre",
        "amount": 0.5,
        "unit": "botte",
        "stores": [],
        "note": "Coriandre (ou persil)"
      },
      {
        "name": "Houmous",
        "amount": 8,
        "unit": "c. à soupe",
        "stores": [],
        "note": "Houmous (voir recette p. 122)"
      },
      {
        "name": "Pois chiches",
        "amount": 250,
        "unit": "g",
        "stores": [],
        "note": "Pois chiches (en conserve)"
      },
      {
        "name": "Gousse d'ail",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Oignon",
        "amount": 0.25,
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
        "name": "Huile d'olive",
        "amount": 4,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Graines de sésame",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Graines de sésame (grillées)"
      }
    ],
    "instructions": [
      "Préparez les falafels. Dans un blender, mixez tous les ingrédients sauf le sésame. Salez et poivrez. Formez des boulettes et roulez-les dans le sésame. Enfournez pour 20 min à 185 °C.",
      "Coupez le concombre en bâtonnets, les champignons et les radis en lamelles, râpez les carottes.",
      "Dans chaque bol, déposez de la salade dans le fond, ajoutez les crudités, puis les falafels ainsi que 2 c. à soupe de houmous. Parsemez de coriandre."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 72,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.09 AM.jpeg",
      "notes": "Préparation 20 min + cuisson 20 min. #SansGluten #Vegan. Utilise le houmous de la page 122 (2 c. à soupe par bol: 8 c. à soupe au total)."
    }
  },
  {
    "id": "d1-p70-soupe-brocoli-et-courgettes",
    "name": "Soupe brocoli et courgettes",
    "category": "SOUPE",
    "types": [
      "Soupe",
      "Végétarien",
      "Végétal",
      "Cuisine française"
    ],
    "time": 35,
    "servings": 4,
    "ingredients": [
      {
        "name": "Brocoli",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Brocoli (bouquet)"
      },
      {
        "name": "Courgette",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Oignon",
        "amount": 0.5,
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
        "name": "Bouillon cube de légumes",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Crème végétale",
        "amount": 100,
        "unit": "ml",
        "stores": [],
        "note": "Crème végétale (avoine, cajou ou soja)"
      },
      {
        "name": "Granola salé",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Granola salé (voir recette ci-dessous)"
      },
      {
        "name": "Chèvre frais",
        "amount": 4,
        "unit": "c. à soupe",
        "stores": [],
        "note": "Chèvre frais (facultatif)"
      },
      {
        "name": "Eau",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Dans une casserole, faites rissoler l'oignon émincé avec l'huile. Ajoutez le brocoli, les courgettes en rondelles et le bouillon cube dissous dans 3 c. à soupe d'eau chaude. Couvrez d'eau jusqu'à un tiers et faites cuire 25 min.",
      "En fin de cuisson, ajoutez la crème végétale, poivrez et mixez. Servez la soupe avec du granola salé dessus et, pour les gourmands, un peu de chèvre frais."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 70,
      "confidence": 0.85,
      "image": "WhatsApp Image 2026-12-11 at 9.57.09 AM (1).jpeg",
      "notes": "Section « Soupes ». Numéro de page non visible, déduit (70) entre les pages 72 et 68. Préparation 10 min + cuisson 25 min. #Vegan (chèvre frais facultatif pour une recette vegan). Crème végétale 10 cl = 100 ml. Utilise le granola salé (voir recette suivante)."
    }
  },
  {
    "id": "d1-p70-granola-sale",
    "name": "Granola salé",
    "category": "APERO",
    "types": [
      "Végétarien",
      "Rapide",
      "Cuisine française"
    ],
    "time": 20,
    "servings": 6,
    "ingredients": [
      {
        "name": "Noix",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Noix de cajou",
        "amount": 20,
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
        "name": "Amandes",
        "amount": 15,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Flocons d'avoine",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Graines de courge",
        "amount": 30,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Graines de sésame",
        "amount": 15,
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
        "name": "Parmesan",
        "amount": 1,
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
        "name": "Huile d'olive",
        "amount": 3,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      }
    ],
    "instructions": [
      "Concassez grossièrement les oléagineux.",
      "Mélangez tous les ingrédients secs, puis ajoutez la moutarde, l'huile, 2 c. à soupe d'eau et du sel, puis mélangez de nouveau.",
      "Enfournez sur une plaque recouverte d'un tapis antiadhésif pour 15 min à 170 °C. Laissez refroidir.",
      "Servez avec vos soupes, légumes et salades et même à l'apéritif."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 70,
      "confidence": 0.8,
      "image": "WhatsApp Image 2026-12-11 at 9.57.09 AM (1).jpeg",
      "notes": "Encadré de la page « Soupe brocoli et courgettes » (numéro de page déduit). Cuisson 15 min à 170 °C; temps de préparation et nombre de portions non indiqués (estimés). Bon à savoir: l'IG du flocon d'avoine augmente à la cuisson mais baisse après refroidissement. Oléagineux 70 g = 20 g de noix + 20 g de noix de cajou + 15 g de noisettes + 15 g d'amandes; graines 45 g = 30 g de courge + 15 g de sésame."
    }
  },
  {
    "id": "d1-p68-soupe-champignons-chou-fleur-et-bleu",
    "name": "Soupe champignons, chou-fleur et bleu",
    "category": "SOUPE",
    "types": [
      "Soupe",
      "Végétarien",
      "Cuisine française"
    ],
    "time": 45,
    "servings": 4,
    "ingredients": [
      {
        "name": "Champignon de Paris",
        "amount": 350,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Chou-fleur",
        "amount": 200,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Fourme d'Ambert",
        "amount": 80,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Oignon",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Oignon (petit)"
      },
      {
        "name": "Gousse d'ail",
        "amount": 0.5,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Cumin",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Crème végétale",
        "amount": 100,
        "unit": "ml",
        "stores": [],
        "note": "Crème végétale (cajou, avoine, soja)"
      },
      {
        "name": "Amandes effilées",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 500,
        "unit": "ml",
        "stores": []
      }
    ],
    "instructions": [
      "Séparez le chou-fleur en bouquets et faites-le cuire à l'eau pendant 15 min.",
      "Coupez les champignons en gros morceaux (réservez-en pour la décoration).",
      "Dans une casserole, mettez le chou-fleur cuit, les champignons, l'oignon et l'ail émincés et le cumin avec 50 cl d'eau. Salez et poivrez. Faites cuire 20 min à feu doux.",
      "Ajoutez le fromage et la crème végétale à la préparation, puis mixez. Ajoutez de l'eau si la texture est trop épaisse.",
      "Servez la soupe parsemée de champignons réservés et éventuellement d'amandes effilées."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 68,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.09 AM (2).jpeg",
      "notes": "Deux recettes sur la même page (l'autre: Soupe butternut, lentilles corail et tomates). Préparation 10 min + cuisson 35 min. Personnes « 3 ou 4 »: 4 retenues. #SansGluten. Crème 10 cl = 100 ml; eau 50 cl = 500 ml."
    }
  },
  {
    "id": "d1-p68-soupe-butternut-lentilles-corail-et-tomates",
    "name": "Soupe butternut, lentilles corail et tomates",
    "category": "SOUPE",
    "types": [
      "Soupe",
      "Végétarien",
      "Végétal",
      "Cuisine indienne"
    ],
    "time": 45,
    "servings": 4,
    "ingredients": [
      {
        "name": "Courge butternut",
        "amount": 400,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Lentilles corail",
        "amount": 150,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Tomates concassées",
        "amount": 400,
        "unit": "g",
        "stores": [],
        "note": "Tomates concassées (avec le jus, en conserve)"
      },
      {
        "name": "Oignon",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Oignon (petit)"
      },
      {
        "name": "Épices indiennes",
        "amount": 2,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Crème de coco légère",
        "amount": 100,
        "unit": "ml",
        "stores": []
      },
      {
        "name": "Amandes effilées",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Coriandre",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Jambon sec",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Jambon sec (facultatif)"
      },
      {
        "name": "Eau",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Dans une casserole, mettez la courge épluchée et coupée en morceaux, les tomates, l'oignon émincé et les épices. Versez de l'eau à hauteur et faites cuire 15 min à feu doux.",
      "Ajoutez les lentilles avec un peu d'eau et faites cuire encore 15 min.",
      "Ajoutez la crème de coco, puis mixez. Salez et poivrez.",
      "Parsemez la soupe d'amandes effilées, de coriandre et éventuellement de morceaux de jambon sec."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 68,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.09 AM (2).jpeg",
      "notes": "Deux recettes sur la même page. Préparation 15 min + cuisson 30 min. #SansGluten #Vegan (sans jambon sec). Variante: remplacer la courge par 2 blancs de poireaux. Crème de coco 10 cl = 100 ml."
    }
  },
  {
    "id": "d1-p66-verrines-de-chia-et-saumon-fume",
    "name": "Verrines de chia et saumon fumé",
    "category": "ENTREE",
    "types": [
      "Poisson",
      "Cuisine française"
    ],
    "time": 45,
    "servings": 4,
    "ingredients": [
      {
        "name": "Graines de chia",
        "amount": 30,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Saumon fumé",
        "amount": 4,
        "unit": "pièce",
        "stores": [],
        "note": "Saumon fumé (tranche)"
      },
      {
        "name": "Lait de coco fluide",
        "amount": 300,
        "unit": "ml",
        "stores": []
      },
      {
        "name": "Fromage frais",
        "amount": 130,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Ciboulette",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Ciboulette (ou autres herbes)"
      },
      {
        "name": "Tomate",
        "amount": 3,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Graines germées",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Mélangez le lait de coco avec le chia à l'aide d'un fouet. Attendez 5 min, puis mélangez de nouveau. Laissez gonfler 30 à 40 min au réfrigérateur. Fouettez ensuite de nouveau pour bien égrainer les graines.",
      "Incorporez le fromage frais au pudding de chia et fouettez vigoureusement jusqu'à obtenir une texture lisse. Salez et poivrez. Parsemez de ciboulette.",
      "Montez les verrines avec une couche de tomates en dés, une couche de crème de chia et une couche de saumon fumé. Décorez éventuellement de graines germées."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 66,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.09 AM (3).jpeg",
      "notes": "Section « Entrées ». Deux recettes sur la même page (l'autre: Biscuits salés au parmesan). Préparation 5 min + repos 40 min. #SansGluten. Lait de coco fluide 30 cl = 300 ml. Le lait de coco peut être remplacé par une autre boisson végétale neutre."
    }
  },
  {
    "id": "d1-p66-biscuits-sales-au-parmesan",
    "name": "Biscuits salés au parmesan",
    "category": "APERO",
    "types": [
      "Végétarien",
      "Rapide",
      "Cuisine italienne"
    ],
    "time": 25,
    "servings": 12,
    "ingredients": [
      {
        "name": "Farine de blé T150",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine d'orge mondé",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Parmesan",
        "amount": 30,
        "unit": "g",
        "stores": [],
        "note": "Parmesan (râpé)"
      },
      {
        "name": "Sel",
        "amount": 1,
        "unit": "pincée",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 25,
        "unit": "g",
        "stores": []
      }
    ],
    "instructions": [
      "Dans un saladier, mélangez la farine de blé, la farine d'orge, le parmesan et le sel. Ajoutez 25 g d'eau et l'huile d'olive. Malaxez avec les mains jusqu'à obtenir une pâte homogène.",
      "Étalez la pâte au rouleau sur 5 mm d'épaisseur. À l'aide d'un cercle à pâtisserie (Ø 8 cm) ou d'un large verre, découpez des disques et posez-les sur une plaque recouverte d'un tapis antiadhésif.",
      "Enfournez pour 15 min environ à 200 °C jusqu'à ce que les biscuits soient dorés. Laissez les biscuits refroidir avant de les déguster."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 66,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.09 AM (3).jpeg",
      "notes": "Deux recettes sur la même page. Préparation 10 min + cuisson 15 min. PORTIONS = 12 biscuits. Suggestions de garnitures: houmous + tomates cerises + basilic; chèvre frais + saumon fumé + tomates cerises; Saint Agur + poire en lamelles."
    }
  },
  {
    "id": "d1-p62-salad-bowl-lentilles-et-orange",
    "name": "Salad bowl lentilles et orange",
    "category": "SALADE",
    "types": [
      "Salade",
      "Végétarien",
      "Cuisine méditerranéenne"
    ],
    "time": 40,
    "servings": 2,
    "ingredients": [
      {
        "name": "Lentilles vertes",
        "amount": 60,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Orange",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Aubergine",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Aubergine (petite)"
      },
      {
        "name": "Champignon de Paris",
        "amount": 4,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Salade verte",
        "amount": 2,
        "unit": "poignée",
        "stores": []
      },
      {
        "name": "Tomates confites",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Chèvre frais",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Vinaigrette",
        "amount": 6,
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
        "name": "Échalote",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Ciboulette",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Graines de sésame",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Faites cuire les lentilles à l'eau pendant 25 min.",
      "Pendant ce temps, coupez l'aubergine en frites. Déposez-les sur une plaque recouverte d'un tapis antiadhésif, badigeonnez d'huile, salez et poivrez. Enfournez pour 20 min à 200 °C.",
      "Coupez les champignons et l'orange en lamelles.",
      "Composez les assiettes avec les lentilles, l'orange, l'aubergine grillée, les champignons, la salade verte et des tomates confites. Déposez au centre du chèvre frais.",
      "Arrosez de vinaigrette et parsemez de morceaux d'échalote, de ciboulette ciselée et de graines de sésame."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 62,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.09 AM (4).jpeg",
      "notes": "Section « Salades ». Préparation 15 min + cuisson 25 min. #SansGluten. Bon à savoir: le fer des lentilles est mieux assimilé grâce à la vitamine C de l'orange; pour une recette rapide, cuire lentilles et aubergine la veille. Tomates confites, huile, échalotes, ciboulette et sésame sans quantité précise."
    }
  },
  {
    "id": "d1-p139-verrines-chia-et-mangue",
    "name": "Verrines chia et mangue",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Végétal",
      "Dessert",
      "Rapide",
      "Cuisine française"
    ],
    "time": 50,
    "servings": 2,
    "ingredients": [
      {
        "name": "Graines de chia",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Mangue surgelée",
        "amount": 2,
        "unit": "pièce",
        "stores": [],
        "note": "Gros morceau de mangue surgelée"
      },
      {
        "name": "Lait d'amande",
        "amount": 190,
        "unit": "g",
        "stores": [],
        "note": "Lait d'amande (ou de coco)"
      },
      {
        "name": "Extrait de vanille",
        "amount": 0.5,
        "unit": "c. à café",
        "stores": [],
        "note": "Extrait de vanille liquide"
      },
      {
        "name": "Crème de coco",
        "amount": 100,
        "unit": "ml",
        "stores": []
      },
      {
        "name": "Fruit de la passion",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Copeaux de noix de coco",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Fouettez le chia avec le lait d'amande, puis ajoutez la vanille. Laissez reposer 5 min. Mélangez de nouveau et réservez 40 min au réfrigérateur.",
      "Fouettez de nouveau pour décoller les graines qui s'agglutinent.",
      "Sortez la mangue du congélateur et laissez-la décongeler un peu, mais pas entièrement. Dans un blender, mixez-la avec la crème de coco.",
      "Montez les verrines avec une couche de crème de mangue, puis une couche de pudding de chia et recommencez une fois. Finissez éventuellement par une fine couche de fruit de la Passion et quelques copeaux de noix de coco."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 139,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.10 AM.jpeg",
      "notes": "Section « Desserts et goûters ». Préparation 10 min + repos 40 min. #Rapide #SansGluten #Vegan. Crème de coco 10 cl = 100 ml. Bon à savoir: le chia est riche en fibres et réduit l'absorption du glucose."
    }
  },
  {
    "id": "d1-p137-mousse-poire-granola-et-sauce-chocolat",
    "name": "Mousse poire, granola et sauce chocolat",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Rapide",
      "Cuisine française"
    ],
    "time": 20,
    "servings": 4,
    "ingredients": [
      {
        "name": "Poires au sirop",
        "amount": 225,
        "unit": "g",
        "stores": [],
        "note": "Poires au sirop (rincées)"
      },
      {
        "name": "Mascarpone",
        "amount": 220,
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
        "name": "Miel d'acacia",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Granola sucré",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Granola sucré (voir recette suivante)"
      },
      {
        "name": "Chocolat noir",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 70 % de cacao)"
      },
      {
        "name": "Boisson végétale",
        "amount": 40,
        "unit": "g",
        "stores": []
      }
    ],
    "instructions": [
      "Préparez la mousse de poire. Séparez le jaune du blanc d'œuf. Mélangez le jaune avec le miel et le mascarpone. Dans un bol, montez le blanc en neige, puis incorporez-le délicatement. Rincez les poires, puis écrasez-les à la fourchette. Ajoutez-les délicatement au mélange. Réservez au frais.",
      "Préparez la sauce chocolat à la dernière minute. Dans un petit bol, cassez le chocolat en carrés et versez la boisson végétale. Faites fondre quelques secondes au micro-ondes.",
      "Montez les verrines avec une couche de mousse poire et une couche de granola, puis nappez de la sauce chocolat tiède."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 137,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.10 AM (1).jpeg",
      "notes": "Section « Desserts et goûters ». Préparation 15 à 20 min (20 retenues) + cuisson quelques secondes (sauce au micro-ondes). #Rapide. Mascarpone: 220 g (ou 120 g + 100 g de fromage blanc pour une version plus légère). Petit conseil: granola du commerce à moins de 10 % de sucre si pressé. Le granola sucré est détaillé dans une recette séparée."
    }
  },
  {
    "id": "d1-p137-granola-sucre",
    "name": "Granola sucré",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Petit-déjeuner",
      "Rapide"
    ],
    "time": 22,
    "servings": 6,
    "ingredients": [
      {
        "name": "Noisettes",
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Amandes",
        "amount": 30,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Flocons d'avoine",
        "amount": 75,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Graines de tournesol",
        "amount": 35,
        "unit": "g",
        "stores": [],
        "note": "Graines de tournesol et de courge"
      },
      {
        "name": "Huile de coco désodorisée",
        "amount": 30,
        "unit": "g",
        "stores": [],
        "note": "Huile de coco (désodorisée ou non)"
      },
      {
        "name": "Miel d'acacia",
        "amount": 20,
        "unit": "g",
        "stores": [],
        "note": "Miel d'acacia (ou sirop d'agave)"
      }
    ],
    "instructions": [
      "Concassez grossièrement les oléagineux, puis mélangez-les avec les flocons d'avoine et les graines.",
      "Versez l'huile de coco fondue et le miel, puis mélangez en tassant les ingrédients.",
      "Répartissez le granola sur une plaque recouverte d'un tapis antiadhésif. Enfournez pour 12 min à 170 °C, jusqu'à ce qu'il soit juste doré. Laissez refroidir."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 137,
      "confidence": 0.85,
      "image": "WhatsApp Image 2026-12-11 at 9.57.10 AM (1).jpeg",
      "notes": "Encadré de la page « Mousse poire, granola et sauce chocolat ». Pour 230 g de granola. Cuisson 12 min à 170 °C; temps de préparation et nombre de portions non indiqués (estimés). Oléagineux 70 g = 40 g de noisettes + 30 g d'amandes; graines 35 g = tournesol et courge."
    }
  },
  {
    "id": "d1-p135-bowl-cake-du-petit-dejeuner",
    "name": "Bowl cake du petit déjeuner",
    "category": "PETIT-DÉJEUNER",
    "types": [
      "Végétarien",
      "Petit-déjeuner",
      "Rapide",
      "Cuisine américaine"
    ],
    "time": 7,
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
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Flocons d'avoine",
        "amount": 10,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Levure chimique",
        "amount": 0.5,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Œuf",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Boisson végétale",
        "amount": 30,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (cajou ou autre)"
      },
      {
        "name": "Compote de pomme",
        "amount": 75,
        "unit": "g",
        "stores": [],
        "note": "Compote de pomme (sans sucre ajouté, ou banane écrasée)"
      },
      {
        "name": "Fruits rouges",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Menthe",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Dans un bol, mélangez le son d'avoine, les amandes en poudre, les flocons d'avoine et la levure. Ajoutez l'œuf et mélangez.",
      "Versez la boisson végétale et la compote. Fouettez à la fourchette.",
      "Faites cuire au micro-ondes 2 min et 10 secondes à 850 W. Attendez quelques minutes avant de démouler sur l'envers. Décorez de fruits rouges et de menthe."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 135,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.10 AM (2).jpeg",
      "notes": "Section « Desserts et goûters ». Préparation 5 min + cuisson 2 min (2 min 10 s au micro-ondes à 850 W). #Rapide. Petit conseil: choisir ses fruits et remplacer la compote (ou banane) par un yaourt végétal avec un filet de miel d'acacia."
    }
  },
  {
    "id": "d1-p133-pate-pour-crepes-sucrees",
    "name": "Pâte pour crêpes sucrées",
    "category": "PÂTE",
    "types": [
      "Végétarien",
      "Dessert",
      "Petit-déjeuner",
      "Rapide",
      "Cuisine française"
    ],
    "time": 15,
    "servings": 9,
    "ingredients": [
      {
        "name": "Farine d'orge mondé",
        "amount": 150,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine de pois chiche",
        "amount": 100,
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
        "name": "Œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Boisson végétale",
        "amount": 300,
        "unit": "ml",
        "stores": [],
        "note": "Boisson végétale (cajou, avoine, soja...)"
      },
      {
        "name": "Arôme fleur d'oranger",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 300,
        "unit": "ml",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Huile d'olive (pour la cuisson)"
      }
    ],
    "instructions": [
      "Mélangez les farines et le sel, puis ajoutez les œufs un à un, la boisson végétale et l'eau. La pâte doit être lisse et assez fluide.",
      "Répartissez une louche de pâte dans une poêle huilée bien chaude et faites cuire 2 à 3 min de chaque côté. Renouvelez l'opération jusqu'à épuisement de la pâte."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 133,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.10 AM (3).jpeg",
      "notes": "Deux recettes sur la même page (l'autre: Gaufres). Préparation 10 min + cuisson 5 min par crêpe (2 à 3 min de chaque côté). PORTIONS = 9 crêpes. #Rapide. Variante: après avoir retourné la crêpe, ajouter 2 carrés de chocolat noir à 70 % ou une autre garniture. Boisson végétale et eau: 30 cl chacune = 300 ml."
    }
  },
  {
    "id": "d1-p133-gaufres",
    "name": "Gaufres",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Petit-déjeuner",
      "Rapide",
      "Cuisine belge"
    ],
    "time": 15,
    "servings": 8,
    "ingredients": [
      {
        "name": "Farine d'orge mondé",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine de blé T150",
        "amount": 50,
        "unit": "g",
        "stores": []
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
        "note": "Sachet de levure chimique"
      },
      {
        "name": "Boisson végétale",
        "amount": 300,
        "unit": "ml",
        "stores": [],
        "note": "Boisson végétale (avoine ou autre)"
      },
      {
        "name": "Huile de coco désodorisée",
        "amount": 40,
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
        "name": "Banane",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Banane (petite)"
      }
    ],
    "instructions": [
      "Mélangez les farines, les amandes en poudre et la levure. Ajoutez la boisson végétale et l'huile fondue, puis les œufs. Battez le tout.",
      "Écrasez la banane et incorporez-la au mélange. Faites cuire les gaufres 5 min dans un gaufrier."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 133,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.10 AM (3).jpeg",
      "notes": "Deux recettes sur la même page. Préparation 10 min + cuisson 5 min au gaufrier. PORTIONS = 8 gaufres. #Rapide. Petit conseil: sans banane, la remplacer par 20 g de sucre de coco; accompagner de pépites de chocolat noir et de lamelles de banane. Boisson végétale 30 cl = 300 ml."
    }
  },
  {
    "id": "d1-p131-cake-facon-pain-d-epice-au-chocolat",
    "name": "Cake façon pain d'épice au chocolat",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Petit-déjeuner",
      "Rapide",
      "Cuisine française"
    ],
    "time": 45,
    "servings": 8,
    "ingredients": [
      {
        "name": "Pépites de chocolat noir",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Lait d'amande",
        "amount": 150,
        "unit": "ml",
        "stores": [],
        "note": "Lait d'amande (ou autre)"
      },
      {
        "name": "Miel d'acacia",
        "amount": 30,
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
        "name": "Beurre",
        "amount": 100,
        "unit": "g",
        "stores": [],
        "note": "Beurre (ou 90 g d'huile)"
      },
      {
        "name": "Farine de blé T150",
        "amount": 120,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine d'orge mondé",
        "amount": 80,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Levure chimique",
        "amount": 0.5,
        "unit": "pièce",
        "stores": [],
        "note": "Sachet de levure chimique"
      },
      {
        "name": "Sel",
        "amount": 1,
        "unit": "pincée",
        "stores": []
      },
      {
        "name": "Anis étoilé",
        "amount": 3,
        "unit": "c. à café",
        "stores": [],
        "note": "Anis étoilé (en poudre)"
      },
      {
        "name": "Cannelle",
        "amount": 2,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Cardamome",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Gingembre",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      }
    ],
    "instructions": [
      "Dans une casserole, faites chauffer le lait d'amande à feu doux avec le miel et le sirop d'agave. Fouettez, puis éteignez le feu quand le miel et le sirop d'agave sont bien dissous. Ajoutez le beurre et mélangez jusqu'à ce qu'il soit entièrement fondu.",
      "Dans un récipient, mélangez les farines, la levure, le sel et les épices. Ajoutez les œufs un par un et mélangez. Versez petit à petit le mélange au lait d'amande en remuant. Quand la pâte est bien homogène, ajoutez les pépites de chocolat.",
      "Versez la pâte dans un moule à cake (24 cm de long) beurré et enfournez pour 30 à 35 min à 185 °C."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 131,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.12 AM.jpeg",
      "notes": "Préparation 10 min + cuisson 30 à 35 min (35 retenues). #Rapide. Lait d'amande 15 cl = 150 ml. Beurre 100 g (ou 90 g d'huile). Miel 30 g + sirop d'agave 20 g (ou 50 g de l'un ou de l'autre)."
    }
  },
  {
    "id": "d1-p127-carrot-cake",
    "name": "Carrot cake",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine américaine"
    ],
    "time": 50,
    "servings": 8,
    "ingredients": [
      {
        "name": "Carotte",
        "amount": 200,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine de blé T150",
        "amount": 45,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine d'orge mondé",
        "amount": 30,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Levure chimique",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Sachet de levure chimique"
      },
      {
        "name": "Sel",
        "amount": 1,
        "unit": "pincée",
        "stores": []
      },
      {
        "name": "Amandes en poudre",
        "amount": 70,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Noisettes en poudre",
        "amount": 60,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Sucre de coco",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Cannelle",
        "amount": 0.5,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Gingembre",
        "amount": 0.25,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Boisson végétale",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (cajou ou avoine)"
      },
      {
        "name": "Huile végétale",
        "amount": 75,
        "unit": "g",
        "stores": [],
        "note": "Huile végétale (type Isio 4)"
      },
      {
        "name": "Purée de noisette",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Fromage frais",
        "amount": 3,
        "unit": "c. à café",
        "stores": [],
        "note": "Fromage frais (type St Môret, cuillères bombées)"
      },
      {
        "name": "Beurre de cacahuète",
        "amount": 2,
        "unit": "c. à café",
        "stores": [],
        "note": "Beurre de cacahuète (cuillères bombées)"
      },
      {
        "name": "Sirop d'agave",
        "amount": 15,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Noix de pécan",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Noix de pécan (ou autres fruits secs)"
      }
    ],
    "instructions": [
      "Mélangez les ingrédients secs (farines, levure, sel, amandes et noisettes en poudre, sucre de coco, épices), puis ajoutez les œufs au centre et mélangez. Versez la boisson végétale, l'huile et la purée de noisette, mélangez bien.",
      "Râpez les carottes et incorporez-les à la pâte.",
      "Versez la pâte dans un moule à cake (24 cm de long) beurré et enfournez pour 30 à 35 min à 200 °C.",
      "Préparez le glaçage en mélangeant énergiquement tous les ingrédients sauf les noix de pécan. Étalez-le sur le cake refroidi. Une fine couche suffit, car le beurre de cacahuète est vite écœurant. Décorez de noix de pécan."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 127,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.12 AM (1).jpeg",
      "notes": "Section « Desserts et goûters ». Préparation 15 min + cuisson 30 à 35 min (35 retenues). Glaçage: étaler une fine couche seulement (le beurre de cacahuète est vite écœurant). Huile végétale type Isio 4."
    }
  },
  {
    "id": "d1-p123-creme-de-courgette",
    "name": "Crème de courgette",
    "category": "SAUCE",
    "types": [
      "Végétarien",
      "Rapide",
      "Cuisine italienne"
    ],
    "time": 10,
    "servings": 4,
    "ingredients": [
      {
        "name": "Courgette",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Courgette (grosse)"
      },
      {
        "name": "Gousse d'ail",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Parmesan",
        "amount": 3,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Yaourt grec de brebis",
        "amount": 3,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Amandes en poudre",
        "amount": 30,
        "unit": "g",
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
      "Coupez la courgette en cubes. Faites-la cuire avec un fond d'eau 5 min au micro-ondes à 850 W. Mélangez à mi-cuisson. Égouttez la courgette dans une passoire.",
      "Dans un blender, mettez la courgette, l'ail, le parmesan, le yaourt, l'huile, les amandes en poudre et du basilic. Mixez."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 123,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.14 AM.jpeg",
      "notes": "Section « Sauces et crèmes d'accompagnement ». Trois recettes sur la même page (Crème chaude de potimarron, Sauce chaude au fromage bleu). Préparation 5 min + cuisson 5 min. Personnes « 3 ou 4 »: 4 retenues. #SansGluten #Rapide. Idéal pour accompagner des pâtes, une salade composée ou des tomates à la mozzarella."
    }
  },
  {
    "id": "d1-p123-creme-chaude-de-potimarron",
    "name": "Crème chaude de potimarron",
    "category": "SAUCE",
    "types": [
      "Végétarien",
      "Rapide",
      "Cuisine française"
    ],
    "time": 25,
    "servings": 2,
    "ingredients": [
      {
        "name": "Potimarron",
        "amount": 230,
        "unit": "g",
        "stores": [],
        "note": "Potimarron (ou potiron)"
      },
      {
        "name": "Crème végétale",
        "amount": 45,
        "unit": "g",
        "stores": [],
        "note": "Crème végétale (cajou ou avoine)"
      },
      {
        "name": "Parmesan",
        "amount": 25,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Curcuma",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Cumin",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Faites cuire le potimarron en cubes à l'eau pendant 15 min.",
      "Mixez tous les ingrédients dans un blender. Salez et poivrez."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 123,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.14 AM.jpeg",
      "notes": "Trois recettes sur la même page. Préparation 10 min + cuisson 15 min. #Rapide #SansGluten. Idéal comme sauce pour accompagner des pâtes. Curcuma et cumin « à doser selon votre goût »."
    }
  },
  {
    "id": "d1-p123-sauce-chaude-au-fromage-bleu",
    "name": "Sauce chaude au fromage bleu",
    "category": "SAUCE",
    "types": [
      "Végétarien",
      "Rapide",
      "Cuisine française"
    ],
    "time": 4,
    "servings": 2,
    "ingredients": [
      {
        "name": "Fourme d'Ambert",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Fourme d'Ambert (ou Saint Agur ou roquefort)"
      },
      {
        "name": "Crème végétale",
        "amount": 100,
        "unit": "g",
        "stores": [],
        "note": "Crème végétale (soja, avoine ou cajou)"
      }
    ],
    "instructions": [
      "Dans un bol, mettez le fromage en petits morceaux et la crème végétale, puis faites chauffer au micro-ondes 20 secondes. Mélangez et poivrez."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 123,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.14 AM.jpeg",
      "notes": "Trois recettes sur la même page. Préparation 3 min + cuisson 20 secondes. #Rapide #SansGluten. Idéal avec des pâtes de sarrasin ou de légumineuses et même sur du poisson blanc."
    }
  },
  {
    "id": "d1-p121-creme-de-sardine",
    "name": "Crème de sardine",
    "category": "SAUCE",
    "types": [
      "Poisson",
      "Rapide",
      "Cuisine française"
    ],
    "time": 5,
    "servings": 4,
    "ingredients": [
      {
        "name": "Sardines",
        "amount": 200,
        "unit": "g",
        "stores": [],
        "note": "Sardines sans huile en conserve"
      },
      {
        "name": "Ricotta",
        "amount": 200,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Échalote",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Échalote (petite)"
      },
      {
        "name": "Huile d'olive",
        "amount": 2,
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
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Basilic",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Basilic (ou ciboulette)"
      }
    ],
    "instructions": [
      "Mixez tous les ingrédients sauf le basilic dans un blender.",
      "Ajoutez 1 à 2 c. à soupe d'eau si le mélange est trop épais. Salez et poivrez. Parsemez de basilic ciselé."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 121,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.16 AM.jpeg",
      "notes": "Deux recettes sur la même page (l'autre: Pesto d'épinards). Préparation 5 min. #Rapide #SansGluten. Idéal sur des crackers en apéritif ou pour accompagner des salades, farcir des tomates."
    }
  },
  {
    "id": "d1-p121-pesto-d-epinards",
    "name": "Pesto d'épinards",
    "category": "SAUCE",
    "types": [
      "Végétarien",
      "Rapide",
      "Cuisine italienne"
    ],
    "time": 10,
    "servings": 4,
    "ingredients": [
      {
        "name": "Épinards",
        "amount": 140,
        "unit": "g",
        "stores": [],
        "note": "Épinards frais"
      },
      {
        "name": "Crème végétale",
        "amount": 40,
        "unit": "g",
        "stores": [],
        "note": "Crème végétale (cajou, soja ou avoine)"
      },
      {
        "name": "Amandes en poudre",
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
        "name": "Huile d'olive",
        "amount": 4,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Jus de citron",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Gousse d'ail",
        "amount": 0.5,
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
      "Lavez et équeutez les épinards. Mixez tous les ingrédients dans un blender. Salez et poivrez."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 121,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.16 AM.jpeg",
      "notes": "Deux recettes sur la même page. Préparation 10 min. #Rapide #SansGluten. Idéal sur des pâtes, pour accompagner une salade."
    }
  },
  {
    "id": "d1-p119-petits-pains-express",
    "name": "Petits pains express",
    "category": "PAIN",
    "types": [
      "Végétarien",
      "Rapide",
      "Cuisine française"
    ],
    "time": 35,
    "servings": 4,
    "ingredients": [
      {
        "name": "Farine d'épeautre T150",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine d'orge mondé",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Levure chimique",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Sachet de levure chimique"
      },
      {
        "name": "Sel",
        "amount": 1,
        "unit": "pincée",
        "stores": [],
        "note": "Sel (grosse)"
      },
      {
        "name": "Yaourt grec de brebis",
        "amount": 180,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Œuf",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Gruyère râpé",
        "amount": 1,
        "unit": "poignée",
        "stores": []
      },
      {
        "name": "Graines de sésame",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Graines de sésame (grillées)"
      }
    ],
    "instructions": [
      "Mélangez les farines, la levure et le sel. Ajoutez le yaourt et l'huile. Malaxez avec les mains.",
      "Séparez le jaune du blanc d'œuf. Réservez le jaune, puis montez le blanc en neige et incorporez-le délicatement. Ajoutez le gruyère et mélangez. La pâte est un peu collante.",
      "Déposez 4 tas de pâte sur une plaque recouverte d'un tapis antiadhésif. Faites en sorte de les arrondir. Badigeonnez de jaune d'œuf et parsemez de graines de sésame. Enfournez pour 25 min à 180 °C."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 119,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.17 AM.jpeg",
      "notes": "Section « Pâtes à tarte, à pizza, à crumble et pains ». Préparation 10 min + cuisson 25 min. « 3 à 4 petits pains »: 4 retenus. Petit conseil: possible d'utiliser ces pains pour réaliser des burgers ou une pâte à pizza."
    }
  },
  {
    "id": "d1-p117-pate-pour-crumble-sale",
    "name": "Pâte pour crumble salé",
    "category": "PÂTE",
    "types": [
      "Végétarien",
      "Rapide",
      "Cuisine française"
    ],
    "time": 5,
    "servings": 1,
    "ingredients": [
      {
        "name": "Farine de blé T150",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Noisettes",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Noisettes (concassées)"
      },
      {
        "name": "Parmesan",
        "amount": 30,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Huile d'olive (ou beurre fondu)"
      }
    ],
    "instructions": [
      "Mélangez la farine, les noisettes concassées et le parmesan. Salez et poivrez.",
      "Versez l'huile et malaxez à la main pour obtenir une texture sableuse."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 117,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.17 AM (1).jpeg",
      "notes": "Section « Pâtes à tarte, à pizza, à crumble et pains ». Deux recettes sur la même page (l'autre: Pâte à pizza). PORTIONS = 1 pâte. #Rapide. Bon à savoir: convient pour tous les légumes; recouvrir des légumes précuits, parsemer de thym et enfourner 20 min à 180 °C."
    }
  },
  {
    "id": "d1-p117-pate-a-pizza",
    "name": "Pâte à pizza",
    "category": "PÂTE",
    "types": [
      "Végétarien",
      "Végétal",
      "Cuisine italienne"
    ],
    "time": 85,
    "servings": 1,
    "ingredients": [
      {
        "name": "Farine de blé T150",
        "amount": 150,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine d'orge mondé",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Son d'avoine",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Sel",
        "amount": 2,
        "unit": "pincée",
        "stores": []
      },
      {
        "name": "Levure de boulanger déshydratée",
        "amount": 1.5,
        "unit": "pièce",
        "stores": [],
        "note": "Sachet de levure de boulanger déshydratée (ou 25 g de levure fraîche)"
      },
      {
        "name": "Eau",
        "amount": 150,
        "unit": "ml",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      }
    ],
    "instructions": [
      "Délayez la levure déshydratée dans 3 c. à soupe d'eau tiède et attendez 10 min.",
      "Mélangez les farines, le son d'avoine et le sel. Ajoutez l'eau et l'huile, puis enfin la levure réhydratée. Pétrissez. Rajoutez un peu d'eau si la pâte est trop sèche ou de la farine si elle est trop collante.",
      "Laissez reposer 40 min sous un torchon à température ambiante. Étalez la pâte assez finement et attendez encore 20 min sous le torchon."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 117,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.17 AM (1).jpeg",
      "notes": "Deux recettes sur la même page. Préparation 10 à 15 min (15 retenues) + repos 1 h 10. PORTIONS = 1 pâte. Eau 15 cl = 150 ml (+ 3 c. à soupe d'eau tiède pour délayer la levure)."
    }
  },
  {
    "id": "d1-p113-cake-aux-courgettes-chevre-et-jambon",
    "name": "Cake aux courgettes, chèvre et jambon",
    "category": "PLAT UNIQUE",
    "types": [
      "Viande",
      "Plat unique",
      "Cuisine française"
    ],
    "time": 115,
    "servings": 8,
    "ingredients": [
      {
        "name": "Courgette",
        "amount": 3,
        "unit": "pièce",
        "stores": [],
        "note": "Courgette (petite)"
      },
      {
        "name": "Bûche de chèvre",
        "amount": 0.5,
        "unit": "pièce",
        "stores": [],
        "note": "Bûche de chèvre (ou autre fromage)"
      },
      {
        "name": "Jambon",
        "amount": 75,
        "unit": "g",
        "stores": [],
        "note": "Jambon (dés)"
      },
      {
        "name": "Farine de blé T150",
        "amount": 80,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine d'épeautre T150",
        "amount": 50,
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
        "name": "Levure chimique",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Sachet de levure chimique (11 g)"
      },
      {
        "name": "Œuf",
        "amount": 3,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 5,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Boisson végétale",
        "amount": 130,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale neutre (cajou, avoine ou soja)"
      }
    ],
    "instructions": [
      "Coupez les courgettes en petits morceaux et faites-les cuire 10 min dans une poêle huilée jusqu'à ce qu'elles soient juste fondantes.",
      "Mélangez les farines, le son d'avoine et la levure. Incorporez les œufs un à un. Versez l'huile d'olive, puis la boisson végétale. Salez et poivrez.",
      "Ajoutez les courgettes, le chèvre en petits morceaux et les dés de jambon.",
      "Versez la préparation dans un moule à cake (24 cm de long) et enfournez pour 30 min à 200 °C. Laissez refroidir, puis mettez 1 h au réfrigérateur avant de démouler."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 113,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.18 AM.jpeg",
      "notes": "Section « Galettes, gaufres et cakes salés ». Préparation 15 min + cuisson 40 min (30 min au four + 10 min de cuisson des courgettes) + repos 1 h. Huile d'olive: 5 c. à soupe dans la pâte (+ un peu pour cuire les courgettes)."
    }
  },
  {
    "id": "d1-p111-crepes-salees",
    "name": "Crêpes salées",
    "category": "PÂTE",
    "types": [
      "Végétarien",
      "Rapide",
      "Cuisine française"
    ],
    "time": 10,
    "servings": 7,
    "ingredients": [
      {
        "name": "Farine de sarrasin",
        "amount": 300,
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
        "name": "Boisson végétale",
        "amount": 300,
        "unit": "ml",
        "stores": [],
        "note": "Boisson végétale (avoine, cajou ou soja)"
      },
      {
        "name": "Eau",
        "amount": 300,
        "unit": "ml",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Huile d'olive (pour la cuisson)"
      }
    ],
    "instructions": [
      "Dans un récipient, mettez la farine et creusez un trou au milieu. Cassez les œufs dedans et mélangez doucement au centre. Versez 10 cl de boisson végétale, puis mélangez.",
      "Progressivement, ajoutez le reste de boisson et l'eau. Mélangez pour obtenir une pâte fluide. Salez et poivrez.",
      "Faites cuire les crêpes dans une poêle huilée et garnissez-les comme vous voulez : jambon, fromage, légumes, œuf..."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 111,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.19 AM.jpeg",
      "notes": "Deux recettes sur la même page (l'autre: Gaufres de potiron). Préparation 5 min + cuisson 5 min. Quantité « 7 ou 8 »: 7 retenues. #Rapide #SansGluten. Boisson végétale et eau: 30 cl chacune = 300 ml. Garnitures au choix: jambon, fromage, légumes, œuf."
    }
  },
  {
    "id": "d1-p111-gaufres-de-potiron",
    "name": "Gaufres de potiron",
    "category": "APERO",
    "types": [
      "Végétarien",
      "Rapide",
      "Cuisine française"
    ],
    "time": 15,
    "servings": 7,
    "ingredients": [
      {
        "name": "Purée de potiron",
        "amount": 300,
        "unit": "g",
        "stores": [],
        "note": "Purée de potiron (nature)"
      },
      {
        "name": "Farine de blé T150",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine d'orge mondé",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Levure chimique",
        "amount": 0.5,
        "unit": "pièce",
        "stores": [],
        "note": "Sachet de levure chimique"
      },
      {
        "name": "Œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Boisson végétale",
        "amount": 60,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (cajou, avoine...)"
      },
      {
        "name": "Chèvre frais",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Chèvre frais (ou fromage frais neutre)"
      },
      {
        "name": "Margarine",
        "amount": 40,
        "unit": "g",
        "stores": [],
        "note": "Margarine (ou beurre)"
      }
    ],
    "instructions": [
      "Mélangez les farines avec la levure et creusez un trou au centre. Cassez-y les œufs et mélangez délicatement. Ajoutez la boisson végétale, le fromage, puis la margarine fondue et mélangez bien entre chaque apport. Salez et poivrez.",
      "Incorporez la purée de potiron à la pâte.",
      "Faites cuire les gaufres 5 min dans un gaufrier huilé."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 111,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.19 AM.jpeg",
      "notes": "Deux recettes sur la même page. Préparation 10 min + cuisson 5 min par gaufre. Quantité « 7 ou 8 »: 7 retenues. Bon à savoir: ces gaufres mettent plus de temps à cuire que des gaufres classiques; chauffer longtemps avant de les soulever et ne pas remplir entièrement le moule, juste le centre. À déguster nature, en version salée (œuf au plat, salade, avocat) ou sucrée (pépites de chocolat noir, fruits) ou en pancakes."
    }
  },
  {
    "id": "d1-p109-steaks-d-aubergine",
    "name": "Steaks d'aubergine",
    "category": "PLAT UNIQUE",
    "types": [
      "Végétarien",
      "Végétal",
      "Plat unique",
      "Cuisine française"
    ],
    "time": 42,
    "servings": 4,
    "ingredients": [
      {
        "name": "Aubergine",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Aubergine (grosse)"
      },
      {
        "name": "Oignon",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Gousse d'ail",
        "amount": 0.5,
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
        "name": "Boisson végétale",
        "amount": 45,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (avoine ou autre)"
      },
      {
        "name": "Son d'avoine",
        "amount": 35,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Levure maltée",
        "amount": 20,
        "unit": "g",
        "stores": [],
        "note": "Levure maltée (ou à défaut du son d'avoine)"
      }
    ],
    "instructions": [
      "Faites rissoler l'oignon et l'ail émincés dans une poêle avec 1 c. à soupe d'huile 2 min à feu moyen.",
      "Épluchez et coupez l'aubergine en tout petits dés. Ajoutez-la et faites cuire 10 min avec 2 c. à soupe d'huile à couvert en remuant de temps en temps.",
      "Pendant ce temps, mélangez la boisson végétale, le son d'avoine et la levure maltée. Salez et poivrez. Dès que l'aubergine est cuite, ajoutez-la et mélangez.",
      "Sur une plaque perforée recouverte d'un tapis antiadhésif, déposez 4 tas en forme de steak. Enfournez pour 15 min à 210 °C."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 109,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.21 AM.jpeg",
      "notes": "Préparation 15 min + cuisson 27 min. QUANTITÉ = 4 steaks. #Vegan. Petit conseil: accompagner d'une sauce blanche (yaourt, moutarde et ciboulette). Levure maltée 20 g (ou à défaut du son d'avoine)."
    }
  },
  {
    "id": "d1-p105-curry-de-poisson-aux-petits-pois",
    "name": "Curry de poisson aux petits pois",
    "category": "PLAT UNIQUE",
    "types": [
      "Poisson",
      "Plat unique",
      "Rapide",
      "Cuisine indienne"
    ],
    "time": 30,
    "servings": 4,
    "ingredients": [
      {
        "name": "Poisson blanc",
        "amount": 2,
        "unit": "pièce",
        "stores": [],
        "note": "Poisson blanc (pavé)"
      },
      {
        "name": "Saumon",
        "amount": 2,
        "unit": "pièce",
        "stores": [],
        "note": "Saumon (pavé)"
      },
      {
        "name": "Petits pois",
        "amount": 100,
        "unit": "g",
        "stores": [],
        "note": "Petits pois (cuits)"
      },
      {
        "name": "Poivron",
        "amount": 80,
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
        "name": "Curry",
        "amount": 2,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Gingembre",
        "amount": 1,
        "unit": "c. à café",
        "stores": [],
        "note": "Gingembre (en poudre)"
      },
      {
        "name": "Crème de coco légère",
        "amount": 200,
        "unit": "ml",
        "stores": []
      },
      {
        "name": "Jus de citron",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Dans une poêle, faites rissoler l'oignon, l'ail et le poivron en lamelles 10 min avec l'huile. Le poivron doit être tendre. Ajoutez les épices.",
      "Coupez les poissons en petits morceaux et ajoutez-les dans la poêle et laissez cuire 3 min. Versez la crème de coco et faites chauffer 2 min à feu doux.",
      "Ajoutez du jus de citron et les petits pois. Salez et poivrez. Faites mijoter 5 min à feu doux."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 105,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.22 AM.jpeg",
      "notes": "Préparation 10 min + cuisson 20 min. Personnes « 4 ou 5 »: 4 retenues. #Rapide #SansGluten. Servir nature ou avec du quinoa, du riz complet, sauvage ou basmati; petits pois remplaçables par des épinards. Crème de coco 20 cl = 200 ml."
    }
  },
  {
    "id": "d1-p103-saint-jacques-aux-lentilles-corail-et-asperges",
    "name": "Saint-Jacques aux lentilles corail et asperges",
    "category": "PLAT UNIQUE",
    "types": [
      "Poisson",
      "Plat unique",
      "Cuisine française"
    ],
    "time": 30,
    "servings": 4,
    "ingredients": [
      {
        "name": "Noix de Saint-Jacques",
        "amount": 16,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Lentilles corail",
        "amount": 200,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Asperge",
        "amount": 12,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Jambon cru",
        "amount": 2,
        "unit": "pièce",
        "stores": [],
        "note": "Jambon cru (tranche)"
      },
      {
        "name": "Crème de coco légère",
        "amount": 250,
        "unit": "ml",
        "stores": []
      },
      {
        "name": "Parmesan",
        "amount": 5,
        "unit": "c. à soupe",
        "stores": [],
        "note": "Parmesan (râpé, + quelques copeaux)"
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
      }
    ],
    "instructions": [
      "Faites cuire séparément les lentilles et les asperges épluchées à l'eau. Comptez 12 min pour la cuisson des lentilles et 15 min pour les asperges.",
      "Dans un récipient, mélangez les lentilles avec 10 cl de crème de coco et le parmesan râpé. Salez et poivrez.",
      "Faites sauter les saint-jacques à la poêle 1 min de chaque côté avec l'ail haché et l'huile. En fin de cuisson, ajoutez 10 cl de crème de coco et faites chauffer quelques secondes.",
      "Déposez dans chaque assiette les lentilles, 3 asperges, 4 saint-jacques, puis ajoutez une demi-tranche de jambon en morceaux, du poivre et des copeaux de parmesan."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 103,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.22 AM (1).jpeg",
      "notes": "Section « Plats avec viande ou poisson ». Préparation 15 min + cuisson 15 min. #SansGluten. Crème de coco 25 cl = 250 ml (10 cl dans les lentilles + 10 cl pour les saint-jacques selon le texte, soit 20 cl utilisés: à vérifier). Ne pas cuire trop longtemps les lentilles; la cuisson des saint-jacques doit être rapide (cœur légèrement translucide)."
    }
  },
  {
    "id": "d1-p101-cabillaud-a-la-mangue-haricots-rouges-et-coco",
    "name": "Cabillaud à la mangue, haricots rouges et coco",
    "category": "PLAT UNIQUE",
    "types": [
      "Poisson",
      "Plat unique",
      "Cuisine indienne"
    ],
    "time": 25,
    "servings": 4,
    "ingredients": [
      {
        "name": "Cabillaud",
        "amount": 4,
        "unit": "pièce",
        "stores": [],
        "note": "Cabillaud (morceau)"
      },
      {
        "name": "Mangue",
        "amount": 0.5,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Haricots rouges",
        "amount": 300,
        "unit": "g",
        "stores": [],
        "note": "Haricots rouges (en conserve)"
      },
      {
        "name": "Crème de coco légère",
        "amount": 200,
        "unit": "ml",
        "stores": []
      },
      {
        "name": "Tomates concassées",
        "amount": 400,
        "unit": "g",
        "stores": [],
        "note": "Tomates concassées (en conserve avec le jus)"
      },
      {
        "name": "Échalote",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Gousse d'ail",
        "amount": 1.5,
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
        "name": "Curcuma",
        "amount": 2,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Gingembre",
        "amount": 2,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Coriandre en poudre",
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
        "name": "Copeaux de noix de coco",
        "amount": 2,
        "unit": "c. à soupe",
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
      "Faites rissoler les échalotes et l'ail hachés avec l'huile dans une sauteuse.",
      "Ajoutez la crème de coco, les tomates, les épices, du sel et du poivre. Mélangez. Laissez cuire 2 min.",
      "Ajoutez le poisson en morceaux et faites chauffer à feu doux 5 min. Mettez les haricots rouges et la mangue en morceaux, et prolongez la cuisson de 2 min.",
      "Servez dans les assiettes et parsemez de copeaux de noix de coco et de coriandre."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 101,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.23 AM.jpeg",
      "notes": "Préparation 10 min + cuisson 15 min. #SansGluten. Crème de coco 20 cl = 200 ml. Petit conseil: si très faim, ajouter davantage de haricots rouges."
    }
  },
  {
    "id": "d1-p95-pizza-a-l-italienne",
    "name": "Pizza à l'italienne",
    "category": "PLAT UNIQUE",
    "types": [
      "Viande",
      "Plat unique",
      "Cuisine italienne"
    ],
    "time": 25,
    "servings": 4,
    "ingredients": [
      {
        "name": "Pâte à pizza",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Pâte à pizza (voir recette p. 117)"
      },
      {
        "name": "Sauce tomate",
        "amount": 300,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Jambon sec",
        "amount": 4,
        "unit": "pièce",
        "stores": [],
        "note": "Jambon sec (tranche, type serrano)"
      },
      {
        "name": "Burrata",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Burrata (grosse boule)"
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
        "name": "Roquette",
        "amount": 1,
        "unit": "poignée",
        "stores": []
      }
    ],
    "instructions": [
      "Préparez et étalez la pâte à pizza. Badigeonnez-la de sauce tomate. Enfournez pour 15 min à 210 °C.",
      "À la sortie du four, ajoutez le jambon sec et la burrata en morceaux et versez des petites gouttes de pesto un peu partout. Parsemez de pignons de pin et finissez par la roquette."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 95,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.23 AM (1).jpeg",
      "notes": "Préparation 10 min + cuisson 15 min (hors préparation de la pâte, voir page 117). Utilise la pâte à pizza de la page 117. Pot de sauce tomate d'environ 300 g. Jambon sec type serrano."
    }
  },
  {
    "id": "d1-p93-tartiflette-aux-poireaux-et-au-quinoa",
    "name": "Tartiflette aux poireaux et au quinoa",
    "category": "PLAT UNIQUE",
    "types": [
      "Viande",
      "Plat unique",
      "Cuisine française"
    ],
    "time": 55,
    "servings": 4,
    "ingredients": [
      {
        "name": "Poireau",
        "amount": 400,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Quinoa cuit",
        "amount": 220,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Crème végétale",
        "amount": 200,
        "unit": "ml",
        "stores": [],
        "note": "Crème végétale (cajou, avoine ou soja)"
      },
      {
        "name": "Oignon",
        "amount": 1.5,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Lardons",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Vin blanc",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Reblochon",
        "amount": 130,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Huile d'olive (ou beurre)"
      }
    ],
    "instructions": [
      "Dans une poêle huilée ou beurrée, faites fondre les poireaux en rondelles 15 min. Hors du feu, ajoutez 10 cl de crème végétale.",
      "Dans une autre poêle huilée, faites rissoler l'oignon émincé avec les lardons. Dès que l'oignon est légèrement doré, déglacez avec le vin blanc jusqu'à évaporation. Hors du feu, ajoutez le reste de crème végétale.",
      "Dans un plat, déposez le quinoa cuit, ajoutez la préparation aux lardons, puis la fondue de poireaux. Déposez des tranches de reblochon sur le dessus et enfournez pour 15 min à 190 °C."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 93,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.23 AM (1).jpeg",
      "notes": "Section « Plats avec viande ou poisson ». Préparation 20 min + cuisson 35 min. Personnes « 3 ou 4 »: 4 retenues. #SansGluten. Crème 20 cl = 200 ml (10 cl pour les poireaux + 10 cl pour les lardons)."
    }
  },
  {
    "id": "d1-p91-nuggets-de-poulet-healthy-et-haricots-verts",
    "name": "Nuggets de poulet healthy et haricots verts",
    "category": "PLAT UNIQUE",
    "types": [
      "Viande",
      "Plat unique",
      "Rapide",
      "Cuisine américaine"
    ],
    "time": 20,
    "servings": 4,
    "ingredients": [
      {
        "name": "Escalope de poulet",
        "amount": 3,
        "unit": "pièce",
        "stores": [],
        "note": "Escalope de poulet (grosse)"
      },
      {
        "name": "Haricots verts",
        "amount": 700,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine de sarrasin",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Son d'avoine",
        "amount": 30,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Curcuma",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Curry",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Graines de sésame",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Graines de sésame (grillées)"
      },
      {
        "name": "Œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Flocons d'avoine",
        "amount": 80,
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
      "Dans un bol, mélangez la farine, le son d'avoine, les épices, le sésame grillé, du sel et du poivre. Battez les œufs dans un autre bol et versez les flocons d'avoine dans un dernier.",
      "Coupez les escalopes de poulet en morceaux. Roulez chaque morceau dans le premier bol, trempez-le dans le deuxième, puis égouttez-le. Enfin, roulez-le dans le troisième.",
      "Dans une poêle huilée, faites cuire les nuggets de chaque côté.",
      "Faites cuire les haricots verts à l'eau, puis faites-les sauter à la poêle avec un peu d'huile, du sel et du poivre. Servez-les avec les nuggets."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 91,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.24 AM.jpeg",
      "notes": "Préparation 15 min + cuisson 5 min. Personnes « 4 ou 5 »: 4 retenues. Bon à savoir: avec ces nuggets, les haricots verts passent beaucoup mieux auprès des enfants. Curcuma, curry, sésame et huile sans quantité précise."
    }
  },
  {
    "id": "d1-p87-boulettes-de-b-uf-aux-epices-et-a-la-menthe",
    "name": "Boulettes de bœuf aux épices et à la menthe",
    "category": "PLAT UNIQUE",
    "types": [
      "Viande",
      "Plat unique",
      "Rapide",
      "Cuisine marocaine"
    ],
    "time": 25,
    "servings": 4,
    "ingredients": [
      {
        "name": "Bœuf haché",
        "amount": 350,
        "unit": "g",
        "stores": [],
        "note": "Bœuf haché (à 5 % de MG)"
      },
      {
        "name": "Cumin",
        "amount": 3,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Coriandre en poudre",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Feuille de menthe",
        "amount": 20,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 1.5,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Son d'avoine",
        "amount": 25,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Gousse d'ail",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Gousse d'ail (grosse)"
      },
      {
        "name": "Œuf",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Poivron",
        "amount": 4,
        "unit": "pièce",
        "stores": []
      }
    ],
    "instructions": [
      "Mettez la viande hachée dans un récipient et ajoutez l'huile, le son d'avoine, l'ail haché, les épices, puis l'œuf battu. Mélangez bien à l'aide d'une fourchette. Salez et poivrez. Ciselez la menthe et ajoutez-la à la préparation.",
      "Formez des boulettes avec les mains et faites-les cuire dans une poêle huilée.",
      "Coupez les poivrons en lamelles et faites-les cuire dans une autre poêle huilée 10 min à feu moyen, jusqu'à ce qu'ils soient tendres.",
      "Servez les boulettes avec les poivrons."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 87,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.24 AM (1).jpeg",
      "notes": "Préparation 10 min + cuisson 15 min. #Rapide. Petit conseil: accompagner de semoule complète (eau bouillante, semoule, couvrir 10 min, filet d'huile d'olive, sésame grillé) et de sauce tomate."
    }
  },
  {
    "id": "d1-p83-sandwichs-d-aubergine-a-l-avocat-jambon-et-chevre",
    "name": "Sandwichs d'aubergine à l'avocat, jambon et chèvre",
    "category": "PLAT UNIQUE",
    "types": [
      "Viande",
      "Rapide",
      "Cuisine méditerranéenne"
    ],
    "time": 30,
    "servings": 2,
    "ingredients": [
      {
        "name": "Aubergine",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Avocat",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Avocat (gros)"
      },
      {
        "name": "Jambon fumé",
        "amount": 3,
        "unit": "pièce",
        "stores": [],
        "note": "Jambon fumé (tranche)"
      },
      {
        "name": "Chèvre frais",
        "amount": 50,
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
        "name": "Jus de citron",
        "amount": 1.5,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Cumin",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Graines de courge",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Basilic",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Basilic (ou coriandre)"
      }
    ],
    "instructions": [
      "Coupez l'aubergine en tranches dans la longueur. Déposez-les sur une plaque recouverte d'un tapis antiadhésif, badigeonnez d'huile, salez et poivrez. Enfournez pour 20 min à 200 °C. Laissez refroidir.",
      "Écrasez l'avocat à la fourchette, ajoutez le jus de citron, du cumin, du sel et du poivre. Mélangez.",
      "Sur chaque tranche d'aubergine, étalez de la crème d'avocat, recouvrez d'une autre tranche d'aubergine, puis tartinez de chèvre frais.",
      "Déposez dessus le jambon fumé roulé, puis parsemez éventuellement de graines de courge et de basilic."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 83,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.24 AM (2).jpeg",
      "notes": "Section « Plats végétariens et accompagnements » (page de transition). Préparation 10 min + cuisson 20 min. #Rapide #SansGluten. Petits conseils: cuire l'aubergine la veille; accompagner de tomates, de roquette et d'un cracker à la farine d'épeautre complet. Quantité de jus de citron « 1 ½ c. à soupe ». Contient du jambon fumé."
    }
  },
  {
    "id": "d1-p81-flans-aux-epinards-et-c-ur-tomate",
    "name": "Flans aux épinards et cœur tomate",
    "category": "PLAT UNIQUE",
    "types": [
      "Végétarien",
      "Rapide",
      "Cuisine italienne"
    ],
    "time": 35,
    "servings": 7,
    "ingredients": [
      {
        "name": "Épinards hachés",
        "amount": 250,
        "unit": "g",
        "stores": [],
        "note": "Épinards hachés (surgelés)"
      },
      {
        "name": "Ricotta",
        "amount": 250,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Pesto",
        "amount": 100,
        "unit": "g",
        "stores": [],
        "note": "Pesto (à 30 % de basilic)"
      },
      {
        "name": "Tomate cerise",
        "amount": 7,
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
        "name": "Amandes en poudre",
        "amount": 30,
        "unit": "g",
        "stores": []
      }
    ],
    "instructions": [
      "Décongelez les épinards et mélangez-les avec la ricotta et le pesto. Ajoutez ensuite l'œuf et les amandes en poudre. Fouettez la préparation, salez et poivrez.",
      "Versez la préparation dans des moules à muffins et insérez 1 tomate cerise au centre de chaque empreinte. Enfournez pour 30 min à 180 °C."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 81,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.24 AM (3).jpeg",
      "notes": "Section « Plats végétariens et accompagnements ». Deux recettes sur la même page (l'autre: Frites de courgette). Préparation 5 min + cuisson 30 min. Quantité « 7 ou 8 »: 7 retenus (7 tomates cerises). #Rapide #SansGluten. Bon à savoir: à accompagner d'une protéine (saumon, poulet ou œuf), d'une salade composée, d'un féculent à IG bas; bon chaud ou froid."
    }
  },
  {
    "id": "d1-p81-frites-de-courgette",
    "name": "Frites de courgette",
    "category": "APERO",
    "types": [
      "Végétarien",
      "Rapide",
      "Cuisine française"
    ],
    "time": 30,
    "servings": 3,
    "ingredients": [
      {
        "name": "Courgette",
        "amount": 2,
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
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Son d'avoine",
        "amount": 30,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Graines de sésame",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": [],
        "note": "Graines de sésame (grillées)"
      },
      {
        "name": "Cumin",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Cumin (ou paprika)"
      }
    ],
    "instructions": [
      "Coupez les courgettes en forme de grosses frites.",
      "Préparez un bol avec l'œuf battu et un autre avec tous les autres ingrédients mélangés.",
      "Trempez les frites de courgette dans le premier bol, puis roulez-les dans le second. Déposez-les sur une plaque recouverte d'un tapis antiadhésif. Enfournez pour 20 min à 200 °C."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 81,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.24 AM (3).jpeg",
      "notes": "Deux recettes sur la même page. Préparation 10 min + cuisson 20 min. Personnes « 3 ou 4 »: 3 retenues; courgettes « 2 ou 3 »: 2 retenues. #Rapide #SansGluten."
    }
  },
  {
    "id": "d1-p79-gratin-de-patate-douce-aubergine-et-gorgonzola",
    "name": "Gratin de patate douce, aubergine et gorgonzola",
    "category": "PLAT UNIQUE",
    "types": [
      "Végétarien",
      "Plat unique",
      "Cuisine italienne"
    ],
    "time": 40,
    "servings": 4,
    "ingredients": [
      {
        "name": "Patate douce",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Patate douce (grosse)"
      },
      {
        "name": "Aubergine",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Aubergine (grosse)"
      },
      {
        "name": "Gorgonzola",
        "amount": 200,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Échalote",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Herbes de Provence",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Épluchez et coupez la patate douce en rondelles et faites-la cuire 5 min à l'eau.",
      "Coupez l'aubergine en rondelles et émincez l'échalote.",
      "Dans un plat, alternez patate douce, aubergine et gorgonzola. Saupoudrez d'herbes de Provence et d'échalote. Enfournez pour 25 min à 220 °C."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 79,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.26 AM.jpeg",
      "notes": "Section « Plats végétariens et accompagnements ». Préparation 10 min + cuisson 30 min. #SansGluten. Petit conseil: n'importe quel fromage bleu convient, et ajouter du jambon si pas végétarien."
    }
  },
  {
    "id": "d1-p77-haricots-blancs-a-l-italienne",
    "name": "Haricots blancs à l'italienne",
    "category": "PLAT UNIQUE",
    "types": [
      "Végétarien",
      "Plat unique",
      "Rapide",
      "Cuisine italienne"
    ],
    "time": 18,
    "servings": 4,
    "ingredients": [
      {
        "name": "Haricots blancs",
        "amount": 400,
        "unit": "g",
        "stores": [],
        "note": "Haricots blancs (en conserve)"
      },
      {
        "name": "Tomates concassées",
        "amount": 400,
        "unit": "g",
        "stores": [],
        "note": "Tomates concassées (en conserve avec le jus)"
      },
      {
        "name": "Burrata",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Burrata (grosse boule)"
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
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Crème végétale",
        "amount": 4,
        "unit": "c. à soupe",
        "stores": [],
        "note": "Crème végétale (cajou, avoine, soja)"
      },
      {
        "name": "Parmesan",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Pesto",
        "amount": 3,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Basilic",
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
      "Faites rissoler l'oignon et l'ail émincés dans l'huile 3 min à la poêle à feu moyen.",
      "Ajoutez les tomates, la crème végétale, le parmesan et 1 c. à café de pesto. Salez et poivrez, puis mélangez.",
      "Rincez et égouttez les haricots blancs, ajoutez-les à la préparation. Faites chauffer encore 5 min en ajoutant un peu d'eau si nécessaire.",
      "Dans chaque assiette, déposez sur les haricots blancs des morceaux de burrata, un peu de pesto et du basilic ainsi que des pignons de pin si vous le souhaitez."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 77,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.27 AM.jpeg",
      "notes": "Préparation 10 min + cuisson 8 min. #Rapide #SansGluten. Pesto « 3 à 4 c. à soupe » (dont 1 c. à café dans la sauce): 3 retenues. Pignons de pin facultatifs."
    }
  },
  {
    "id": "d1-p75-dahl-de-lentilles-aux-epinards",
    "name": "Dahl de lentilles aux épinards",
    "category": "PLAT UNIQUE",
    "types": [
      "Végétarien",
      "Végétal",
      "Plat unique",
      "Cuisine indienne"
    ],
    "time": 37,
    "servings": 4,
    "ingredients": [
      {
        "name": "Lentilles vertes",
        "amount": 270,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Épinards hachés",
        "amount": 200,
        "unit": "g",
        "stores": [],
        "note": "Épinards hachés (surgelés)"
      },
      {
        "name": "Tomates concassées",
        "amount": 400,
        "unit": "g",
        "stores": [],
        "note": "Tomates concassées (en conserve avec le jus)"
      },
      {
        "name": "Gousse d'ail",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Cumin",
        "amount": 3,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Coriandre en poudre",
        "amount": 2,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Crème de coco légère",
        "amount": 100,
        "unit": "ml",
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
      "Dans une casserole, faites cuire les lentilles à l'eau pendant 25 min. Décongelez les épinards.",
      "Dans un récipient, mélangez les lentilles, les épinards, les tomates, l'ail finement émincé et les épices (plus ou moins selon votre goût). Salez et poivrez.",
      "Versez la crème de coco et réchauffez à la casserole ou au micro-ondes.",
      "Parsemez de coriandre avant de servir."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 75,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.27 AM (1).jpeg",
      "notes": "Section « Plats végétariens et accompagnements ». Préparation 7 min + cuisson 30 min. #SansGluten #Vegan. Épices: 3 c. à café de cumin + 2 c. à café de coriandre en poudre (ou 4 c. à café de mélange d'épices indiennes). Crème de coco 10 cl = 100 ml. Petit conseil: cuire les lentilles la veille; remplacer les épinards par de la purée de potimarron."
    }
  },
  {
    "id": "d1-p71-soupe-potimarron-et-courgettes",
    "name": "Soupe potimarron et courgettes",
    "category": "SOUPE",
    "types": [
      "Soupe",
      "Végétarien",
      "Végétal",
      "Cuisine française"
    ],
    "time": 40,
    "servings": 6,
    "ingredients": [
      {
        "name": "Potimarron",
        "amount": 750,
        "unit": "g",
        "stores": [],
        "note": "Potimarron (avec la peau)"
      },
      {
        "name": "Courgette",
        "amount": 3,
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
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Crème végétale",
        "amount": 150,
        "unit": "ml",
        "stores": [],
        "note": "Crème végétale (cajou, avoine ou soja)"
      },
      {
        "name": "Noisettes",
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
        "name": "Chèvre frais",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Chèvre frais (facultatif pour une recette vegan)"
      },
      {
        "name": "Curcuma",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Dans une casserole, faites rissoler l'oignon émincé avec l'huile. Ajoutez le potimarron et les courgettes en morceaux, puis du curcuma, du sel et du poivre. Couvrez les légumes à moitié d'eau et faites cuire 25 min.",
      "Versez la crème végétale et mixez. Ajoutez de l'eau si nécessaire pour obtenir la consistance souhaitée.",
      "Répartissez la soupe dans des bols et parsemez de noisettes concassées, de basilic et éventuellement de chèvre frais."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 71,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.28 AM.jpeg",
      "notes": "Section « Soupes ». Préparation 15 min + cuisson 25 min. #SansGluten #Vegan (chèvre frais facultatif). Bon à savoir: le potimarron a un IG de 65 mais une charge glycémique faible; la courgette fait baisser l'IG. Crème 15 cl = 150 ml. Eau « à moitié de hauteur »."
    }
  },
  {
    "id": "d1-p67-creme-de-chou-fleur-au-pesto",
    "name": "Crème de chou-fleur au pesto",
    "category": "SOUPE",
    "types": [
      "Soupe",
      "Végétarien",
      "Cuisine italienne"
    ],
    "time": 40,
    "servings": 4,
    "ingredients": [
      {
        "name": "Chou-fleur",
        "amount": 1000,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Pesto",
        "amount": 4,
        "unit": "c. à soupe",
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
        "name": "Boisson végétale",
        "amount": 250,
        "unit": "ml",
        "stores": [],
        "note": "Boisson végétale (à la noix de cajou)"
      },
      {
        "name": "Parmesan",
        "amount": 35,
        "unit": "g",
        "stores": [],
        "note": "Parmesan (râpé)"
      },
      {
        "name": "Eau",
        "amount": 250,
        "unit": "ml",
        "stores": []
      }
    ],
    "instructions": [
      "Dans un faitout, faites revenir l'oignon et l'ail en morceaux avec l'huile d'olive pendant 2 min. Ajoutez le chou-fleur en morceaux et 25 cl d'eau. Laissez mijoter 25 min à couvert.",
      "Versez la boisson végétale, ajoutez le parmesan, salez et poivrez. Continuez la cuisson 3 min, puis mixez le tout finement.",
      "Servez dans des bols en ajoutant le pesto au-dessus, puis poivrez de nouveau."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 67,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.29 AM.jpeg",
      "notes": "Section « Soupes ». Deux recettes sur la même page (l'autre: Velouté de petits pois au Boursin). Préparation 10 min + cuisson 30 min. Personnes « 3 ou 4 »: 4 retenues; pesto 1 c. à soupe par personne = 4 c. à soupe. #SansGluten. Eau 25 cl = 250 ml; boisson végétale 25 cl = 250 ml. Petit conseil: remplacer le pesto par du curry."
    }
  },
  {
    "id": "d1-p67-veloute-de-petits-pois-au-boursin",
    "name": "Velouté de petits pois au Boursin",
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
        "name": "Petits pois",
        "amount": 200,
        "unit": "g",
        "stores": [],
        "note": "Petits pois (non cuits)"
      },
      {
        "name": "Fromage frais",
        "amount": 60,
        "unit": "g",
        "stores": [],
        "note": "Fromage frais (Boursin échalote-ciboulette)"
      },
      {
        "name": "Oignon",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Oignon (petit)"
      },
      {
        "name": "Huile d'olive",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Courgette",
        "amount": 3,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Noix",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Dans une casserole, faites rissoler l'oignon avec l'huile d'olive pendant 2 min. Ajoutez les courgettes coupées en rondelles et les petits pois. Salez et poivrez. Versez de l'eau à mi-hauteur et faites cuire 25 min à feu moyen.",
      "Ajoutez le Boursin, puis mixez très finement pour éviter les morceaux de petits pois. Ajustez en eau si besoin.",
      "Servez parsemé de noix concassées, avec un peu de Boursin en plus si vous le souhaitez."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 1",
      "page": 67,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 9.57.29 AM.jpeg",
      "notes": "Deux recettes sur la même page. Préparation 10 min + cuisson 30 min. #SansGluten. Variante: remplacer le Boursin par de la crème végétale. Bon à savoir: la courgette allège la soupe et donne un goût de petits pois équilibré (les petits pois peuvent être surgelés en hiver). Boursin échalote-ciboulette."
    }
  },
  {
    "id": "d2-p36-carrot-cake-au-chocolat",
    "name": "Carrot cake au chocolat",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine américaine"
    ],
    "time": 40,
    "servings": 8,
    "ingredients": [
      {
        "name": "Carotte",
        "amount": 180,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Chocolat noir",
        "amount": 150,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 65 % de cacao)"
      },
      {
        "name": "Beurre",
        "amount": 70,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Amandes en poudre",
        "amount": 80,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine de blé T150",
        "amount": 80,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Cacao en poudre",
        "amount": 10,
        "unit": "g",
        "stores": [],
        "note": "Cacao en poudre (sans sucre ajouté)"
      },
      {
        "name": "Bicarbonate",
        "amount": 0.5,
        "unit": "c. à café",
        "stores": [],
        "note": "Bicarbonate (ou 1 c. à café de levure chimique)"
      },
      {
        "name": "Œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Sirop d'agave",
        "amount": 2,
        "unit": "c. à soupe",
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
      "Faites fondre le chocolat avec le beurre.",
      "Râpez les carottes. Mixez-les finement avec le chocolat fondu.",
      "Dans un récipient, mélangez les amandes en poudre, la farine, le cacao et le bicarbonate. Faites un trou au centre et ajoutez-y les œufs tout en mélangeant doucement pour éviter les grumeaux. Versez le sirop d'agave.",
      "Ajoutez le contenu du mixeur dans la préparation et mélangez. Versez la préparation dans un moule à cake (24 cm de long), parsemez éventuellement d'amandes effilées et enfournez pour 25 min à 180 °C."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 36,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.32 AM.jpeg",
      "notes": "Section « Gâteaux, cakes et tartes ». Préparation 15 min + cuisson 25 min. Glucides: 20 g par portion. Sirop d'agave « 2 à 3 c. à soupe »: 2 retenues. Bicarbonate remplaçable par 1 c. à café de levure chimique."
    }
  },
  {
    "id": "d2-p38-cake-citron-et-graines-de-chia",
    "name": "Cake citron et graines de chia",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine française"
    ],
    "time": 45,
    "servings": 8,
    "ingredients": [
      {
        "name": "Citron",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Graines de chia",
        "amount": 1.5,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Farine d'orge mondé",
        "amount": 120,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Amandes en poudre",
        "amount": 80,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Levure chimique",
        "amount": 7,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Xylitol",
        "amount": 60,
        "unit": "g",
        "stores": [],
        "note": "Xylitol (ou 50 g de sirop d'agave)"
      },
      {
        "name": "Boisson végétale",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (cajou ou une autre)"
      },
      {
        "name": "Huile d'olive",
        "amount": 50,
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
        "name": "Sel",
        "amount": 1,
        "unit": "pincée",
        "stores": []
      }
    ],
    "instructions": [
      "Mélangez la farine, les amandes en poudre, la levure, le xylitol et le chia. Râpez le zeste des citrons au-dessus.",
      "Ajoutez la boisson végétale, le jus de 1 citron et demi (soit 100 g), l'huile et 1 œuf. Mélangez bien.",
      "Séparez le jaune et le blanc des œufs restants. Mettez les jaunes dans la préparation. Montez les blancs en neige avec une pincée de sel, puis incorporez-les délicatement.",
      "Versez la préparation dans un moule à cake en silicone de 24 cm de long et enfournez pour 30 min à 190 °C. Le couteau doit ressortir sec.",
      "Attendez que le gâteau soit refroidi, puis faites quelques trous avec un couteau sur le dessus et versez le jus du demi-citron restant."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 38,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.32 AM (1).jpeg",
      "notes": "Section « Gâteaux, cakes et tartes ». Préparation 15 min + cuisson 30 min. Glucides: 19 g par portion. Le jus d'1 citron et demi (100 g) va dans la pâte; le jus du demi-citron restant sert à arroser le cake refroidi."
    }
  },
  {
    "id": "d2-p46-amandier-a-la-banane-et-aux-pepites-de-chocolat",
    "name": "Amandier à la banane et aux pépites de chocolat",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine française"
    ],
    "time": 90,
    "servings": 6,
    "ingredients": [
      {
        "name": "Amandes en poudre",
        "amount": 150,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Banane",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Banane (environ 135 g)"
      },
      {
        "name": "Pépites de chocolat noir",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Pépites de chocolat noir (à 60-70 % de cacao)"
      },
      {
        "name": "Bicarbonate",
        "amount": 0.5,
        "unit": "c. à café",
        "stores": [],
        "note": "Bicarbonate (ou 1 c. à café de levure chimique)"
      },
      {
        "name": "Boisson végétale",
        "amount": 90,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (amande, cajou ou coco à 2 % de MG)"
      },
      {
        "name": "Œuf",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Extrait d'amande amère",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Purée de noisette",
        "amount": 50,
        "unit": "g",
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
      "Mélangez les amandes en poudre avec le bicarbonate et la boisson végétale. Ajoutez l'œuf, la banane écrasée, l'extrait d'amande amère, puis la purée de noisettes. Fouettez bien. Terminez par les pépites de chocolat.",
      "Versez la préparation dans un moule à gâteau en silicone (Ø 17 cm) ou un moule à cake (24 cm de long). Décorez éventuellement d'amandes effilées. Enfournez pour 20 min à 180 °C.",
      "Laissez le gâteau refroidir, puis démoulez et mettez 1 h (ou plus) au frais avant dégustation."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 46,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.33 AM.jpeg",
      "notes": "Section « Gâteaux, cakes et tartes ». Préparation 10 min + cuisson 20 min + réfrigération 1 h. #SansGluten. Glucides: 10 g par portion. Bon à savoir: la banane doit être juste jaune (pas trop mûre) pour limiter l'IG."
    }
  },
  {
    "id": "d2-p42-gateau-choco-noisette",
    "name": "Gâteau choco-noisette",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine française"
    ],
    "time": 70,
    "servings": 6,
    "ingredients": [
      {
        "name": "Chocolat noir",
        "amount": 160,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 65 % de cacao)"
      },
      {
        "name": "Noisettes en poudre",
        "amount": 130,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Bicarbonate",
        "amount": 0.5,
        "unit": "c. à café",
        "stores": [],
        "note": "Bicarbonate (ou 1 c. à café de levure chimique)"
      },
      {
        "name": "Compote de pomme",
        "amount": 70,
        "unit": "g",
        "stores": [],
        "note": "Compote de pomme (sans sucre ajouté)"
      },
      {
        "name": "Œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Sirop d'agave",
        "amount": 10,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Purée de sésame blanc",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Purée de sésame blanc (tahin)"
      },
      {
        "name": "Boisson végétale",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": [],
        "note": "Boisson végétale (cajou ou une autre)"
      },
      {
        "name": "Noisettes",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Noisettes (entières)"
      },
      {
        "name": "Boisson végétale (g)",
        "amount": 40,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale pour le glaçage"
      }
    ],
    "instructions": [
      "Mélangez les noisettes en poudre et le bicarbonate. Ajoutez la compote, puis les œufs. Mélangez, puis terminez avec le sirop d'agave et la purée de sésame.",
      "Faites fondre doucement le chocolat avec la boisson végétale et mélangez-le à la préparation.",
      "Versez la préparation dans un moule à gâteau en silicone (Ø 17 cm) ou un moule à cake (24 cm de long). Enfournez pour 20 min à 180 °C. Le dessus du gâteau doit être cuit et non fondant.",
      "Préparez le glaçage. Faites fondre le chocolat avec la boisson végétale tout doucement, puis étalez avec une spatule sur le gâteau refroidi. Décorez de noisettes concassées et laissez figer 30 min au frais."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 42,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.33 AM (1).jpeg",
      "notes": "Section « Gâteaux, cakes et tartes ». Préparation 20 min + cuisson 20 min + réfrigération 30 min. #SansGluten. Glucides: 17 g par portion. Chocolat noir: 100 g à 65 % (pâte) + 60 g à 70 % (glaçage). Variante: noisettes remplacées par des amandes en poudre. Astuce enfants: chocolat noir moins fort en cacao."
    }
  },
  {
    "id": "d2-p44-gateau-fondant-pommes-et-noisettes",
    "name": "Gâteau fondant pommes et noisettes",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine française"
    ],
    "time": 60,
    "servings": 6,
    "ingredients": [
      {
        "name": "Pomme",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Noisettes",
        "amount": 12,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Beurre",
        "amount": 10,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Sucre de coco",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Son d'avoine",
        "amount": 50,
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
        "name": "Bicarbonate",
        "amount": 0.5,
        "unit": "c. à café",
        "stores": [],
        "note": "Bicarbonate (ou 1 c. à café de levure chimique)"
      },
      {
        "name": "Boisson végétale",
        "amount": 150,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (cajou ou une autre)"
      },
      {
        "name": "Huile d'olive",
        "amount": 15,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Jus de citron",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Xylitol",
        "amount": 40,
        "unit": "g",
        "stores": [],
        "note": "Xylitol (ou 30 g de sirop d'agave)"
      },
      {
        "name": "Eau",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      }
    ],
    "instructions": [
      "Dans une poêle, faites chauffer les pommes coupées en fines lamelles 10 min à feu moyen-fort avec le beurre et le sucre de coco dans 1 c. à soupe d'eau pour les caraméliser légèrement.",
      "Dans un récipient, mélangez le son d'avoine, les noisettes en poudre et le bicarbonate. Ajoutez la boisson végétale, l'huile, le jus de citron, puis les œufs et le xylitol. Fouettez la préparation.",
      "Ajoutez les pommes, puis versez la préparation dans un moule à cake en silicone (24 cm de long) et enfournez pour 30 min à 180 °C.",
      "Environ 5 min avant la fin de la cuisson, parsemez le gâteau de noisettes concassées. Laissez refroidir et démoulez."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 44,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.33 AM (2).jpeg",
      "notes": "Section « Gâteaux, cakes et tartes ». Préparation 20 min + cuisson 40 min. Glucides: 20 g par portion. Noisettes « 10 à 15 »: 12 retenues. Xylitol 40 g (ou 30 g de sirop d'agave)."
    }
  },
  {
    "id": "d2-p40-banana-bread-marbre",
    "name": "Banana bread marbré",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Petit-déjeuner",
      "Cuisine américaine"
    ],
    "time": 50,
    "servings": 8,
    "ingredients": [
      {
        "name": "Banane",
        "amount": 2,
        "unit": "pièce",
        "stores": [],
        "note": "Banane (pas trop mûre)"
      },
      {
        "name": "Farine de blé T150",
        "amount": 75,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Son d'avoine",
        "amount": 50,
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
        "name": "Bicarbonate",
        "amount": 1,
        "unit": "c. à café",
        "stores": [],
        "note": "Bicarbonate (ou 2 c. à café de levure chimique)"
      },
      {
        "name": "Boisson végétale",
        "amount": 120,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (cajou ou une autre)"
      },
      {
        "name": "Œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Margarine",
        "amount": 70,
        "unit": "g",
        "stores": [],
        "note": "Margarine (ou beurre)"
      },
      {
        "name": "Chocolat noir",
        "amount": 110,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 65 % de cacao)"
      }
    ],
    "instructions": [
      "Mélangez la farine, le son d'avoine, les amandes en poudre et le bicarbonate. Ajoutez la boisson végétale, puis les œufs et enfin la margarine fondue. Fouettez entre chaque ajout.",
      "Écrasez les bananes à la fourchette et incorporez-les dans la préparation.",
      "Séparez la pâte en 2 parties et versez le chocolat fondu dans l'une d'entre elles. Dans un moule à cake en silicone (24 cm de long), alternez les 2 pâtes. Enfournez pour 35 à 40 min à 185 °C."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 40,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.34 AM.jpeg",
      "notes": "Section « Gâteaux, cakes et tartes ». Préparation 10 min + cuisson 35 à 40 min (40 retenues). #SpécialPetitDéj. Glucides: 21 g par portion. Bon à savoir: la banane juste jaune a un IG de 55, mais avec le son d'avoine le cake aura un IG bien plus bas. Margarine 70 g (ou beurre, ou 50 g d'huile d'olive ou de coco)."
    }
  },
  {
    "id": "d2-p48-gateau-au-yaourt-et-aux-abricots",
    "name": "Gâteau au yaourt et aux abricots",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Petit-déjeuner",
      "Cuisine française"
    ],
    "time": 50,
    "servings": 8,
    "ingredients": [
      {
        "name": "Yaourt végétal",
        "amount": 140,
        "unit": "g",
        "stores": [],
        "note": "Yaourt végétal (ou 1 yaourt de brebis à la grecque)"
      },
      {
        "name": "Abricot",
        "amount": 3,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Farine d'orge mondé",
        "amount": 120,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Amandes en poudre",
        "amount": 80,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Levure chimique",
        "amount": 8,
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
        "name": "Sirop d'agave",
        "amount": 45,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Extrait de vanille",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Extrait de vanille (ou d'amande amère, ou d'eau de fleur d'oranger)"
      },
      {
        "name": "Amandes effilées",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Mélangez la farine, les amandes en poudre et la levure. Ajoutez un à un le yaourt, 1 œuf, le sirop d'agave et l'huile, puis l'extrait aromatique. Mélangez pour obtenir une pâte homogène.",
      "Séparez le jaune et le blanc des œufs restants. Mettez les jaunes dans la préparation. Montez les blancs en neige, puis incorporez-les délicatement.",
      "Versez la préparation dans un moule à cake (24 cm de long). Coupez les abricots en 4 et enfoncez-les un peu dans la pâte. Parsemez éventuellement d'amandes effilées et enfournez pour 35 min à 190 °C."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 48,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.34 AM (1).jpeg",
      "notes": "Section « Gâteaux, cakes et tartes ». Préparation 15 min + cuisson 35 min. #SpécialPetitDéj. Glucides: 18 g par portion. Variante: framboises ou pépites de chocolat; en version nature, ajouter 10 g de sirop d'agave. Extrait de vanille (ou amande amère, ou eau de fleur d'oranger) sans quantité précise."
    }
  },
  {
    "id": "d2-p54-brownie-healthy-aux-noix-de-pecan",
    "name": "Brownie healthy aux noix de pécan",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine américaine"
    ],
    "time": 205,
    "servings": 6,
    "ingredients": [
      {
        "name": "Chocolat noir",
        "amount": 100,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 70 % de cacao)"
      },
      {
        "name": "Noix de pécan",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Amandes en poudre",
        "amount": 30,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Boisson végétale",
        "amount": 80,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (cajou ou une autre)"
      },
      {
        "name": "Sirop d'agave",
        "amount": 10,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Skyr",
        "amount": 100,
        "unit": "g",
        "stores": [],
        "note": "Skyr (ou yaourt végétal)"
      },
      {
        "name": "Œuf",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Huile de coco désodorisée",
        "amount": 30,
        "unit": "g",
        "stores": []
      }
    ],
    "instructions": [
      "Mélangez les amandes en poudre avec la boisson végétale, le sirop d'agave et le skyr. Cassez l'œuf et battez le tout.",
      "Faites fondre tout doucement l'huile avec le chocolat, puis versez dans la préparation. Ajoutez les noix de pécan concassées.",
      "Versez la préparation dans un moule à gâteau en silicone (Ø 18 cm) ou un moule à cake (24 cm de long) et enfournez pour 15 min à 185 °C.",
      "Sortez le gâteau du four. Laissez refroidir et mettez-le 3 h au frais. Démoulez, décorez éventuellement de noix de pécan et dégustez frais."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 54,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.34 AM (2).jpeg",
      "notes": "Section « Gâteaux, cakes et tartes ». Préparation 10 min + cuisson 15 min + réfrigération 3 h. #SansGluten. Glucides: 9 g par portion. Variante: noix de pécan remplaçables par des graines de chanvre décortiquées. Le gâteau ne paraît pas très cuit à la sortie du four, mais il fige au froid. Moule Ø 18 cm."
    }
  },
  {
    "id": "d2-p50-gateau-moelleux-au-chocolat",
    "name": "Gâteau moelleux au chocolat",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine française"
    ],
    "time": 35,
    "servings": 6,
    "ingredients": [
      {
        "name": "Chocolat noir",
        "amount": 150,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 65-70 % de cacao)"
      },
      {
        "name": "Amandes en poudre",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Bicarbonate",
        "amount": 0.5,
        "unit": "c. à café",
        "stores": [],
        "note": "Bicarbonate (ou 1 c. à café de levure chimique)"
      },
      {
        "name": "Compote de pomme",
        "amount": 150,
        "unit": "g",
        "stores": [],
        "note": "Compote de pomme (sans sucre ajouté)"
      },
      {
        "name": "Œuf",
        "amount": 3,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Huile de noisette",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": [],
        "note": "Huile de noisette (ou d'olive)"
      }
    ],
    "instructions": [
      "Mélangez les amandes en poudre, le bicarbonate et la compote. Ajoutez les œufs un à un et fouettez. Versez l'huile et mélangez encore.",
      "Faites fondre doucement le chocolat et ajoutez-le.",
      "Versez la préparation dans un moule à gâteau en silicone (Ø 17 cm) ou un moule à cake (24 cm de long) et enfournez pour 20 min à 185 °C. Enfoncez un couteau dans le gâteau, il doit ressortir quasiment sec."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 50,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.34 AM (3).jpeg",
      "notes": "Section « Gâteaux, cakes et tartes ». Préparation 10 min + cuisson 25 min (20 min indiquées dans le texte; 25 dans l'en-tête, à vérifier). #SansGluten. Glucides: 15 g par portion. Moule Ø 17 cm ou moule à cake 24 cm; le couteau doit ressortir quasiment sec."
    }
  },
  {
    "id": "d2-p52-pain-d-epices-au-zeste-d-orange",
    "name": "Pain d'épices au zeste d'orange",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Petit-déjeuner",
      "Cuisine française"
    ],
    "time": 50,
    "servings": 8,
    "ingredients": [
      {
        "name": "Farine de blé T150",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine d'orge mondé",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Levure chimique",
        "amount": 7,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Amandes en poudre",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Boisson végétale",
        "amount": 170,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (cajou ou une autre)"
      },
      {
        "name": "Huile d'olive",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Miel d'acacia",
        "amount": 50,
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
        "name": "Orange",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Cannelle",
        "amount": 2,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Anis vert",
        "amount": 3,
        "unit": "c. à café",
        "stores": [],
        "note": "Anis vert (en grains)"
      },
      {
        "name": "Gingembre",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Cardamome",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Sel",
        "amount": 1,
        "unit": "pincée",
        "stores": []
      }
    ],
    "instructions": [
      "Mélangez les farines, la levure, les amandes en poudre et les épices. Ajoutez la boisson végétale, l'huile, le miel et les jaunes d'œufs (réservez les blancs). Râpez le zeste de l'orange et mélangez.",
      "Montez les blancs en neige avec une pincée de sel, puis incorporez-les délicatement à la préparation.",
      "Versez la préparation dans un moule à cake en silicone (24 cm de long) et enfournez pour 30 à 35 min à 185 °C."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 52,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.34 AM (4).jpeg",
      "notes": "Section « Gâteaux, cakes et tartes ». Préparation 15 min + cuisson 30 à 35 min (35 retenues). #SpécialPetitDéj. Glucides: 20 g par portion. Petit conseil: possible d'utiliser un mélange spécial d'épices pour pain d'épices. Le miel d'acacia a l'IG le plus bas (environ 35); l'huile d'olive perd son goût à la cuisson."
    }
  },
  {
    "id": "d2-p56-fondant-coco-et-son-coulis-de-fraises-ou-de-chocolat",
    "name": "Fondant coco et son coulis de fraises ou de chocolat",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine française"
    ],
    "time": 35,
    "servings": 6,
    "ingredients": [
      {
        "name": "Lait de coco",
        "amount": 75,
        "unit": "g",
        "stores": [],
        "note": "Lait de coco (à 17 % de MG)"
      },
      {
        "name": "Boisson végétale",
        "amount": 170,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale coco (à 2 % de MG)"
      },
      {
        "name": "Farine de coco",
        "amount": 60,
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
        "name": "Sirop d'agave",
        "amount": 30,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Fraise",
        "amount": 200,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Jus de fruit",
        "amount": 4,
        "unit": "c. à soupe",
        "stores": [],
        "note": "Jus de fruit (au choix)"
      },
      {
        "name": "Eau",
        "amount": 4,
        "unit": "c. à soupe",
        "stores": []
      }
    ],
    "instructions": [
      "Mélangez la farine avec les œufs un à un. Ajoutez le sirop d'agave, le lait de coco, puis la boisson végétale et fouettez.",
      "Versez la préparation dans un moule à gâteau en silicone (Ø 17 cm) ou un moule à cake (24 cm de long) et enfournez pour 20 min à 185 °C. Attendez le refroidissement complet avant de démouler et versez le coulis au choix sur le gâteau.",
      "Coulis de fraises : coupez les fraises en petits morceaux, mettez-les avec le jus de fruit et 4 c. à soupe d'eau dans une casserole et faites chauffer à feu moyen. Laissez réduire 5 min jusqu'à obtenir une consistance de coulis. Mixez le tout.",
      "Coulis de chocolat : faites fondre tout doucement le chocolat avec la boisson végétale à la casserole ou au micro-ondes au dernier moment."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 56,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.35 AM.jpeg",
      "notes": "Section « Gâteaux, cakes et tartes ». Préparation 15 min + cuisson 20 min. #SansGluten. Glucides: 10 g par portion (les deux coulis). Les ingrédients du coulis de fraises sont listés ci-dessous; pour le coulis de chocolat: 50 g de chocolat noir à 70 % de cacao + 50 g de boisson végétale, à faire fondre doucement au dernier moment. Bon à savoir: on peut utiliser des fruits rouges surgelés pour le coulis. Jus de fruit au choix."
    }
  },
  {
    "id": "d2-p62-tarte-des-rois-a-la-frangipane",
    "name": "Tarte des Rois à la frangipane",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine française"
    ],
    "time": 65,
    "servings": 10,
    "ingredients": [
      {
        "name": "Farine d'orge mondé",
        "amount": 170,
        "unit": "g",
        "stores": [],
        "note": "Farine d'orge mondé (ou de quinoa pour une version sans gluten)"
      },
      {
        "name": "Amandes en poudre",
        "amount": 230,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Sucre de coco",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Huile de coco désodorisée",
        "amount": 50,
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
        "name": "Boisson végétale",
        "amount": 300,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (cajou ou coco à 2 % de MG)"
      },
      {
        "name": "Jaune d'œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Sirop d'agave",
        "amount": 80,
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
        "name": "Œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Purée d'amande",
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Compote de pomme",
        "amount": 150,
        "unit": "g",
        "stores": [],
        "note": "Compote de pomme (sans sucre ajouté)"
      },
      {
        "name": "Extrait d'amande amère",
        "amount": 4,
        "unit": "c. à café",
        "stores": []
      }
    ],
    "instructions": [
      "Préparez la pâte sablée. Mélangez les ingrédients secs, puis l'huile fondue et l'eau. Malaxez avec les mains. Étalez la pâte sur du papier sulfurisé et transférez-la dans un moule à tarte (Ø 28-30 cm).",
      "Préparez la crème pâtissière. Faites chauffer la boisson végétale à la casserole. Pendant ce temps, mélangez les jaunes d'œufs avec le sirop d'agave et la farine. Versez petit à petit la boisson végétale chaude sur la préparation et fouettez. Remettez à feu moyen et fouettez jusqu'à ce que le mélange épaississe. Retirez du feu et laissez fondre le beurre en morceaux dedans. Réservez.",
      "Préparez la crème d'amande. Avec une cuillère en bois, mélangez les amandes en poudre avec les œufs, puis ajoutez la purée d'amandes. Versez la compote, le sirop d'agave et enfin l'extrait d'amande amère. Ajoutez la crème pâtissière et fouettez le mélange.",
      "Versez la frangipane sur la pâte à tarte (n'oubliez pas la fève !) et enfournez pour 30 min à 190 °C. Le dessus doit être légèrement doré. Laissez refroidir avant dégustation."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 62,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.35 AM (1).jpeg",
      "notes": "Section « Gâteaux, cakes et tartes ». Préparation 30 min + cuisson 35 min (30 min au four d'après le texte). #SansGluten (avec farine de quinoa). Glucides: 24 g par portion. Variante: poires ou figues (enlever 15 g de sirop d'agave). Moule à tarte Ø 28-30 cm. Les quantités des trois préparations (pâte sablée, crème pâtissière, crème d'amande) ont été additionnées: farine d'orge 150 + 20 g, amandes en poudre 50 + 180 g, sirop d'agave 20 + 60 g."
    }
  },
  {
    "id": "d2-p60-tarte-aux-abricots",
    "name": "Tarte aux abricots",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine française"
    ],
    "time": 60,
    "servings": 8,
    "ingredients": [
      {
        "name": "Farine d'orge mondé",
        "amount": 150,
        "unit": "g",
        "stores": [],
        "note": "Farine d'orge mondé (ou de quinoa pour une version sans gluten)"
      },
      {
        "name": "Amandes en poudre",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Sucre de coco",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Huile de coco désodorisée",
        "amount": 50,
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
        "name": "Abricot",
        "amount": 6,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Xylitol",
        "amount": 45,
        "unit": "g",
        "stores": [],
        "note": "Xylitol (ou 30 g de sirop d'agave)"
      },
      {
        "name": "Crème végétale amande",
        "amount": 90,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Purée d'amande",
        "amount": 40,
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
        "name": "Lait d'amande",
        "amount": 160,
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
        "name": "Pistaches",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Pistaches (concassées, facultatif)"
      }
    ],
    "instructions": [
      "Préparez la pâte sablée. Mélangez les ingrédients secs, puis ajoutez l'huile fondue et l'eau. Malaxez avec les mains.",
      "Étalez la pâte sur du papier sulfurisé (farinez un peu le dessus si elle est collante) et transférez-la dans un moule à tarte (Ø 28-30 cm). Piquez avec une fourchette et faites cuire à blanc 8 min à 190 °C.",
      "Préparez la garniture. Mélangez les amandes en poudre et le xylitol. Ajoutez la crème végétale et la purée d'amandes, puis les œufs et fouettez pour obtenir un mélange homogène. Versez le lait d'amande et l'extrait d'amande amère.",
      "Coupez les abricots en quartiers et disposez-les sur la pâte. Versez la préparation aux œufs et enfournez pour 30 min à 190 °C. Décorez éventuellement avec des pistaches dorées à la poêle 3 min sans matière grasse."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 60,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.35 AM (2).jpeg",
      "notes": "Section « Gâteaux, cakes et tartes ». Préparation 20 min + cuisson 40 min. #SansGluten. Glucides: 26 g par portion. Variante: poires à la place des abricots. Moule à tarte Ø 28-30 cm. Amandes en poudre: 50 g (pâte) + 50 g (garniture) = 100 g."
    }
  },
  {
    "id": "d2-p64-tarte-choco-noisette",
    "name": "Tarte choco-noisette",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Végétal",
      "Dessert",
      "Cuisine française"
    ],
    "time": 170,
    "servings": 10,
    "ingredients": [
      {
        "name": "Farine d'orge mondé",
        "amount": 150,
        "unit": "g",
        "stores": [],
        "note": "Farine d'orge mondé (ou de quinoa pour une version sans gluten)"
      },
      {
        "name": "Amandes en poudre",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Amandes en poudre (ou de noisettes)"
      },
      {
        "name": "Sucre de coco",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Huile de coco désodorisée",
        "amount": 50,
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
        "name": "Chocolat noir",
        "amount": 200,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 65-70 % de cacao)"
      },
      {
        "name": "Noisettes",
        "amount": 140,
        "unit": "g",
        "stores": [],
        "note": "Noisettes (entières ou en poudre)"
      },
      {
        "name": "Huile de noisette",
        "amount": 30,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Crème végétale",
        "amount": 100,
        "unit": "g",
        "stores": [],
        "note": "Crème végétale (à environ 10 % de MG)"
      },
      {
        "name": "Boisson végétale",
        "amount": 150,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (coco à 2 % de MG, cajou, soja...)"
      }
    ],
    "instructions": [
      "Préparez la pâte sablée. Mélangez les ingrédients secs, puis l'huile fondue et l'eau. Malaxez avec les mains. Étalez sur du papier sulfurisé et transférez dans un moule à tarte (Ø 28-30 cm).",
      "Enfournez pour 15 à 20 min à 200 °C. La pâte doit être dorée. Laissez refroidir.",
      "Préparez la ganache choco-noisette. Faites dorer les noisettes entières 12 min au four à 160 °C. Retirez ensuite grossièrement la peau. Si vous utilisez des noisettes en poudre, faites-les dorer au four 8 à 10 min à 160 °C.",
      "Dans un blender, mixez les noisettes si elles sont entières. Ajoutez l'huile, la crème et la boisson végétale, puis le chocolat préalablement fondu tout doucement afin qu'il soit bien liquide. Mixez à pleine puissance pour avoir une texture bien lisse.",
      "Versez la ganache sur la tarte et laissez figer 2 h au frais."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 64,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.35 AM (3).jpeg",
      "notes": "Section « Gâteaux, cakes et tartes ». Préparation 25 min + cuisson 25 min environ + réfrigération 2 h. #Vegan. Glucides: 22 g par portion. Les amandes peuvent être remplacées par des noisettes en poudre; noisettes entières à dorer 12 min à 160 °C (ou en poudre 8 à 10 min). Crème végétale à environ 10 % de MG."
    }
  },
  {
    "id": "d2-p70-cookies-aux-noisettes-cacahuetes-et-chocolat",
    "name": "Cookies aux noisettes, cacahuètes et chocolat",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Végétal",
      "Dessert",
      "Cuisine américaine"
    ],
    "time": 25,
    "servings": 9,
    "ingredients": [
      {
        "name": "Noisettes",
        "amount": 25,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Purée de cacahuètes",
        "amount": 65,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Pépites de chocolat noir",
        "amount": 40,
        "unit": "g",
        "stores": [],
        "note": "Pépites de chocolat noir (à 70 % de cacao)"
      },
      {
        "name": "Farine d'orge mondé",
        "amount": 80,
        "unit": "g",
        "stores": [],
        "note": "Farine d'orge mondé (ou mélange quinoa-pois chiches pour une version sans gluten)"
      },
      {
        "name": "Son d'avoine",
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Amandes en poudre",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Bicarbonate",
        "amount": 0.5,
        "unit": "c. à café",
        "stores": [],
        "note": "Bicarbonate (ou 1 c. à café de levure chimique)"
      },
      {
        "name": "Boisson végétale",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Sirop d'agave",
        "amount": 30,
        "unit": "g",
        "stores": [],
        "note": "Sirop d'agave (ou 40 g de sucre de coco)"
      },
      {
        "name": "Huile de coco désodorisée",
        "amount": 30,
        "unit": "g",
        "stores": []
      }
    ],
    "instructions": [
      "Mélangez tous les ingrédients secs. Ajoutez la boisson végétale, le sirop d'agave, l'huile fondue et la purée de cacahuètes.",
      "Malaxez la pâte avec les mains, ajoutez les pépites de chocolat et répartissez-les bien. Formez des boules et écrasez-les sur une plaque trouée munie d'un tapis antiadhésif.",
      "Ajoutez les noisettes concassées et enfournez pour 15 min à 180 °C. Laissez refroidir et servez."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 70,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.36 AM.jpeg",
      "notes": "Section « Biscuits, muffins, crêpes et Cie ». Préparation 10 min + cuisson 15 min. PORTIONS = 9 cookies. #SansGluten #Vegan. Glucides: 14 g par portion (2 cookies conseillés). Noisettes « 20 ou 30 (2 ou 3 par cookie) »: 25 retenues."
    }
  },
  {
    "id": "d2-p66-madeleines-healthy",
    "name": "Madeleines healthy",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Petit-déjeuner",
      "Cuisine française"
    ],
    "time": 82,
    "servings": 7,
    "ingredients": [
      {
        "name": "Farine d'orge mondé",
        "amount": 60,
        "unit": "g",
        "stores": [],
        "note": "Farine d'orge mondé (ou de quinoa pour une version sans gluten)"
      },
      {
        "name": "Amandes en poudre",
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Sucre de coco",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Bicarbonate",
        "amount": 0.5,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Boisson végétale",
        "amount": 30,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Compote de pomme",
        "amount": 20,
        "unit": "g",
        "stores": [],
        "note": "Compote de pomme (sans sucre ajouté)"
      },
      {
        "name": "Huile de noisette",
        "amount": 25,
        "unit": "g",
        "stores": [],
        "note": "Huile de noisette (ou de coco désodorisée ou non)"
      },
      {
        "name": "Œuf",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Extrait de vanille",
        "amount": 1.5,
        "unit": "c. à café",
        "stores": []
      }
    ],
    "instructions": [
      "Mélangez les ingrédients secs. Ajoutez la boisson végétale, la compote, l'huile (si vous utilisez l'huile de coco, faites-la fondre), l'œuf et la vanille. Mélangez entre chaque ajout.",
      "Versez la préparation dans des moules à madeleines en silicone (ou des moules en métal graissés et farinés).",
      "Mettez 1 h au frais, puis enfournez pour 5 min dans le four chaud à 210 °C, puis baissez à 180 °C pour 7 min."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 66,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.36 AM (1).jpeg",
      "notes": "Section « Biscuits, muffins, crêpes et Cie ». Préparation 10 min + cuisson 12 min + réfrigération 1 h. PORTIONS = 7 madeleines. #SansGluten. Glucides: 9 g par portion. Secret de la bosse: choc thermique (1 h au frais, puis 5 min à 210 °C et 7 min à 180 °C). Vanille 1 ½ c. à café (ou zeste de citron ou d'orange)."
    }
  },
  {
    "id": "d2-p72-cookies-crus-choco-noisette",
    "name": "Cookies crus choco-noisette",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Végétal",
      "Dessert",
      "Petit-déjeuner",
      "Cuisine américaine"
    ],
    "time": 130,
    "servings": 8,
    "ingredients": [
      {
        "name": "Chocolat noir",
        "amount": 130,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 70 % de cacao)"
      },
      {
        "name": "Noisettes en poudre",
        "amount": 45,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Flocons d'avoine",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Compote de pomme",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Compote de pomme (sans sucre ajouté)"
      },
      {
        "name": "Purée de noisette",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Huile de noisette",
        "amount": 10,
        "unit": "g",
        "stores": [],
        "note": "Huile de noisette (ou de colza)"
      },
      {
        "name": "Noisettes",
        "amount": 24,
        "unit": "pièce",
        "stores": [],
        "note": "Noisettes (entières)"
      }
    ],
    "instructions": [
      "Faites fondre le chocolat.",
      "Mixez les flocons d'avoine avec les noisettes en poudre. Ajoutez la compote, la purée de noisettes, l'huile, puis le chocolat fondu. Malaxez avec les mains jusqu'à obtenir une pâte homogène.",
      "Formez des boules, aplatissez-les et enfoncez 3 noisettes dans chacune. Déposez-les sur du papier sulfurisé ou sur un tapis antiadhésif, puis laissez figer 2 h au réfrigérateur."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 72,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.36 AM (2).jpeg",
      "notes": "Section « Biscuits, muffins, crêpes et Cie ». Préparation 10 min + réfrigération 2 h (sans cuisson). PORTIONS = 8 cookies. #SpécialPetitDéj #Vegan. Glucides: 11 g par cookie. Se gardent au moins 10 jours au frais."
    }
  },
  {
    "id": "d2-p78-congolais-express",
    "name": "Congolais express",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Végétal",
      "Dessert",
      "Rapide",
      "Cuisine française"
    ],
    "time": 25,
    "servings": 14,
    "ingredients": [
      {
        "name": "Banane",
        "amount": 180,
        "unit": "g",
        "stores": [],
        "note": "Banane (juste jaune, environ 2)"
      },
      {
        "name": "Noix de coco râpée",
        "amount": 120,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Blanc d'œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": [],
        "note": "Blanc d'œuf (ou 80 g de jus de pois chiches en bocal pour une version vegan)"
      }
    ],
    "instructions": [
      "Écrasez la banane et mélangez-la avec la noix de coco râpée.",
      "Montez les blancs d'œufs en neige et ajoutez-les à la préparation.",
      "Formez des boules avec les mains et mettez-les sur une plaque trouée munie d'un tapis antiadhésif. Enfournez pour 15 min à 185 °C. Le dessus doit être légèrement doré. À déguster tiède ou froid."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 78,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.36 AM (3).jpeg",
      "notes": "Section « Biscuits, muffins, crêpes et Cie ». Préparation 10 min + cuisson 15 min. PORTIONS = 14 congolais (2 ou 3 conseillés par personne). #SansGluten #Vegan (avec jus de pois chiches). Glucides: 3 g par portion. Variante: chocolat fondu sur le dessus."
    }
  },
  {
    "id": "d2-p74-biscuits-fourres-au-chocolat",
    "name": "Biscuits fourrés au chocolat",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Végétal",
      "Dessert",
      "Cuisine française"
    ],
    "time": 90,
    "servings": 12,
    "ingredients": [
      {
        "name": "Farine d'orge mondé",
        "amount": 90,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Son d'avoine",
        "amount": 60,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Boisson végétale",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Huile de coco désodorisée",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Sirop d'agave",
        "amount": 30,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Extrait de vanille",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Chocolat noir",
        "amount": 80,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 70 % de cacao)"
      },
      {
        "name": "Boisson végétale (g)",
        "amount": 35,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale pour la ganache (cajou, avoine ou coco à 2 % de MG)"
      }
    ],
    "instructions": [
      "Préparez la pâte. Mélangez la farine et le son d'avoine. Ajoutez la boisson végétale, l'huile fondue, le sirop d'agave et la vanille. Malaxez avec les mains pour former une boule.",
      "Séparez la pâte en 22 à 24 petites boules. Sur une grille munie d'un tapis antiadhésif, écrasez les boules pour former des disques (Ø 4 à 5 cm). Enfournez pour 12 min à 190 °C. Les biscuits doivent être dorés.",
      "Attendez le refroidissement complet pour que les biscuits durcissent avant de les fourrer.",
      "Préparez la ganache. Faites fondre le chocolat avec la boisson végétale dans une casserole. À l'aide d'une cuillère, étalez la ganache sur un biscuit et refermez avec un autre biscuit. Mettez-les 1 h au frais."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 74,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.37 AM.jpeg",
      "notes": "Section « Biscuits, muffins, crêpes et Cie ». Préparation 15 min + cuisson 15 min (12 min d'après le texte) + réfrigération 1 h. PORTIONS = 12 biscuits fourrés. #Vegan. Glucides: 12 g par portion. Version chocolat à 70 % pour les adultes et à 50 % pour les enfants."
    }
  },
  {
    "id": "d2-p76-biscuits-sables-sesame-et-citron-vert",
    "name": "Biscuits sablés sésame et citron vert",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Végétal",
      "Dessert",
      "Cuisine française"
    ],
    "time": 30,
    "servings": 7,
    "ingredients": [
      {
        "name": "Graines de sésame",
        "amount": 20,
        "unit": "g",
        "stores": [],
        "note": "Graines de sésame doré (grillées)"
      },
      {
        "name": "Citron vert",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Farine d'épeautre T150",
        "amount": 45,
        "unit": "g",
        "stores": [],
        "note": "Farine de grand épeautre T150 (ou de blé T150)"
      },
      {
        "name": "Son d'avoine",
        "amount": 45,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Amandes en poudre",
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Sucre de coco",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Huile de coco désodorisée",
        "amount": 35,
        "unit": "g",
        "stores": []
      }
    ],
    "instructions": [
      "Mélangez la farine, le son d'avoine, les amandes en poudre, le sucre de coco et le sésame.",
      "Ajoutez le zeste et 35 g de jus de citron vert, puis l'huile fondue. Tassez la pâte à l'aide d'une grande cuillère pour bien l'homogénéiser.",
      "Sur une plaque trouée munie d'un tapis antiadhésif, formez des disques de pâte bien tassée avec un emporte-pièce. Enfournez pour 15 à 20 min à 190 °C. Les biscuits doivent être dorés.",
      "Attendez le refroidissement complet avant de déplacer les biscuits afin qu'ils puissent durcir."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 76,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.37 AM (1).jpeg",
      "notes": "Section « Biscuits, muffins, crêpes et Cie ». Préparation 10 min + cuisson 20 min (15 à 20 min dans le texte). PORTIONS = 7 biscuits (2 conseillés). #Vegan. Glucides: 11 g par portion. Jus de citron vert: 35 g."
    }
  },
  {
    "id": "d2-p80-pancakes-a-la-banane",
    "name": "Pancakes à la banane",
    "category": "PETIT-DÉJEUNER",
    "types": [
      "Végétarien",
      "Petit-déjeuner",
      "Rapide",
      "Cuisine américaine"
    ],
    "time": 10,
    "servings": 10,
    "ingredients": [
      {
        "name": "Banane",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Banane (juste jaune)"
      },
      {
        "name": "Farine de blé T150",
        "amount": 75,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine d'orge mondé",
        "amount": 75,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Amandes en poudre",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Levure chimique",
        "amount": 6,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Boisson végétale",
        "amount": 350,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Huile d'olive",
        "amount": 40,
        "unit": "g",
        "stores": [],
        "note": "Huile d'olive (ou de noisette)"
      },
      {
        "name": "Œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      }
    ],
    "instructions": [
      "Mélangez les farines, les amandes en poudre et la levure. Écrasez la banane et incorporez-la.",
      "Versez la boisson végétale doucement en remuant, puis l'huile. Ajoutez les œufs et fouettez la préparation.",
      "Dans une poêle huilée bien chaude ou une crêpière, faites cuire les pancakes de chaque côté, puis dégustez chaud ou tiède."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 80,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.37 AM (2).jpeg",
      "notes": "Section « Biscuits, muffins, crêpes et Cie ». Deux recettes sur la même page (l'autre: Crêpes légères). Préparation 5 min + cuisson 5 min. PORTIONS = 10 pancakes (2 conseillés). Glucides: 13 g par portion. Variante: farine d'orge remplaçable par de la farine de petit épeautre."
    }
  },
  {
    "id": "d2-p80-crepes-legeres",
    "name": "Crêpes légères",
    "category": "PÂTE",
    "types": [
      "Végétarien",
      "Petit-déjeuner",
      "Dessert",
      "Rapide",
      "Cuisine française"
    ],
    "time": 10,
    "servings": 9,
    "ingredients": [
      {
        "name": "Farine d'orge mondé",
        "amount": 150,
        "unit": "g",
        "stores": [],
        "note": "Farine d'orge mondé (ou de quinoa pour une version sans gluten)"
      },
      {
        "name": "Amandes en poudre",
        "amount": 50,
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
        "name": "Boisson végétale",
        "amount": 300,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 250,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Huile de noisette",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": [],
        "note": "Huile de noisette (ou d'olive)"
      },
      {
        "name": "Sel",
        "amount": 1,
        "unit": "pincée",
        "stores": []
      },
      {
        "name": "Extrait de vanille",
        "amount": 1,
        "unit": "c. à café",
        "stores": [],
        "note": "Extrait de vanille (ou 1 c. à soupe de rhum ou d'eau de fleur d'oranger)"
      },
      {
        "name": "Miel d'acacia",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Chocolat noir",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Chocolat noir (à 70 % de cacao)"
      },
      {
        "name": "Purée de noisette",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      }
    ],
    "instructions": [
      "Mélangez les ingrédients de la pâte à crêpes dans l'ordre, un à un.",
      "Versez une louche de pâte dans une poêle huilée bien chaude ou une crêpière et retournez-la. Attention, il faut cuire les crêpes un peu plus longtemps que les crêpes classiques avant de les retourner.",
      "Garnissez au miel et au jus de citron, ou au chocolat fondu avec de la purée de noisettes."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 80,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.37 AM (2).jpeg",
      "notes": "Deux recettes sur la même page. Préparation 5 min + cuisson 2 à 3 min par crêpe. PORTIONS = 9 crêpes (2 conseillées). #SansGluten (avec farine de quinoa). Glucides: 16 g par portion (garniture au miel ou au chocolat). Garniture au miel: un filet de miel d'acacia + un peu de jus de citron. Garniture au chocolat: 1 ou 2 carrés de chocolat noir à 70 % + 1 c. à café de purée de noisettes."
    }
  },
  {
    "id": "d2-p86-cup-crue-poire-et-chocolat",
    "name": "Cup crue poire et chocolat",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Végétal",
      "Dessert",
      "Cuisine française"
    ],
    "time": 137,
    "servings": 6,
    "ingredients": [
      {
        "name": "Flocons d'avoine",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Amandes en poudre",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Noisettes",
        "amount": 45,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Purée de cacahuètes",
        "amount": 40,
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
        "name": "Huile de coco désodorisée",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Boisson végétale",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Poire",
        "amount": 0.5,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Chocolat noir",
        "amount": 60,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 70 % de cacao)"
      },
      {
        "name": "Boisson végétale (g)",
        "amount": 40,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale pour la garniture (cajou, avoine, noisette, coco à 2 % de MG)"
      }
    ],
    "instructions": [
      "Préparez la pâte crue. Mixez tous les ingrédients dans un blender. Tassez la pâte dans des moules à tartelettes ou à muffins en silicone et faites un creux au centre pour former des cups. Les bords doivent être assez épais.",
      "Mettez 1 h 30 au frais. La pâte ne se tient pas comme une pâte à tarte classique, mais en refroidissant, l'huile va durcir et la rendre plus solide.",
      "Préparez la garniture. Faites fondre doucement le chocolat et la boisson végétale à la casserole. Coupez la poire en petits morceaux.",
      "Garnissez les tartelettes avec de la poire et du chocolat fondu. Laissez figer 30 min au frais avant dégustation."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 86,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.37 AM (3).jpeg",
      "notes": "Section « Biscuits, muffins, crêpes et Cie ». Préparation 15 min + cuisson 2 min + réfrigération 2 h (1 h 30 pour la pâte + 30 min pour la garniture). PORTIONS = 6 cups (1 ou 2 conseillées). #Vegan. Glucides: 14 g par portion."
    }
  },
  {
    "id": "d2-p82-barres-de-cereales",
    "name": "Barres de céréales",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Végétal",
      "Petit-déjeuner",
      "Dessert",
      "Rapide"
    ],
    "time": 85,
    "servings": 5,
    "ingredients": [
      {
        "name": "Son d'avoine",
        "amount": 35,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Flocons d'avoine",
        "amount": 35,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Noisettes",
        "amount": 35,
        "unit": "g",
        "stores": [],
        "note": "Noisettes (ou amandes, concassées)"
      },
      {
        "name": "Graines de courge",
        "amount": 15,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Graines de lin",
        "amount": 10,
        "unit": "g",
        "stores": [],
        "note": "Graines de lin (ou de chia, broyées)"
      },
      {
        "name": "Compote de pomme",
        "amount": 30,
        "unit": "g",
        "stores": [],
        "note": "Compote de pomme (sans sucre ajouté)"
      },
      {
        "name": "Miel d'acacia",
        "amount": 15,
        "unit": "g",
        "stores": [],
        "note": "Miel d'acacia (ou sirop d'agave pour une version vegan)"
      },
      {
        "name": "Huile de coco désodorisée",
        "amount": 25,
        "unit": "g",
        "stores": [],
        "note": "Huile de coco (désodorisée ou non)"
      },
      {
        "name": "Pépites de chocolat noir",
        "amount": 30,
        "unit": "g",
        "stores": [],
        "note": "Pépites de chocolat noir (à 60-70 % de cacao minimum)"
      }
    ],
    "instructions": [
      "Mélangez le son, les flocons d'avoine, les noisettes, les graines de courge et de lin.",
      "Ajoutez la compote, le miel et l'huile fondue. Mélangez en tassant avec une cuillère.",
      "Ajoutez les pépites de chocolat, puis tassez bien la pâte dans des moules en silicone ou en vous aidant d'un emporte-pièce sur environ 1 cm d'épaisseur.",
      "Enfournez pour 15 min à 180 °C. Les barres doivent être dorées. Attendez qu'elles soient refroidies, puis mettez-les 1 h au frais avant de démouler."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 82,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.37 AM (4).jpeg",
      "notes": "Section « Biscuits, muffins, crêpes et Cie ». Préparation 10 min + cuisson 15 min + réfrigération 1 h. PORTIONS = 5 barres (1 ou 2 conseillées). #SpécialPetitDéj #Vegan (avec sirop d'agave). Glucides: 14 g par portion."
    }
  },
  {
    "id": "d2-p84-biscuits-chocolat-et-orange-facon-pim-s",
    "name": "Biscuits chocolat et orange façon Pim's",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine française"
    ],
    "time": 155,
    "servings": 16,
    "ingredients": [
      {
        "name": "Orange",
        "amount": 2,
        "unit": "pièce",
        "stores": [],
        "note": "Orange (grosse)"
      },
      {
        "name": "Agar-agar",
        "amount": 2,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine d'orge mondé",
        "amount": 35,
        "unit": "g",
        "stores": [],
        "note": "Farine d'orge mondé (ou de quinoa pour une version sans gluten)"
      },
      {
        "name": "Amandes en poudre",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Bicarbonate",
        "amount": 0.5,
        "unit": "c. à café",
        "stores": [],
        "note": "Bicarbonate (ou 1 c. à café de levure chimique)"
      },
      {
        "name": "Jus de citron",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Boisson végétale",
        "amount": 65,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (cajou ou une autre)"
      },
      {
        "name": "Sirop d'agave",
        "amount": 20,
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
        "name": "Chocolat noir",
        "amount": 60,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 70 % de cacao)"
      },
      {
        "name": "Huile de coco désodorisée",
        "amount": 15,
        "unit": "g",
        "stores": []
      }
    ],
    "instructions": [
      "Préparez la marmelade d'orange. Dans une casserole, portez 300 g de jus d'orange à ébullition, puis ajoutez l'agar-agar d'un coup et fouettez sans vous arrêter pendant 1 min à feu assez fort. Versez le liquide encore chaud dans un bol et laissez refroidir un peu. Râpez le zeste d'1 orange au-dessus et mélangez. Laissez refroidir environ 1 h au frais jusqu'à la formation d'un gel. Écrasez-le grossièrement en purée.",
      "Préparez la génoise. Mélangez la farine avec les amandes en poudre et le bicarbonate. Ajoutez la boisson végétale, le sirop d'agave, 2 jaunes d'œufs et le jus de citron. Montez les 2 blancs en neige avec une pincée de sel et incorporez-les délicatement.",
      "Sur une plaque munie d'un tapis antiadhésif, étalez la préparation en un carré d'environ 23 cm de côté. Enfournez pour 15 min à 180 °C. Laissez refroidir.",
      "Préparez le nappage. Faites fondre doucement le chocolat avec l'huile et la boisson végétale. Coupez la génoise en carrés, puis coupez les angles pour obtenir des biscuits ronds. Déposez la marmelade d'orange et nappez de chocolat juste fondu. Laissez figer 45 min au frais."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 84,
      "confidence": 0.9,
      "image": "WhatsApp Image 2026-12-11 at 10.03.38 AM.jpeg",
      "notes": "Section « Biscuits, muffins, crêpes et Cie ». Préparation 30 min + cuisson 20 min + réfrigération 1 h 45. PORTIONS = 16 biscuits (2 à 3 conseillés). #SansGluten (avec farine de quinoa). Glucides: 6 g par portion. Marmelade: 300 g de jus de 2 grosses oranges + zeste d'1 orange + 2 g d'agar-agar."
    }
  },
  {
    "id": "d2-p90-bowl-cake-express-au-c-ur-fondant",
    "name": "Bowl cake express au cœur fondant",
    "category": "PETIT-DÉJEUNER",
    "types": [
      "Végétarien",
      "Petit-déjeuner",
      "Rapide",
      "Cuisine américaine"
    ],
    "time": 8,
    "servings": 1,
    "ingredients": [
      {
        "name": "Farine de coco",
        "amount": 15,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Son d'avoine",
        "amount": 10,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Amandes en poudre",
        "amount": 15,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Levure chimique",
        "amount": 2.5,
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
        "name": "Compote de pomme",
        "amount": 60,
        "unit": "g",
        "stores": [],
        "note": "Compote de pomme (sans sucre ajouté)"
      },
      {
        "name": "Boisson végétale",
        "amount": 90,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Chocolat noir",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Chocolat noir (à 70 % de cacao, 1 ou 2 carrés)"
      },
      {
        "name": "Graines",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Graines (lin et chanvre broyés)"
      },
      {
        "name": "Purée d'oléagineux",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Pépites de chocolat noir",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Fruits rouges",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Dans un bol, mélangez la farine, le son d'avoine, les amandes en poudre et la levure. Ajoutez l'œuf, la compote et la boisson végétale. Mélangez.",
      "Ajoutez le chocolat au centre et faites chauffer 2 min 30 au micro-ondes à 850 W. Attendez 5 min avant de démouler dans une assiette. Ajoutez le topping de votre choix."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 90,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.38 AM (1).jpeg",
      "notes": "Section « Biscuits, muffins, crêpes et Cie ». Préparation 5 min + cuisson 2 min 30 au micro-ondes (850 W). #SpécialPetitDéj. Glucides: 24 g par portion. 1 ou 2 carrés de chocolat noir à 70 %. Toppings au choix: graines (lin et chanvre broyés), purée d'oléagineux, pépites de chocolat, fruits rouges. Variante: pâte à tartiner (p. 81) et noix de coco râpée."
    }
  },
  {
    "id": "d2-p88-tartelettes-au-citron",
    "name": "Tartelettes au citron",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine française"
    ],
    "time": 110,
    "servings": 7,
    "ingredients": [
      {
        "name": "Farine d'orge mondé",
        "amount": 110,
        "unit": "g",
        "stores": [],
        "note": "Farine d'orge mondé (ou de quinoa pour une version sans gluten)"
      },
      {
        "name": "Amandes en poudre",
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Sucre de coco",
        "amount": 1.5,
        "unit": "c. à soupe",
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
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 45,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Citron",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Farine d'orge mondé (c. à soupe)",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": [],
        "note": "Farine d'orge mondé pour la crème (rase, ou de quinoa)"
      },
      {
        "name": "Boisson végétale",
        "amount": 30,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Fromage blanc",
        "amount": 90,
        "unit": "g",
        "stores": [],
        "note": "Fromage blanc (type skyr)"
      },
      {
        "name": "Xylitol",
        "amount": 40,
        "unit": "g",
        "stores": [],
        "note": "Xylitol (ou 35 g de sirop d'agave)"
      },
      {
        "name": "Œuf",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Jaune d'œuf",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Beurre",
        "amount": 50,
        "unit": "g",
        "stores": []
      }
    ],
    "instructions": [
      "Préparez la pâte sablée. Mélangez tous les ingrédients avec l'eau et malaxez avec les mains. Divisez la pâte en 7 et étalez chaque part dans des moules à tartelettes (Ø 8 cm). Enfournez pour 15 min à 200 °C. La pâte doit être dorée.",
      "Préparez la crème au citron. Dans une casserole, mélangez la farine avec la boisson végétale. Ajoutez le fromage blanc. Râpez le zeste du citron au-dessus et versez 45 g de jus, puis fouettez. Ajoutez le xylitol, l'œuf entier et le jaune, puis mélangez.",
      "Mettez la casserole à feu moyen et fouettez sans cesse jusqu'à épaississement de la crème (8 min environ).",
      "Hors du feu, ajoutez le beurre en morceaux et laissez-le fondre. Mélangez.",
      "Remplissez les tartelettes refroidies de crème au citron et mettez 1 h au frais."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 88,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.38 AM (2).jpeg",
      "notes": "Section « Biscuits, muffins, crêpes et Cie ». Préparation 25 min + cuisson 25 min + réfrigération 1 h. PORTIONS = 7 tartelettes (1 ou 2 conseillées). #SansGluten (avec farine de quinoa). Glucides: 20 g par portion. Moules à tartelettes Ø 8 cm. Jus de citron: 45 g."
    }
  },
  {
    "id": "d2-p92-choux-au-chocolat",
    "name": "Choux au chocolat",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine française"
    ],
    "time": 255,
    "servings": 10,
    "ingredients": [
      {
        "name": "Beurre",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 210,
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
        "name": "Farine de blé T150",
        "amount": 60,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine d'orge mondé",
        "amount": 70,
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
        "name": "Amandes effilées",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Boisson végétale",
        "amount": 200,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale coco (à 2 % de MG, ou une autre)"
      },
      {
        "name": "Sirop d'agave",
        "amount": 10,
        "unit": "g",
        "stores": [],
        "note": "Sirop d'agave (ou 15 g de xylitol)"
      },
      {
        "name": "Jaune d'œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Chocolat noir",
        "amount": 110,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 70 % de cacao)"
      }
    ],
    "instructions": [
      "Préparez la pâte à choux. Dans une casserole, faites fondre le beurre avec l'eau à feu moyen. Toujours sur le feu, ajoutez le sel et les farines d'un coup et mélangez sans arrêt avec une cuillère en bois. La pâte sera un peu épaisse. Hors du feu, ajoutez les œufs battus un à un en continuant de mélanger. Mettez la pâte dans une poche à douille.",
      "Sur une plaque munie d'un tapis antiadhésif, formez 10 choux en tenant la poche à douille à la verticale, à 1 cm du tapis. Parsemez d'amandes effilées et enfournez pour 30 à 35 min à 190 °C sans ouvrir le four (baissez à 180 °C après 20 min).",
      "Préparez la crème pâtissière chocolat. Faites chauffer la boisson végétale à la casserole. Dans un bol, mélangez la farine avec le sirop d'agave et les jaunes d'œufs. Versez la boisson chaude peu à peu en fouettant. Remettez le tout dans la casserole et fouettez à feu moyen-fort jusqu'à ce que le mélange épaississe.",
      "Hors du feu, ajoutez le chocolat et le beurre en morceaux, laissez fondre en remuant. Laissez refroidir 2 h au frais (ou 1 h au congélateur).",
      "Coupez les choux refroidis en 2 et fourrez-les de crème à l'aide d'une cuillère. Refermez et laissez 1 h au frais."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 92,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.38 AM (3).jpeg",
      "notes": "Section « Gâteaux de fêtes et petites douceurs ». Préparation 35 min + cuisson 40 min + réfrigération 3 h. PORTIONS = 10 choux. Glucides: 19 g par portion. Variante: couronne à la place des petits choux. Possible de se passer de sucrant dans la crème pâtissière avec du chocolat à 65 %. Farine d'orge: 60 g (pâte) + 10 g (crème); beurre: 60 g (pâte) + 40 g (crème, ou 30 g d'huile de coco)."
    }
  },
  {
    "id": "d2-p96-fraisier",
    "name": "Fraisier",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine française"
    ],
    "time": 130,
    "servings": 8,
    "ingredients": [
      {
        "name": "Farine d'orge mondé",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Farine d'orge mondé (ou de quinoa pour une version sans gluten)"
      },
      {
        "name": "Amandes en poudre",
        "amount": 80,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Bicarbonate",
        "amount": 0.5,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Boisson végétale",
        "amount": 65,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (cajou ou une autre)"
      },
      {
        "name": "Sirop d'agave",
        "amount": 35,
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
        "name": "Extrait d'amande amère",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Fromage blanc",
        "amount": 250,
        "unit": "g",
        "stores": [],
        "note": "Fromage blanc (skyr)"
      },
      {
        "name": "Mascarpone",
        "amount": 250,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Xylitol",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Xylitol (ou 40 g de sirop d'agave)"
      },
      {
        "name": "Extrait de vanille",
        "amount": 3,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Fraise",
        "amount": 22,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Menthe",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Préparez la génoise. Mélangez la farine, les amandes en poudre et le bicarbonate. Ajoutez la boisson végétale et le sirop d'agave. Incorporez les 3 jaunes d'œufs et éventuellement l'extrait d'amande amère, puis mélangez énergiquement. Montez les blancs en neige avec une pincée de sel, puis incorporez-les délicatement.",
      "Étalez la pâte sur un tapis antiadhésif en un carré de 24 cm de côté et 1 cm d'épaisseur environ. Enfournez pour 15 min à 180 °C. La génoise doit être dorée.",
      "Préparez la crème vanille. Mélangez le skyr et le mascarpone. Ajoutez le xylitol et la vanille, puis le jaune d'œuf. Montez le blanc en neige avec une pincée de sel, puis incorporez-le délicatement.",
      "Prenez un cadre en inox (24 x 17 cm). Découpez la génoise à ces dimensions et mettez-la dans le fond. Coupez les fraises en 2 dans le sens de la longueur et disposez-les sur le pourtour, face coupée contre le cadre.",
      "Ajoutez la moitié de la crème dans le fond, puis mettez les fraises restantes coupées en petits morceaux. Recouvrez du reste de crème. Lissez la crème et mettez 1 h 30 au frais. Décorez avec quelques fraises et éventuellement de la menthe."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 96,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.39 AM.jpeg",
      "notes": "Section « Gâteaux de fêtes et petites douceurs ». Préparation 25 min + cuisson 15 min + réfrigération 1 h 30. #SansGluten (avec farine de quinoa). Glucides: 19 g par portion. Variante: framboises à la place des fraises. Fraises « 20 à 25 »: 22 retenues. Cadre en inox 24 x 17 cm. Œufs: 3 (génoise) + 1 (crème) = 4."
    }
  },
  {
    "id": "d2-p98-buche-de-noel-choco-noisette",
    "name": "Bûche de Noël choco-noisette",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine française"
    ],
    "time": 175,
    "servings": 8,
    "ingredients": [
      {
        "name": "Farine d'orge mondé",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Farine d'orge mondé (ou de quinoa pour une version sans gluten)"
      },
      {
        "name": "Amandes en poudre",
        "amount": 80,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Bicarbonate",
        "amount": 0.5,
        "unit": "c. à café",
        "stores": [],
        "note": "Bicarbonate (ou 1 c. à café de levure chimique)"
      },
      {
        "name": "Boisson végétale",
        "amount": 90,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale coco (à 2 % de MG)"
      },
      {
        "name": "Boisson végétale (c. à soupe)",
        "amount": 8,
        "unit": "c. à soupe",
        "stores": [],
        "note": "Boisson végétale pour imbiber la génoise"
      },
      {
        "name": "Œuf",
        "amount": 3,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Sirop d'agave",
        "amount": 55,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Chocolat noir",
        "amount": 250,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 70 % de cacao)"
      },
      {
        "name": "Crème de coco",
        "amount": 115,
        "unit": "g",
        "stores": [],
        "note": "Crème de coco (à 17 % de MG)"
      },
      {
        "name": "Purée de noisette",
        "amount": 170,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Tofu soyeux",
        "amount": 145,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Huile de coco désodorisée",
        "amount": 15,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Noisettes",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Noisettes (décor)"
      }
    ],
    "instructions": [
      "Préparez la génoise. Mélangez la farine, les amandes en poudre et le bicarbonate. Ajoutez 60 g de boisson végétale, puis 3 jaunes d'œufs et enfin 35 g de sirop d'agave. Montez les 3 blancs en neige avec une pincée de sel et incorporez-les délicatement.",
      "Étalez la pâte sur une grille munie d'un tapis antiadhésif (idéalement à bord) sur 25 x 35 cm. Enfournez pour 15 min à 180 °C.",
      "Préparez la ganache chocolat. Faites fondre 170 g de chocolat avec la crème de coco à feu doux dans une casserole en remuant.",
      "Préparez la crème noisette. Mélangez vigoureusement la purée de noisettes, 20 g de sirop d'agave et le tofu soyeux dans un bol.",
      "Humidifiez un peu la génoise avec de la boisson végétale. Étalez dessus la ganache chocolat, puis la crème noisette. Roulez doucement sans trop serrer. Mettez 1 h au frais.",
      "Préparez le glaçage. Faites fondre doucement 80 g de chocolat avec 30 g de boisson végétale et l'huile de coco. Humidifiez encore un peu la génoise. Après absorption, étalez le glaçage, dessinez des lignes sinueuses avec une fourchette. Décorez de noisettes concassées et mettez encore 1 h au frais."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 98,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.39 AM (1).jpeg",
      "notes": "Section « Gâteaux de fêtes et petites douceurs ». Préparation 35 min + cuisson 20 min + réfrigération 2 h (1 h + 1 h). #SansGluten (avec farine de quinoa). Glucides: 23 g par portion. Le tofu soyeux apporte peu de matière grasse; avec la purée de noisettes, texture type crème au beurre. Quantités additionnées: boisson coco 60 + 30 g, sirop d'agave 35 + 20 g, chocolat noir 170 + 80 g."
    }
  },
  {
    "id": "d2-p100-buche-mangue-coco",
    "name": "Bûche mangue-coco",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine française"
    ],
    "time": 235,
    "servings": 8,
    "ingredients": [
      {
        "name": "Farine d'orge mondé",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Farine d'orge mondé (ou de quinoa pour une version sans gluten)"
      },
      {
        "name": "Amandes en poudre",
        "amount": 80,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Bicarbonate",
        "amount": 0.5,
        "unit": "c. à café",
        "stores": [],
        "note": "Bicarbonate (ou 1 c. à café de levure chimique)"
      },
      {
        "name": "Boisson végétale",
        "amount": 60,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (cajou ou une autre)"
      },
      {
        "name": "Œuf",
        "amount": 3,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Sirop d'agave",
        "amount": 75,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Mangue",
        "amount": 450,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Feuille de gélatine",
        "amount": 3,
        "unit": "pièce",
        "stores": [],
        "note": "Feuille de gélatine (5 g)"
      },
      {
        "name": "Petits-suisses",
        "amount": 165,
        "unit": "g",
        "stores": [],
        "note": "Petits-suisses (environ 3)"
      },
      {
        "name": "Crème de coco",
        "amount": 145,
        "unit": "g",
        "stores": [],
        "note": "Crème de coco (à 10 % de MG)"
      },
      {
        "name": "Orange",
        "amount": 0.5,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Yaourt végétal coco",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Yaourt végétal coco (ou soja vanille)"
      },
      {
        "name": "Noisettes",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Pépites de chocolat noir",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Pépites de chocolat noir (à 70 % de cacao, ou noix de coco râpée)"
      }
    ],
    "instructions": [
      "Préparez la génoise. Mélangez la farine, les amandes en poudre et le bicarbonate. Ajoutez la boisson végétale, puis 3 jaunes d'œufs et enfin 35 g de sirop d'agave. Montez les 3 blancs en neige avec une pincée de sel et incorporez-les délicatement. Étalez la pâte sur une grille munie d'un tapis antiadhésif sur 25 x 35 cm. Enfournez pour 15 min à 180 °C. Laissez refroidir.",
      "Préparez la crème à la mangue. Réhydratez la gélatine dans un bol d'eau. Mixez dans un blender 200 g de mangue, les petits-suisses, la crème de coco et 40 g de sirop d'agave. Prélevez un peu de préparation, faites chauffer dans une casserole, ajoutez la gélatine égouttée et fouettez. Hors du feu, ajoutez le reste de la préparation et fouettez.",
      "Dans un moule à bûche en silicone, tapissez environ les deux tiers de génoise. Arrosez de jus d'orange. Versez la crème à la mangue et laissez figer 1 h au congélateur.",
      "Ajoutez 250 g de mangue en petits morceaux, couvrez avec le reste de génoise. Arrosez avec le reste de jus d'orange et mettez 2 h au frais.",
      "Démoulez la bûche, étalez le yaourt végétal sur le dessus et décorez de noisettes concassées et de pépites de chocolat."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 100,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.40 AM.jpeg",
      "notes": "Section « Gâteaux de fêtes et petites douceurs ». Préparation 35 min + cuisson 20 min + congélation 1 h + réfrigération 2 h. #SansGluten (avec farine de quinoa). Glucides: 22 g par portion. Mangue: 200 g (crème) + 250 g (finition) = 450 g. Petits-suisses 165 g (environ 3). Moule à bûche en silicone (ou moule à cake de 25 cm)."
    }
  },
  {
    "id": "d2-p102-moelleux-fourre-facon-kinder-delice",
    "name": "Moelleux fourré façon Kinder Délice",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine française"
    ],
    "time": 130,
    "servings": 8,
    "ingredients": [
      {
        "name": "Farine d'orge mondé",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Farine d'orge mondé (ou de quinoa pour une version sans gluten)"
      },
      {
        "name": "Amandes en poudre",
        "amount": 80,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Cacao en poudre",
        "amount": 10,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Bicarbonate",
        "amount": 0.5,
        "unit": "c. à café",
        "stores": [],
        "note": "Bicarbonate (ou 1 c. à café de levure chimique)"
      },
      {
        "name": "Boisson végétale",
        "amount": 110,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (cajou ou une autre)"
      },
      {
        "name": "Boisson végétale (c. à soupe)",
        "amount": 10,
        "unit": "c. à soupe",
        "stores": [],
        "note": "Boisson végétale pour imbiber la génoise"
      },
      {
        "name": "Sirop d'agave",
        "amount": 40,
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
        "name": "Crème de coco",
        "amount": 400,
        "unit": "ml",
        "stores": [],
        "note": "Crème de coco (à 24 % de MG)"
      },
      {
        "name": "Xylitol",
        "amount": 35,
        "unit": "g",
        "stores": [],
        "note": "Xylitol (ou 25 g de sirop d'agave)"
      },
      {
        "name": "Chocolat noir",
        "amount": 60,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 70 % de cacao)"
      },
      {
        "name": "Noix de coco râpée",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Préparez la génoise. Mélangez la farine, les amandes en poudre, le cacao et le bicarbonate. Ajoutez la boisson végétale, le sirop d'agave et les 3 jaunes d'œufs. Montez les 3 blancs en neige et incorporez-les délicatement. Sur une grille munie d'un tapis antiadhésif (idéalement à bord), étalez la pâte sur 25 x 35 cm. Enfournez pour 15 min à 180 °C.",
      "Laissez refroidir, puis imbibez la génoise de boisson végétale et coupez-la en 2 parties égales.",
      "Préparez la chantilly. Mettez la crème de coco 30 min au frais. Battez-la au mixeur; quand elle commence à épaissir, ajoutez le xylitol et arrêtez quand elle est ferme.",
      "Déposez la chantilly sur une génoise et recouvrez avec l'autre.",
      "Préparez le nappage chocolat. Faites fondre le chocolat avec la boisson végétale à feu doux, puis étalez sur le gâteau. Parsemez de noix de coco râpée. Laissez figer 1 h au frais."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 102,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.40 AM (1).jpeg",
      "notes": "Section « Gâteaux de fêtes et petites douceurs ». Préparation 25 min + cuisson 15 min + réfrigération 1 h 30. #SansGluten (avec farine de quinoa). Glucides: 19 g par portion. Il faut une crème de coco à au moins 24 % de MG sinon la chantilly ne prend pas (ou crème classique à 30 % de MG avec un peu de vanille). Chantilly: 40 cl = 400 ml, à mettre 30 min au frais au préalable."
    }
  },
  {
    "id": "d2-p104-rocher-praline-et-chocolat",
    "name": "Rocher praliné et chocolat",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Végétal",
      "Dessert",
      "Cuisine française"
    ],
    "time": 107,
    "servings": 9,
    "ingredients": [
      {
        "name": "Sucre de coco",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Purée de noisette",
        "amount": 80,
        "unit": "g",
        "stores": [],
        "note": "Purée de noisette (grillées)"
      },
      {
        "name": "Chocolat noir",
        "amount": 100,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 65-70 % de cacao)"
      },
      {
        "name": "Noisettes",
        "amount": 20,
        "unit": "g",
        "stores": [],
        "note": "Noisettes (concassées, ou amandes)"
      },
      {
        "name": "Eau",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      }
    ],
    "instructions": [
      "Faites chauffer rapidement le sucre de coco avec 1 c. à café d'eau à la casserole. Dès que le liquide est un peu visqueux, retirez du feu. Ajoutez la purée de noisettes et mélangez.",
      "Faites fondre 35 g de chocolat à feu très doux, puis incorporez-le. Laissez figer 30 min au frais.",
      "Préparez l'enrobage chocolat. Faites fondre 65 g de chocolat à feu très doux. Ajoutez les noisettes concassées, puis mélangez.",
      "Sortez la pâte pralinée du réfrigérateur et formez des boules avec les mains. Enrobez chaque boule avec le chocolat encore chaud et déposez-les sur du papier antiadhésif. Laissez figer au moins 1 h au frais."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 104,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.41 AM.jpeg",
      "notes": "Section « Gâteaux de fêtes et petites douceurs ». Préparation 15 min + cuisson 2 min + réfrigération 1 h 30. PORTIONS = 9 rochers (1 ou 2 conseillés). #SansGluten #Vegan. Glucides: 7 g par portion. Chocolat: 35 g (pâte pralinée) + 65 g (enrobage) = 100 g. 1 c. à café d'eau pour le sucre de coco."
    }
  },
  {
    "id": "d2-p106-truffes-dorees-chocolat-noisette",
    "name": "Truffes dorées chocolat-noisette",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Végétal",
      "Dessert",
      "Cuisine française"
    ],
    "time": 180,
    "servings": 10,
    "ingredients": [
      {
        "name": "Chocolat noir",
        "amount": 80,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 70 % de cacao)"
      },
      {
        "name": "Crème de coco",
        "amount": 80,
        "unit": "g",
        "stores": [],
        "note": "Crème de coco (à 17 % de MG)"
      },
      {
        "name": "Son d'avoine",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Flocons d'avoine",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Noisettes",
        "amount": 15,
        "unit": "g",
        "stores": [],
        "note": "Noisettes (concassées)"
      },
      {
        "name": "Huile d'olive",
        "amount": 10,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Miel d'acacia",
        "amount": 5,
        "unit": "g",
        "stores": [],
        "note": "Miel d'acacia (ou sirop d'agave pour une version vegan)"
      },
      {
        "name": "Noisettes (pièce)",
        "amount": 10,
        "unit": "pièce",
        "stores": [],
        "note": "Noisettes (entières)"
      }
    ],
    "instructions": [
      "Faites fondre doucement le chocolat avec la crème de coco. Laissez refroidir 30 min au congélateur, mais pas plus, sinon la pâte sera trop dure.",
      "Pendant ce temps, mélangez le son et les flocons d'avoine ainsi que les noisettes concassées. Ajoutez l'huile et le miel. Mélangez bien. Enfournez pour 12 min à 180 °C.",
      "Sortez la ganache chocolat du congélateur et formez des boules en mettant 1 noisette dans chaque. Roulez les boules un peu collantes dans le mélange de céréales et noisettes. Mettez 2 h au frais avant dégustation."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 106,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.42 AM.jpeg",
      "notes": "Section « Gâteaux de fêtes et petites douceurs ». Préparation 15 min + cuisson 15 min (12 min au four) + congélation 30 min + réfrigération 2 h. PORTIONS = 10 rochers (1 ou 2 conseillés). #Vegan (miel remplaçable par du sirop d'agave). Glucides: 6 g par portion. Variante sans gluten: une amande ou une noix au centre, roulées dans la noix de coco râpée ou le cacao en poudre. Noisettes entières « 9 ou 10 »: 10 retenues. Ne pas laisser plus de 30 min au congélateur sinon la pâte est trop dure."
    }
  },
  {
    "id": "d2-p110-tiramisu",
    "name": "Tiramisu",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine italienne"
    ],
    "time": 230,
    "servings": 6,
    "ingredients": [
      {
        "name": "Farine d'orge mondé",
        "amount": 35,
        "unit": "g",
        "stores": [],
        "note": "Farine d'orge mondé (ou de quinoa pour une version sans gluten)"
      },
      {
        "name": "Amandes en poudre",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Bicarbonate",
        "amount": 0.5,
        "unit": "c. à café",
        "stores": [],
        "note": "Bicarbonate (ou 1 c. à café de levure chimique)"
      },
      {
        "name": "Boisson végétale",
        "amount": 80,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (cajou ou une autre à 2 % de MG)"
      },
      {
        "name": "Sirop d'agave",
        "amount": 20,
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
        "name": "Café",
        "amount": 1,
        "unit": "verre",
        "stores": []
      },
      {
        "name": "Xylitol",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Xylitol (ou 40 g de sirop d'agave)"
      },
      {
        "name": "Mascarpone",
        "amount": 250,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Yaourt végétal nature",
        "amount": 150,
        "unit": "g",
        "stores": [],
        "note": "Yaourt végétal nature (ou fromage blanc type skyr ou de brebis)"
      },
      {
        "name": "Cacao en poudre",
        "amount": 3,
        "unit": "c. à soupe",
        "stores": []
      }
    ],
    "instructions": [
      "Préparez la génoise. Mélangez la farine avec les amandes en poudre et le bicarbonate. Ajoutez 40 g de boisson végétale, le sirop d'agave et 2 jaunes d'œufs. Montez les 2 blancs en neige avec une pincée de sel et incorporez-les délicatement.",
      "Sur une plaque munie d'un tapis antiadhésif, étalez la pâte en un rectangle de 24 x 17 cm sur environ 1 cm d'épaisseur. Enfournez pour 15 min à 180 °C. Le dessus doit être légèrement doré. Laissez refroidir.",
      "Préparez la crème. Mélangez 2 jaunes d'œufs avec le xylitol, puis ajoutez le mascarpone, 40 g de boisson végétale et le yaourt végétal. Fouettez. Montez les 2 blancs en neige et incorporez-les délicatement.",
      "Quand la génoise est refroidie, découpez-la à la taille de votre moule, puis déposez-la au fond (ou répartissez-la dans des verrines). Imbibez-la généreusement de café. Recouvrez de crème et mettez 3 h au frais. Saupoudrez de cacao juste avant de servir."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 110,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.42 AM (1).jpeg",
      "notes": "Section « Crèmes, desserts aux fruits et desserts glacés ». Préparation 35 min + cuisson 15 min + réfrigération 3 h. #SansGluten (avec farine de quinoa). Glucides: 18 g par portion. Œufs: 2 (génoise) + 2 (crème) = 4; boisson végétale: 40 g (génoise) + 40 g (crème) = 80 g. Génoise en rectangle de 24 x 17 cm."
    }
  },
  {
    "id": "d2-p108-barres-coco-facon-bounty",
    "name": "Barres coco façon Bounty",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Végétal",
      "Dessert",
      "Rapide"
    ],
    "time": 137,
    "servings": 4,
    "ingredients": [
      {
        "name": "Noix de coco râpée",
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Lait de coco",
        "amount": 30,
        "unit": "g",
        "stores": [],
        "note": "Lait de coco (à 10 % de MG)"
      },
      {
        "name": "Huile de coco désodorisée",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Chocolat noir",
        "amount": 60,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 70 % de cacao au minimum)"
      }
    ],
    "instructions": [
      "Mélangez dans l'ordre la noix de coco râpée, le lait de coco et l'huile, puis tassez bien la préparation à l'aide d'une cuillère à soupe. Malaxez avec les mains et formez 4 barres. Laissez figer 1 h au frais.",
      "Faites fondre le chocolat à feu doux, puis enrobez généreusement les barres avec le mélange à l'aide d'une petite cuillère en les tenant avec une pique en bois. Posez-les sur un tapis antiadhésif. Remettez 1 h au frais."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 108,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.44 AM.jpeg",
      "notes": "Section « Gâteaux de fêtes et petites douceurs ». Préparation 15 min + cuisson 2 min (fonte du chocolat) + réfrigération 2 h. PORTIONS = 4 barres (1 ou 2 conseillées). #SansGluten #Vegan. Glucides: 6 g par portion. Lait de coco à 10 % de MG."
    }
  },
  {
    "id": "d2-p118-soupe-fraiche-mangue-passion-coco",
    "name": "Soupe fraîche mangue-passion-coco",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Végétal",
      "Dessert",
      "Cuisine exotique"
    ],
    "time": 100,
    "servings": 4,
    "ingredients": [
      {
        "name": "Mangue",
        "amount": 350,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Fruit de la passion",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Framboise",
        "amount": 28,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Boisson végétale",
        "amount": 8,
        "unit": "c. à soupe",
        "stores": [],
        "note": "Boisson végétale coco (à 2 % de MG ou une autre)"
      },
      {
        "name": "Citron",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Citron (gros)"
      },
      {
        "name": "Crème de coco",
        "amount": 200,
        "unit": "ml",
        "stores": [],
        "note": "Crème de coco (à 17 % de MG)"
      },
      {
        "name": "Menthe",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Copeaux de noix de coco",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Dans un mixeur, mettez la mangue, la boisson végétale, environ 70 g de jus de citron et le jus (avec les graines) de 1 fruit de la Passion et demi. Mixez, puis mettez 1 h au frais.",
      "Pendant ce temps, réservez la crème de coco 30 min au congélateur, mais pas plus pour obtenir une crème juste glacée.",
      "Au dernier moment, versez la soupe de mangue dans les bols. Disposez 7 framboises par personne et un peu du fruit de la Passion restant au centre. Déposez la crème de coco et décorez éventuellement de menthe et de copeaux de coco."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 118,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.44 AM (1).jpeg",
      "notes": "Section « Crèmes, desserts aux fruits et desserts glacés ». Préparation 10 min + réfrigération 1 h + congélation 30 min. #SansGluten #Vegan. Glucides: 19 g par portion. Crème de coco 20 cl = 200 ml. Jus de citron: environ 70 g."
    }
  },
  {
    "id": "d2-p116-verrines-de-chia-myrtilles-framboises-et-menthe",
    "name": "Verrines de chia, myrtilles, framboises et menthe",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Végétal",
      "Dessert",
      "Rapide",
      "Cuisine française"
    ],
    "time": 50,
    "servings": 4,
    "ingredients": [
      {
        "name": "Graines de chia",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Myrtilles",
        "amount": 1,
        "unit": "poignée",
        "stores": []
      },
      {
        "name": "Framboises",
        "amount": 1,
        "unit": "poignée",
        "stores": []
      },
      {
        "name": "Menthe",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      },
      {
        "name": "Boisson végétale",
        "amount": 400,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (coco à 2 % de MG, cajou, soja...)"
      },
      {
        "name": "Extrait de vanille",
        "amount": 2,
        "unit": "c. à café",
        "stores": []
      }
    ],
    "instructions": [
      "Mélangez la boisson végétale et le chia avec un fouet. Attendez 5 min et recommencez. Réservez 40 min au frais pour laisser gonfler les graines.",
      "Fouettez de nouveau pour décoller les éventuelles graines collées entre elles. Ajoutez la vanille.",
      "Versez le pudding de chia dans des verrines, puis déposez les fruits et la menthe ciselée sur le dessus."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 116,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.45 AM.jpeg",
      "notes": "Section « Crèmes, desserts aux fruits et desserts glacés ». Préparation 10 min + réfrigération 40 min. #SansGluten #Vegan. Glucides: 5 g par verrine. Pour plus de gourmandise: 10 cl de crème de coco dans le pudding."
    }
  },
  {
    "id": "d2-p114-mousse-au-chocolat-aquafaba",
    "name": "Mousse au chocolat (aquafaba)",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Végétal",
      "Dessert",
      "Cuisine française"
    ],
    "time": 133,
    "servings": 4,
    "ingredients": [
      {
        "name": "Chocolat noir",
        "amount": 130,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 70 % de cacao)"
      },
      {
        "name": "Boisson végétale",
        "amount": 90,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (cajou, coco ou noisette à 2 % de MG)"
      },
      {
        "name": "Jus de pois chiches",
        "amount": 110,
        "unit": "g",
        "stores": [],
        "note": "Jus de pois chiches (aquafaba, ou à défaut 2 à 3 blancs d'œufs)"
      },
      {
        "name": "Sel",
        "amount": 1,
        "unit": "pincée",
        "stores": []
      }
    ],
    "instructions": [
      "Faites fondre le chocolat avec la boisson végétale.",
      "Montez le jus de pois chiches en neige avec une pincée de sel. Incorporez-le délicatement dans le chocolat.",
      "Répartissez la mousse dans des verrines et laissez figer 2 h au frais."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 114,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.47 AM.jpeg",
      "notes": "Section « Crèmes, desserts aux fruits et desserts glacés ». Deux recettes sur la même page (l'autre: Crème chocolat épaisse à la courge butternut). Préparation 10 min + cuisson 3 min + réfrigération 2 h. #SansGluten #Vegan. Glucides: 18 g par portion. Le jus de pois chiches (aquafaba) monte en neige; à défaut 2 à 3 blancs d'œufs."
    }
  },
  {
    "id": "d2-p114-creme-chocolat-epaisse-a-la-courge-butternut",
    "name": "Crème chocolat épaisse à la courge butternut",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Végétal",
      "Dessert",
      "Rapide",
      "Cuisine française"
    ],
    "time": 247,
    "servings": 2,
    "ingredients": [
      {
        "name": "Chocolat noir",
        "amount": 100,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 65-70 % de cacao au minimum)"
      },
      {
        "name": "Courge butternut",
        "amount": 150,
        "unit": "g",
        "stores": [],
        "note": "Courge butternut (cuite)"
      },
      {
        "name": "Boisson végétale",
        "amount": 130,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale coco (à 2 % de MG, ou une autre)"
      }
    ],
    "instructions": [
      "Faites fondre doucement le chocolat avec la boisson végétale.",
      "Dans un blender, mixez finement la courge butternut avec le chocolat fondu.",
      "Versez la préparation dans des pots en verre et laissez figer 4 h au frais."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 114,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.47 AM.jpeg",
      "notes": "Deux recettes sur la même page. Préparation 5 min + cuisson 2 min + réfrigération 4 h. #SansGluten #Vegan. Glucides: 26 g par portion. Variante: courge remplacée par du potiron ou du potimarron."
    }
  },
  {
    "id": "d2-p112-ile-flottante-au-chocolat",
    "name": "Île flottante au chocolat",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine française"
    ],
    "time": 35,
    "servings": 4,
    "ingredients": [
      {
        "name": "Chocolat noir",
        "amount": 100,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 70 % de cacao)"
      },
      {
        "name": "Boisson végétale",
        "amount": 300,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (cajou ou une autre)"
      },
      {
        "name": "Jaune d'œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Blanc d'œuf",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Xylitol",
        "amount": 20,
        "unit": "g",
        "stores": [],
        "note": "Xylitol (ou 15 g de sirop d'agave)"
      },
      {
        "name": "Amandes effilées",
        "amount": 1,
        "unit": "poignée",
        "stores": []
      }
    ],
    "instructions": [
      "Préparez la crème anglaise chocolat. Faites fondre le chocolat avec la boisson végétale à la casserole à feu moyen-doux. Ajoutez les jaunes d'œufs et fouettez sans vous arrêter sur le feu jusqu'à ce que le mélange épaississe un peu. Laissez la sauce refroidir complètement. Réservez au frais.",
      "Préparez les îles. Montez les blancs en neige bien ferme et, à mi-parcours, ajoutez le xylitol.",
      "Faites frémir de l'eau dans une poêle et déposez 1 grosse cuillerée de blancs en neige. Laissez 30 secondes et retournez pour cuire l'autre face encore 30 secondes. Sortez de l'eau et égouttez. Recommencez 3 fois.",
      "Faites légèrement dorer les amandes effilées 2 à 3 min dans une poêle chaude sans ajout de matière grasse en remuant de temps en temps.",
      "Versez la crème chocolat dans des ramequins. Ajoutez une île dans chacun et parsemez d'amandes effilées grillées."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 112,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.47 AM (1).jpeg",
      "notes": "Section « Crèmes, desserts aux fruits et desserts glacés ». Préparation 25 min + cuisson 10 min (+ refroidissement complet de la crème). #SansGluten. Glucides: 16 g par portion. Xylitol 20 g (ou 15 g de sirop d'agave)."
    }
  },
  {
    "id": "d2-p115-creme-vanille-ou-cafe-express",
    "name": "Crème vanille ou café express",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Végétal",
      "Dessert",
      "Rapide",
      "Cuisine française"
    ],
    "time": 65,
    "servings": 4,
    "ingredients": [
      {
        "name": "Lait de coco",
        "amount": 130,
        "unit": "g",
        "stores": [],
        "note": "Lait de coco (à 17 % de MG)"
      },
      {
        "name": "Tofu soyeux",
        "amount": 300,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Sirop d'agave",
        "amount": 25,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Extrait de vanille",
        "amount": 2,
        "unit": "c. à café",
        "stores": [],
        "note": "Extrait de vanille (ou 2 c. à soupe de café liquide fort)"
      }
    ],
    "instructions": [
      "Mixez tous les ingrédients, puis versez la préparation dans 4 pots en verre et laissez refroidir 1 h au frais.",
      "Aromatisez selon votre goût à la vanille ou au café."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 115,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.48 AM.jpeg",
      "notes": "Section « Crèmes, desserts aux fruits et desserts glacés ». Deux recettes sur la même page (l'autre: Chocolat viennois végétal). Préparation 5 min + réfrigération 1 h. #SansGluten #Vegan. Glucides: 8 g par pot. Sirop d'agave « 25 à 30 g »: 25 retenus. Vanille: 2 c. à café d'extrait (ou 2 c. à soupe de café liquide fort)."
    }
  },
  {
    "id": "d2-p115-chocolat-viennois-vegetal",
    "name": "Chocolat viennois végétal",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Végétal",
      "Dessert",
      "Rapide",
      "Cuisine autrichienne"
    ],
    "time": 72,
    "servings": 2,
    "ingredients": [
      {
        "name": "Chocolat noir",
        "amount": 60,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 70 % de cacao au minimum)"
      },
      {
        "name": "Boisson végétale",
        "amount": 330,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (noisette, coco à 2 % de MG, amande ou soja)"
      },
      {
        "name": "Crème de coco",
        "amount": 150,
        "unit": "ml",
        "stores": [],
        "note": "Crème de coco (à 24 % de MG)"
      }
    ],
    "instructions": [
      "Mettez la crème de coco 1 h au frais avant de la monter en chantilly.",
      "Faites fondre le chocolat avec la boisson végétale à feu doux, puis fouettez le mélange. Réservez.",
      "Montez la crème de coco en chantilly au batteur électrique.",
      "Remplissez 2 verres du chocolat chaud et déposez la chantilly au-dessus."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 115,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.48 AM.jpeg",
      "notes": "Deux recettes sur la même page. Préparation 10 min + cuisson 2 min + réfrigération 1 h (de la crème de coco avant de la monter en chantilly). #SansGluten #Vegan. Glucides: 16 g par portion. Crème de coco à 24 % de MG obligatoire sinon la chantilly ne monte pas. Crème de coco 15 cl = 150 ml. Variante: mélanger chantilly et chocolat 2 h au frais pour une boisson proche du Yop."
    }
  },
  {
    "id": "d2-p124-nice-cream-mangue-et-citron-vert",
    "name": "Nice cream mangue et citron vert",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Végétal",
      "Dessert",
      "Rapide",
      "Cuisine exotique"
    ],
    "time": 245,
    "servings": 2,
    "ingredients": [
      {
        "name": "Mangue surgelée",
        "amount": 200,
        "unit": "g",
        "stores": [],
        "note": "Mangue surgelée (en morceaux)"
      },
      {
        "name": "Banane",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Banane (juste jaune)"
      },
      {
        "name": "Boisson végétale",
        "amount": 115,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale coco (à 2 % de MG, ou une autre)"
      },
      {
        "name": "Citron vert",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Menthe",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Au moins 4 h avant, coupez la banane en rondelles et congelez-les.",
      "Décongelez à moitié les morceaux de mangue (afin de ne pas bloquer le blender).",
      "Dans le blender, mettez les fruits, puis versez la boisson végétale. Mixez jusqu'à obtenir une consistance lisse.",
      "Servez aussitôt dans des ramequins et râpez le zeste de citron vert au-dessus. Décorez éventuellement de feuilles de menthe."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 124,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.48 AM (1).jpeg",
      "notes": "Section « Crèmes, desserts aux fruits et desserts glacés ». Préparation 5 min + congélation 4 h (de la banane). #SansGluten #Vegan. Glucides: 25 g par portion. Variante fraise: 100 g de mangue surgelée, 1 banane congelée, 175 g de fraises fraîches, 25 g de boisson végétale, menthe."
    }
  },
  {
    "id": "d2-p122-ananas-roti-et-orange",
    "name": "Ananas rôti et orange",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Végétal",
      "Dessert",
      "Rapide",
      "Cuisine exotique"
    ],
    "time": 15,
    "servings": 2,
    "ingredients": [
      {
        "name": "Ananas",
        "amount": 5,
        "unit": "pièce",
        "stores": [],
        "note": "Ananas (fine tranche)"
      },
      {
        "name": "Orange",
        "amount": 1,
        "unit": "pièce",
        "stores": []
      },
      {
        "name": "Miel d'acacia",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Miel d'acacia (1 filet, ou sirop d'agave pour une version vegan)"
      },
      {
        "name": "Huile d'olive",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Huile d'olive (1 filet)"
      },
      {
        "name": "Yaourt végétal nature",
        "amount": 2,
        "unit": "pièce",
        "stores": [],
        "note": "Yaourt végétal nature (coco ou autre)"
      },
      {
        "name": "Noisettes",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Noisettes (ou amandes, noix de coco râpée...)"
      },
      {
        "name": "Grains de grenade",
        "amount": 0,
        "unit": "au goût",
        "stores": []
      }
    ],
    "instructions": [
      "Coupez finement l'ananas et poêlez-le avec le miel et l'huile jusqu'à ce qu'il soit doré.",
      "Composez les assiettes avec des quartiers d'orange fraîche, l'ananas rôti, du yaourt végétal, puis parsemez de noisettes concassées et de grains de grenade."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 122,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.48 AM (2).jpeg",
      "notes": "Section « Crèmes, desserts aux fruits et desserts glacés ». Préparation 10 min + cuisson 5 min. #SansGluten #Vegan (avec sirop d'agave). Glucides: 54 g par portion. Conseil: ajouter de la menthe, de la noix de coco râpée et/ou de la cannelle. Miel, huile, noisettes et grenade sans quantité précise."
    }
  },
  {
    "id": "d2-p120-crumble-rhubarbe-et-fraises",
    "name": "Crumble rhubarbe et fraises",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Végétal",
      "Dessert",
      "Cuisine britannique"
    ],
    "time": 35,
    "servings": 4,
    "ingredients": [
      {
        "name": "Rhubarbe",
        "amount": 300,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Fraise",
        "amount": 250,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Banane",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Banane (juste jaune, ou 100 g de compote de pomme sans sucre ajouté)"
      },
      {
        "name": "Sucre de coco",
        "amount": 35,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine de blé T150",
        "amount": 25,
        "unit": "g",
        "stores": [],
        "note": "Farine de blé T150 (ou de quinoa pour une version sans gluten)"
      },
      {
        "name": "Farine d'orge mondé",
        "amount": 25,
        "unit": "g",
        "stores": [],
        "note": "Farine d'orge mondé (ou de quinoa pour une version sans gluten)"
      },
      {
        "name": "Amandes en poudre",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Noisettes",
        "amount": 25,
        "unit": "g",
        "stores": [],
        "note": "Noisettes (concassées)"
      },
      {
        "name": "Amandes",
        "amount": 10,
        "unit": "g",
        "stores": [],
        "note": "Amandes (concassées)"
      },
      {
        "name": "Huile de noisette",
        "amount": 35,
        "unit": "g",
        "stores": [],
        "note": "Huile de noisette (ou d'olive ou de coco)"
      }
    ],
    "instructions": [
      "Préparez la compotée de fruits. Coupez la rhubarbe en tronçons de 5 mm d'épaisseur environ. Mettez le tout dans un bol en verre et ajoutez 15 g de sucre de coco. Faites chauffer 5 min au micro-ondes à 850 W ou à la casserole jusqu'à ce que la rhubarbe soit bien fondante.",
      "Ajoutez les fraises coupées en gros morceaux et la banane écrasée. Déposez les fruits dans un plat à gratin.",
      "Préparez la pâte à crumble. Mélangez les farines, les amandes en poudre, 20 g de sucre de coco, les noisettes et les amandes. Ajoutez l'huile, puis émiettez la pâte dans les mains pour qu'elle soit comme du sable.",
      "Recouvrez les fruits de pâte et enfournez pour 20 min à 180 °C. La pâte doit être légèrement dorée."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 120,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.50 AM.jpeg",
      "notes": "Section « Crèmes, desserts aux fruits et desserts glacés ». Préparation 15 min + cuisson 20 min. #SansGluten #Vegan. Glucides: 28 g par portion. Variante: 4 figues et 2 poires. Sucre de coco: 15 g (compotée) + 20 g (crumble) = 35 g."
    }
  },
  {
    "id": "d2-p59-tarte-aux-pommes",
    "name": "Tarte aux pommes",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Dessert",
      "Cuisine française"
    ],
    "time": 60,
    "servings": 8,
    "ingredients": [
      {
        "name": "Farine d'orge mondé",
        "amount": 150,
        "unit": "g",
        "stores": [],
        "note": "Farine d'orge mondé (ou de quinoa pour une version sans gluten)"
      },
      {
        "name": "Amandes en poudre",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Amandes en poudre (ou de noisettes)"
      },
      {
        "name": "Sucre de coco",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Huile de coco désodorisée",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "Huile de coco désodorisée (ou de beurre)"
      },
      {
        "name": "Eau",
        "amount": 60,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Compote de pomme",
        "amount": 370,
        "unit": "g",
        "stores": [],
        "note": "Compote de pomme (sans sucre ajouté)"
      },
      {
        "name": "Pomme",
        "amount": 3,
        "unit": "pièce",
        "stores": [],
        "note": "Pomme (verte)"
      },
      {
        "name": "Beurre",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Amandes effilées",
        "amount": 2,
        "unit": "poignée",
        "stores": []
      }
    ],
    "instructions": [
      "Préparez la pâte. Mélangez la farine, les amandes en poudre et le sucre de coco. Ajoutez l'huile fondue, l'eau et malaxez.",
      "Étalez la pâte sur une feuille de papier sulfurisé et transférez le tout dans un moule à tarte de 28 cm de diamètre (plus pratique pour éviter les cassures).",
      "Préparez la garniture. Étalez la compote sur la pâte. Coupez très finement les pommes en tranches (sinon, elles ne seront pas assez cuites) et disposez-les sur la tarte. Badigeonnez de beurre fondu. Enfournez pour 40 min à 200 °C.",
      "Environ 15 min avant la fin de la cuisson, parsemez d'amandes effilées."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 59,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.50 AM (1).jpeg",
      "notes": "Section « Gâteaux, cakes et tartes ». Préparation 20 min + cuisson 40 min. #SansGluten (avec farine de quinoa). Glucides: 29 g par portion. Pommes vertes « 3 ou 4 »: 3 retenues. Moule à tarte Ø 28 cm. Un filet de miel d'acacia peut être ajouté après cuisson."
    }
  },
  {
    "id": "d2-p73-sables-aux-figues-facon-figolu",
    "name": "Sablés aux figues façon Figolu",
    "category": "DESSERT",
    "types": [
      "Végétarien",
      "Végétal",
      "Dessert",
      "Cuisine française"
    ],
    "time": 40,
    "servings": 8,
    "ingredients": [
      {
        "name": "Farine d'orge mondé",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Son d'avoine",
        "amount": 30,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Noisettes en poudre",
        "amount": 40,
        "unit": "g",
        "stores": [],
        "note": "Noisettes en poudre (ou amandes)"
      },
      {
        "name": "Sirop d'agave",
        "amount": 30,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Huile de coco désodorisée",
        "amount": 40,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Extrait de vanille",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 2,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Figues",
        "amount": 125,
        "unit": "g",
        "stores": [],
        "note": "Figues (fraîches ou surgelées, avec la peau)"
      },
      {
        "name": "Abricot sec",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      }
    ],
    "instructions": [
      "Préparez la pâte. Mélangez la farine, le son d'avoine et les noisettes en poudre. Ajoutez le sirop d'agave, l'huile de coco fondue, l'extrait de vanille et l'eau. Malaxez avec les mains.",
      "Étalez la pâte sur 4 mm d'épaisseur sur du papier sulfurisé en forme de grand rectangle long (12 x 36 cm).",
      "Préparez la purée de figues. Mixez les figues avec les abricots secs pour obtenir une purée.",
      "Étalez la purée sur la pâte dans le sens de la longueur, sur la partie droite, en laissant 1 cm de bord libre sur le côté droit. Rabattez la partie gauche de la pâte pour fermer en soulevant le papier sulfurisé pour éviter les cassures. Si celles-ci se forment quand même, étalez un peu d'eau avec votre doigt pour réparer.",
      "Coupez en 8 tronçons et déposez les biscuits sur du papier sulfurisé. Dessinez quelques rayures sur le dessus avec un couteau. Enfournez pour 20 min à 185 °C. Les biscuits doivent être bien dorés."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 73,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.50 AM (2).jpeg",
      "notes": "Section « Biscuits, muffins, crêpes et Cie ». Préparation 20 min + cuisson 20 min. PORTIONS = 8 biscuits. #Vegan. Glucides: 16 g par biscuit. Abricots secs remplaçables par des pruneaux (charge glycémique à surveiller: petite quantité)."
    }
  },
  {
    "id": "d2-p81-pate-a-tartiner-express",
    "name": "Pâte à tartiner express",
    "category": "SAUCE",
    "types": [
      "Végétarien",
      "Végétal",
      "Petit-déjeuner",
      "Rapide"
    ],
    "time": 7,
    "servings": 10,
    "ingredients": [
      {
        "name": "Chocolat noir",
        "amount": 100,
        "unit": "g",
        "stores": [],
        "note": "Chocolat noir (à 70 % de cacao)"
      },
      {
        "name": "Crème végétale",
        "amount": 90,
        "unit": "g",
        "stores": [],
        "note": "Crème végétale (à environ 8 % de MG)"
      },
      {
        "name": "Purée de noisette",
        "amount": 100,
        "unit": "g",
        "stores": [],
        "note": "Purée de noisette (grillées)"
      },
      {
        "name": "Huile de noisette",
        "amount": 20,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Sirop d'agave",
        "amount": 15,
        "unit": "g",
        "stores": []
      }
    ],
    "instructions": [
      "Faites chauffer tous les ingrédients dans une casserole à feu doux.",
      "Dès que le chocolat est fondu, mélangez, puis mixez finement dans un blender pour obtenir une pâte lisse.",
      "Laissez refroidir à température ambiante dans un pot en verre avant de déguster."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 81,
      "confidence": 0.85,
      "image": "WhatsApp Image 2026-12-11 at 10.03.51 AM.jpeg",
      "notes": "Section « Biscuits, muffins, crêpes et Cie ». Deux recettes sur la même page (l'autre: Pains moelleux express). Préparation 5 min + cuisson 2 min. Quantité: 1 pot de 325 g (nombre de portions estimé à 10). #SansGluten #Vegan. Glucides: 54 g par pot. Crème végétale à environ 8 % de MG."
    }
  },
  {
    "id": "d2-p81-pains-moelleux-express",
    "name": "Pains moelleux express",
    "category": "PAIN",
    "types": [
      "Végétarien",
      "Petit-déjeuner",
      "Cuisine française"
    ],
    "time": 70,
    "servings": 2,
    "ingredients": [
      {
        "name": "Farine de blé T150",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine de coco",
        "amount": 100,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Farine de pois chiche",
        "amount": 75,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Amandes en poudre",
        "amount": 50,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Psyllium",
        "amount": 40,
        "unit": "g",
        "stores": [],
        "note": "Psyllium (blond, en poudre)"
      },
      {
        "name": "Levure chimique",
        "amount": 1,
        "unit": "pièce",
        "stores": [],
        "note": "Sachet de levure chimique"
      },
      {
        "name": "Sel",
        "amount": 0.5,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Bicarbonate",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Eau",
        "amount": 450,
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
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Jus de citron",
        "amount": 1,
        "unit": "c. à café",
        "stores": [],
        "note": "Jus de citron (ou de vinaigre)"
      },
      {
        "name": "Graines de pavot",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "Graines de pavot (ou autres)"
      }
    ],
    "instructions": [
      "Mélangez les ingrédients secs, puis ajoutez l'eau.",
      "Battez les œufs avec l'huile et le jus de citron. Versez dans la préparation.",
      "Malaxez avec les mains, puis formez 2 pâtons ovales. Posez-les sur une grille recouverte de papier antiadhésif et, avec un couteau, faites des entailles sur le dessus. Parsemez de graines de pavot.",
      "Enfournez pour 1 h à 190 °C. Attendez le refroidissement complet pour couper et déguster les pains."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 81,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.51 AM.jpeg",
      "notes": "Deux recettes sur la même page. Préparation 10 min + cuisson 1 h. PORTIONS = 2 pains. #SpécialPetitDéj. Glucides: 65 g par pain. Réduit en glucides et en gluten grâce au psyllium (en magasin bio). Bon nature ou tartiné de purée d'oléagineux, de pâte à tartiner ou de confiture sans sucre. Attendre le refroidissement complet pour couper."
    }
  },
  {
    "id": "d2-p91-porridge-aux-fruits-ou-chocolat-et-noisettes",
    "name": "Porridge aux fruits ou chocolat et noisettes",
    "category": "PETIT-DÉJEUNER",
    "types": [
      "Végétarien",
      "Végétal",
      "Petit-déjeuner",
      "Rapide",
      "Cuisine britannique"
    ],
    "time": 10,
    "servings": 1,
    "ingredients": [
      {
        "name": "Boisson végétale",
        "amount": 150,
        "unit": "g",
        "stores": [],
        "note": "Boisson végétale (au choix)"
      },
      {
        "name": "Son d'avoine",
        "amount": 15,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Flocons d'avoine",
        "amount": 15,
        "unit": "g",
        "stores": []
      },
      {
        "name": "Graines de chia",
        "amount": 1,
        "unit": "c. à café",
        "stores": []
      },
      {
        "name": "Banane",
        "amount": 0.33,
        "unit": "pièce",
        "stores": [],
        "note": "Banane (juste jaune, ou 1 c. à café de miel d'acacia ou de sirop de yacon)"
      },
      {
        "name": "Myrtilles",
        "amount": 20,
        "unit": "pièce",
        "stores": [],
        "note": "Myrtilles (ou autres fruits rouges)"
      },
      {
        "name": "Purée de noisette",
        "amount": 1,
        "unit": "c. à soupe",
        "stores": []
      },
      {
        "name": "Noisettes",
        "amount": 6,
        "unit": "pièce",
        "stores": [],
        "note": "Noisettes (ou amandes)"
      },
      {
        "name": "Feuille de menthe",
        "amount": 2,
        "unit": "pièce",
        "stores": []
      }
    ],
    "instructions": [
      "Faites chauffer la boisson végétale à la casserole. Hors du feu, ajoutez le son et les flocons d'avoine ainsi que le chia (il est possible aussi de réchauffer le tout 1 min 30 au micro-ondes). Mélangez et laissez gonfler 5 min.",
      "Préparez l'accompagnement aux fruits. Écrasez la banane et mélangez-la au porridge. Sur le dessus, ajoutez la purée de noisettes, les myrtilles et les noisettes concassées. Ciselez éventuellement les feuilles de menthe.",
      "Pour l'accompagnement au chocolat : laissez fondre le chocolat en morceaux dans le porridge encore chaud et mélangez. Sur le dessus, ajoutez la purée de noisettes et la noix de coco râpée."
    ],
    "source": {
      "book": "Je réussis ma détox sucre 2",
      "page": 91,
      "confidence": 0.95,
      "image": "WhatsApp Image 2026-12-11 at 10.03.51 AM (1).jpeg",
      "notes": "Section « Biscuits, muffins, crêpes et Cie ». Préparation 5 min + cuisson 5 min. #SpécialPetitDéj #Vegan. Glucides: 39 g avec les fruits, 24 g avec le chocolat. Ingrédients listés pour l'accompagnement aux fruits. Accompagnement au chocolat (alternative): 2 carrés de chocolat noir à 70 % + 2 à 3 c. à café de purée de noisettes + 1 c. à soupe de noix de coco râpée. Version overnight possible (petits flocons d'avoine trempés une nuit au frais)."
    }
  },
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
        "name": "Pépites de chocolat noir",
        "amount": 50,
        "unit": "g",
        "stores": [],
        "note": "pépites de chocolat à 70 % de cacao"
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
        "name": "Lait d'amande",
        "amount": 70,
        "unit": "g",
        "stores": [],
        "note": "lait d'amande sans sucre ajouté"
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
        "name": "Extrait de vanille",
        "amount": 1,
        "unit": "c. à café",
        "stores": [],
        "note": "extrait de vanille liquide"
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
        "name": "Tofu",
        "amount": 200,
        "unit": "g",
        "stores": [],
        "note": "tofu frais"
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
        "name": "Graines de sésame",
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
        "name": "Farine d'épeautre T150",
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
        "name": "Sardines",
        "amount": 5,
        "unit": "pièce",
        "stores": [],
        "note": "sardine au citron sans huile"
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
        "name": "Graines de courge",
        "amount": 0,
        "unit": "au goût",
        "stores": [],
        "note": "graines de courge et de tournesol"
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
        "name": "Anis vert",
        "amount": 1,
        "unit": "c. à café",
        "stores": [],
        "note": "graines d'anis vert"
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
