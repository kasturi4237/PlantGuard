const diseases = [
  {
    id: 'wheat-rust',
    name: 'Wheat Rust',
    scientificName: 'Puccinia striiformis',
    cause: 'Fungal',
    crops: ['Wheat', 'Barley'],
    severity: 'Severe',
    symptoms: ['Orange-yellow powdery pustules on leaves', 'Yellowing and wilting', 'Stunted growth', 'Reduced grain fill'],
    description: 'Wheat rust is one of the most devastating fungal diseases affecting cereal crops worldwide. It spreads rapidly in cool, moist conditions.',
    treatments: [
      { action: 'Apply propiconazole or tebuconazole fungicide at first sign of infection', type: 'Chemical' },
      { action: 'Remove and destroy infected plant material', type: 'Organic' },
      { action: 'Apply sulfur-based fungicide as preventive measure', type: 'Organic' }
    ],
    prevention: ['Use rust-resistant wheat varieties', 'Monitor crops regularly during cool wet weather', 'Avoid dense planting to improve air circulation', 'Apply preventive fungicide before disease onset'],
    yieldImpact: 'Can cause 10-70% yield loss if untreated'
  },
  {
    id: 'rice-blast',
    name: 'Rice Blast',
    scientificName: 'Magnaporthe oryzae',
    cause: 'Fungal',
    crops: ['Rice'],
    severity: 'Severe',
    symptoms: ['Diamond-shaped lesions with gray centers', 'Brown borders on leaf spots', 'Neck rot at panicle base', 'White or empty grain panicles'],
    description: 'Rice blast is the most important disease of rice globally, capable of destroying entire crops in favorable conditions.',
    treatments: [
      { action: 'Apply tricyclazole or azoxystrobin fungicide immediately', type: 'Chemical' },
      { action: 'Drain field and allow to dry briefly to reduce humidity', type: 'Organic' },
      { action: 'Apply potassium silicate to strengthen plant cell walls', type: 'Organic' }
    ],
    prevention: ['Plant blast-resistant varieties', 'Avoid excessive nitrogen fertilization', 'Maintain proper water management', 'Remove infected stubble after harvest'],
    yieldImpact: 'Can cause complete crop failure in severe outbreaks'
  },
  {
    id: 'powdery-mildew',
    name: 'Powdery Mildew',
    scientificName: 'Erysiphe spp.',
    cause: 'Fungal',
    crops: ['Wheat', 'Barley', 'Grapes', 'Cucumbers', 'Squash', 'Roses'],
    severity: 'Moderate',
    symptoms: ['White powdery coating on leaf surfaces', 'Yellowing under the white patches', 'Distorted or stunted new growth', 'Premature leaf drop'],
    description: 'Powdery mildew creates a distinctive white powder appearance on plants. Unlike most fungi, it thrives in dry, warm conditions with high humidity.',
    treatments: [
      { action: 'Spray neem oil solution (2 tsp per liter of water) every 7 days', type: 'Organic' },
      { action: 'Apply potassium bicarbonate or baking soda spray', type: 'Organic' },
      { action: 'Use myclobutanil or trifloxystrobin fungicide for severe cases', type: 'Chemical' }
    ],
    prevention: ['Ensure good air circulation between plants', 'Avoid wetting foliage when watering', 'Plant resistant varieties', 'Remove infected leaves promptly'],
    yieldImpact: '10-40% yield reduction depending on crop and severity'
  },
  {
    id: 'late-blight',
    name: 'Late Blight',
    scientificName: 'Phytophthora infestans',
    cause: 'Fungal',
    crops: ['Potato', 'Tomato'],
    severity: 'Severe',
    symptoms: ['Water-soaked dark lesions on leaves', 'White fuzzy mold on leaf undersides', 'Rapidly spreading brown rot', 'Infected tubers with reddish-brown rot'],
    description: 'Late blight caused the Irish Potato Famine of the 1840s. It spreads extremely rapidly in cool, wet weather and can destroy a field in days.',
    treatments: [
      { action: 'Apply copper-based fungicide (copper hydroxide) immediately', type: 'Organic' },
      { action: 'Use mancozeb or chlorothalonil fungicide preventively', type: 'Chemical' },
      { action: 'Remove and bag all infected plant material — do not compost', type: 'Organic' }
    ],
    prevention: ['Use certified disease-free seed potatoes', 'Hill soil around potato plants', 'Avoid overhead irrigation', 'Apply protectant fungicide before disease arrives'],
    yieldImpact: 'Can destroy 100% of crop within 2 weeks if unchecked'
  },
  {
    id: 'early-blight',
    name: 'Early Blight',
    scientificName: 'Alternaria solani',
    cause: 'Fungal',
    crops: ['Tomato', 'Potato', 'Pepper'],
    severity: 'Moderate',
    symptoms: ['Brown spots with concentric rings (target pattern)', 'Yellow halos around spots', 'Lower leaves affected first', 'Defoliation of lower canopy'],
    description: 'Early blight causes characteristic target-like spots starting on older, lower leaves. It weakens plants and reduces yield by defoliating the lower canopy.',
    treatments: [
      { action: 'Remove and destroy all infected lower leaves', type: 'Organic' },
      { action: 'Apply copper fungicide spray every 7-10 days', type: 'Organic' },
      { action: 'Use chlorothalonil or mancozeb for severe infections', type: 'Chemical' }
    ],
    prevention: ['Stake and prune tomatoes for airflow', 'Mulch soil to prevent splash dispersal', 'Water at base of plant', 'Rotate crops every 2-3 years'],
    yieldImpact: '20-50% yield loss through defoliation and reduced photosynthesis'
  },
  {
    id: 'bacterial-leaf-spot',
    name: 'Bacterial Leaf Spot',
    scientificName: 'Xanthomonas campestris',
    cause: 'Bacterial',
    crops: ['Tomato', 'Pepper', 'Cabbage', 'Cauliflower', 'Lettuce'],
    severity: 'Moderate',
    symptoms: ['Small water-soaked spots that turn brown or black', 'Yellow halo around dark spots', 'Spots may drop out leaving holes', 'Wilting in severe cases'],
    description: 'Bacterial leaf spot thrives in warm, wet weather. The bacteria enter through natural openings and wounds, spreading rapidly during rain events.',
    treatments: [
      { action: 'Apply copper-based bactericide spray', type: 'Organic' },
      { action: 'Remove heavily infected leaves and destroy them', type: 'Organic' },
      { action: 'Use streptomycin-based spray for severe outbreaks', type: 'Chemical' }
    ],
    prevention: ['Use certified disease-free seed', 'Avoid working in wet fields', 'Improve drainage', 'Use drip irrigation instead of overhead watering'],
    yieldImpact: '15-35% yield loss; affects fruit quality and marketability'
  },
  {
    id: 'mosaic-virus',
    name: 'Mosaic Virus',
    scientificName: 'Tobacco Mosaic Virus / Cucumber Mosaic Virus',
    cause: 'Viral',
    crops: ['Tomato', 'Cucumber', 'Pepper', 'Beans', 'Squash', 'Tobacco'],
    severity: 'Moderate',
    symptoms: ['Mottled green-yellow pattern on leaves', 'Leaf curling and distortion', 'Stunted plant growth', 'Reduced fruit size and quality'],
    description: 'Mosaic viruses are transmitted by aphids and infected tools. There is no cure — prevention and vector control are critical.',
    treatments: [
      { action: 'Remove and destroy infected plants immediately to prevent spread', type: 'Organic' },
      { action: 'Control aphid vectors with insecticidal soap spray', type: 'Organic' },
      { action: 'Apply systemic insecticide (imidacloprid) to control aphid vectors', type: 'Chemical' }
    ],
    prevention: ['Use virus-resistant varieties', 'Control aphid populations early', 'Disinfect tools with bleach solution', 'Avoid tobacco use near plants (TMV source)'],
    yieldImpact: '25-75% yield reduction; infected plants rarely recover'
  },
  {
    id: 'aphid-infestation',
    name: 'Aphid Infestation',
    scientificName: 'Aphididae family',
    cause: 'Pest',
    crops: ['Most vegetables', 'Fruit trees', 'Roses', 'Wheat', 'Corn'],
    severity: 'Mild',
    symptoms: ['Clusters of tiny soft-bodied insects on stems/undersides', 'Sticky honeydew on leaves', 'Black sooty mold growth', 'Curled or distorted leaves'],
    description: 'Aphids are one of the most common and damaging garden pests. They feed by sucking plant sap and can transmit viral diseases while feeding.',
    treatments: [
      { action: 'Spray plants forcefully with water to dislodge aphids', type: 'Organic' },
      { action: 'Apply neem oil or insecticidal soap spray every 3-4 days', type: 'Organic' },
      { action: 'Use imidacloprid or pyrethrin insecticide for severe infestations', type: 'Chemical' }
    ],
    prevention: ['Encourage natural predators (ladybugs, lacewings)', 'Use reflective mulch to deter aphids', 'Monitor plants weekly', 'Avoid excessive nitrogen fertilization'],
    yieldImpact: '10-30% yield loss; significant risk of viral disease transmission'
  },
  {
    id: 'downy-mildew',
    name: 'Downy Mildew',
    scientificName: 'Peronospora spp.',
    cause: 'Fungal',
    crops: ['Grapes', 'Cucumber', 'Spinach', 'Basil', 'Cabbage'],
    severity: 'Moderate',
    symptoms: ['Yellow angular spots on leaf upper surface', 'Gray-purple fuzzy growth on leaf undersides', 'Rapid spread in cool, wet conditions', 'Leaf death and drop'],
    description: 'Downy mildew produces a characteristic fuzzy gray growth on the underside of leaves. It spreads via airborne spores and thrives in cool, moist conditions.',
    treatments: [
      { action: 'Apply copper-based fungicide spray at first sign', type: 'Organic' },
      { action: 'Remove infected leaves and improve air circulation', type: 'Organic' },
      { action: 'Use mefenoxam or metalaxyl systemic fungicide', type: 'Chemical' }
    ],
    prevention: ['Space plants adequately for airflow', 'Avoid evening watering', 'Use resistant varieties where available', 'Apply preventive copper spray before wet weather'],
    yieldImpact: '30-60% yield loss in vineyards and vegetable crops'
  },
  {
    id: 'nitrogen-deficiency',
    name: 'Nitrogen Deficiency',
    scientificName: 'N/A — Nutrient disorder',
    cause: 'Nutrient Deficiency',
    crops: ['All crops'],
    severity: 'Mild',
    symptoms: ['Uniform yellowing starting from older leaves', 'Pale green color throughout plant', 'Stunted growth and thin stems', 'Premature leaf drop'],
    description: 'Nitrogen is essential for chlorophyll production. Deficiency causes the plant to cannibalize nitrogen from older leaves, causing yellowing from the bottom up.',
    treatments: [
      { action: 'Apply composted manure or blood meal as organic nitrogen source', type: 'Organic' },
      { action: 'Use liquid fish emulsion for quick uptake', type: 'Organic' },
      { action: 'Apply balanced NPK fertilizer (e.g., 20-10-10) immediately', type: 'Chemical' }
    ],
    prevention: ['Conduct soil tests before planting', 'Follow fertilization schedule based on crop needs', 'Add organic matter to improve soil nitrogen retention', 'Use cover crops to fix atmospheric nitrogen'],
    yieldImpact: '20-50% yield reduction; affects all crop stages'
  },
  {
    id: 'fusarium-wilt',
    name: 'Fusarium Wilt',
    scientificName: 'Fusarium oxysporum',
    cause: 'Fungal',
    crops: ['Tomato', 'Banana', 'Cotton', 'Melon', 'Pepper'],
    severity: 'Severe',
    symptoms: ['Wilting of one side of the plant', 'Yellowing of lower leaves', 'Brown discoloration of vascular tissue', 'Plant collapse and death'],
    description: 'Fusarium wilt is a soilborne disease that invades through roots and colonizes the vascular system, blocking water transport. Once soil is infected, it persists for decades.',
    treatments: [
      { action: 'Remove and destroy infected plants — do not compost', type: 'Organic' },
      { action: 'Solarize soil with clear plastic for 4-6 weeks to reduce pathogen load', type: 'Organic' },
      { action: 'Apply thiophanate-methyl soil drench in severe cases', type: 'Chemical' }
    ],
    prevention: ['Use Fusarium-resistant varieties (marked as F-resistant)', 'Maintain soil pH at 6.5-7.0', 'Avoid wounding roots during cultivation', 'Practice long crop rotations'],
    yieldImpact: 'Total plant death; can eliminate entire crop stands'
  },
  {
    id: 'bacterial-wilt',
    name: 'Bacterial Wilt',
    scientificName: 'Ralstonia solanacearum',
    cause: 'Bacterial',
    crops: ['Tomato', 'Potato', 'Pepper', 'Eggplant', 'Banana'],
    severity: 'Severe',
    symptoms: ['Sudden wilting of entire plant in heat of day', 'Partial recovery at night', 'Brown slimy vascular tissue when stem cut', 'Bacterial ooze from cut stem in water'],
    description: 'Bacterial wilt spreads through soil, water, and infected tools. The bacteria multiply in vascular tissue, blocking water flow and causing rapid wilting.',
    treatments: [
      { action: 'Remove and destroy infected plants immediately', type: 'Organic' },
      { action: 'Disinfect tools with 10% bleach solution after use', type: 'Organic' },
      { action: 'No effective chemical cure — focus on prevention and removal', type: 'Chemical' }
    ],
    prevention: ['Use certified disease-free transplants', 'Avoid flooding and waterlogging', 'Sterilize soil before replanting', 'Plant resistant varieties'],
    yieldImpact: 'Total loss of affected plants; 30-90% field loss in severe outbreaks'
  },
  {
    id: 'leaf-curl-virus',
    name: 'Leaf Curl Virus',
    scientificName: 'Tomato Yellow Leaf Curl Virus (TYLCV)',
    cause: 'Viral',
    crops: ['Tomato', 'Pepper', 'Beans'],
    severity: 'Severe',
    symptoms: ['Severe upward curling of leaves', 'Yellowing at leaf margins', 'Stunted plant growth', 'Reduced fruit set'],
    description: 'Leaf curl virus is transmitted by whiteflies and can devastate tomato crops. Infected plants rarely recover and serve as a reservoir for further spread.',
    treatments: [
      { action: 'Remove and destroy infected plants to reduce virus source', type: 'Organic' },
      { action: 'Apply reflective mulch to deter whitefly vectors', type: 'Organic' },
      { action: 'Apply imidacloprid or thiamethoxam to control whitefly vectors', type: 'Chemical' }
    ],
    prevention: ['Use TYLCV-resistant tomato varieties', 'Use fine mesh nets to exclude whiteflies', 'Monitor and control whitefly populations', 'Remove volunteer tomato plants nearby'],
    yieldImpact: '50-100% yield loss when infection occurs early in crop cycle'
  },
  {
    id: 'anthracnose',
    name: 'Anthracnose',
    scientificName: 'Colletotrichum spp.',
    cause: 'Fungal',
    crops: ['Mango', 'Avocado', 'Papaya', 'Beans', 'Chili', 'Watermelon'],
    severity: 'Moderate',
    symptoms: ['Dark sunken lesions on fruits and stems', 'Pink-orange spore masses in wet weather', 'Premature fruit drop', 'Dark spots on leaves'],
    description: 'Anthracnose is a major post-harvest disease of tropical fruits. It can remain latent during fruit development and cause rapid rot after harvest.',
    treatments: [
      { action: 'Apply copper-based fungicide during flowering and fruit development', type: 'Organic' },
      { action: 'Hot water treatment of harvested fruit (52°C for 5 min)', type: 'Organic' },
      { action: 'Use azoxystrobin or difenoconazole fungicide', type: 'Chemical' }
    ],
    prevention: ['Prune trees to improve air circulation', 'Remove mummified fruits from trees', 'Apply protective fungicide before rainy season', 'Harvest fruits carefully to avoid wounds'],
    yieldImpact: '25-50% post-harvest loss; significant impact on export quality'
  },
  {
    id: 'spider-mite',
    name: 'Spider Mite Damage',
    scientificName: 'Tetranychus urticae',
    cause: 'Pest',
    crops: ['Tomato', 'Cucumber', 'Beans', 'Corn', 'Strawberry', 'Roses'],
    severity: 'Mild',
    symptoms: ['Fine webbing on leaf undersides', 'Tiny yellow or bronze stippling on leaves', 'Bronzed or silvery leaf appearance', 'Leaf drop in severe cases'],
    description: 'Spider mites thrive in hot, dry conditions. They pierce plant cells to feed, causing stippling damage. A single mite can produce 100+ offspring per week.',
    treatments: [
      { action: 'Spray forcefully with water to dislodge mites and destroy webs', type: 'Organic' },
      { action: 'Apply neem oil or insecticidal soap spray, focusing on leaf undersides', type: 'Organic' },
      { action: 'Use abamectin or bifenazate miticide for severe infestations', type: 'Chemical' }
    ],
    prevention: ['Maintain plant moisture — mites prefer drought-stressed plants', 'Release predatory mites (Phytoseiidae) as biocontrol', 'Avoid dusty conditions around plants', 'Monitor with hand lens weekly'],
    yieldImpact: '15-35% yield loss; fruit quality severely impacted by feeding damage'
  },
  {
    id: 'corn-smut',
    name: 'Corn Smut',
    scientificName: 'Ustilago maydis',
    cause: 'Fungal',
    crops: ['Corn / Maize'],
    severity: 'Moderate',
    symptoms: ['Large gray-white galls on ears, tassels, and stems', 'Galls burst to release black powdery spores', 'Distorted plant parts', 'Reduced ear formation'],
    description: 'Corn smut produces distinctive galls on corn plants. While considered a delicacy (huitlacoche) in Mexico, it causes significant yield loss for grain production.',
    treatments: [
      { action: 'Remove and bag galls before they burst and release spores', type: 'Organic' },
      { action: 'Destroy infected plant material after harvest', type: 'Organic' },
      { action: 'Apply fungicide seed treatments for next season prevention', type: 'Chemical' }
    ],
    prevention: ['Use smut-resistant hybrid varieties', 'Avoid mechanical damage to plants', 'Balance nitrogen fertilization', 'Practice crop rotation'],
    yieldImpact: '10-30% yield loss depending on infection severity'
  },
  {
    id: 'root-rot',
    name: 'Root Rot',
    scientificName: 'Pythium spp. / Phytophthora spp.',
    cause: 'Fungal',
    crops: ['Most vegetables', 'Fruit trees', 'Ornamentals'],
    severity: 'Severe',
    symptoms: ['Yellowing and wilting despite moist soil', 'Brown mushy roots with no white healthy tissue', 'Stunted plant growth', 'Plant collapse in advanced stages'],
    description: 'Root rot is caused by waterlogging and soilborne pathogens. Overwatered plants in poorly drained soils are most susceptible.',
    treatments: [
      { action: 'Improve drainage immediately — create channels or raise beds', type: 'Organic' },
      { action: 'Reduce watering frequency and allow soil to dry between waterings', type: 'Organic' },
      { action: 'Apply metalaxyl or fosetyl-aluminum as soil drench', type: 'Chemical' }
    ],
    prevention: ['Ensure excellent soil drainage', 'Avoid overwatering', 'Plant in raised beds in heavy clay soils', 'Use Trichoderma-based biocontrol at planting'],
    yieldImpact: 'Total plant loss in severe cases; entire beds can be affected'
  },
  {
    id: 'cercospora-leaf-spot',
    name: 'Cercospora Leaf Spot',
    scientificName: 'Cercospora spp.',
    cause: 'Fungal',
    crops: ['Sugarbeet', 'Corn', 'Beans', 'Spinach', 'Peanut'],
    severity: 'Moderate',
    symptoms: ['Circular spots with pale gray centers', 'Dark reddish-brown margins', 'Spots may merge covering large leaf area', 'Premature defoliation'],
    description: 'Cercospora leaf spot is a major disease of sugarbeet and many other crops. It spreads rapidly in warm, humid weather and can completely defoliate plants.',
    treatments: [
      { action: 'Apply copper fungicide or thiophanate-methyl at first sign', type: 'Chemical' },
      { action: 'Remove severely infected leaves to reduce spore load', type: 'Organic' },
      { action: 'Improve air circulation through proper spacing', type: 'Organic' }
    ],
    prevention: ['Practice 3-year crop rotation', 'Use resistant varieties', 'Avoid overhead irrigation', 'Incorporate crop residue deeply after harvest'],
    yieldImpact: '20-50% reduction in sugarbeet root yield and sugar content'
  },
  {
    id: 'iron-deficiency',
    name: 'Iron Deficiency Chlorosis',
    scientificName: 'N/A — Nutrient disorder',
    cause: 'Nutrient Deficiency',
    crops: ['Most crops', 'Fruit trees', 'Vegetables'],
    severity: 'Mild',
    symptoms: ['Yellowing between leaf veins (interveinal chlorosis)', 'Young leaves affected first while veins stay green', 'Leaves may turn white in severe cases', 'Stunted new growth'],
    description: 'Iron deficiency usually occurs in high-pH alkaline soils where iron is present but unavailable. It affects new growth first, unlike nitrogen deficiency.',
    treatments: [
      { action: 'Apply chelated iron (Fe-EDTA) as foliar spray for rapid uptake', type: 'Chemical' },
      { action: 'Acidify soil with elemental sulfur to lower pH', type: 'Organic' },
      { action: 'Apply iron sulfate as soil drench around root zone', type: 'Chemical' }
    ],
    prevention: ['Test soil pH and maintain at 6.0-6.5', 'Improve soil drainage to prevent waterlogging', 'Add organic matter to improve iron availability', 'Avoid over-liming soils'],
    yieldImpact: '15-40% yield reduction; affects fruit quality and sugar content'
  },
  {
    id: 'fire-blight',
    name: 'Fire Blight',
    scientificName: 'Erwinia amylovora',
    cause: 'Bacterial',
    crops: ['Apple', 'Pear', 'Quince', 'Crabapple'],
    severity: 'Severe',
    symptoms: ['Shoot tips wilt and curl like a shepherds crook', 'Blossoms turn brown and die', 'Cankers with water-soaked margins on branches', 'Oozing bacterial exudate in wet weather'],
    description: 'Fire blight gets its name from the burned appearance of infected branches. It can kill young trees and devastate orchards within a season.',
    treatments: [
      { action: 'Prune infected branches 30cm below visible symptoms', type: 'Organic' },
      { action: 'Sterilize pruning tools with 70% alcohol between cuts', type: 'Organic' },
      { action: 'Apply copper bactericide during bloom period', type: 'Chemical' }
    ],
    prevention: ['Plant fire blight resistant varieties', 'Avoid excess nitrogen that promotes succulent growth', 'Apply copper spray before bloom', 'Prune in dry weather to avoid spread'],
    yieldImpact: 'Can kill entire trees; 50-100% loss of infected branches'
  }
];

module.exports = diseases;
